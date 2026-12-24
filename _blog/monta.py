"""Gera na-pratica.html, na-pratica/*.html e atualiza o sitemap. Uso: python3 _blog/monta.py (na raiz do site)."""
import re,json,os
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import sys;sys.path.insert(0,'_blog');sys.dont_write_bytecode=True
from artigos import A
U='https://allanoliveiraadv.com.br'
css=open('_blog/estilo.css').read();rod=open('_blog/rodape.html').read()
M='janeiro fevereiro março abril maio junho julho agosto setembro outubro novembro dezembro'.split()
dt=lambda d:f"{int(d[8:])} de {M[int(d[5:7])-1]} de {d[:4]}"
mins=lambda a:max(2,round(len(re.sub('<[^>]+>',' ',a['corpo']).split())/200))
url=lambda a:f"/na-pratica/{a['slug']}.html"
meta=lambda a:f"{a['pub']} · {mins(a)} min de leitura"
q=lambda s:re.sub('<[^>]+>','',s).replace('"','&quot;')
def cab(t,desc,path,img,ld,tipo):
    return f'''<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{t} · Allan Oliveira</title>
<meta name="description" content="{q(desc)}">
<meta name="theme-color" content="#19203a">
<link rel="canonical" href="{U}{path}">
<meta property="og:type" content="{tipo}">
<meta property="og:locale" content="pt_BR">
<meta property="og:site_name" content="Allan Oliveira · Advocacia Trabalhista">
<meta property="og:title" content="{q(t)}">
<meta property="og:description" content="{q(desc)}">
<meta property="og:url" content="{U}{path}">
<meta property="og:image" content="{U}{img}">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">{json.dumps(ld,ensure_ascii=False)}</script>
<link rel="icon" type="image/png" href="/img/favicon.png"><link rel="apple-touch-icon" href="/img/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600&display=swap" rel="stylesheet">
<style>
{css}</style>
<script>try{{const p=localStorage.getItem('perfil');if(p==='e'||p==='t')document.documentElement.dataset.perfil=p}}catch(e){{}}</script>
</head>
<body>
<nav id="nav"><div class="wrap">
  <a class="brand" href="/index.html"><img src="/img/logo.png" alt="Logo AO"><span>Allan Oliveira<small>Advocacia e Consultoria Jurídica</small></span></a>
  <div class="menu" id="menu">
    <a href="/index.html">Início</a>
    <a href="/direitos.html">Seus direitos</a>
    <a href="/empresas.html">Empresas</a>
    <a href="/simule.html" class="mt">Ferramentas</a>
    <a class="mg" href="/guia.html">Guias em PDF</a>
    <a href="/na-pratica.html" class="act"{' aria-current="page"' if tipo=='website' else ''}>Na prática</a>
    <a class="so" href="/index.html#sobre">Sobre mim</a>
    <a class="mwa" href="https://wa.me/5524999120047" target="_blank" rel="noopener">Fale conosco pelo WhatsApp</a>
  </div>
  <a class="btn" href="https://wa.me/5524999120047" target="_blank" rel="noopener">Fale conosco</a>
  <button class="hb" id="hb" aria-label="Abrir menu" aria-expanded="false" aria-controls="menu"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
</div></nav>
'''
FIM=rod+'''
<script>
hb.addEventListener('click',()=>hb.setAttribute('aria-expanded',nav.classList.toggle('open')));
</script>
%s<script src="/contador.js" defer></script>
</body></html>
'''
def card(a): return f'<a class="card" href="{url(a)}" data-p="{a["pub"]}"><img src="/img/blog/{a["foto"]}.jpg" alt="{a["alt"]}" width="1080" height="668" loading="lazy"><span class="meta">{meta(a)}</span><h3>{a["titulo"]}</h3><p>{a["linha"]}</p></a>'
def rel(a):
    k=A.index(a);o=A[k+1:]+A[:k]
    return '\n'.join(card(x) for x in sorted(o,key=lambda x:x['pub']!=a['pub'])[:3])
AUT={"@type":"Person","name":"Allan Oliveira","jobTitle":"Advogado trabalhista","url":U+"/"}
os.makedirs('na-pratica',exist_ok=True)
for a in A:
    c=a['cta'];img=f"/img/blog/{a['foto']}.jpg"
    ld={"@context":"https://schema.org","@type":"Article","headline":a['titulo'],"description":a['linha'],"image":U+img,"datePublished":a['data'],"inLanguage":"pt-BR","author":AUT,"mainEntityOfPage":U+url(a)}
    open('na-pratica/'+a['slug']+'.html','w').write(cab(a['titulo'],a['lead']+' '+a['linha'],url(a),img,ld,'article')+f'''<main>
<header class="ahead"><div class="wrap"><div class="in">
<a class="back" href="/na-pratica.html">← Na prática</a>
<div><span class="meta">{meta(a)}</span></div>
<h1>{a['titulo']}</h1>
<p class="lead">{a['lead']}</p>
<div class="by"><img class="face" src="/img/allan-autor.jpg?v=2" alt="Allan Oliveira"><span><b>Allan Oliveira</b>Advogado trabalhista, OAB/SP 514.374<br><time datetime="{a['data']}">{dt(a['data'])}</time></span></div>
<img class="cover" src="{img}" alt="{a['alt']}" width="1080" height="668">
</div></div></header>
<article class="wrap"><div class="text">
{a['corpo']}
<div class="sum"><h2>Em resumo</h2><ul>{''.join(f'<li>{x}</li>' for x in a['resumo'])}</ul></div>
<div class="cta"><h2>{c[0]}</h2><p>{c[1]}</p><a class="btn" style="margin-top:12px" href="{c[3]}">{c[2]}</a></div>
<div class="base"><h2>Base legal</h2><p>{a['base']}</p><p>Conteúdo informativo. Cada caso precisa ser analisado individualmente.</p></div>
</div></article>
<section class="more"><div class="wrap"><h2>Continue lendo</h2><div class="grid">
{rel(a)}
</div></div></section>
</main>
'''+FIM%'')
t=A[0];desc='O direito do trabalho visto no dia a dia, com o que a lei diz e o que fazer.'
ld={"@context":"https://schema.org","@type":"Blog","name":"Na prática","description":desc,"url":U+"/na-pratica.html","inLanguage":"pt-BR","author":AUT}
open('na-pratica.html','w').write(cab('Na prática',desc,'/na-pratica.html','/img/og-allan.jpg',ld,'website')+f'''<main>
<header class="hero"><div class="wrap"><h1>Na prática</h1><p class="lead">{desc}</p>
<a class="top" href="{url(t)}"><img src="/img/blog/{t['foto']}.jpg" alt="{t['alt']}" width="1080" height="668"><div><span class="meta">{meta(t)}</span><h2>{t['titulo']}</h2><p>{t['linha']}</p><b>Ler o artigo</b></div></a>
</div></header>
<section class="list"><div class="wrap">
<div class="bar" id="filtro" role="group" aria-label="Filtrar artigos"><button type="button" aria-pressed="true">Todos</button><button type="button" aria-pressed="false" data-f="Para você">Para você</button><button type="button" aria-pressed="false" data-f="Para empresas">Para empresas</button></div>
<div class="grid" id="cards">
{chr(10).join(card(a) for a in A[1:])}
</div></div></section>
</main>
'''+FIM%'''<script>
filtro.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
for(const x of filtro.children)x.setAttribute('aria-pressed',x===b);
for(const c of cards.children)c.hidden=!!b.dataset.f&&c.dataset.p!==b.dataset.f});
</script>
''')
s=open('sitemap.xml').read();s=re.sub(r'  <url><loc>[^<]*/na-pratica.*?</url>\n','',s)
n=f'  <url><loc>{U}/na-pratica.html</loc><lastmod>{max(a["data"] for a in A)}</lastmod></url>\n'+''.join(f'  <url><loc>{U}{url(a)}</loc><lastmod>{a["data"]}</lastmod></url>\n' for a in A)
open('sitemap.xml','w').write(s.replace('</urlset>',n+'</urlset>'))
print(len(A),'artigos')
