// Pantalla de la práctica guiada de fuerzas. Vive dentro del diálogo de plantear.js (modo 'fz').
// Etapas: por dónde empezar, inercia y un diagrama de sólido libre por eslabón (fuerzas, qué se sabe, ecuación, resultado).
(function(){
const X=window.TMM_FZ,PR=window.TMM_PR;
const ST={k:'Conocida',d:'Solo la dirección',u:'Ni módulo ni dirección'},STM={k:'Conocido',u:'Desconocido'};
const cm=(x,n)=>String(+x.toFixed(n)).replace('.',',');
const show=a=>cm(a,a>=100?1:a>=10?2:3);
const strip=s=>s.replace(/<[^>]+>/g,'');
const sts={};// estado por problema, dura mientras la página está abierta
let key=null;
const shuf=(a,s)=>{a=a.slice();for(let i=a.length-1;i>0;i--){s=(s*16807)%2147483647;const j=s%(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;};
const seed=s=>[...s].reduce((a,c)=>(a*31+c.charCodeAt(0))%2147483646+1,7);
function stages(P){return[...(P.ord?[{k:'ord',t:'Por dónde empezar'}]:[]),...(P.pre?[{k:'pre',t:'Inercia'}]:[]),...P.b.map((b,i)=>({k:'b',i,t:b.n}))];}
function init(k){key=k;if(!sts[k])sts[k]={i:0,s:{},help:0,done:false};return sts[k];}
const cur=()=>sts[key];
const SG=()=>{const S=cur();return S.s[S.i]=S.s[S.i]||{sel:[],tb:{},v:{},sn:{},n1:0,n2:0,nq:{}};};

function near(v,q){const t=q.tol||.02;return[q.a,...(q.alt||[])].some(a=>a===0?Math.abs(v)<.05:Math.abs(v-a)<=t*a);}
function qHTML(q,j,S,id){const r=S.r&&S.r[j],n=S.nq[j]||0,free=PR.prof()||n>=2;
 return`<div class="fzq"><p style="margin:0 0 6px">${q.q}</p><div class="fzn"><input type="text" inputmode="decimal" autocomplete="off" data-fz="n" data-j="${j}" aria-label="${strip(q.q)}" value="${PR.esc(S.v[j]??'')}"${r&&r.ok?' disabled':''}><span>${q.u}</span>${q.sen?`<select data-fz="sen" data-j="${j}" aria-label="Sentido"${r&&r.ok?' disabled':''}><option value="">Sentido…</option>${q.sen.map((s,i)=>`<option value="${i}"${S.sn[j]===i?' selected':''}>${s}</option>`).join('')}</select>`:''}</div>${r?`<p class="fb ${r.ok?'ok':'ko'}">${r.m}</p>`:''}${r&&!r.ok?`<button class="b" type="button" data-fz="ver" data-j="${j}"${free?'':' disabled'}>${free?'Ver este resultado':'Ver este resultado (tras 2 intentos)'}</button>`:''}</div>`;}
function qs(list,S){const all=list.every((q,j)=>S.r&&S.r[j]&&S.r[j].ok);return list.map((q,j)=>qHTML(q,j,S)).join('')+(all?'':`<div class="btns" style="margin-top:8px"><button class="b p" type="button" data-fz="cq">Comprobar</button></div><p class="plnote">Calcúlalo en papel y escribe el número en positivo. Se admite un 2 % de diferencia.</p>`);}
function choice(c,S,f){const a=S[f];return`<div class="fzo">${c.o.map((o,i)=>`<button class="b${a===i?(i===c.a?' fok':' fko'):''}" type="button" data-fz="ch" data-f="${f}" data-j="${i}"${a===c.a?' disabled':''}>${o}</button>`).join('')}</div>${a==null?'':a===c.a?`<p class="fb ok">${c.e}</p>`:`<p class="fb ko">${c.w[a]} Prueba otra vez.</p>`}`;}

/* ---- dibujo del sólido con sus fuerzas ---- */
function dsl(b){if(!b.pts)return'';const P=b.pts,ks=Object.keys(P),xs=ks.map(k=>P[k][0]),ys=ks.map(k=>P[k][1]);
 let x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);
 if(b.circ){const c=P[b.circ[0]],r=b.circ[1];x0=Math.min(x0,c[0]-r);x1=Math.max(x1,c[0]+r);y0=Math.min(y0,c[1]-r);y1=Math.max(y1,c[1]+r);}
 if(b.arc){x1=Math.max(x1,(P[b.arc[0]][1]-P[b.arc[1]][1])/2);}
 const W=520,H=360,sc=Math.min(250/Math.max(x1-x0,1e-9),150/Math.max(y1-y0,1e-9),1e9),s=b.box?1:sc,cx=W/2-s*(x0+x1)/2,cy=H/2+s*(y0+y1)/2,T=k=>[cx+s*P[k][0],cy-s*P[k][1]];
 let g='';
 if(b.circ){const c=T(b.circ[0]);g+=`<circle cx="${c[0]}" cy="${c[1]}" r="${s*b.circ[1]}" fill="var(--l3)" fill-opacity=".1" stroke="var(--l3)" stroke-width="2"/>`;}
 if(b.box){const c=T(b.box);g+=`<rect x="${c[0]-34}" y="${c[1]-26}" width="68" height="52" rx="4" fill="var(--l3)" fill-opacity=".15" stroke="var(--l3)" stroke-width="2"/>`;}
 if(b.arc){const a=T(b.arc[0]),c=T(b.arc[1]),r=Math.abs(a[1]-c[1])/2;g+=`<path d="M${a} A${r} ${r} 0 0 1 ${c}" fill="none" stroke="var(--l3)" stroke-width="7" stroke-linecap="round"/>`;}
 (b.ln||[]).forEach(([i,j])=>{const a=T(i),c=T(j);g+=`<line x1="${a[0]}" y1="${a[1]}" x2="${c[0]}" y2="${c[1]}" stroke="var(--l3)" stroke-width="7" stroke-linecap="round" opacity=".55"/>`;});
 const ex=[[cx-s*(x1-x0)/2-34,cy-s*(y1-y0)/2-26],[cx+s*(x1-x0)/2+34,cy+s*(y1-y0)/2+26]],mx=Math.max(...b.f.map(f=>Math.hypot(...f.v)),1e-9),used=[];
 const COL={k:'var(--l4)',d:'var(--l2)',u:'var(--l5)'};
 ks.forEach(k=>{const a=T(k);g+=`<circle cx="${a[0]}" cy="${a[1]}" r="4.5" fill="var(--panel)" stroke="var(--ink)" stroke-width="2"/><text x="${a[0]-9}" y="${a[1]+17}" font-size="14" text-anchor="end" fill="var(--mute)">${k==='Q'?'':k}</text>`;});
 b.f.forEach(f=>{const l=Math.hypot(...f.v);if(l<1e-6)return;const a=T(f.at),u=[f.v[0]/l,-f.v[1]/l],L=38+62*Math.sqrt(l/mx);let o=0;
  while(used.some(q=>q.at===f.at&&q.o===o&&Math.abs(q.u[0]*u[0]+q.u[1]*u[1])>.97))o++;used.push({at:f.at,u,o});
  const off=o?(o%2?1:-1)*Math.ceil(o/2)*15:0;let sx=a[0]-u[1]*off*(u[1]<0||u[1]===0&&u[0]<0?-1:1),sy=a[1]+u[0]*off*(u[1]<0||u[1]===0&&u[0]<0?-1:1),into=(b.ln||[]).some(l=>{const o2=l[0]===f.at?l[1]:l[1]===f.at?l[0]:null;if(!o2)return false;const q=T(o2),dx=q[0]-a[0],dy=q[1]-a[1];return(dx*u[0]+dy*u[1])/Math.hypot(dx,dy)>.96;});
  // si la fuerza apunta hacia dentro de la barra se dibuja empujando desde fuera
  if(into){sx-=u[0]*(L+7);sy-=u[1]*(L+7);}
  const e=[sx+u[0]*L,sy+u[1]*L],lp=into?[sx-u[0]*17,sy-u[1]*15+5]:[e[0]+u[0]*17,e[1]+u[1]*15+5];ex.push([sx,sy],e,[lp[0]-24,lp[1]-16],[lp[0]+24,lp[1]+8]);const bb=[e[0]-u[0]*11,e[1]-u[1]*11],c=COL[f.st];
  g+=`<line x1="${sx}" y1="${sy}" x2="${bb[0]}" y2="${bb[1]}" stroke="${c}" stroke-width="3"${f.st==='k'?'':' stroke-dasharray="7 4"'}/><path d="M${e} L${bb[0]-u[1]*5.5} ${bb[1]+u[0]*5.5} L${bb[0]+u[1]*5.5} ${bb[1]-u[0]*5.5} Z" fill="${c}"/><text x="${lp[0]+(Math.abs(u[0])<.3&&off?Math.sign(sx-a[0])*10:0)}" y="${lp[1]}" text-anchor="middle" font-size="15" font-weight="700" fill="${c}" paint-order="stroke" stroke="var(--bg)" stroke-width="4">${strip(f.t)}</text>`;});
 const nm=(b.m||[]).length;let X0=Math.min(...ex.map(p=>p[0]),...ks.map(k=>T(k)[0]-34)),X1=Math.max(...ex.map(p=>p[0])),Y0=Math.min(...ex.map(p=>p[1])),Y1=Math.max(...ex.map(p=>p[1]));if(nm)Y0-=62;{const w=X1-X0;if(w<420){X0-=(420-w)/2;X1=X0+420;}}
 (b.m||[]).forEach((m,i)=>{const x=X0+30+i*70,y=Y0+4,p=m.M>0,c=COL[m.st];g+=`<g transform="translate(${x} ${y})${p?'':' scale(-1 1)'}"><path d="M15 9 A17 17 0 1 0 -14 9" fill="none" stroke="${c}" stroke-width="3"/><path d="M-19 14 l1 -13 l11 6 z" fill="${c}"/></g><text x="${x}" y="${y+34}" text-anchor="middle" font-size="15" font-weight="700" fill="${c}">${strip(m.t)}</text>`;});
 return`<svg viewBox="${X0-8} ${Y0-20} ${X1-X0+16} ${Y1-Y0+32}" class="fzd" role="img" aria-label="Diagrama de sólido libre: ${strip(b.n)}">${g}</svg><p class="plnote" style="margin-top:4px"><b style="color:var(--l4)">Verde</b>: conocida. <b style="color:var(--l2)">Naranja</b>: solo la dirección. <b style="color:var(--l5)">Morado</b>: sin conocer. Las flechas ya llevan el sentido que sale al resolver; sus largos son orientativos.</p>`;}

function items(P,b){const L=[...b.f.map(f=>({id:f.id,t:f.t,ok:1})),...(b.m||[]).map(m=>({id:m.id,t:m.t,ok:1})),...(b.op||[]).map((o,i)=>({id:'op'+i,t:o[0],op:o[1]})),...b.x.map((x,i)=>({id:'x'+i,t:x[0],w:x[1]}))];return shuf(L,seed(key+b.n));}
function bodyHTML(P,b,S){let h='';if(b.f.length){const L=items(P,b),open=S.a;
  h+=`<h3>a) ¿Qué fuerzas y pares actúan sobre este sólido?</h3><p class="plnote">F<sub>32</sub> es la fuerza que hace el 3 sobre el 2. Dibuja el diagrama en papel y marca aquí las que has puesto.</p><div class="chips">${L.map(x=>`<button type="button" data-fz="sel" data-id="${x.id}" aria-pressed="${S.sel.includes(x.id)}"${open?' disabled':''}>${x.t}</button>`).join('')}</div>${open?'':`<div class="btns"><button class="b p" type="button" data-fz="ca">Comprobar diagrama</button>${S.n1?`<button class="b" type="button" data-fz="sa"${S.n1>=2||PR.prof()?'':' disabled'}>${S.n1>=2||PR.prof()?'Ver las fuerzas':'Ver las fuerzas (tras 2 intentos)'}</button>`:''}</div>`}<div>${S.fa||''}</div>`;
  if(!S.a)return h;
  const T=[...b.f,...(b.m||[]).map(m=>({...m,par:1}))];
  h+=`<h3>b) ¿Qué sabes de cada una?</h3><div class="tw"><table class="plt"><thead><tr><th></th><th>Módulo</th><th>Dirección</th><th></th></tr></thead><tbody>${T.map(f=>{const r=S.tb[f.id]||{};return`<tr><td>${f.t}</td><td><select data-fz="t" data-id="${f.id}" data-c="s" aria-label="Qué se sabe de ${strip(f.t)}"${S.b?' disabled':''}><option value="">elige</option>${Object.entries(f.par?STM:ST).map(([k,v])=>`<option value="${k}"${r.s===k?' selected':''}>${v}</option>`).join('')}</select></td><td>${f.par?'<span class="plnote">par</span>':r.s==='u'?'<span class="plnote">—</span>':`<select data-fz="t" data-id="${f.id}" data-c="d" aria-label="Dirección de ${strip(f.t)}"${S.b?' disabled':''}><option value="">elige</option>${P.dirs.map(x=>`<option${r.d===x?' selected':''}>${x}</option>`).join('')}</select>`}</td><td>${r.ok===true?'<span class="ok">✓</span>':r.ok===false?'<span class="ko">✗</span>':''}</td></tr>`;}).join('')}</tbody></table></div>${S.b?'':`<div class="btns" style="margin-top:8px"><button class="b p" type="button" data-fz="cb">Comprobar tabla</button>${S.n2?`<button class="b" type="button" data-fz="sb"${S.n2>=2||PR.prof()?'':' disabled'}>${S.n2>=2||PR.prof()?'Ver la tabla resuelta':'Ver la tabla (tras 2 intentos)'}</button>`:''}</div>`}<div>${S.fb||''}</div>`;
  if(!S.b)return h;
  const u=T.filter(f=>f.st!=='k'),nu=u.reduce((a,f)=>a+(f.par||f.st==='d'?1:2),0);
  h+=dsl(b)+(P.graf?'':`<p class="fb"><b>Incógnitas: ${nu}</b> (${u.map(f=>f.t+(f.par||f.st==='d'?'':', dos componentes')).join('; ')}).</p>`);
  if(b.eq){h+=`<h3>c) ${b.eq.q}</h3>`+choice(b.eq,S,'eq');if(S.eq!==b.eq.a)return h;}}
 if(b.q)h+=`<h3>${b.f.length?(b.eq?'d':'c')+') ':''}Resuelve en papel</h3>`+qs(b.q,S);
 return h;}
function ok(P,sg,S){if(!S)return false;if(sg.k==='ord')return S.or===P.ord.a;const all=q=>!q||q.every((_,j)=>S.r&&S.r[j]&&S.r[j].ok);if(sg.k==='pre')return all(P.pre.q);const b=P.b[sg.i];return(!b.f.length||S.b)&&(!b.eq||S.eq===b.eq.a)&&all(b.q);}
function html(k){const S=init(k),P=X[k],G=stages(P),sg=G[S.i],s=SG();
 let h=`${P.nota?`<p class="plnote">${P.nota}</p>`:''}<div class="pltabs">${G.map((g,i)=>`<button type="button" data-fz="tab" data-j="${i}" aria-pressed="${i===S.i}" class="${ok(P,g,S.s[i])?'done':''}">${i+1}. ${g.t}</button>`).join('')}</div>`;
 if(sg.k==='ord')h+=`<h3>${P.ord.q}</h3>`+choice(P.ord,s,'or');
 else if(sg.k==='pre')h+=`<p>${P.pre.t}</p>`+qs(P.pre.q,s);
 else h+=bodyHTML(P,P.b[sg.i],s);
 if(ok(P,sg,s)){const nx=G.findIndex((g,i)=>!ok(P,g,S.s[i]));
  if(nx<0){if(!S.done){S.done=true;PR.problem(k,S.help?'ayuda':'solo');}
   h+=`<div class="exp" style="margin-top:14px"><b>Problema terminado${S.help?`, con ayuda en ${S.help} paso${S.help>1?'s':''}. Volverá a salir en unos días.`:' sin ayuda.'}</b></div><div class="btns" style="margin-top:8px"><button class="b" type="button" data-pl="mode" data-m="sol">Comparar con la solución del examen</button><button class="b" type="button" data-fz="again">Hacerlo otra vez</button></div>`;}
  else h+=`<div class="btns" style="margin-top:14px"><button class="b p" type="button" data-fz="tab" data-j="${nx}">Siguiente: ${G[nx].t}</button></div>`;}
 return h;}

function checkQ(list,s){s.r=s.r||{};list.forEach((q,j)=>{if(s.r[j]&&s.r[j].ok)return;const raw=String(s.v[j]??'').trim();if(!raw){delete s.r[j];return;}const v=PR.num(raw);let m='',o=false;
  if(isNaN(v))m='No puedo leer ese número. Escríbelo sin unidades, por ejemplo 452,5.';
  else{s.nq[j]=(s.nq[j]||0)+1;if(near(v,q)){if(q.sen&&s.sn[j]==null){m='El módulo está bien. Falta elegir el sentido.';s.nq[j]--;}else if(q.sen&&s.sn[j]!==q.sa)m='El módulo está bien, el sentido no.';else{o=true;m=`Correcto${q.a?`: ${show(q.a)} ${q.u}`:', es nulo'}. ${q.e}`;}}
   else{const t=(q.tol||.02)/1.5,e=(q.er||[]).find(e=>Math.abs(v-e[0])<=t*e[0]);m=e?e[1]:q.a&&[10,100,1000].some(f=>near(v*f,q)||near(v/f,q))?'Los números son los buenos, pero hay un factor 10, 100 o 1000: revisa las unidades.':'No sale. Repasa signos y brazos en el papel antes de volver a probar.';}}
  s.r[j]={ok:o,m};});}
function click(b){const a=b.dataset.fz,S=cur(),P=X[key],G=stages(P),s=SG(),sg=G[S.i],B=sg.k==='b'?P.b[sg.i]:null,j=+b.dataset.j;
 if(a==='tab'){S.i=j;return true;}
 if(a==='again'){sts[key]=null;init(key);return true;}
 if(a==='ch'){const f=b.dataset.f,c=f==='or'?P.ord:B.eq;s[f]=j;return true;}
 if(a==='sel'){const id=b.dataset.id;s.sel=s.sel.includes(id)?s.sel.filter(x=>x!==id):[...s.sel,id];s.fa='';return true;}
 if(a==='ca'||a==='sa'){const need=[...B.f,...(B.m||[])].map(x=>x.id),L=items(P,B);if(a==='sa'){S.help++;s.sel=[...need];s.a=true;s.fa='<p class="fb">Estas son las que actúan. Fíjate en cuáles te faltaban.</p>';return true;}
  if(!s.sel.length){s.fa='<p class="fb ko">Marca primero las fuerzas que has dibujado.</p>';return true;}
  const bad=L.filter(x=>x.w&&s.sel.includes(x.id)),miss=need.filter(x=>!s.sel.includes(x)),op=L.filter(x=>x.op&&s.sel.includes(x.id)).map(x=>`<p class="exp">${x.t}: ${x.op}</p>`).join('');
  if(!bad.length&&!miss.length){s.a=true;s.fa='<p class="fb ok">Diagrama completo.</p>'+op;return true;}
  s.n1++;const mf=miss.some(i=>B.f.some(f=>f.id===i)),mm=miss.some(i=>(B.m||[]).some(m=>m.id===i));
  s.fa=`<p class="fb ko">Todavía no.${miss.length?` Falta${miss.length>1?'n':''} ${miss.length}: repasa ${[mf?'cada punto donde el sólido toca a otro, el peso y la inercia':'',mm?'los pares':''].filter(Boolean).join(' y también ')}.`:''}</p>`+bad.map(x=>`<p class="exp"><b>${x.t}</b> sobra. ${x.w}</p>`).join('')+op;return true;}
 if(a==='cb'||a==='sb'){const T=[...B.f,...(B.m||[]).map(m=>({...m,par:1}))];if(a==='sb'){S.help++;T.forEach(f=>s.tb[f.id]={s:f.st,d:f.dir,ok:true});}
  else if(T.some(f=>{const r=s.tb[f.id]||{};return!r.s||(!f.par&&r.s!=='u'&&!r.d);})){s.fb='<p class="fb ko">Rellena todas las filas antes de comprobar.</p>';return true;}
  let all=true;const tips=[];T.forEach(f=>{const r=s.tb[f.id],o1=r.s===f.st,o2=f.par||f.st==='u'||r.d===f.dir;r.ok=o1&&o2;if(!r.ok){all=false;tips.push(`<p class="exp"><b>${f.t}</b>: ${!o1?(f.par?'piensa si es un dato o lo que buscas.':f.st==='k'?'esta ya la puedes conocer entera.':f.st==='d'?'sabes algo de ella, pero no todo.':'con lo que hay hasta ahora no se sabe nada de ella.'):'revisa la dirección. ¿Qué tipo de unión hay ahí?'}</p>`);}});
  if(all){s.b=true;s.fb=(a==='sb'?'<p class="fb">Tabla resuelta. Léela y compárala con la tuya.</p>':'<p class="fb ok">Todo correcto.</p>')+T.map(f=>`<p class="exp"><b>${f.t}</b>: ${f.w}</p>`).join('');}
  else{s.n2++;s.fb='<p class="fb ko">Revisa las filas con ✗.</p>'+tips.join('');}return true;}
 const list=sg.k==='pre'?P.pre.q:B&&B.q;
 if(a==='cq'){if(!list.some((q,i)=>String(s.v[i]??'').trim()))s.r={0:{ok:false,m:'Escribe antes tu resultado.'}};else checkQ(list,s);return true;}
 if(a==='ver'){const q=list[j];S.help++;s.v[j]=show(q.a);if(q.sen)s.sn[j]=q.sa;s.r[j]={ok:true,m:`Resultado: ${show(q.a)} ${q.u}${q.sen?', '+q.sen[q.sa].toLowerCase():''}. ${q.e}`};return true;}
 return false;}
// devuelve true si hay que redibujar
function change(e){const s=SG(),a=e.dataset.fz;if(a==='n'){s.v[+e.dataset.j]=e.value;return false;}if(a==='sen'){s.sn[+e.dataset.j]=e.value===''?null:+e.value;return false;}
 if(a==='t'){const r=s.tb[e.dataset.id]=s.tb[e.dataset.id]||{};r[e.dataset.c]=e.value;delete r.ok;return e.dataset.c==='s';}return false;}
window.TMM_FZUI={html,click,change,has:k=>!!X[k]};
})();
