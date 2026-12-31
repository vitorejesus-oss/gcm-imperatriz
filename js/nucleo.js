const M={P:["Português",15],I:["Informática",10],R:["Raciocínio Lógico",7],M:["Imperatriz",8],E:["Específicos",40]};
const $=s=>document.querySelector(s),V=$("#v");
const id=q=>{let h=0;for(const c of (q.g?q[3]+[...q[4]].sort().join("~"):q[3]))h=(h*31+c.charCodeAt(0))|0;return"q"+h};
const vazio=()=>({h:{},sims:[],taf:[],dias:{},ult:[]});let CHAVE="gcm",S=vazio();try{Object.assign(S,JSON.parse(localStorage.getItem(CHAVE)||"{}"))}catch(e){}
const save=()=>{try{localStorage.setItem(CHAVE,JSON.stringify(S))}catch(e){}agenda()};
const mix=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const prio=l=>mix(l).sort((a,b)=>rank(a)-rank(b));
function rank(q){const h=S.h[id(q)];return !h?1:h.last?2:0}
const d=new Date();$("#cd").textContent=`Prova em 04/04/2027 — faltam ${Math.max(0,Math.ceil((new Date(2027,3,4)-d)/864e5))} dias · inscrição 18/01 a 08/03 · ${Q.length+G.length} questões (contando variações)`;
let T=null,timer=null;
const NIVEL=q=>/Assertivas|V\/F/.test(q[2])?3:/Incorreta|Caso|Cálculo|Sequência|Texto|Tirinha/.test(q[2])?2:1;
const item=q=>({q,o:mix(q[4]),a:null});
function pega(){const alvo=Math.round(T.niv);let k=0;T.pool.forEach((q,i)=>{if(Math.abs(NIVEL(q)-alvo)<Math.abs(NIVEL(T.pool[k])-alvo))k=i});return item(T.pool.splice(k,1)[0])}
function start(list,sim,nome,ult,n){clearInterval(timer);T={nome:nome||"Aleatório",ult,l:sim?list.map(item):[],pool:sim?[]:list.slice(),tot:sim?list.length:Math.min(n||list.length,list.length),niv:1,i:0,sim,end:sim?Date.now()+144e5:0,done:false};if(sim)timer=setInterval(tick,1000);else T.l.push(pega());show()}
function tick(){if(!T||!T.sim||T.done)return;const s=Math.max(0,(T.end-Date.now())/1000|0),e=$("#t");if(e)e.textContent=`${s/3600|0}h ${String(s/60%60|0).padStart(2,"0")}m ${String(s%60).padStart(2,"0")}s`;if(!s)finish()}

function el(t,txt,cls){const e=document.createElement(t);if(txt!=null)e.textContent=txt;if(cls)e.className=cls;return e}
function btn(txt,fn,cls){const b=el("button",txt,cls);b.onclick=fn;return b}
function rec(x){const ok=x.a===x.q[4][0],k=id(x.q),h=S.h[k]||{n:0,c:0};h.n++;h.c+=ok;h.last=ok;S.h[k]=h;anota(x,ok);save()}
function show(){V.innerHTML="";const x=T.l[T.i],q=x.q,c=el("div",null,"c"),shown=x.a!=null&&(!T.sim||T.done);
c.append(el("div",`${T.i+1}/${T.tot} · ${M[q[0]][0]} · ${q[1]} · ${q[2]}${T.sim?"":" · Nível "+["fácil","médio","difícil"][NIVEL(q)-1]}`,"m"));
if(T.sim&&!T.done){const t=el("div","","m");t.id="t";c.append(t)}
const ap=apoio(q);if(ap)c.append(ap);
q[3].split(/\s+(?=(?:I|II|III|IV|V)\.\s|\(\s\)\s|Está correto o que)/).forEach(t=>c.append(el("p",t,/^((I|II|III|IV|V)\.|\(\s\))\s/.test(t)?"af":"en")));
x.o.forEach((o,i)=>{const b=btn("ABCDE"[i]+") "+o,()=>{if(T.done||(!T.sim&&x.a!=null))return;x.a=o;T.ask=false;if(!T.sim){rec(x);beep(o===q[4][0]);T.niv=Math.max(1,Math.min(3,T.niv+(o===q[4][0]?.5:-.5)))}show()},"o");
if(x.a===o&&!shown)b.classList.add("sel");if(shown||T.done){if(o===q[4][0])b.classList.add("ok");else if(x.a===o)b.classList.add("no")}c.append(b)});
if(shown||T.done)c.append(el("p",(x.a===q[4][0]?"✔ Certo. ":x.a==null?"Em branco. ":"✘ Errado. ")+q[5]));
if(!T.sim||T.done)c.append(aulas(q[1]));
const r=el("div",null,"r");if(T.i)r.append(btn("Anterior",()=>{T.i--;T.ask=false;show()}));
if(T.i<T.tot-1)r.append(btn("Próxima",()=>{if(T.i+1>=T.l.length)T.l.push(pega());T.i++;T.ask=false;show()},"p"));
if(T.sim&&!T.done)r.append(btn(T.ask?"Toque de novo para entregar":"Entregar",()=>{if(T.ask)finish();else{T.ask=true;show();}}));
if(!T.sim&&T.i===T.tot-1)r.append(btn("Encerrar",()=>go("stats")));
c.append(r);V.append(c);tick();if(x.a!=null&&!T.sim){$("#live").textContent=x.a===q[4][0]?"Certo.":"Errado.";const n=[...r.querySelectorAll("button")].find(b=>b.textContent==="Próxima");if(n)n.focus({preventScroll:true})}}
function finish(){T.done=true;clearInterval(timer);let ok=0,by={};T.l.forEach(x=>{const m=x.q[0];by[m]=by[m]||[0,0];by[m][1]++;if(x.a===x.q[4][0]){ok++;by[m][0]++}if(x.a!=null)rec(x)});
const pts=T.ult?ok:ok*1.25;S.sims.push({d:new Date().toLocaleDateString("pt-BR"),pts,nome:T.nome,ok,tot:T.l.length});save();beep(ok/T.l.length>=(T.ult?.5:.6));V.innerHTML="";const c=el("div",null,"c");
c.append(el("h2",`${pts.toFixed(2).replace(".",",")} pontos (${ok}/${T.l.length})`));
c.append(el("p",T.ult?(ok<35?"Abaixo do mínimo de 50% da prova de 2018.":"Acima do mínimo de 50% da prova de 2018."):pts<60?"ELIMINADO: abaixo de 60 pontos.":pts<80?"Passou do mínimo, mas isso não basta: a chamada é por classificação. Mire 85+.":"Bom resultado. Como o banco repete questões, parte disso pode ser memória."));
Object.keys(by).forEach(m=>c.append(el("div",`${M[m][0]}: ${by[m][0]}/${by[m][1]}`)));
c.append(btn("Corrigir questão por questão",()=>{T.i=0;show()},"p"));V.append(c)}
function montar(f,seed){let z=seed*7919;const rnd=()=>seed?(z=(z*48271)%2147483647)/2147483647:Math.random();let l=[];
for(const k in f){const a=(k==="R"?Q.concat(G):Q).filter(q=>q[0]===k);for(let i=a.length-1;i>0;i--){const j=rnd()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}l=l.concat(a.slice(0,f[k][1]))}return l}
function go(v,m,as){aba=v;ARG=[m,as];fechaMenu();document.querySelectorAll(".baixo button").forEach(b=>b.classList.toggle("at",b.dataset.b===(["materia","assunto"].includes(v)?"quest":v)));document.querySelectorAll("#lado button").forEach(b=>b.classList.toggle("at",v==="assunto"?b.dataset.a===m+"|"+as:b.dataset.v===v));const vivo=T&&T.sim&&!T.done;if(!vivo){clearInterval(timer);T=null}else T.ask=false;V.innerHTML="";const c=el("div",null,"c");V.append(c);
if(v==="priv"||v==="termos")telaDoc(c,v);if(v==="materia")telaMateria(c,m);if(v==="assunto")telaAssunto(c,m,as);if(v==="home")painel(c);if(v==="quest"){cartoes(c);c.append(el("h2","Treino misturado"));
const a=el("select"),b=el("select"),n=el("select");a.add(new Option("Todas as matérias",""));for(const k in M)a.add(new Option(M[k][0],k));
b.add(new Option("Todos os estilos",""));[...new Set(Q.map(q=>q[2]))].sort().forEach(t=>b.add(new Option(t,t)));
[10,20,40,999].forEach(k=>n.add(new Option(k===999?"Todas":k+" questões",k)));
const r=el("div",null,"r");r.append(a,b,n,btn("Começar",()=>{const l=Q.filter(q=>(!a.value||q[0]===a.value)&&(!b.value||q[2]===b.value));if(l.length)start(prio(l),false,0,false,+n.value);else msg.textContent="Nenhuma questão com esse filtro."},"p"));const msg=el("p","","m");c.append(r,msg,el("h2",`Cálculo: ${G.length} variações`),el("p","Modelos de Raciocínio Lógico com números diferentes.","m"),btn("Treinar 20 variações",()=>start(prio(G),false,0,false,20),"p"),btn("Só as novidades de 2026",()=>start(mix(Q.filter(q=>q[1].includes("2026"))),false)))}
if(v==="sim"){if(vivo)c.append(btn("Continuar simulado em andamento",()=>show(),"p"));c.append(el("h2","Simulado no formato da prova"),el("p","80 questões · 4 horas · Português 15, Informática 10, Lógica 7, Imperatriz 8, Específicos 40. Sem correção até entregar. Você pode trocar de aba e voltar (o relógio continua), mas começar um treino ou fechar a página descarta o simulado."),btn(vivo?"Descartar e iniciar outro":"Iniciar simulado",()=>{let l=[];for(const k in M)l=l.concat(mix((k==="R"?Q.concat(G):Q).filter(q=>q[0]===k)).slice(0,M[k][1]));start(comTexto(l,Math.random()*1000|0),true)},"p"))}
if(v==="sim"){const sel=el("select");for(let n=1;n<=100;n++)sel.add(new Option("Simulado "+n+(S.sims.some(x=>x.nome==="Simulado "+n)?" ✔":""),n));
const r=el("div",null,"r");r.append(sel,btn("Fazer este simulado",()=>start(comTexto(montar(M,+sel.value),+sel.value),true,"Simulado "+sel.value),"p"));
c.append(el("h2","100 simulados numerados"),el("p","80 questões cada. As questões se repetem entre eles.","m"),r,
el("h2","Formato da última prova (18/11/2018)"),el("p","70 questões, 4 horas, mínimo de 50%: Português 15, Raciocínio Lógico 5, Informática 10, Específicos 40. Usa questões deste banco, não as originais da FSADU.","m"),
btn("Fazer no formato de 2018",()=>start(montar({P:[0,15],R:[0,5],I:[0,10],E:[0,40]}),true,"Formato 2018",true),"p"))}
if(v==="err"){const l=Q.concat(G).filter(q=>S.h[id(q)]&&!S.h[id(q)].last);c.append(el("h2",`Caderno de erros: ${l.length}`),el("p","A questão só sai daqui quando você acertar."));if(l.length)c.append(btn("Refazer erros",()=>start(mix(l),false),"p"))}
if(v==="stats")gestao(c);if(v==="taf")telaTaf(c);if(v==="conta")conta(c);if(v==="rank")ranking(c)}
