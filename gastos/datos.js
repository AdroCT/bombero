"use strict";
/* Datos: guardado local, sincronización y cálculos. Sin nada de pantalla. */
const SB_URL = window.GASTOS_URL || "https://tzmidjnedfddfiesdsbx.supabase.co";
const SB_KEY = "sb_publishable_oEWuhrBK3rCMpOa5ds6JtA_LdxRQ_H_"; // clave pública, pensada para ir en la web

const CATS = [ // id, nombre, icono, color, tipo
  ["casa","Casa","casa","#4a9fd8","g"],["super","Supermercado","cesta","#d9558f","g"],["comida","Comer fuera","cubiertos","#5fae7f","g"],
  ["coche","Coche","coche","#5b6f8f","g"],["transporte","Transporte","bus","#8a6fc9","g"],["salud","Salud","cruz","#e0564f","g"],
  ["higiene","Higiene","gota","#3b6ea5","g"],["estudios","Estudios","birrete","#c8372d","g"],["ocio","Ocio","copa","#e08a2e","g"],
  ["regalos","Regalos","regalo","#b98a9a","g"],["mascotas","Mascotas","huella","#3fae86","g"],["telefono","Teléfono","tel","#9a7fae","g"],
  ["deporte","Deporte","pesa","#3f9fa0","g"],["compras","Compras","etiqueta","#c9a100","g"],
  ["nomina","Nómina","moneda","#2f9e6b","i"],["ahorros","Ahorros","hucha","#3f9fa0","i"],["extra","Extra","mas","#7a9e2f","i"]];
const CTAS = [["tarjeta","Tarjeta","tarjeta"],["efectivo","Efectivo","billete"]];

let ses = leer("gastos-sesion"), S;            // ses = {usuario, token} o null
const clave = () => "gastos-datos:" + (ses ? ses.usuario : "");
function leer(k){ try{ return JSON.parse(localStorage.getItem(k)); }catch(e){ return null; } }
function guardar(){ try{ localStorage.setItem(clave(), JSON.stringify(S)); return true; }catch(e){ avisar("No queda espacio en este navegador para guardar"); return false; } }
function cargar(){ S = leer(clave()); if(!S || !S.f) S = { f:{}, rev:0 }; ver++; }
function guardarSesion(s){ ses = s; s ? localStorage.setItem("gastos-sesion", JSON.stringify(s)) : localStorage.removeItem("gastos-sesion"); }
let ver = 0, avisar = () => {}, alCambiar = () => {};
cargar();

/* ---- registros: S.f[id] = {d:contenido, u:momento, q:1 si falta subirlo} ---- */
const nuevoId = p => p + Date.now().toString(36) + Array.from(crypto.getRandomValues(new Uint8Array(5)), b => b.toString(36).padStart(2, "0")).join("");
function poner(id, d){ const o = S.f[id]; S.f[id] = { d, u: Math.max(Date.now(), o ? o.u + 1 : 0), q: 1 }; }
function hecho(){ ver++; guardar(); alCambiar(); programar(700); }
const vivo = id => { const r = S.f[id]; return r && !r.d.x ? r.d : null; };
const pendientes = () => Object.keys(S.f).filter(k => S.f[k].q);

let memo = {};
function cache(k, fn){ if(memo.ver !== ver) memo = { ver }; return k in memo ? memo[k] : (memo[k] = fn()); }
const cats = () => cache("cats", () => {
  const m = new Map(CATS.map(c => ["c-" + c[0], { id:"c-" + c[0], n:c[1], i:c[2], col:c[3], t:c[4] }]));
  for(const id in S.f){ const d = S.f[id].d; if(id.startsWith("c-")){ if(d.x) m.delete(id); else m.set(id, { id, n:d.n, i:d.i, col:d.col, t:d.t }); } }
  return m; });
const cat = id => cats().get(id) || { id, n:"Sin categoría", i:"puntos", col:"#8a8a8a", t:"g" };
const ctas = () => cache("ctas", () => {
  const m = new Map(CTAS.map(c => ["a-" + c[0], { id:"a-" + c[0], n:c[1], i:c[2], ini:0 }]));
  for(const id in S.f){ const d = S.f[id].d; if(id.startsWith("a-")){ if(d.x) m.delete(id); else m.set(id, { id, n:d.n, i:d.i || "tarjeta", ini:d.ini || 0 }); } }
  return m; });
const cta = id => ctas().get(id) || { id, n:"Cuenta borrada", i:"tarjeta", ini:0 };

/* ---- fechas: texto AAAA-MM-DD, calculadas en UTC para que no bailen con el cambio de hora ---- */
const F = (y, m, d) => new Date(Date.UTC(y, m, d)).toISOString().slice(0, 10);
const P = s => [+s.slice(0, 4), +s.slice(5, 7) - 1, +s.slice(8, 10)];
const hoy = () => { const d = new Date(); return F(d.getFullYear(), d.getMonth(), d.getDate()); };
const masDias = (s, n) => { const [y, m, d] = P(s); return F(y, m, d + n); };
const masMeses = (s, n) => { const [y, m, d] = P(s); const u = new Date(Date.UTC(y, m + n + 1, 0)).getUTCDate(); return F(y, m + n, Math.min(d, u)); };
const paso = (r, i) => r.fr === "d" ? masDias(r.s, i) : r.fr === "s" ? masDias(r.s, 7 * i) : r.fr === "q" ? masDias(r.s, 14 * i) : r.fr === "t" ? masMeses(r.s, 3 * i) : r.fr === "a" ? masMeses(r.s, 12 * i) : masMeses(r.s, i);
const FREC = { d:"Cada día", s:"Cada semana", q:"Cada 2 semanas", m:"Cada mes", t:"Cada 3 meses", a:"Cada año" };
const ALMES = { d:365 / 12, s:52 / 12, q:26 / 12, m:1, t:1 / 3, a:1 / 12 };

/* ---- fijos: una regla genera sus apuntes; un apunte cambiado o borrado se guarda aparte como «regla:fecha» ---- */
function cuotas(r, hasta){
  const out = []; let pagado = 0;
  for(let i = 0; i < 12000; i++){
    const f = paso(r, i); if(f > hasta || (r.e && f > r.e)) break;
    let c = r.c; if(r.deuda){ c = Math.min(c, r.deuda - pagado); if(c <= 0) break; pagado += c; }
    out.push([f, c]);
  }
  return out;
}
const reglas = () => cache("reglas", () => Object.keys(S.f).filter(k => S.f[k].d.k === "r").map(k => ({ id:k, ...S.f[k].d })));
const quedaDeuda = (r, f = hoy()) => r.deuda ? r.deuda - cuotas(r, f).reduce((a, x) => a + x[1], 0) : 0;
function finDeuda(r){ const n = Math.ceil(r.deuda / r.c); return paso(r, n - 1); }

function movs(desde, hasta, cuenta){
  return cache("m" + desde + hasta + (cuenta || ""), () => {
    const out = [];
    for(const id in S.f){ const d = S.f[id].d; if((d.k === "m" || d.k === "t") && d.f >= desde && d.f <= hasta) out.push({ id, ...d }); }
    for(const r of reglas()) if(r.s <= hasta) for(const [f, c] of cuotas(r, hasta)) if(f >= desde && !S.f[r.id + ":" + f]) out.push({ id:r.id + ":" + f, k:"m", t:r.t, c, cat:r.cat, a:r.a, n:r.n, f, regla:r.id });
    const l = cuenta ? out.filter(m => m.a === cuenta || m.b === cuenta) : out;
    return l.sort((x, y) => x.f < y.f ? 1 : x.f > y.f ? -1 : x.id < y.id ? 1 : -1);
  });
}
function sumas(l, cuenta){ let i = 0, g = 0, tr = 0; for(const m of l){ if(m.k === "t"){ if(cuenta) tr += m.b === cuenta ? m.c : -m.c; } else if(m.t === "i") i += m.c; else g += m.c; } return { i, g, saldo:i - g + tr }; }
const saldoCuenta = id => cta(id).ini + sumas(movs("0000", hoy(), id), id).saldo;

/* ---- calculadora: + - * / con prioridad, en euros; devuelve céntimos o null ---- */
function calcular(t){
  const n = t.replace(/,/g, ".").replace(/[-+*/.]+$/, "").match(/\d*\.?\d+|[-+*/]/g); if(!n) return null;
  let tot = 0, term = null, signo = 1, op = null;
  for(const x of n){
    if(/^[-+*/]$/.test(x)){ if(term === null){ if(x === "-") signo = -signo; continue; } if(x === "+" || x === "-"){ tot += signo * term; term = null; signo = x === "+" ? 1 : -1; op = null; } else op = x; }
    else { const v = parseFloat(x); term = term === null ? v : op === "/" ? term / v : term * v; }
  }
  if(term !== null) tot += signo * term;
  const c = Math.round(tot * 100 + 1e-7); return Number.isFinite(c) && Math.abs(c) < 1e12 ? c : null;
}

/* ---- servidor ---- */
async function rpc(fn, body){
  let r; try{ r = await fetch(SB_URL + "/rest/v1/rpc/" + fn, { method:"POST", headers:{ apikey:SB_KEY, "Content-Type":"application/json" }, body:JSON.stringify(body) }); }
  catch(e){ throw new Error("red"); }
  if(r.status === 404) throw new Error("noactivo");
  if(!r.ok) throw new Error("servidor");
  const t = await r.text(); return t ? JSON.parse(t) : null;
}
const ERR = { usuario:"El usuario debe tener de 3 a 30 letras o números, sin espacios.", clave:"La contraseña debe tener entre 8 y 72 caracteres.", existe:"Ese usuario ya existe. Elige otro o pulsa «Entrar».",
  credenciales:"El usuario o la contraseña no son correctos.", bloqueado:"Demasiados intentos. Espera 15 minutos y vuelve a probar.", red:"No hay conexión. Inténtalo cuando tengas internet.",
  noactivo:"El registro todavía no está activado en el servidor. Mientras tanto puedes usar la app sin cuenta.", servidor:"El servidor no responde bien. Prueba dentro de un rato.", sesion:"Tu sesión ha caducado. Vuelve a entrar." };

let estado = "", enCurso = false, reloj = null, otraVez = false;
function programar(ms){ if(!ses) return; clearTimeout(reloj); reloj = setTimeout(sincronizar, ms); }
async function sincronizar(){
  if(!ses || ses.caducada) return;
  if(enCurso){ otraVez = true; return; }
  enCurso = true; const quien = ses.token; let cambios = false;
  try{
    for(;;){
      const ids = pendientes().slice(0, 300), env = {};
      const p = ids.map(id => { env[id] = S.f[id].u; return { id, d:S.f[id].d, u:S.f[id].u }; });
      const r = await rpc("gastos_sync", { p_token:quien, p_desde:S.rev, p_cambios:p });
      if(!ses || ses.token !== quien) return;                       // se ha cerrado la sesión mientras tanto
      if(r.error){ if(r.error === "sesion"){ guardarSesion({ ...ses, caducada:1 }); } throw new Error(r.error); }
      for(const x of r.filas){ const l = S.f[x.id];
        if(l && l.q && l.u !== env[x.id]) continue;                  // editado aquí mientras viajaba: va en la próxima
        if(!l || l.u !== x.u || JSON.stringify(l.d) !== JSON.stringify(x.d)) cambios = true;
        S.f[x.id] = { d:x.d, u:x.u }; }
      for(const id of ids) if(S.f[id].q && S.f[id].u === env[id]) delete S.f[id].q;
      S.rev = r.rev; ver++; guardar();
      if(!pendientes().length) break;
    }
    estado = "ok";
  }catch(e){ estado = ERR[e.message] ? e.message : "servidor"; if(!ERR[e.message]) console.error(e); }
  finally{ enCurso = false; alCambiar(!cambios); if(otraVez){ otraVez = false; programar(300); } else if(ses && !ses.caducada && estado !== "ok") programar(30000); }
}
function entrarCon(r, traer){ // r = {usuario, token}; traer = pasar a la cuenta lo guardado sin cuenta
  const local = ses ? null : S; guardarSesion({ usuario:r.usuario, token:r.token }); cargar();
  if(local && traer){ for(const id in local.f) if(!S.f[id]) S.f[id] = { ...local.f[id], q:1 }; }
  if(local && guardar() && traer) localStorage.removeItem("gastos-datos:");
  ver++; alCambiar(); return sincronizar();
}
async function salir(){ const k = clave(), t = ses.token; guardarSesion(null); localStorage.removeItem(k); estado = ""; cargar(); alCambiar(); try{ await rpc("gastos_salir", { p_token:t }); }catch(e){} }

/* ---- CSV ---- */
function leerCSV(t){
  t = t.replace(/^\uFEFF/, ""); const cab = t.split(/\r?\n/, 1)[0], sep = [";", "\t", ","].sort((a, b) => cab.split(b).length - cab.split(a).length)[0];
  const out = []; let f = [], c = "", q = false;
  for(let i = 0; i < t.length; i++){ const x = t[i];
    if(q){ if(x === '"'){ if(t[i + 1] === '"'){ c += '"'; i++; } else q = false; } else c += x; }
    else if(x === '"' && !c) q = true; else if(x === sep){ f.push(c); c = ""; } else if(x === "\n"){ f.push(c); out.push(f); f = []; c = ""; } else if(x !== "\r") c += x; }
  if(c || f.length){ f.push(c); out.push(f); } return out.filter(l => l.some(x => x.trim()));
}
const norm = s => String(s || "").trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
function num(s){ s = s.replace(/[^\d.,-]/g, ""); const p = Math.max(s.lastIndexOf(","), s.lastIndexOf(".")); if(p >= 0 && (s.length - p - 1 !== 3 || /[.,]/.test(s.slice(0, p)) && s[p] !== s.slice(0, p).match(/[.,]/)[0])) s = s.slice(0, p).replace(/[.,]/g, "") + "." + s.slice(p + 1); else s = s.replace(/[.,]/g, ""); const v = parseFloat(s); return Number.isFinite(v) ? Math.round(v * 100) : null; }
const PARECIDAS = { food:"super", "eating out":"comida", restaurante:"comida", restaurantes:"comida", house:"casa", car:"coche", transport:"transporte", taxi:"transporte", health:"salud", toiletry:"higiene", entertainment:"ocio", gifts:"regalos", pets:"mascotas", communications:"telefono", comunicaciones:"telefono", sports:"deporte", clothes:"compras", ropa:"compras", bills:"casa", salary:"nomina", salario:"nomina", sueldo:"nomina", savings:"ahorros", deposits:"ahorros", alimentacion:"super", comida:"super" };
function leerFecha(s, mdA){ let m = s.match(/(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})/), y, a, b; if(m) [y, a, b] = [+m[1], +m[2], +m[3]]; else { m = s.match(/(\d{1,2})[-/.](\d{1,2})[-/.](\d{2,4})/); if(!m) return null; y = +m[3]; if(y < 100) y += 2000; [a, b] = mdA ? [+m[1], +m[2]] : [+m[2], +m[1]]; }
  if(a < 1 || a > 12 || b < 1 || b > 31) return null; const f = F(y, a - 1, b); return +f.slice(8) === b ? f : null; }
function importar(t){
  const l = leerCSV(t), h = (l.shift() || []).map(norm), col = (...n) => h.findIndex(x => n.includes(x));
  const cf = col("date", "fecha"), cm = col("amount", "importe", "cantidad"), cc = col("category", "categoria"), ca = col("account", "cuenta"), cn = col("description", "descripcion", "note", "nota");
  if(cf < 0 || cm < 0) return null;
  const mdA = l.some(x => { const m = (x[cf] || "").match(/^\D*(\d{1,2})[-/.](\d{1,2})[-/.]\d{2,4}/); return m && +m[2] > 12; });
  const res = { nuevos:0, repetidos:0, omitidos:0 }, vistos = {};
  const buscar = (mapa, n, t) => [...mapa.values()].find(x => norm(x.n) === norm(n) && (!t || x.t === t));
  for(const x of l){
    const f = leerFecha(x[cf] || "", mdA), c = num(x[cm] || ""), nc = (x[cc] || "").trim(), na = (x[ca] || "").trim();
    if(!f || !c || /^(to|from|a|de|hacia|desde)\s+['"‘“«]/i.test(nc) || /^(initial balance|saldo inicial)/i.test(nc)){ res.omitidos++; continue; }
    const firma = [f, c, norm(nc), norm(na), (x[cn] || "").trim()].join("|"); vistos[firma] = (vistos[firma] || 0) + 1;
    const id = "i" + huella(firma + "#" + vistos[firma]); if(vivo(id)){ res.repetidos++; continue; }
    const t = c < 0 ? "g" : "i"; let k = nc && buscar(cats(), nc, t);
    if(!k && PARECIDAS[norm(nc)]){ const y = cats().get("c-" + PARECIDAS[norm(nc)]); if(y && y.t === t) k = y; }
    if(!k){ const id2 = "c-i" + huella(t + norm(nc)); poner(id2, { n:nc || "Otros", i:t === "i" ? "moneda" : "puntos", col:"#7d8a94", t }); ver++; k = { id:id2 }; }
    let a = na && (buscar(ctas(), na) || ({ cash:cta("a-efectivo"), "payment card":cta("a-tarjeta"), "tarjeta de pago":cta("a-tarjeta") })[norm(na)]);
    if(!a && na){ const id3 = "a-i" + huella(norm(na)); poner(id3, { n:na, i:"tarjeta", ini:0 }); ver++; a = { id:id3 }; }
    poner(id, { k:"m", t, c:Math.abs(c), cat:k.id, a:a ? a.id : [...ctas().keys()][0], n:(x[cn] || "").trim().slice(0, 200), f }); res.nuevos++;
  }
  if(res.nuevos) hecho(); return res;
}
function huella(s){ let a = 0xdeadbeef, b = 0x41c6ce57; for(const ch of s){ const c = ch.codePointAt(0); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); } a = Math.imul(a ^ a >>> 16, 2246822507) ^ Math.imul(b ^ b >>> 13, 3266489909); b = Math.imul(b ^ b >>> 16, 2246822507) ^ Math.imul(a ^ a >>> 13, 3266489909); return (4294967296 * (2097151 & b) + (a >>> 0)).toString(36); }
function exportar(){
  const q = s => { s = String(s ?? ""); if(/^[=+@\t-]/.test(s)) s = "'" + s; return '"' + s.replace(/"/g, '""') + '"'; };
  const l = movs("0000", hoy()).filter(m => m.k === "m").map(m => [m.f.split("-").reverse().join("/"), q(cta(m.a).n), q(cat(m.cat).n), (m.t === "g" ? "-" : "") + (m.c / 100).toFixed(2).replace(".", ","), "EUR", q(m.n)].join(";"));
  return "\uFEFF" + ["fecha;cuenta;categoria;importe;moneda;descripcion", ...l].join("\r\n");
}
