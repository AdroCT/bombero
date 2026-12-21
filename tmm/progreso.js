// Progreso compartido por todas las páginas (localStorage, solo en este dispositivo) y repaso espaciado.
// Regla de repaso: lo fallado vuelve a los 2 días (3 si se acertó con dudas o con ayuda) y otra vez a la semana.
// Sale de la cola tras dos aciertos en días distintos, contados solo cuando ya tocaba repasarlo.
(function(){
const KEY='tmm-prog-v1',DAY=864e5;
const read=k=>{try{return JSON.parse(localStorage.getItem(k))||{};}catch(e){return{};}};
let d=read(KEY);
['p','bas','dib'].forEach(k=>{if(!d[k]||typeof d[k]!=='object')d[k]={};});
['err','sims'].forEach(k=>{if(!Array.isArray(d[k]))d[k]=[];});
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(d));}catch(e){}};
const day=(t=Date.now())=>{const x=new Date(t);return`${x.getFullYear()}-${String(x.getMonth()+1).padStart(2,'0')}-${String(x.getDate()).padStart(2,'0')}`;};
const inDays=n=>{const x=new Date();x.setHours(0,0,0,0);x.setDate(x.getDate()+n);return x.getTime();};
function sched(r,ok,doubt){const now=Date.now(),t=day();r.t=now;
 if(!ok||doubt){r.q=1;r.s=0;r.due=inDays(ok?3:2);}
 else if(r.q&&now>=(r.due||0)&&r.sd!==t){r.s=(r.s||0)+1;r.sd=t;if(r.s>=2){r.q=0;r.due=0;}else r.due=inDays(7);}
 return r;}
const due=r=>!!(r&&r.q&&Date.now()>=(r.due||0));
// lv: 'solo' (bien y sin ayuda), 'ayuda' (bien con ayuda), 'mal' (con fallos o sin terminar)
function problem(k,lv){const r=d.p[k]=d.p[k]||{};sched(r,lv!=='mal',lv==='ayuda');r.lv=lv;r.n=(r.n||0)+1;if(lv==='solo')r.solo=1;save();return r;}
window.TMM_PR={d,save,day,sched,due,problem,read,
 get:k=>d.p[k],prof:()=>!!d.prof,
 touch(k,o){d.p[k]=Object.assign(d.p[k]||{},o);save();},
 error(k,kind,txt){d.err.unshift({k,kind,txt:String(txt||'').slice(0,240),t:Date.now()});d.err=d.err.slice(0,200);save();},
 label:r=>!r||!r.lv?'':due(r)?'Toca repasar':r.lv==='solo'?'Resuelto solo':r.lv==='ayuda'?'Resuelto con ayuda':'Con fallos',
 esc:s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),
 // número escrito por el alumno: coma o punto, signo opcional
 num(s){s=String(s??'').trim().replace(/[\u2212\u2013]/g,'-').replace(',','.');return/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(s)?Math.abs(+s):NaN;},
 reset(){Object.keys(d).forEach(k=>delete d[k]);Object.assign(d,{p:{},bas:{},dib:{},err:[],sims:[]});save();}};
})();
