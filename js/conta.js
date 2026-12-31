/* Conta e ranking (Firebase: senha fica no Google, nunca neste site) */
let FB=null,U=null,sy=0,pronto=false,aba="home";
const carregaJs=u=>new Promise((ok,no)=>{const s=document.createElement("script");s.src=u;s.onload=ok;s.onerror=no;document.head.append(s)});
async function ligar(){if(!window.FIREBASE_CONFIG)return;try{if(!window.firebase)for(const p of["app","auth","firestore"])await carregaJs(`https://www.gstatic.com/firebasejs/13.5.1/firebase-${p}-compat.js`);
firebase.initializeApp(window.FIREBASE_CONFIG);FB={auth:firebase.auth(),db:firebase.firestore()};FB.auth.onAuthStateChanged(entrar)}catch(e){FB=null}quem()}
function quem(){$("#eu").textContent=U?"👤 "+(U.displayName||"Conta"):"👤 Entrar"}
function ler(k){const o=vazio();try{Object.assign(o,JSON.parse(localStorage.getItem(k)||"{}"))}catch(e){}return o}
function junta(a,b){const r=Object.assign(vazio(),a);r.h=Object.assign({},a.h);for(const k in b.h||{})if(!r.h[k]||b.h[k].n>r.h[k].n)r.h[k]=b.h[k];
for(const f of["sims","taf"]){const m=new Map();[...(a[f]||[]),...(b[f]||[])].forEach(x=>m.set(JSON.stringify(x),x));r[f]=[...m.values()]}r.sexo=a.sexo||b.sexo;r.meta=a.meta||b.meta;r.dias=juntaDias(a.dias,b.dias);{const u=new Map([...(a.ult||[]),...(b.ult||[])].map(x=>[x[0]+x[2],x]));r.ult=[...u.values()].sort((x,y)=>y[0]-x[0]).slice(0,60)}r.rank=a.rank!==undefined?a.rank:b.rank;return r}
async function entrar(u){if(!u&&!U){quem();return}const mudou=!u||!U||U.uid!==u.uid;clearTimeout(sy);sy=0;pronto=false;U=u;if(mudou){T=null;clearInterval(timer)}
if(!u){CHAVE="gcm";S=ler(CHAVE);quem();go("conta");return}
CHAVE="gcm_"+u.uid;S=ler(CHAVE);quem();const tela=()=>{if(!T)go(aba,...ARG)};tela();
try{const d=await FB.db.collection("users").doc(u.uid).get();if(U!==u)return;if(d.exists)S=junta(S,JSON.parse(d.data().data));pronto=true;save();tela()}catch(e){aviso("Não consegui ler seus dados da nuvem. O treino fica salvo só neste aparelho até a próxima entrada.")}}
function aviso(t){const m=$("#av");if(m)m.textContent=t}
function resumo(){const v=Object.values(S.h),s=(S.sims||[]).filter(x=>x.tot===80);return{dominadas:v.filter(h=>h.last).length,vistas:v.length,respostas:v.reduce((a,h)=>a+h.n,0),acertos:v.reduce((a,h)=>a+h.c,0),melhor:s.length?Math.max(...s.map(x=>+x.pts)):0}}
async function enviar(){clearTimeout(sy);sy=0;if(!U||!pronto)return;const uid=U.uid;try{await FB.db.collection("users").doc(uid).set({data:JSON.stringify(S),upd:Date.now()});
const r=FB.db.collection("ranking").doc(uid);if(S.rank)await r.set({nome:String(U.displayName||"Candidato").slice(0,30),...resumo(),upd:Date.now()});else await r.delete()}catch(e){aviso("Falha ao sincronizar com a nuvem.")}}
function agenda(){if(U&&pronto&&!sy)sy=setTimeout(enviar,15000)}
addEventListener("visibilitychange",()=>{if(document.hidden&&sy)enviar()});
const ERR={"auth/email-already-in-use":"Este e-mail já tem conta. Use Entrar.","auth/invalid-email":"E-mail inválido.","auth/weak-password":"Senha fraca: use 6 caracteres ou mais.","auth/invalid-credential":"E-mail ou senha incorretos.","auth/wrong-password":"E-mail ou senha incorretos.","auth/user-not-found":"E-mail ou senha incorretos.","auth/too-many-requests":"Muitas tentativas. Espere um pouco.","auth/requires-recent-login":"Saia, entre de novo e repita a exclusão."};
const erro=e=>aviso(ERR[e&&e.code]||"Não deu certo. Confira a conexão e tente de novo.");
function campo(c,rot,tipo,ac){const l=el("label",rot,"lb"),i=el("input");i.type=tipo;i.autocomplete=ac;l.append(i);c.append(l);return i}
function conta(c){const av=el("p","","m");av.id="av";av.setAttribute("role","status");
if(!FB){c.append(el("h2","Conta e ranking"),el("p",window.FIREBASE_CONFIG?"Não consegui carregar o serviço de login. Confira a internet e recarregue.":"Login e ranking ainda não foram ligados nesta cópia do site. O treino, a gestão e o TAF funcionam normalmente e ficam salvos neste aparelho."),el("p","Para o dono do site: siga o arquivo LEIA-ME (criar o projeto no Firebase, colar a configuração e publicar).","m"));return}
if(!U){c.append(el("h2","Entrar ou criar conta"));const nome=campo(c,"Apelido (só para criar conta; aparece no ranking)","text","nickname"),em=campo(c,"E-mail","email","email"),se=campo(c,"Senha","password","current-password");nome.maxLength=30;
const lc=el("label",null,"ck"),ac=el("input");ac.type="checkbox";lc.append(ac," Tenho 18 anos ou mais e aceito os Termos e a Política de privacidade (para criar conta)");c.append(lc);const lk=el("div",null,"r");lk.append(btn("Ler os Termos",()=>go("termos"),"mini"),btn("Ler a Privacidade",()=>go("priv"),"mini"));c.append(lk);
const r=el("div",null,"r");r.append(btn("Entrar",()=>FB.auth.signInWithEmailAndPassword(em.value.trim(),se.value).catch(erro),"p"),
btn("Criar conta",async()=>{if(!nome.value.trim())return aviso("Escolha um apelido.");if(!ac.checked)return aviso("Para criar a conta, marque que aceita os Termos e a Privacidade.");try{const x=await FB.auth.createUserWithEmailAndPassword(em.value.trim(),se.value);await x.user.updateProfile({displayName:nome.value.trim().slice(0,30)});quem();go("conta")}catch(e){erro(e)}}),
btn("Esqueci a senha",()=>FB.auth.sendPasswordResetEmail(em.value.trim()).then(()=>aviso("Se o e-mail tiver conta, o link foi enviado.")).catch(erro)));
c.append(r,av,el("p","Guardamos seu e-mail (no Firebase), seu apelido e seu progresso, incluindo os registros do TAF. No ranking aparecem só o apelido e os números de estudo.","m"));return}
c.append(el("h2",U.displayName||"Sua conta"),el("p",U.email||"","m"));
const l=el("label",null,"ck"),k=el("input");k.type="checkbox";k.checked=!!S.rank;k.onchange=async()=>{S.rank=k.checked;save();await enviar();go("conta")};l.append(k," Aparecer no ranking com meu apelido");c.append(l);
const anon=ler("gcm");if(Object.keys(anon.h).length)c.append(btn("Importar progresso feito sem conta neste aparelho",()=>{S=junta(S,anon);save();aviso("Progresso importado.")}));
c.append(btn("Sair",async()=>{await enviar();FB.auth.signOut()}),btn("Apagar minha conta",async e=>{const b=e.target;if(!b.dataset.ok){b.dataset.ok=1;b.textContent="Toque de novo para apagar tudo";return}
try{pronto=false;clearTimeout(sy);const uid=U.uid;await FB.db.collection("ranking").doc(uid).delete();await FB.db.collection("users").doc(uid).delete();await U.delete();try{localStorage.removeItem("gcm_"+uid)}catch(x){}}catch(x){pronto=true;if(x&&x.code==="auth/requires-recent-login")aviso("Por segurança, toque em Sair, entre de novo e apague a conta.");else erro(x)}}),av)}
async function ranking(c){c.append(el("h2","Ranking"),el("p","Ordenado por questões dominadas (último resultado certo). Os números são enviados pelo aparelho de cada um: é motivação, não é prova.","m"));
if(!FB||!U){c.append(el("p",FB?"Entre na sua conta para ver o ranking.":"O ranking só funciona na versão do site com login ligado."),btn("Ir para a conta",()=>go("conta"),"p"));return}
const box=el("div",null,"tb");box.append(el("p","Carregando…"));c.append(box);try{await enviar();const q=await FB.db.collection("ranking").orderBy("dominadas","desc").limit(50).get();box.innerHTML="";if(q.empty){box.append(el("p","Ninguém no ranking ainda. Ative na aba Conta."));return}
const t=el("table");t.innerHTML="<tr><th>#</th><th>Apelido</th><th>Dom.</th><th>Acerto</th><th>Simulado</th></tr>";let p=0;q.forEach(d=>{const x=d.data(),tr=t.insertRow();if(d.id===U.uid)tr.className="eu";[++p,x.nome,x.dominadas,x.respostas?Math.round(100*x.acertos/x.respostas)+"%":"—",x.melhor||"—"].forEach(v=>tr.insertCell().textContent=v)});box.append(t)}catch(e){box.innerHTML="";box.append(el("p","Não consegui carregar o ranking."))}}
