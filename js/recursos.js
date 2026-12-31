/* Aulas: vídeos específicos, por assunto */
const VID={"Interpretação":["6lFopVUhNJA"],"Coesão":["MW3h3hBPFaA"],"Tipologia":["lNqm9ekTAnc"],"Variação linguística":["ZGIGwjskASU"],"Formação de palavras":["Xw74aXTBaoY"],"Classes de palavras":["ltrzPijgKi4"],"Período simples":["TKDPuT7R-gQ"],"Período composto":["zRYeauBptu4"],"Concordância":["jdqhnVUvqOc"],"Regência":["OQlRG6pX1Cs"],"Crase":["5uMooAjtVis"],"Figuras de linguagem":["yiNBsB6hfPo"],"Semântica":["h4OHFzePQII"],"Pontuação":["WnwAyEiKUpM"],"Ortografia":["cgoxei4NkNw"],"Acentuação":["VreBbOLYAeI"],"Homônimos e parônimos":["aHpFOM3NBtg"],"Uso dos porquês":["Dr9_scwrTHA"],
"Hardware":["FHfFMrsma5Q"],"Conectores":["sa0i0sv3Kw4"],"Windows 11":["UblySjiRs-0"],"Linux":["fplzqoPmSGM"],"Planilhas":["sPbAeeRevVo"],"Editor de texto":["TJEXR20OQXQ"],"LibreOffice":["XEdxFtMtcjA"],"Redes":["Rb8Spv7PMLU"],"E-mail":["zaKYyJVgopQ"],"Segurança":["1tVxzd7id7A"],"Nuvem":["u8cMnOSMm7I"],"Inteligência Artificial":["tslmVsD4o28"],
"Proposições":["7qLVHtEVfO4"],"Conectivos":["p6_HZzFegM8"],"Falácias":["nztbAk0wknY"],"Combinatória":["Zk4a6jwJMwI","c7HoprKCe1g"],"Probabilidade":["7lzcQimrD4w"],"Porcentagem":["SDnkE994oPg"],"Regra de três":["siCr9V-dXRE"],"Médias":["dow9vpOqteU"],"Média":["dow9vpOqteU"],"Conjuntos":["m1-hw-JUMpA"],"Geometria":["QyqZ2rn4hGQ"],"Velocidade média":["OQh3IdRctE8"],"Sequências":["NN3elzGUdIE"],"Equações":["2TO8B893vSA"],
"História":["K7YqufzhEAg"],"Formação administrativa":["ju-MCGs4d94"],"Economia e transporte":["ju-MCGs4d94"],"Geografia":["ju-MCGs4d94"],"IBGE":["ju-MCGs4d94"],"Sociocultural":["ju-MCGs4d94"],
"Constituição":["coPMv_5Ie3c","JrXa8XfoPbM"],"STF":["4Wu7_zMpq6c"],"SUSP":["T5r5MQfTHmg"],"Lei 13.022":["QN47JdYkMf8","Xi2PR-HE_Io"],"Penal – do crime":["ncxTUexhsRk","EwsD3UiZTyM"],"Excludentes":["50QiLhjEf68"],"Patrimônio":["adPqefz2QH8","lPV7JYl9L_4"],"Patrimônio – 2026":["BVCuYhx3OHU"],"Contra a Administração":["ptr8RnQuwYU"],"Inquérito":["cxsbpanBUy8"],"Flagrante":["dnFWpSW1ryU","KJVhLQ_A7Cg"],"Preventiva e temporária":["aSd1FnF-QsY","afL87rrL580"],"Mandados":["RfCvrWeClQ4"],"Cadeia de custódia":["Ghq0k7VId0s"],"Busca pessoal":["VdzMRY47Ro0"],"ANPP":["Hmif6xRz5To"],"Direitos do preso":["AxhuItTcS0E"],"Trânsito":["ZhE909froTM"],"Abuso de autoridade":["_hQOW9Lxpw8"],"Desarmamento":["hx4edhZh_Oo"],"Hediondos":["qBgAWsFukZA"],"Hediondos – 2026":["qBgAWsFukZA"],"Maria da Penha":["_4B-czP8tuo"],"Maria da Penha – 2026":["_4B-czP8tuo"],"ECA":["3-bFrGbW4-s"],"Administrativo":["OS2PArNHbSI","Mw3ExQH9jOs"],"Primeiros socorros":["UPtbYrNkRJI","HqAHQE_1DvQ"]};
const yt=v=>"https://www.youtube.com/watch?v="+v;
function link(txt,v){const a=el("a",txt,"yt");a.href=yt(v);a.target="_blank";a.rel="noopener";return a}
function aulas(assunto){const d=el("div",null,"r"),l=VID[assunto];if(!l){d.append(el("span","Sem vídeo específico conferido para este assunto.","m"));return d}l.forEach((v,i)=>d.append(link(`▶ Aula${l.length>1?" "+(i+1):""}: ${assunto}`,v)));return d}

/* Som de acerto e erro */
let AC=null,SOM=true;try{SOM=localStorage.getItem("gcm_som")!=="0"}catch(e){}
function beep(ok){if(!SOM)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state!=="running")AC.resume();
(ok?[[660,0],[990,.11]]:[[220,0],[155,.16]]).forEach(([f,t])=>{const o=AC.createOscillator(),g=AC.createGain(),a=AC.currentTime+t;o.type=ok?"sine":"square";o.frequency.value=f;g.gain.setValueAtTime(.0001,a);g.gain.exponentialRampToValueAtTime(ok?.3:.14,a+.02);g.gain.exponentialRampToValueAtTime(.0001,a+.18);o.connect(g).connect(AC.destination);o.start(a);o.stop(a+.2)})}catch(e){}}
const somRot=()=>$("#som").textContent=SOM?"🔊 Som":"🔇 Mudo";
$("#som").onclick=()=>{SOM=!SOM;try{localStorage.setItem("gcm_som",SOM?"1":"0")}catch(e){}somRot();beep(true)};somRot();

/* TAF (edital 001/2026) */
const TAFS={M:[["Barra fixa (rep.)",6,8,0,["jz9y8_iRkQo","boA0muW3mzg"]],["Abdominal remador (rep./min)",25,30,0,["pNRpcChQmq0"]],["Shuttle run (s)",11,10.5,1,["pkFJcCmPxqM"]],["Corrida 12 min (m)",2400,2600,0,["ZN7xmFs0NQg"]]],
F:[["Flexão de braço no solo (rep./min)",10,13,0,["g9AdxPSxmY0","-YmWCG50BdY"]],["Abdominal remador (rep./min)",15,20,0,["pNRpcChQmq0"]],["Shuttle run (s)",13,12.5,1,["pkFJcCmPxqM"]],["Corrida 12 min (m)",2000,2200,0,["ZN7xmFs0NQg"]]]};
const metas=()=>TAFS[S.sexo==="F"?"F":"M"];
const passa=(t,v)=>t[3]?v<t[1]:v>=t[1];
function tafResumo(c){const regs=(S.taf||[]).filter(r=>(r[5]||"M")===(S.sexo==="F"?"F":"M"));
metas().forEach((t,i)=>{const vals=regs.map(r=>r[i+1]).filter(v=>v!==""&&v!=null).map(Number).filter(v=>v>0);const d=el("div",null,"it");
if(!vals.length){d.append(el("b",t[0]),el("div",`Sem registro. Mínimo: ${t[3]?"abaixo de ":""}${t[1]}.`,"m"))}else{
const best=t[3]?Math.min(...vals):Math.max(...vals),ult=vals[vals.length-1],pct=Math.min(100,Math.round(100*(t[3]?t[1]/ult:ult/t[1])));
const folga=t[3]?ult<=t[2]:ult>=t[2],est=!passa(t,ult)?"✘ Reprovaria hoje":folga?"✔ Passa com folga":"⚠ Passa no limite";
d.append(el("b",`${t[0]}: ${est}`),barra(pct),el("div",`Último ${ult} · melhor ${best} · mínimo ${t[3]?"abaixo de ":""}${t[1]} · folga sugerida ${t[2]}`,"m"))}
const v=el("div",null,"r");t[4].forEach((x,j)=>v.append(link(`▶ Vídeo ${t[4].length>1?j+1:""}`,x)));d.append(v);c.append(d)})}
function telaTaf(c){c.append(el("h2","TAF — 06 a 09/05/2027"),el("p","Quem falhar em um único teste é eliminado.","m"));
const s=el("select");s.add(new Option("Masculino (cargo 201)","M"));s.add(new Option("Feminino (cargo 202)","F"));s.value=S.sexo||"M";s.onchange=()=>{S.sexo=s.value;save();go("taf")};c.append(s);
const f=metas().map(t=>{const l=el("label",t[0],"lb"),i=el("input");i.type="number";i.inputMode="decimal";i.step="any";i.min="0";l.append(i);c.append(l);return i});
c.append(btn("Registrar treino",()=>{if(f.some(i=>i.value)){S.taf.push([new Date().toLocaleDateString("pt-BR"),...f.map(i=>i.value),S.sexo||"M"]);save();go("taf")}},"p"),el("h2","Domínio físico"));
tafResumo(c);
(S.taf||[]).map((r,i)=>[r,i]).slice(-12).reverse().forEach(([r,i])=>{const m=TAFS[r[5]||"M"],d=el("div",null,"m");d.textContent=r[0]+": "+m.map((t,j)=>r[j+1]===""?"—":r[j+1]+(passa(t,+r[j+1])?" ✔":" ✘")).join(" · ")+" ";d.append(btn("Apagar",()=>{S.taf.splice(i,1);save();go("taf")},"mini"));c.append(d)})}

/* Gestão */
function barra(p){const b=el("div",null,"bar"),i=el("i");i.style.width=p+"%";i.className=p>=80?"g":p>=60?"a":"b";b.append(i);return b}
function porAssunto(){const t={};Q.concat(G).forEach(q=>{const k=q[0]+"|"+q[1],o=t[k]=t[k]||{m:q[0],a:q[1],tot:0,v:0,ok:0,n:0,c:0};o.tot++;const h=S.h[id(q)];if(h){o.v++;o.ok+=h.last?1:0;o.n+=h.n;o.c+=h.c}});
return Object.values(t).map(o=>{const alvo=Math.min(20,o.tot);o.dom=o.v?Math.round(100*(o.ok/o.v)*Math.min(1,o.v/alvo)):0;o.niv=!o.v?"Não iniciado":o.v<Math.min(5,alvo)?"Pouca amostra":o.dom>=80?"Dominado":o.dom>=60?"Em progresso":"Fraco";return o})}
function gestao(c){const hs=Object.values(S.h),n=hs.reduce((a,h)=>a+h.n,0),ac=hs.reduce((a,h)=>a+h.c,0),tt=((C.total+(C.start?Date.now()-C.start:0))/60000)|0,L=porAssunto();
c.append(el("h2","Painel geral"));[`Tempo de estudo: ${tt/60|0} h ${tt%60} min`,`Questões diferentes vistas: ${hs.length}`,`Respostas: ${n} · acertos: ${ac} · aproveitamento: ${n?Math.round(100*ac/n)+"%":"—"}`,`Simulados feitos: ${S.sims.length}`].forEach(x=>c.append(el("p",x)));
c.append(el("h2","Domínio por matéria"));let nota=0;
for(const k in M){const l=L.filter(o=>o.m===k),w=l.reduce((a,o)=>a+Math.min(20,o.tot),0),d=Math.round(l.reduce((a,o)=>a+o.dom*Math.min(20,o.tot),0)/w);nota+=d/100*M[k][1]*1.25;c.append(el("div",`${M[k][0]} (${M[k][1]} questões): ${d}%`),barra(d))}
c.append(el("p",`Índice de preparo: ${Math.round(nota)} de 100. Não é previsão de nota: mede só quanto deste banco você domina. A linha de corte do edital é 60; para ser chamado é preciso bem mais.`,"m"));
c.append(el("h2","Onde você mais perde pontos"),el("p","Ordenado pelo peso da matéria e pelo que falta dominar.","m"));
const peso=o=>{const l=L.filter(x=>x.m===o.m).length;return M[o.m][1]/l*(100-o.dom)};
const lista=el("div");const desenha=todos=>{lista.innerHTML="";L.slice().sort((a,b)=>peso(b)-peso(a)).slice(0,todos?999:10).forEach(o=>{const d=el("div",null,"it");d.append(el("b",`${o.a} — ${o.niv}`),barra(o.dom),el("div",`${M[o.m][0]} · vistas ${o.v}/${o.tot} · acerto ${o.n?Math.round(100*o.c/o.n)+"%":"—"}`,"m"),btn("Treinar 10",()=>start(prio(Q.concat(G).filter(q=>q[0]===o.m&&q[1]===o.a)),false,0,false,10),"mini"),aulas(o.a));lista.append(d)});if(!todos)lista.append(btn(`Ver todos os ${L.length} assuntos`,()=>desenha(true)))};desenha(false);c.append(lista);
c.append(el("h2","Domínio físico (TAF)"));tafResumo(c);
if(S.sims.length){c.append(el("h2","Últimos simulados"));S.sims.slice(-10).reverse().forEach(s=>c.append(el("div",`${s.nome||"Simulado"} · ${s.d}: ${s.pts} pts`)))}
const i=el("input");i.placeholder="Backup: cole aqui para restaurar";i.setAttribute("aria-label","Backup");const msg=el("p","","m");
c.append(el("h2","Backup"),btn("Gerar backup",()=>{i.value=JSON.stringify(S);i.select()}),i,btn("Restaurar",()=>{try{const o=JSON.parse(i.value);if(!o.h)throw 0;S=Object.assign(vazio(),o);save();go("stats")}catch(e){msg.textContent="Backup inválido."}}),msg)}

