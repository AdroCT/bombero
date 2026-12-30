"use strict";
/* Pantalla. Todo texto del usuario pasa por esc(). */
const $ = (s, e = document) => e.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" })[c]);
const nf = new Intl.NumberFormat("es-ES", { minimumFractionDigits:2, maximumFractionDigits:2, useGrouping:"always" });
const eur = c => nf.format((c || 0) / 100).replace("-", "−") + " €";
const colOk = c => /^#[0-9a-f]{6}$/i.test(c) ? c : "#888888";
const IC = {
  casa:'<path d="M3 11.5 12 4l9 7.5M5.5 10v10h13V10M10 20v-6h4v6"/>', cesta:'<path d="M3 10h18l-2 10H5L3 10ZM7.5 10 11 4M16.5 10 13 4M9 13.5v3.5M12 13.5v3.5M15 13.5v3.5"/>',
  cubiertos:'<path d="M7 3v18M4 3v5a3 3 0 0 0 6 0V3M17 21v-7M17 14c-2 0-3-2-3-5.500S15.500 3 17 3v11"/>', coche:'<path d="M3 16v-3.500l2-1 2-4.500h9l3 4.500 2 1V16h-2M8.500 16h7M3 16h1.500M6.500 11.500h11"/><circle cx="6.500" cy="16.500" r="2"/><circle cx="17" cy="16.500" r="2"/>',
  bus:'<rect x="5" y="3.500" width="14" height="14" rx="2.500"/><path d="M5 11.500h14M8 17.500V20M16 17.500V20M8.500 14.500h.01M15.500 14.500h.01"/>', cruz:'<path d="M9.500 4h5v5.500H20v5h-5.500V20h-5v-5.500H4v-5h5.500V4Z"/>',
  gota:'<path d="M12 3.500s6 6.500 6 11a6 6 0 0 1-12 0c0-4.500 6-11 6-11ZM9 15a3 3 0 0 0 3 3"/>', birrete:'<path d="m2.500 9.500 9.500-4.500 9.500 4.500-9.500 4.500-9.500-4.500ZM6.500 11.500V16c3 2.500 8 2.500 11 0v-4.500M21.500 9.500V15"/>',
  copa:'<path d="M4 4h16l-8 9-8-9ZM12 13v7M8 20h8M7 7.500h10"/>', regalo:'<path d="M4 9h16v4H4V9ZM5.500 13v7.500h13V13M12 9v11.500M12 9c-5 0-6-5-3-5 2 0 3 5 3 5ZM12 9c5 0 6-5 3-5-2 0-3 5-3 5Z"/>',
  huella:'<path d="M12 12c-3 0-5.500 3-5.500 5.500 0 2 1.500 2.500 3 2.500 1 0 1.500-.5 2.500-.5s1.500.5 2.500.5c1.500 0 3-.5 3-2.500C17.500 15 15 12 12 12Z"/><ellipse cx="5" cy="11" rx="1.500" ry="2"/><ellipse cx="9.500" cy="6.500" rx="1.500" ry="2.200"/><ellipse cx="14.500" cy="6.500" rx="1.500" ry="2.200"/><ellipse cx="19" cy="11" rx="1.500" ry="2"/>',
  tel:'<rect x="7" y="2.500" width="10" height="19" rx="2.500"/><path d="M10.500 18.500h3"/>', pesa:'<path d="M8 12h8M5.500 7v10M8 5.500v13M16 5.500v13M18.500 7v10M3 10v4M21 10v4"/>',
  etiqueta:'<path d="M3.500 12.500V4.500a1 1 0 0 1 1-1h8l8 8a1.500 1.500 0 0 1 0 2l-7 7a1.500 1.500 0 0 1-2 0l-8-8Z"/><circle cx="8" cy="8" r="1.500"/>', moneda:'<circle cx="12" cy="12" r="8.500"/><path d="M15.500 8.500a4.500 4.500 0 1 0 0 7M7 11h6M7 13.500h5"/>',
  hucha:'<path d="M4 12c0-3.500 3.500-6 8-6 1 0 2 .1 3 .4L18 5v3.500c1 .8 1.600 1.700 2 2.500h1.500v4H19c-.6.9-1.300 1.500-2 2V20h-3v-1.700a13 13 0 0 1-4 0V20H7v-3c-2-1.200-3-3-3-5ZM9.500 9c1.500-.5 3-.5 4.500 0M16 11.500h.01"/>', mas:'<path d="M12 5v14M5 12h14"/>', menos:'<path d="M5 12h14"/>',
  puntos:'<circle cx="12" cy="12" r="8.500"/><path d="M8 12h.01M12 12h.01M16 12h.01"/>', tarjeta:'<rect x="3" y="5.500" width="18" height="13" rx="2"/><path d="M3 10h18M6.500 15h4"/>', billete:'<rect x="3" y="6.500" width="18" height="11" rx="1.500"/><circle cx="12" cy="12" r="2.500"/><path d="M6 12h.01M18 12h.01"/>',
  recibo:'<path d="M6 3v18l2-1.500 2 1.500 2-1.500 2 1.500 2-1.500 2 1.500V3l-2 1.500L14 3l-2 1.500L10 3 8 4.500 6 3ZM9 9h6M9 13h6"/>', avion:'<path d="m3 13 18-8-5 15-4-6-9-1ZM12 14l9-9"/>', camiseta:'<path d="m8 4-5 3 2 4 2-1v10h10V10l2 1 2-4-5-3a4 4 0 0 1-8 0Z"/>', surtidor:'<path d="M5 21V5a1.500 1.500 0 0 1 1.500-1.500h6A1.500 1.500 0 0 1 14 5v16M3.500 21h12M7.500 7h4v3.500h-4V7ZM14 12h2a1.500 1.500 0 0 1 1.500 1.500V17a1.500 1.500 0 0 0 3 0V9l-3-3"/>', bebe:'<circle cx="12" cy="12" r="8.500"/><path d="M9 10.500h.01M15 10.500h.01M9 14.500c1.500 2 4.500 2 6 0M12 3.500c-1.500 1-1.500 2.500 0 3"/>', banco:'<path d="M3.500 9.500 12 4l8.500 5.500h-17ZM5 20h14M6.500 9.500V17M10 9.500V17M14 9.500V17M17.500 9.500V17"/>', luz:'<path d="M9 17.500h6M10 20.500h4M8.500 14.500a6 6 0 1 1 7 0c-.8.7-1 1.500-1 3h-5c0-1.500-.2-2.300-1-3Z"/>',
  filtro:'<path d="M4 5h16l-6 7.500V19l-4-2v-4.500L4 5Z"/>', lupa:'<circle cx="10.500" cy="10.500" r="6"/><path d="m15 15 5.500 5.500"/>', cambio:'<path d="M20 8H5l3.500-3.500M4 16h15l-3.500 3.500"/>', menu:'<path d="M4 7h16M4 12h16M4 17h16"/>', cal:'<rect x="4" y="5.500" width="16" height="15" rx="2"/><path d="M4 10h16M8 3.500v4M16 3.500v4"/>', repetir:'<path d="M4 11a7 7 0 0 1 12-4l3 3M19 5v5h-5M20 13a7 7 0 0 1-12 4l-3-3M5 19v-5h5"/>', borrar:'<path d="M9 6h11v12H9l-6-6 6-6ZM12 10l4 4M16 10l-4 4"/>', nube:'<path d="M7 18a4 4 0 0 1-.5-8 6 6 0 0 1 11.500 1.500A3.300 3.300 0 0 1 17.500 18H7Z"/>', usuario:'<circle cx="12" cy="8" r="4"/><path d="M4.500 20.500c1-4 4-5.500 7.500-5.500s6.500 1.500 7.500 5.500"/>'
};
const ico = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${IC[n] || IC.puntos}</svg>`;
const ICCAT = ["casa","cesta","cubiertos","coche","surtidor","bus","cruz","gota","birrete","copa","regalo","huella","tel","pesa","etiqueta","camiseta","recibo","banco","luz","avion","bebe","moneda","hucha","billete","mas","puntos"];
const MES = ["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"];
const corta = f => { const [y, m, d] = P(f); return `${d} ${MES[m].slice(0, 3).toLowerCase()} ${String(y).slice(2)}`; };
const larga = f => { const [y, m, d] = P(f); return `${d} de ${MES[m].toLowerCase()} de ${y}`; };

const pref = Object.assign({ modo:"m", cuenta:"", tema:"" }, leer("gastos-pref"));
const V = { ref:hoy(), vista:"graf", abiertos:new Set() };
const guardaPref = () => { try{ localStorage.setItem("gastos-pref", JSON.stringify(pref)); }catch(e){} };
const tema = () => { pref.tema ? document.documentElement.dataset.theme = pref.tema : delete document.documentElement.dataset.theme; };
let tt; const toast = t => { const e = $("#toast"); e.textContent = t; e.classList.add("v"); clearTimeout(tt); tt = setTimeout(() => e.classList.remove("v"), 3200); };
avisar = toast;

/* ---- periodo ---- */
const MODOS = { d:"Día", s:"Semana", m:"Mes", a:"Año", t:"Todo" };
function rango(ref = V.ref, modo = pref.modo){ const [y, m, d] = P(ref);
  if(modo === "d") return [ref, ref, ref === hoy() ? "Hoy" : corta(ref)];
  if(modo === "s"){ const w = (new Date(Date.UTC(y, m, d)).getUTCDay() + 6) % 7, a = masDias(ref, -w), b = masDias(a, 6); return [a, b, `${P(a)[2]} ${MES[P(a)[1]].slice(0, 3).toLowerCase()} – ${corta(b)}`]; }
  if(modo === "a") return [F(y, 0, 1), F(y, 11, 31), String(y)];
  if(modo === "t") return ["0000", hoy(), "Todo hasta hoy"];
  return [F(y, m, 1), F(y, m + 1, 0), MES[m] + (y === +hoy().slice(0, 4) ? "" : " " + y)]; }
const mover = (n, ref = V.ref) => { const [y, m] = P(ref); return pref.modo === "d" ? masDias(ref, n) : pref.modo === "s" ? masDias(ref, 7 * n) : pref.modo === "a" ? F(y + n, 0, 1) : F(y, m + n, 1); };

/* ---- pintar ---- */
function pintar(){
  if(pref.cuenta && !ctas().has(pref.cuenta)) pref.cuenta = "";
  const [a, b, nom] = rango(), l = movs(a, b, pref.cuenta), s = sumas(l, pref.cuenta);
  document.body.dataset.v = V.vista;
  const est = !ses ? "Sin cuenta: solo en este dispositivo" : ses.caducada ? "Sesión caducada: toca el menú" : pendientes().length ? (estado === "red" ? "Sin conexión: se subirá luego" : estado === "ok" || !estado ? "Sincronizando…" : "Pendiente de sincronizar") : estado === "red" ? "Sin conexión" : "Sincronizado · " + ses.usuario;
  $("#top").innerHTML = `<button data-a="filtro" aria-label="Periodo y cuenta">${ico("filtro")}</button><div class="t"><b>${pref.cuenta ? esc(cta(pref.cuenta).n) : "Mis gastos"}</b><small>${esc(est)}</small></div>
    <button data-a="buscar" aria-label="Buscar">${ico("lupa")}</button><button data-a="traspaso" aria-label="Traspaso entre cuentas">${ico("cambio")}</button><button data-a="menu" aria-label="Menú">${ico("menu")}</button>`;
  $("#per").innerHTML = pref.modo === "t" ? `<span></span><button class="now" data-a="filtro">${nom}</button><span></span>` :
    `<button data-a="mover" data-n="-1" aria-label="Anterior: ${rango(mover(-1))[2]}">‹ ${rango(mover(-1))[2]}</button><button class="now" data-a="hoy" aria-label="${nom}. Volver a hoy">${nom}</button><button data-a="mover" data-n="1" aria-label="Siguiente: ${rango(mover(1))[2]}">${rango(mover(1))[2]} ›</button>`;
  $("#graf").innerHTML = grafica(l, s); $("#lista").innerHTML = lista(l);
  $("#pie").innerHTML = `<button class="r" data-a="nuevo" data-t="g" aria-label="Añadir gasto">${ico("menos")}</button><button class="saldo${s.saldo < 0 ? " menos" : ""}" data-a="vista">Saldo <b>${eur(s.saldo)}</b></button><button class="r p" data-a="nuevo" data-t="i" aria-label="Añadir ingreso">${ico("mas")}</button>`;
}
// 14 huecos alrededor del anillo, en el sentido del reloj desde arriba a la izquierda
const HUECOS = [[45,34],[135,34],[225,34],[315,34],[326,122],[326,210],[326,298],[315,386],[225,386],[135,386],[45,386],[34,298],[34,210],[34,122]];
const ang = ([x, y]) => (Math.atan2(x - 180, 210 - y) + 2 * Math.PI) % (2 * Math.PI);
function grafica(l, s){
  const por = {}; for(const m of l) if(m.k === "m" && m.t === "g") por[m.cat] = (por[m.cat] || 0) + m.c;
  const orden = [...cats().keys()], tot = s.g;
  let con = Object.keys(por).sort((a, b) => por[b] - por[a]); const top = con.slice(0, 14), resto = con.slice(14).reduce((a, c) => a + por[c], 0);
  top.sort((a, b) => orden.indexOf(a) - orden.indexOf(b));
  let g = 0; const tr = top.map(c => { const w = por[c] / tot * 2 * Math.PI, t = { c, a:g, w, m:g + w / 2 }; g += w; return t; });
  if(resto) tr.push({ c:"", a:g, w:resto / tot * 2 * Math.PI });
  // reparte los iconos sin cruzar líneas: mismo orden que los trozos, con la menor desviación posible
  const con2 = tr.filter(t => t.c), n = con2.length, H = HUECOS.length; let mejor = [Infinity, []];
  const dif = (x, y) => { const d = Math.abs(x - y); return Math.min(d, 2 * Math.PI - d) ** 2; };
  for(let g0 = 0; n && g0 < H; g0++){
    const D = Array.from({ length:n + 1 }, () => Array(H + 1).fill(Infinity)); D[0].fill(0);
    for(let i = 1; i <= n; i++) for(let j = i; j <= H; j++) D[i][j] = Math.min(D[i][j - 1], D[i - 1][j - 1] + dif(con2[i - 1].m, ang(HUECOS[(g0 + j - 1) % H])));
    if(D[n][H] < mejor[0] - 1e-9){ const r = []; for(let i = n, j = H; i; j--) if(D[i][j] !== D[i][j - 1]){ r[--i] = (g0 + j - 1) % H; } mejor = [D[n][H], r]; }
  }
  const sitio = {}; con2.forEach((t, i) => sitio[t.c] = mejor[1][i]);
  const libres = HUECOS.map((_, i) => i).filter(i => !Object.values(sitio).includes(i));
  for(const c of cats().values()) if(c.t === "g" && !(c.id in sitio) && !por[c.id] && libres.length) sitio[c.id] = libres.shift();
  const pt = (a, r) => [180 + r * Math.sin(a), 210 - r * Math.cos(a)].map(v => v.toFixed(1));
  const arco = t => { const a = t.a, b = t.a + Math.min(t.w, 2 * Math.PI - .01), L = b - a > Math.PI ? 1 : 0; return `M${pt(a, 98)}A98 98 0 ${L} 1 ${pt(b, 98)}L${pt(b, 60)}A60 60 0 ${L} 0 ${pt(a, 60)}Z`; };
  const pct = c => { const p = por[c] / tot * 100; return p < 1 ? "<1 %" : Math.round(p) + " %"; };
  return `<svg class="d" viewBox="0 0 360 430" role="group" aria-label="Reparto de gastos">
   ${tr.length === 1 ? `<circle class="uno" cx="180" cy="210" r="79" fill="none" stroke="${tr[0].c ? colOk(cat(tr[0].c).col) : "#999999"}" stroke-width="38"/>` : tr.length ? tr.map(t => `<path d="${arco(t)}" fill="${t.c ? colOk(cat(t.c).col) : "#999999"}" stroke="var(--bg)" stroke-width="1.2"/>`).join("") : `<circle cx="180" cy="210" r="79" fill="none" stroke="var(--line)" stroke-width="38"/>`}
   ${con2.map(t => { const h = HUECOS[sitio[t.c]], p = pt(t.m, 99), dx = h[0] - p[0], dy = h[1] + 2 - p[1], L = Math.hypot(dx, dy), k = Math.max(0, (L - 27) / L); return `<path d="M${p}L${(+p[0] + dx * k).toFixed(1)} ${(+p[1] + dy * k).toFixed(1)}" stroke="${colOk(cat(t.c).col)}" stroke-width="1.3" fill="none"/>`; }).join("")}
   ${Object.entries(sitio).map(([id, i]) => { const c = cat(id), [x, y] = HUECOS[i]; return `<g class="c" tabindex="0" role="button" data-a="nuevo" data-t="g" data-c="${esc(id)}" aria-label="${esc(c.n)}${por[id] ? ", " + eur(por[id]) + ", " + pct(id) : ""}. Añadir gasto"><title>${esc(c.n)}</title><rect class="h" x="${x - 32}" y="${y - 26}" width="64" height="60" rx="10"/><svg x="${x - 18}" y="${y - 22}" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="${colOk(c.col)}" stroke-width="1.500" stroke-linecap="round" stroke-linejoin="round" ${por[id] ? "" : 'opacity=".75"'}>${IC[c.i] || IC.puntos}</svg>${por[id] ? `<text x="${x}" y="${y + 28}">${pct(id)}</text>` : ""}</g>`; }).join("")}
   <text class="mid" x="180" y="205" fill="var(--gt)" font-size="${s.i > 9999999 ? 13 : 17}">${eur(s.i)}</text><text class="mid" x="180" y="228" fill="var(--r)" font-size="${s.g > 9999999 ? 13 : 17}">${eur(-s.g)}</text></svg>`;
}
const filaMov = (m, conCat) => { const c = m.k === "t" ? { n:"Traspaso", i:"cambio", col:"#5f7d8a" } : cat(m.cat), ent = m.k === "t" ? pref.cuenta === m.b : m.t === "i";
  return `<button class="fila" data-a="editar" data-id="${esc(m.id)}">${conCat ? `<span style="color:${colOk(c.col)};display:flex">${ico(c.i)}</span>` : ""}<span class="n">${esc(m.k === "t" ? cta(m.a).n + " → " + cta(m.b).n : m.n || c.n)}${m.regla ? ' <small title="Se repite">↻</small>' : ""}<br><small>${corta(m.f)}${conCat && m.k !== "t" && m.n ? " · " + esc(c.n) : ""}</small></span><span class="m ${m.k === "t" && !pref.cuenta ? "" : ent ? "pos" : "neg"}">${eur(m.c)}</span></button>`; };
function lista(l){
  if(!l.length) return `<p class="vacio">No hay movimientos en este periodo.<br>Toca − para un gasto o + para un ingreso.</p>`;
  const g = new Map(); for(const m of l){ const k = m.k === "t" ? "t" : m.cat; if(!g.has(k)) g.set(k, { k, ms:[], s:0, t:m.k === "t" ? "t" : m.t }); const x = g.get(k); x.ms.push(m); x.s += m.c; }
  const pes = { i:0, g:1, t:2 };
  return [...g.values()].sort((a, b) => pes[a.t] - pes[b.t] || b.s - a.s).map(x => { const c = x.k === "t" ? { n:"Traspasos", i:"cambio", col:"#5f7d8a" } : cat(x.k), ab = V.abiertos.has(x.k);
    return `<div class="grupo"><button class="fila" data-a="abrir" data-k="${esc(x.k)}" aria-expanded="${ab}"><span style="color:${colOk(c.col)};display:flex">${ico(c.i)}</span><span class="n">${esc(c.n)}<span class="q">${x.ms.length}</span></span><span class="m ${x.t === "i" ? "pos" : x.t === "g" ? "neg" : ""}">${eur(x.s)}</span></button>${ab ? `<div class="sub">${x.ms.map(m => filaMov(m)).join("")}</div>` : ""}</div>`; }).join("");
}

/* ---- ventanas ---- */
const dlg = $("#dlg"), dlg2 = $("#dlg2"); let pantalla = null;
function abrir(fn){ pantalla = fn; dlg.innerHTML = fn(); if(!dlg.open) dlg.showModal(); const o = $("#imp"); if(o) o.focus({ preventScroll:true }); }
const limpiar = () => { pantalla = null; N = null; dlg.innerHTML = ""; };
const cerrar = () => { if(dlg2.open) dlg2.close(); if(dlg.open) dlg.close(); limpiar(); };
dlg.addEventListener("close", () => { if(!dlg.open) limpiar(); }); // el aviso llega tarde: puede haberse abierto otra ventana
const cab = (t, izq = "Cerrar", der = "") => `<div class="cab"><button data-a="${izq === "Cerrar" || izq === "Cancelar" ? "cerrar" : "menu"}">${izq}</button><h2>${esc(t)}</h2>${der || "<span></span>"}</div>`;
let resp = null;
function preguntar(tit, txt, ops){ dlg2.innerHTML = `<div class="cu"><h2>${esc(tit)}</h2><p>${esc(txt)}</p>${ops.map((o, i) => `<button class="b ${o[1] || ""}" data-a="resp" data-n="${i}">${esc(o[0])}</button>`).join("")}</div>`;
  dlg2.showModal(); return new Promise(r => { resp = r; dlg2.onclose = () => { if(dlg2.open) return; const f = resp; resp = null; f && f(-1); }; }); }

/* ---- nuevo / editar movimiento ---- */
let N = null; // borrador abierto
const ctaDef = () => pref.cuenta || (ctas().has(leer("gastos-cta")) ? leer("gastos-cta") : [...ctas().keys()][0]);
function nuevo(t, c){ const [a, b] = rango(), h = hoy(); N = { k:"m", t, x:"", cat:c || "", a:ctaDef(), n:"", f:pref.modo === "t" || (h >= a && h <= b) ? h : a, fr:"", e:"", deuda:"", paso:1 }; abrir(vMov); }
const aTexto = c => (c / 100).toFixed(2).replace(/\.?0+$/, "").replace(".", ",");
function editar(id){
  const oc = id.lastIndexOf(":"), r = !S.f[id] && oc > 0 ? S.f[id.slice(0, oc)] : null, d = r ? r.d : vivo(id); if(!d) return;
  if(d.k === "t"){ N = { k:"t", id, x:aTexto(d.c), a:d.a, b:d.b, n:d.n || "", f:d.f }; return abrir(vTras); }
  const f = r ? id.slice(oc + 1) : d.f, c = r ? (cuotas(d, f).pop() || [0, d.c])[1] : d.c;
  N = { k:"m", id, t:d.t, x:aTexto(c), c0:c, cat:d.cat, a:d.a, n:d.n || "", f, f0:f, regla:r ? id.slice(0, oc) : "", fr:r ? d.fr : "", e:r && d.e || "", deuda:r && d.deuda ? aTexto(quedaDeuda(d, masDias(f, -1))) : "", paso:1 }; abrir(vMov);
}
const selCta = (n, v, no) => `<select data-n="${n}" id="f-${n}">${[...ctas().values()].filter(c => c.id !== no).map(c => `<option value="${esc(c.id)}" ${c.id === v ? "selected" : ""}>${esc(c.n)}</option>`).join("")}</select>`;
const imp = () => `<div class="imp"><span>€</span><output id="imp" tabindex="-1" autofocus aria-label="Importe">${esc(N.x || "0")}</output><button data-a="tecla" data-n="⌫" aria-label="Borrar cifra">${ico("borrar")}</button></div>`;
const tec = () => `<div class="tec">${["1","2","3","+","4","5","6","-","7","8","9","*",",","0","=","/"].map(k => `<button data-a="tecla" data-n="${k}">${k === "*" ? "×" : k === "/" ? "÷" : k === "-" ? "−" : k}</button>`).join("")}</div>`;
function vMov(){
  const g = N.t === "g", tit = (N.id ? "Editar " : "Nuevo ") + (g ? "gasto" : "ingreso");
  if(N.paso === 2) return cab(N.cat ? "Cambiar categoría" : "Elige la categoría", "Cancelar", `<button data-a="paso" data-n="1">Atrás</button>`) + `<div class="cu"><div class="cats">${[...cats().values()].filter(c => c.t === N.t).map(c => `<button data-a="cat" data-c="${esc(c.id)}" aria-pressed="${c.id === N.cat}" style="color:${colOk(c.col)}">${ico(c.i)}<span>${esc(c.n)}</span></button>`).join("")}<button data-a="edcat" data-t="${N.t}" style="color:var(--gt)">${ico("mas")}<span>Nueva</span></button></div></div>`;
  const notas = cache("notas", () => [...new Set(Object.values(S.f).map(r => r.d.n).filter(n => n && typeof n === "string"))].slice(-150)), c = N.cat && cat(N.cat);
  return cab(tit, "Cancelar", N.id ? `<button data-a="borrar">Borrar</button>` : "") + `<div class="cu">${imp()}
   <div class="dos"><label>Fecha<input type="date" id="f-f" data-n="f" value="${N.f}" required></label><label>Cuenta${selCta("a", N.a)}</label></div>
   <label>Nota<input id="f-n" data-n="n" list="notas" maxlength="200" autocomplete="off" placeholder="Opcional" value="${esc(N.n)}"></label><datalist id="notas">${notas.map(n => `<option value="${esc(n)}">`).join("")}</datalist>
   ${tec()}
   <button class="b" data-a="guardar">${N.id ? "Guardar" : c ? `Añadir a «${esc(c.n)}»` : "Elegir categoría"}</button>
   ${c ? `<button class="b s" data-a="paso" data-n="2"><span style="color:${colOk(c.col)};display:flex">${ico(c.i)}</span>${N.id ? esc(c.n) + " · cambiar" : "Otra categoría"}</button>` : ""}
   ${N.id && !N.regla ? "" : `<label style="margin-top:16px">Repetir<select id="f-fr" data-n="fr" data-r="1">${N.regla ? "" : `<option value="">No se repite</option>`}${Object.entries(FREC).map(([k, v]) => `<option value="${k}" ${N.fr === k ? "selected" : ""}>${v}</option>`).join("")}</select></label>
   ${N.fr ? `<div class="dos"><label>Hasta (opcional)<input type="date" id="f-e" data-n="e" value="${N.e}"></label>${g ? `<label>Deuda que queda, en €<input id="f-deuda" data-n="deuda" inputmode="decimal" placeholder="Si es un préstamo" value="${esc(N.deuda)}"></label>` : "<span></span>"}</div>${g ? `<p class="nota">Si pones la deuda, la app descuenta cada cuota y deja de repetirlo cuando se acaba.</p>` : ""}` : ""}`}</div>`;
}
function tecla(k){ if(!N || N.x === undefined) return; let x = N.x;
  if(k === "⌫") x = x.slice(0, -1); else if(k === "="){ const c = calcular(x); x = c ? aTexto(c) : ""; }
  else if("+-*/".includes(k)){ if(x) x = x.replace(/[-+*/]$/, "") + k; }
  else if(k === ","){ const u = x.split(/[-+*/]/).pop(); if(!u.includes(",")) x += u ? "," : "0,"; }
  else { const u = x.split(/[-+*/]/).pop(); if(/,\d\d$/.test(u) && !/[*/]/.test(x) || u.replace(",", "").length > 8) return; x = u === "0" ? x.slice(0, -1) + k : x + k; }
  N.x = x.slice(0, 60); const o = $("#imp"); if(o){ o.textContent = N.x.replace(/\*/g, "×").replace(/\//g, "÷").replace(/-/g, "−") || "0"; o.style.fontSize = N.x.length > 12 ? "20px" : ""; o.scrollLeft = 9999; } }
async function guardarMov(){
  const c = calcular(N.x); if(!c || c < 0) return toast("Escribe un importe mayor que cero");
  if(!/^\d{4}-\d\d-\d\d$/.test(N.f)) return toast("Falta la fecha");
  if(!N.cat){ N.paso = 2; return abrir(vMov); }
  const base = { t:N.t, c, cat:N.cat, a:N.a, n:N.n.trim() }, mov = { k:"m", ...base, f:N.f };
  let deuda = 0; if(N.fr && N.t === "g" && N.deuda){ deuda = calcular(N.deuda.replace(/\.(?=\d{3}(\D|$))/g, "")); if(!deuda || deuda < 0) return toast("Revisa la deuda pendiente"); }
  if(N.fr && N.e && N.e < N.f) return toast("La fecha final es anterior a la primera");
  const regla = { k:"r", ...base, s:N.f, fr:N.fr, ...(N.e ? { e:N.e } : {}), ...(deuda ? { deuda } : {}) };
  if(N.regla){
    const soloFuturo = N.fr !== S.f[N.regla].d.fr || N.e !== (S.f[N.regla].d.e || "");
    const r = soloFuturo ? 1 : await preguntar("Este apunte se repite", "¿Qué quieres cambiar?", [["Solo este"], ["Este y los siguientes", "s"], ["Cancelar", "x"]]);
    if(r === 0) poner(N.id, mov); else if(r === 1){ cortarRegla(N.regla, N.f0); poner(nuevoId("r"), regla); } else return;
  } else if(N.id) poner(N.id, mov); else if(N.fr) poner(nuevoId("r"), regla); else poner(nuevoId("m"), mov);
  try{ localStorage.setItem("gastos-cta", JSON.stringify(N.a)); }catch(e){}
  const [a, b] = rango(); if(pref.modo !== "t" && (N.f < a || N.f > b)) toast("Guardado en " + larga(N.f));
  cerrar(); hecho();
}
function cortarRegla(id, f){ // deja la regla hasta el día anterior a f y quita sus apuntes cambiados desde f
  const d = S.f[id].d, prev = cuotas(d, masDias(f, -1));
  if(!prev.length) poner(id, { x:1 }); else poner(id, { ...d, e:masDias(f, -1) });
  for(const k in S.f) if(k.startsWith(id + ":") && k.slice(id.length + 1) >= f && !S.f[k].d.x) poner(k, { x:1 });
}
async function borrarMov(){
  if(N.regla){ const r = await preguntar("Este apunte se repite", "¿Qué quieres borrar?", [["Solo este"], ["Este y los siguientes", "s"], ["Cancelar", "x"]]);
    if(r === 0) poner(N.id, { x:1 }); else if(r === 1) cortarRegla(N.regla, N.f0); else return; }
  else if(await preguntar("¿Borrar este movimiento?", "No se puede deshacer.", [["Borrar"], ["Cancelar", "x"]]) === 0) poner(N.id, { x:1 }); else return;
  cerrar(); hecho(); toast("Borrado");
}
const vTras = () => cab(N.id ? "Editar traspaso" : "Traspaso entre cuentas", "Cancelar", N.id ? `<button data-a="borrar">Borrar</button>` : "") + `<div class="cu">${imp()}<div class="dos"><label>Desde${selCta("a", N.a)}</label><label>Hacia${selCta("b", N.b)}</label></div>
  <div class="dos"><label>Fecha<input type="date" id="f-f" data-n="f" value="${N.f}"></label><label>Nota<input id="f-n" data-n="n" maxlength="200" autocomplete="off" value="${esc(N.n)}"></label></div>${tec()}<button class="b" data-a="guardarT">Guardar traspaso</button></div>`;
function guardarTras(){ const c = calcular(N.x); if(!c || c < 0) return toast("Escribe un importe mayor que cero"); if(N.a === N.b) return toast("Elige dos cuentas distintas"); if(!N.f) return toast("Falta la fecha"); poner(N.id || nuevoId("t"), { k:"t", c, a:N.a, b:N.b, n:N.n.trim(), f:N.f }); cerrar(); hecho(); }

/* ---- resto de pantallas ---- */
const vFiltro = () => cab("Periodo y cuenta") + `<div class="cu"><h3>Periodo</h3><div class="seg">${Object.entries(MODOS).map(([k, v]) => `<button data-a="modo" data-n="${k}" aria-pressed="${pref.modo === k}">${v}</button>`).join("")}</div>
  <label>Ir a una fecha<input type="date" id="f-ir" data-ir="1" value="${V.ref}"></label><h3>Cuenta</h3>${[{ id:"", n:"Todas las cuentas", i:"moneda" }, ...ctas().values()].map(c => `<button class="fila grupo" data-a="cuenta" data-c="${esc(c.id)}">${ico(c.i)}<span class="n">${esc(c.n)}${pref.cuenta === c.id ? " ✓" : ""}</span><span class="m">${c.id ? eur(saldoCuenta(c.id)) : ""}</span></button>`).join("")}</div>`;
const vMenu = () => cab("Menú") + `<div class="cu menu">${ses ? `<h3>${esc(ses.usuario)}</h3><p class="nota">${ses.caducada ? ERR.sesion : estado && estado !== "ok" ? ERR[estado] : pendientes().length ? "Subiendo cambios…" : "Entra con este usuario en el móvil y en el ordenador y verás lo mismo en los dos."}</p>` : `<p>Crea un usuario para ver tus cuentas en el móvil y en el ordenador.</p>`}
  ${!ses || ses.caducada ? `<button class="b" data-a="cuentaU">Entrar o crear usuario</button>` : ""}
  ${[["fijos","repetir","Gastos fijos y préstamos"],["cuentas","tarjeta","Cuentas"],["categorias","etiqueta","Categorías"],["importar","recibo","Importar desde Monefy (CSV)"],["exportar","cal","Descargar mis datos (CSV)"],...(ses && !ses.caducada ? [["sincro","nube","Sincronizar ahora"],["cclave","usuario","Cambiar contraseña"]] : []),...(ses ? [["salir","menos","Cerrar sesión"]] : [])].map(m => `<button class="fila" data-a="${m[0]}">${ico(m[1])}<span class="n">${m[2]}</span></button>`).join("")}
  <h3>Aspecto</h3><div class="seg">${[["","Automático"],["light","Claro"],["dark","Oscuro"]].map(([k, v]) => `<button data-a="tema" data-n="${k}" aria-pressed="${pref.tema === k}">${v}</button>`).join("")}</div></div>`;
function vFijos(){
  const h = hoy(), l = reglas().filter(r => (!r.e || r.e >= h) && (!r.deuda || quedaDeuda(r) > 0)).sort((a, b) => b.c - a.c), prox = r => (cuotas(r, masDias(h, 400)).find(x => x[0] >= h) || [r.s])[0];
  const bloque = (tit, q, uni) => { const x = l.filter(q); return x.length ? `<h3>${tit}</h3>${x.map(r => `<button class="fila grupo" data-a="editar" data-id="${esc(r.id + ":" + prox(r))}" data-fijo="1"><span style="color:${colOk(cat(r.cat).col)};display:flex">${ico(cat(r.cat).i)}</span><span class="n">${esc(r.n || cat(r.cat).n)}<br><small>${r.deuda ? `Quedan ${eur(quedaDeuda(r))} · acaba en ${MES[P(finDeuda(r))[1]].toLowerCase()} de ${P(finDeuda(r))[0]}` : `Próximo: ${corta(prox(r))}`}</small></span><span class="m">${eur(r.c)}</span></button>`).join("")}${uni ? `<div class="tot"><span>Total ${uni}</span><span>${eur(x.reduce((a, r) => a + r.c, 0))}</span></div>` : ""}` : ""; };
  const g = l.filter(r => r.t === "g"), deu = g.reduce((a, r) => a + (r.deuda ? quedaDeuda(r) : 0), 0);
  return cab("Gastos fijos y préstamos", "Atrás", `<button data-a="nfijo">Añadir</button>`) + `<div class="cu">${l.length ? "" : `<p class="vacio">Aquí verás el alquiler, los seguros o las cuotas de un préstamo, con su total al mes y al año.</p><button class="b" data-a="nfijo">Añadir gasto fijo</button>`}
   ${bloque("Gasto mensual", r => r.t === "g" && r.fr === "m", "al mes")}${bloque("Gasto anual", r => r.t === "g" && r.fr === "a", "al año")}${bloque("Otros periodos", r => r.t === "g" && !"ma".includes(r.fr))}
   ${g.length ? `<div class="tot"><span>Todo repartido por meses</span><span>${eur(Math.round(g.reduce((a, r) => a + r.c * ALMES[r.fr], 0)))}</span></div>` : ""}${deu ? `<div class="tot neg"><span>Deuda pendiente</span><span>${eur(deu)}</span></div>` : ""}${bloque("Ingresos fijos", r => r.t === "i")}</div>`;
}
const vCuentas = () => cab("Cuentas", "Atrás", `<button data-a="edcta">Añadir</button>`) + `<div class="cu">${[...ctas().values()].map(c => `<button class="fila grupo" data-a="edcta" data-c="${esc(c.id)}">${ico(c.i)}<span class="n">${esc(c.n)}</span><span class="m">${eur(saldoCuenta(c.id))}</span></button>`).join("")}<div class="tot"><span>Total hoy</span><span>${eur([...ctas().keys()].reduce((a, c) => a + saldoCuenta(c), 0))}</span></div><p class="nota">Toca una cuenta para cambiar su nombre o el dinero que tenía al empezar.</p></div>`;
const vCats = () => cab("Categorías", "Atrás") + `<div class="cu">${[["g","Gastos"],["i","Ingresos"]].map(([t, n]) => `<h3>${n}</h3><div class="cats">${[...cats().values()].filter(c => c.t === t).map(c => `<button data-a="edcat" data-c="${esc(c.id)}" style="color:${colOk(c.col)}">${ico(c.i)}<span>${esc(c.n)}</span></button>`).join("")}<button data-a="edcat" data-t="${t}" style="color:var(--gt)">${ico("mas")}<span>Nueva</span></button></div>`).join("")}</div>`;
let E = null; // categoría o cuenta que se edita
const vCat = () => cab(E.id ? "Editar categoría" : "Nueva categoría", "Cancelar", E.id ? `<button data-a="bcat">Borrar</button>` : "") + `<div class="cu"><label>Nombre<input id="e-n" data-e="n" maxlength="40" value="${esc(E.n)}"></label><label>Color<input type="color" id="e-col" data-e="col" value="${colOk(E.col)}" style="height:44px"></label><div class="cats" style="color:${colOk(E.col)}">${ICCAT.map(i => `<button data-a="eico" data-n="${i}" aria-label="${i}" aria-pressed="${E.i === i}">${ico(i)}</button>`).join("")}</div><button class="b" data-a="gcat">Guardar</button></div>`;
const vCta = () => cab(E.id ? "Editar cuenta" : "Nueva cuenta", "Cancelar", E.id ? `<button data-a="bcta">Borrar</button>` : "") + `<div class="cu"><label>Nombre<input id="e-n" data-e="n" maxlength="40" value="${esc(E.n)}"></label><label>Dinero que tenía al empezar, en €<input id="e-ini" data-e="ini" inputmode="text" value="${esc(E.ini)}"></label><div class="seg">${["tarjeta","billete","banco","hucha"].map(i => `<button data-a="eico" data-n="${i}" aria-label="${i}" aria-pressed="${E.i === i}">${ico(i)}</button>`).join("")}</div><button class="b" data-a="gcta">Guardar</button></div>`;
let U = { modo:"reg", u:"", err:"", va:false };
const vUsuario = () => cab(U.modo === "cam" ? "Cambiar contraseña" : "Tu usuario") + `<form class="cu" id="fu">${U.modo === "cam" ? "" : `<div class="seg"><button type="button" data-a="umodo" data-n="reg" aria-pressed="${U.modo === "reg"}">Crear usuario</button><button type="button" data-a="umodo" data-n="ent" aria-pressed="${U.modo === "ent"}">Entrar</button></div>`}
  <label ${U.modo === "cam" ? "hidden" : ""}>Usuario<input id="u-u" name="username" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" maxlength="30" required value="${esc(U.modo === "cam" ? ses.usuario : U.u)}"></label>
  ${U.modo === "cam" ? `<label>Contraseña actual<input id="u-a" type="password" autocomplete="current-password" maxlength="72" required></label>` : ""}
  <label>Contraseña${U.modo === "cam" ? " nueva" : ""}<input id="u-c" type="password" autocomplete="${U.modo === "ent" ? "current-password" : "new-password"}" maxlength="72" required ${U.modo === "ent" ? "" : 'minlength="8"'}></label>
  ${U.modo === "ent" ? "" : `<label>Repite la contraseña<input id="u-c2" type="password" autocomplete="new-password" maxlength="72" required></label>`}
  <button class="b" ${U.va ? "disabled" : ""}>${U.va ? "Un momento…" : U.modo === "reg" ? "Crear usuario" : U.modo === "ent" ? "Entrar" : "Cambiar"}</button><p class="err" role="alert">${esc(U.err)}</p>
  ${U.modo === "ent" ? "" : `<p class="nota">Usa al menos 8 caracteres y no repitas la de otra web. Apúntala: no hay correo para recuperarla.</p>`}</form>`;
async function enviarUsuario(){
  const u = $("#u-u").value.trim(), c = $("#u-c").value, c2 = $("#u-c2"), a = $("#u-a"); if(U.modo !== "cam") U.u = u;
  if(U.va) return; if(c2 && c2.value !== c) return void ($("#fu .err").textContent = "Las dos contraseñas no coinciden.");
  U.va = true; $("#fu .b").disabled = true; $("#fu .b").textContent = "Un momento…"; let r;
  try{ r = await rpc(U.modo === "reg" ? "gastos_registro" : U.modo === "ent" ? "gastos_entrar" : "gastos_cambiar_clave", U.modo === "cam" ? { p_token:ses.token, p_actual:a.value, p_nueva:c } : { p_usuario:u, p_clave:c }); }catch(e){ r = { error:e.message }; }
  U.va = false;
  if(r.error){ U.err = ERR[r.error] || ERR.servidor; if(pantalla === vUsuario){ $("#fu .err").textContent = U.err; $("#fu .b").disabled = false; $("#fu .b").textContent = "Reintentar"; } return; }
  if(U.modo === "cam"){ guardarSesion({ usuario:r.usuario, token:r.token }); cerrar(); return toast("Contraseña cambiada. Vuelve a entrar en tus otros dispositivos."); }
  const hay = !ses && Object.keys(S.f).length; let traer = hay && U.modo === "reg";
  if(hay && U.modo === "ent") traer = await preguntar("Hay datos sin cuenta en este dispositivo", "¿Los añado a tu usuario?", [["Sí, añadirlos"], ["No, dejarlos aparte", "s"]]) === 0;
  cerrar(); U.err = ""; await entrarCon(r, traer); toast(estado === "ok" ? "Listo. Ya se sincroniza." : ERR[estado] || "");
}
let Q = ""; const plano = s => norm(s);
const vBuscar = () => cab("Buscar") + `<div class="cu"><label>Nota, categoría o importe<input id="q" type="search" autocomplete="off" value="${esc(Q)}"></label><div id="res">${resultados()}</div></div>`;
function resultados(){ const q = plano(Q); if(!q) return ""; const l = movs("0000", masMeses(hoy(), 1)).filter(m => plano((m.n || "") + " " + (m.k === "t" ? "traspaso" : cat(m.cat).n) + " " + aTexto(m.c) + " " + nf.format(m.c / 100)).includes(q)), s = sumas(l); return l.length ? `<p class="nota">${l.length} resultado${l.length > 1 ? "s" : ""} · gastos ${eur(s.g)} · ingresos ${eur(s.i)}</p>` + l.slice(0, 200).map(m => filaMov(m, 1)).join("") : `<p class="vacio">No hay nada con «${esc(Q)}».</p>`; }
const vImportar = () => cab("Importar desde Monefy", "Atrás") + `<div class="cu"><ol><li>En Monefy abre los tres puntos y busca la opción de exportar a un archivo CSV.</li><li>Guarda el archivo en este dispositivo.</li><li>Elígelo aquí.</li></ol><label>Archivo CSV<input type="file" id="csv" accept=".csv,text/csv,text/plain"></label><p class="nota">Puedes importar el mismo archivo dos veces: lo que ya esté no se duplica. Los traspasos y saldos iniciales no se importan.</p></div>`;

/* ---- acciones ---- */
const A = {
  cerrar, menu:() => abrir(vMenu), filtro:() => abrir(vFiltro), vista(){ V.vista = V.vista === "graf" ? "lista" : "graf"; pintar(); }, hoy(){ V.ref = hoy(); pintar(); },
  mover(d){ V.ref = mover(+d.n); pintar(); }, abrir(d){ V.abiertos.has(d.k) ? V.abiertos.delete(d.k) : V.abiertos.add(d.k); pintar(); },
  nuevo:d => nuevo(d.t, d.c), editar:d => editar(d.id), tecla:d => tecla(d.n), paso(d){ N.paso = +d.n; abrir(vMov); }, cat(d){ N.cat = d.c; N.paso = 1; if(N.id) abrir(vMov); else guardarMov(); }, guardar:guardarMov, guardarT:guardarTras, borrar:borrarMov,
  traspaso(){ const k = [...ctas().keys()]; if(k.length < 2) return toast("Necesitas al menos dos cuentas"); const a = ctaDef(); N = { k:"t", x:"", a, b:k.find(x => x !== a), n:"", f:hoy() }; abrir(vTras); },
  resp(d){ const f = resp; resp = null; dlg2.close(); f && f(+d.n); },
  modo(d){ pref.modo = d.n; guardaPref(); cerrar(); pintar(); }, cuenta(d){ pref.cuenta = d.c; guardaPref(); cerrar(); pintar(); }, tema(d){ pref.tema = d.n; guardaPref(); tema(); abrir(vMenu); },
  fijos:() => abrir(vFijos), nfijo(){ nuevo("g"); N.fr = "m"; abrir(vMov); }, cuentas:() => abrir(vCuentas), categorias:() => abrir(vCats), buscar(){ abrir(vBuscar); $("#q").focus(); }, importar:() => abrir(vImportar),
  exportar(){ const u = URL.createObjectURL(new Blob([exportar()], { type:"text/csv" })), a = document.createElement("a"); a.href = u; a.download = "mis-gastos-" + hoy() + ".csv"; a.click(); setTimeout(() => URL.revokeObjectURL(u), 5000); },
  sincro(){ cerrar(); sincronizar().then(() => toast(estado === "ok" ? "Todo sincronizado" : ERR[estado] || "")); },
  cuentaU(){ U = { modo:ses ? "ent" : "reg", u:ses ? ses.usuario : "", err:"" }; abrir(vUsuario); }, cclave(){ U = { modo:"cam", u:"", err:"" }; abrir(vUsuario); }, umodo(d){ U.u = $("#u-u").value; U.modo = d.n; U.err = ""; abrir(vUsuario); },
  async salir(){ if(pendientes().length && !ses.caducada) await sincronizar(); const p = pendientes().length;
    if(await preguntar("¿Cerrar sesión?", p ? `Hay ${p} cambio${p > 1 ? "s" : ""} sin subir y se perderá${p > 1 ? "n" : ""}.` : "Tus datos siguen guardados en tu usuario y se quitan de este dispositivo.", [["Cerrar sesión"], ["Cancelar", "x"]]) === 0){ cerrar(); await salir(); } },
  edcat(d){ const c = d.c && cats().get(d.c); E = c ? { ...c } : { id:"", n:"", i:"puntos", col:"#4a9fd8", t:d.t, vuelve:pantalla === vMov }; abrir(vCat); }, eico(d){ E.i = d.n; abrir(pantalla); },
  gcat(){ const n = E.n.trim(); if(!n) return toast("Ponle un nombre"); const id = E.id || nuevoId("c-"); poner(id, { n, i:E.i, col:E.col, t:E.t }); const v = E.vuelve; hecho(); if(v){ N.cat = id; N.paso = 1; abrir(vMov); } else abrir(vCats); },
  async bcat(){ const n = Object.values(S.f).filter(r => r.d.cat === E.id).length; if(await preguntar("¿Borrar «" + E.n + "»?", n ? `Tiene ${n} movimiento${n > 1 ? "s" : ""}, que pasará${n > 1 ? "n" : ""} a «Sin categoría».` : "No tiene movimientos.", [["Borrar"], ["Cancelar", "x"]]) === 0){ poner(E.id, { x:1 }); hecho(); abrir(vCats); } },
  edcta(d){ const c = d.c && ctas().get(d.c); E = c ? { ...c, ini:aTexto(c.ini) } : { id:"", n:"", i:"tarjeta", ini:"" }; abrir(vCta); },
  gcta(){ const n = E.n.trim(), t = E.ini.trim(), ini = t ? num(t) : 0; if(!n) return toast("Ponle un nombre"); if(ini === null) return toast("Revisa el dinero inicial"); poner(E.id || nuevoId("a-"), { n, i:E.i, ini }); hecho(); abrir(vCuentas); },
  async bcta(){ if(ctas().size < 2) return toast("Tiene que quedar al menos una cuenta"); if(Object.values(S.f).some(r => r.d.a === E.id || r.d.b === E.id)) return toast("Tiene movimientos: bórralos o cámbialos de cuenta antes"); if(await preguntar("¿Borrar «" + E.n + "»?", "No tiene movimientos.", [["Borrar"], ["Cancelar", "x"]]) === 0){ poner(E.id, { x:1 }); hecho(); abrir(vCuentas); } }
};
document.addEventListener("click", e => { const b = e.target.closest("[data-a]"); if(b && A[b.dataset.a]){ if(b.type !== "submit") e.preventDefault(); A[b.dataset.a](b.dataset); } else if(e.target === dlg && !N) cerrar(); });
document.addEventListener("submit", e => { e.preventDefault(); if(e.target.id === "fu") enviarUsuario(); });
document.addEventListener("input", e => { const t = e.target; if(t.dataset.n && N && t.closest("dialog") && t.tagName !== "BUTTON"){ N[t.dataset.n] = t.value; if(t.dataset.r) abrir(vMov); } if(t.dataset.e) E[t.dataset.e] = t.value; if(t.id === "q"){ Q = t.value; $("#res").innerHTML = resultados(); } });
document.addEventListener("change", async e => { const t = e.target; if(t.dataset.ir && t.value){ V.ref = t.value; pintar(); }
  if(t.id === "csv" && t.files[0]){ const b = await t.files[0].arrayBuffer(); let s = new TextDecoder("utf-8").decode(b); if(s.includes("\uFFFD")) s = new TextDecoder("windows-1252").decode(b); const r = importar(s); if(!r) return toast("No reconozco ese archivo: faltan las columnas de fecha e importe"); cerrar(); toast(`${r.nuevos} importados · ${r.repetidos} ya estaban · ${r.omitidos} omitidos`); } });
document.addEventListener("keydown", e => {
  if(e.target.matches && e.target.matches("g[data-a]") && (e.key === "Enter" || e.key === " ")){ e.preventDefault(); return A[e.target.dataset.a](e.target.dataset); }
  if(e.ctrlKey || e.metaKey || e.altKey || dlg2.open || (e.target.matches && e.target.matches("input,select"))) return;
  if(dlg.open && N && N.paso !== 2 && (pantalla === vMov || pantalla === vTras)){ const k = e.key === "." ? "," : e.key === "Backspace" ? "⌫" : e.key; if(/^[0-9,+\-*/=⌫]$/.test(k)){ e.preventDefault(); tecla(k); } else if(k === "Enter" && !(e.target.closest && e.target.closest("[data-a]:not([data-a=tecla])"))){ e.preventDefault(); N.k === "t" ? guardarTras() : guardarMov(); } return; }
  if(!dlg.open){ if(e.key === "-") nuevo("g"); else if(e.key === "+") nuevo("i"); else if(e.key === "ArrowLeft" && pref.modo !== "t") A.mover({ n:-1 }); else if(e.key === "ArrowRight" && pref.modo !== "t") A.mover({ n:1 }); else return; e.preventDefault(); } });
let tx = null; const main = $("#main");
main.addEventListener("touchstart", e => { tx = e.touches.length === 1 ? [e.touches[0].clientX, e.touches[0].clientY] : null; }, { passive:true });
main.addEventListener("touchend", e => { if(!tx || pref.modo === "t") return; const dx = e.changedTouches[0].clientX - tx[0], dy = e.changedTouches[0].clientY - tx[1]; tx = null; if(Math.abs(dx) > 60 && Math.abs(dx) > 2 * Math.abs(dy)) A.mover({ n:dx < 0 ? 1 : -1 }); });

alCambiar = () => { pintar(); if([vFijos, vCuentas, vCats, vMenu].includes(pantalla)) abrir(pantalla); };
let dia = hoy();
const volver = () => { if(document.visibilityState !== "visible") return; if(dia !== hoy()){ if(V.ref === dia) V.ref = hoy(); dia = hoy(); ver++; pintar(); } programar(100); };
document.addEventListener("visibilitychange", () => { if(document.visibilityState === "hidden" && pendientes().length) sincronizar(); else volver(); });
addEventListener("online", volver); addEventListener("focus", volver);
addEventListener("storage", e => { if(e.key === "gastos-sesion"){ ses = leer("gastos-sesion"); cargar(); pintar(); } else if(e.key === clave()){ cargar(); pintar(); } });
setInterval(() => { if(document.visibilityState === "visible") programar(0); }, 20000);
tema(); pintar(); programar(0);
if(navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
if("serviceWorker" in navigator && location.protocol !== "file:") navigator.serviceWorker.register("sw.js").catch(() => {});
