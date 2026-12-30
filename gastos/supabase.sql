-- Mis gastos: usuarios con contraseña y sincronización.
-- Pegar entero en Supabase > SQL Editor > New query > Run. Se puede ejecutar más de una vez.
-- No toca la tabla «progreso» de las otras apps.

create schema if not exists extensions;
create extension if not exists pgcrypto with schema extensions;

create table if not exists public.gastos_usuarios (
  id uuid primary key default gen_random_uuid(),
  usuario text not null unique,
  clave text not null,                      -- hash bcrypt, nunca la contraseña
  fallos int not null default 0,
  bloqueado_hasta timestamptz,
  rev bigint not null default 0,            -- contador de cambios de este usuario
  creado timestamptz not null default now()
);
create table if not exists public.gastos_sesiones (
  token_hash text primary key,              -- solo el hash del token
  usuario_id uuid not null references public.gastos_usuarios(id) on delete cascade,
  usada timestamptz not null default now()
);
create index if not exists gastos_sesiones_usuario on public.gastos_sesiones(usuario_id);
create table if not exists public.gastos_datos (
  usuario_id uuid not null references public.gastos_usuarios(id) on delete cascade,
  id text not null,
  d jsonb not null,                         -- contenido; {"x":1} = borrado
  u bigint not null,                        -- momento de la edición (ms)
  rev bigint not null,
  primary key (usuario_id, id)
);
create index if not exists gastos_datos_rev on public.gastos_datos(usuario_id, rev);

-- Nadie accede a las tablas directamente: solo a través de las funciones de abajo.
alter table public.gastos_usuarios enable row level security;
alter table public.gastos_sesiones enable row level security;
alter table public.gastos_datos enable row level security;
revoke all on public.gastos_usuarios, public.gastos_sesiones, public.gastos_datos from public, anon, authenticated;

create or replace function public.gastos_nueva_sesion(p_id uuid) returns text
language plpgsql security definer set search_path = '' as $$
declare t text := encode(extensions.gen_random_bytes(32), 'hex');
begin
  delete from public.gastos_sesiones where usuario_id = p_id and usada < now() - interval '180 days';
  insert into public.gastos_sesiones(token_hash, usuario_id) values (encode(extensions.digest(t, 'sha256'), 'hex'), p_id);
  return t;
end $$;

create or replace function public.gastos_quien(p_token text) returns uuid
language sql security definer set search_path = '' as $$
  update public.gastos_sesiones set usada = now()
   where token_hash = encode(extensions.digest(coalesce(p_token, ''), 'sha256'), 'hex')
     and usada > now() - interval '180 days'
  returning usuario_id;
$$;

create or replace function public.gastos_registro(p_usuario text, p_clave text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare v_u text := lower(trim(p_usuario)); v_id uuid;
begin
  if v_u is null or v_u !~ '^[a-z0-9ñáéíóúü._-]{3,30}$' then return '{"error":"usuario"}'; end if;
  if p_clave is null or length(p_clave) < 8 or octet_length(p_clave) > 72 then return '{"error":"clave"}'; end if;
  insert into public.gastos_usuarios(usuario, clave)
    values (v_u, extensions.crypt(p_clave, extensions.gen_salt('bf', 10)))
    on conflict (usuario) do nothing returning id into v_id;
  if v_id is null then return '{"error":"existe"}'; end if;
  return jsonb_build_object('usuario', v_u, 'token', public.gastos_nueva_sesion(v_id));
end $$;

create or replace function public.gastos_entrar(p_usuario text, p_clave text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare r public.gastos_usuarios; v_ok boolean;
begin
  select * into r from public.gastos_usuarios where usuario = lower(trim(p_usuario)) for update;
  if not found then
    perform extensions.crypt(coalesce(p_clave, ''), extensions.gen_salt('bf', 10)); -- mismo tiempo de respuesta
    return '{"error":"credenciales"}';
  end if;
  if r.bloqueado_hasta > now() then return '{"error":"bloqueado"}'; end if;
  v_ok := coalesce(r.clave = extensions.crypt(coalesce(p_clave, ''), r.clave), false);
  if not v_ok then
    update public.gastos_usuarios set
      fallos = case when r.fallos >= 7 then 0 else r.fallos + 1 end,
      bloqueado_hasta = case when r.fallos >= 7 then now() + interval '15 minutes' end
    where id = r.id;
    return '{"error":"credenciales"}';
  end if;
  update public.gastos_usuarios set fallos = 0, bloqueado_hasta = null where id = r.id;
  return jsonb_build_object('usuario', r.usuario, 'token', public.gastos_nueva_sesion(r.id));
end $$;

create or replace function public.gastos_salir(p_token text) returns void
language sql security definer set search_path = '' as $$
  delete from public.gastos_sesiones where token_hash = encode(extensions.digest(coalesce(p_token, ''), 'sha256'), 'hex');
$$;

-- Cambia la contraseña y cierra las sesiones de los demás dispositivos.
create or replace function public.gastos_cambiar_clave(p_token text, p_actual text, p_nueva text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare v_id uuid := public.gastos_quien(p_token); r public.gastos_usuarios; e jsonb;
begin
  if v_id is null then return '{"error":"sesion"}'; end if;
  if p_nueva is null or length(p_nueva) < 8 or octet_length(p_nueva) > 72 then return '{"error":"clave"}'; end if;
  select * into r from public.gastos_usuarios where id = v_id;
  e := public.gastos_entrar(r.usuario, p_actual);
  if e ? 'error' then return e; end if;
  delete from public.gastos_sesiones where usuario_id = v_id;
  update public.gastos_usuarios set clave = extensions.crypt(p_nueva, extensions.gen_salt('bf', 10)) where id = v_id;
  return jsonb_build_object('usuario', r.usuario, 'token', public.gastos_nueva_sesion(v_id));
end $$;

-- Sube cambios y devuelve lo que ha cambiado desde p_desde. Gana la edición más reciente de cada apunte.
create or replace function public.gastos_sync(p_token text, p_desde bigint, p_cambios jsonb) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare v_id uuid := public.gastos_quien(p_token); v_rev bigint; v_ahora bigint := (extract(epoch from clock_timestamp()) * 1000)::bigint;
        c jsonb; v_ids text[] := '{}'; v_n int; v_filas jsonb;
begin
  if v_id is null then return '{"error":"sesion"}'; end if;
  p_cambios := coalesce(p_cambios, '[]');
  if jsonb_typeof(p_cambios) <> 'array' or jsonb_array_length(p_cambios) > 500 or octet_length(p_cambios::text) > 1000000 then
    return '{"error":"tamano"}';
  end if;
  select rev into v_rev from public.gastos_usuarios where id = v_id for update; -- un dispositivo cada vez
  for c in select value from jsonb_array_elements(p_cambios) loop
    if coalesce(c->>'id', '') !~ '^[A-Za-z0-9_:.-]{1,80}$' or jsonb_typeof(c->'d') is distinct from 'object'
       or jsonb_typeof(c->'u') is distinct from 'number' or octet_length((c->'d')::text) > 4000 then continue; end if;
    v_ids := v_ids || (c->>'id');
    insert into public.gastos_datos as g (usuario_id, id, d, u, rev)
      values (v_id, c->>'id', c->'d', least((c->>'u')::numeric, v_ahora)::bigint, v_rev + 1)
      on conflict (usuario_id, id) do update set d = excluded.d, u = excluded.u, rev = excluded.rev where excluded.u >= g.u;
    get diagnostics v_n = row_count;
    v_rev := v_rev + v_n;
  end loop;
  if (select count(*) from public.gastos_datos where usuario_id = v_id) > 50000 then raise exception 'demasiados datos'; end if;
  update public.gastos_usuarios set rev = v_rev where id = v_id;
  select coalesce(jsonb_agg(jsonb_build_object('id', id, 'd', d, 'u', u)), '[]') into v_filas
    from public.gastos_datos where usuario_id = v_id and (rev > coalesce(p_desde, 0) or id = any(v_ids));
  return jsonb_build_object('rev', v_rev, 'filas', v_filas);
end $$;

revoke all on function public.gastos_nueva_sesion(uuid), public.gastos_quien(text) from public, anon, authenticated;
revoke all on function public.gastos_registro(text, text), public.gastos_entrar(text, text), public.gastos_salir(text),
  public.gastos_cambiar_clave(text, text, text), public.gastos_sync(text, bigint, jsonb) from public;
grant execute on function public.gastos_registro(text, text), public.gastos_entrar(text, text), public.gastos_salir(text),
  public.gastos_cambiar_clave(text, text, text), public.gastos_sync(text, bigint, jsonb) to anon;

notify pgrst, 'reload schema';
