from playwright.sync_api import sync_playwright
STUB="""window.FIREBASE_CONFIG={x:1};(()=>{const db={};let cb,cur=null;const set=u=>{cur=u;cb&&cb(u)};
const mk=(email,n)=>({uid:'u_'+email,email,displayName:n,updateProfile:async p=>{cur.displayName=p.displayName},delete:async()=>set(null)});
window.firebase={initializeApp(){},auth(){return{onAuthStateChanged(f){cb=f;setTimeout(()=>f(cur))},createUserWithEmailAndPassword:async e=>{set(mk(e,null));return{user:cur}},signInWithEmailAndPassword:async e=>set(mk(e,'Vitor')),signOut:async()=>set(null),sendPasswordResetEmail:async()=>{}}},
firestore(){return{collection:c=>({doc:i=>({get:async()=>({exists:!!db[c+i],data:()=>db[c+i]}),set:async d=>{db[c+i]=d},delete:async()=>{delete db[c+i]}}),orderBy:()=>({limit:()=>({get:async()=>{const l=Object.entries(db).filter(([k])=>k.startsWith(c)).map(([k,v])=>({id:k.slice(c.length),data:()=>v}));return{empty:!l.length,forEach:f=>l.forEach(f)}}})})})}}};window.__db=db})();"""
import pathlib
URL=(pathlib.Path(__file__).resolve().parent.parent/"index.html").as_uri()
errs=[]
import tempfile
SAIDA=tempfile.mkdtemp()
def nav(pg,t):
    if pg.locator(".baixo [data-b=menu]").is_visible(): pg.locator(".baixo [data-b=menu]").click(); pg.wait_for_timeout(300)
    pg.locator("#lado nav").get_by_role("button",name=t,exact=True).click(); pg.wait_for_timeout(250)
with sync_playwright() as p:
    b=p.chromium.launch()
    for name,vp,stub in [("iphone",(390,844),False),("tablet",(820,1180),False),("pc",(1366,800),True),("android",(360,740),True)]:
        pg=b.new_page(viewport={'width':vp[0],'height':vp[1]})
        pg.route("**/*gstatic*",lambda r:r.abort());pg.on("pageerror",lambda e:errs.append(str(e)));pg.on("console",lambda m:m.type=="error" and "Failed to load resource" not in m.text and errs.append(m.text))
        if stub: pg.add_init_script(STUB)
        pg.goto(URL);pg.wait_for_timeout(400)
        if name=="iphone":
            print(pg.locator("#cd").inner_text())
            print(pg.evaluate("""()=>{const a=Q.concat(G),m={};a.forEach(q=>m[q[0]]=(m[q[0]]||0)+1);const bad=a.filter(q=>q[4].length!==5||new Set(q[4]).size!==5).length;const ids=new Set(a.map(id)).size;return{n:a.length,m,bad,ids,hand:Q.filter(q=>!q.g).length,gen:Q.filter(q=>q.g).length,calc:G.length,semVideo:[...new Set(a.map(q=>q[1]))].filter(x=>!VID[x])}}"""))
        pg.screenshot(path=SAIDA+f"/{name}_h.png")
        if pg.locator(".baixo [data-b=menu]").is_visible(): pg.locator(".baixo [data-b=menu]").click(); pg.wait_for_timeout(300)
        pg.locator("#lado summary",has_text="Imperatriz").click(); pg.screenshot(path=SAIDA+f"/{name}_m.png")
        pg.locator('#lado [data-a="M|História"]').click(); pg.wait_for_timeout(300); pg.screenshot(path=SAIDA+f"/{name}_a.png")
        nav(pg,"Questões"); pg.locator(".mats button").first.click(); pg.screenshot(path=SAIDA+f"/{name}_s.png"); nav(pg,"Questões")
        if pg.evaluate("document.documentElement.scrollWidth-innerWidth")>0: errs.append(name+" home overflow")
        nav(pg,"Questões"); pg.get_by_role("button",name="Começar").click();pg.locator(".o").first.click()
        pg.screenshot(path=SAIDA+f"/{name}_q.png")
        for tab in ["Simulado","Erros","Gestão","TAF","Ranking","Conta"]:
            nav(pg,tab);pg.wait_for_timeout(100)
            ov=pg.evaluate("document.documentElement.scrollWidth-innerWidth")
            if ov>0: errs.append(f"{name} {tab} overflow {ov}")
            if tab=="TAF":
                for i,v in enumerate(["5","28","10.8","2450"]): pg.locator("input[type=number]").nth(i).fill(v)
                pg.get_by_role("button",name="Registrar treino").click()
            if tab=="Gestão": pg.screenshot(path=SAIDA+f"/{name}_g.png")
        if stub:
            pg.get_by_label("Apelido").fill("Vitor");pg.get_by_label("E-mail").fill("a@b.com");pg.get_by_label("Senha").fill("123456")
            pg.locator("#v .ck input").first.check();pg.get_by_role("button",name="Criar conta").click();pg.wait_for_timeout(300)
            pg.get_by_role("button",name="Importar progresso").click();pg.get_by_label("Aparecer no ranking").check();pg.wait_for_timeout(300)
            nav(pg,"Ranking");pg.wait_for_timeout(300)
            print(name,pg.locator("#v table").inner_text().replace("\n"," | "))
            nav(pg,"Conta");pg.get_by_role("button",name="Sair").click();pg.wait_for_timeout(300)
            print("after logout:",pg.locator("#eu").inner_text())
        else:
            nav(pg,"Simulado");pg.get_by_role("button",name="Iniciar simulado").click()
            pg.locator(".o").first.click();pg.get_by_role("button",name="Entregar").click();pg.get_by_role("button",name="Toque de novo").click();print(pg.locator("#v h2").first.inner_text())
    b.close()
print(errs)

raise SystemExit(1 if errs else 0)
