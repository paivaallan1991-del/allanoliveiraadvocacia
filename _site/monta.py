"""Gera todas as páginas do site. Uso: python3 _site/monta.py (na raiz: atualiza o site e o sitemap) ou python3 _site/monta.py PASTA --previa
Artigos: _blog/artigos.py do repositório. Estilo: base.css + paginas.css. Script: novo.js."""
import re,json,os,sys,html
AQ=os.path.dirname(os.path.abspath(__file__));sys.dont_write_bytecode=True
REPO=os.path.dirname(AQ);ORI=AQ+'/origem' # origem: páginas antigas, de onde saem metadados, textos das avaliações
sys.path[:0]=[AQ,REPO+'/_blog']
from artigos import A
from partes import *
OUT=next((x for x in sys.argv[1:] if x[0]!='-'),REPO);PREV='--previa' in sys.argv
os.makedirs(OUT+'/na-pratica',exist_ok=True)
from urllib.parse import quote
VS='18';U='https://allanoliveiraadv.com.br';SH='https://loja.allanoliveiraadv.com.br/'
WA='https://wa.me/5524999120047';NB='target="_blank" rel="noopener"'
c=open(os.environ.get('CORPO',AQ+'/corpo.html')).read()
c=c.replace(' hidden aria-label=',' aria-label=')
c=re.sub(r'(<[^>]*data-p="e"[^>]*?) hidden',r'\1',c)
def entre(a,b,ini=0):
    i=c.index(a,ini);j=c.index(b,i)+len(b);return c[i:j]
CUR=re.search(r'<svg class="cu".*?</svg>',c,re.S)[0]
marca=lambda t:f'<span class="s hs"><span>{t}</span>{CUR}</span>'
tp=lambda t,e,tag='span':f'<{tag} data-p="t">{t}</{tag}><{tag} data-p="e">{e}</{tag}>'
slug=lambda t:re.sub(r'^-|-$','',re.sub(r'[^a-z0-9]+','-',__import__('unicodedata').normalize('NFD',t).encode('ascii','ignore').decode().lower()))
def cabeca(pg,r,vivo=None,meta=None):
    if vivo:
        v=open(f'{ORI}/{vivo}').read();h=v[:v.index('</head>')]
        tags=re.findall(r'<title>.*?</title>|<meta (?:name="(?:description|robots|theme-color|twitter:[a-z]+)"|property)[^>]*>|<link rel="canonical"[^>]*>|<script type="application/ld\+json">.*?</script>',h,re.S);meta='\n'.join(tags)
    base='<base href="/">\n' if pg=='404' and not PREV else ''
    ini='' if FX(pg) else "try{const p=localStorage.getItem('perfil');if(p==='e'||p==='t')document.documentElement.dataset.perfil=p}catch(e){}"
    q=f'<script>{ini}</script>\n' if ini else ''
    pv='<script>addEventListener("load",()=>parent!==window&&parent.postMessage({pg:"%s"},"*"))</script>\n'%pg if PREV else ''
    return f'''<!DOCTYPE html>
<html lang="pt-BR"{' data-perfil="%s"'%FX(pg) if FX(pg) else ''}><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
{base}{meta}
<link rel="icon" type="image/png" href="{r}img/favicon.png"><link rel="apple-touch-icon" href="{r}img/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital@0;1&family=Poppins:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="{r}novo.css?v={VS}">
{q}{pv}</head>'''
pubart='';FX=lambda pg:{'direitos':'t','empresas':'e'}.get(pg) or (pubart if pg=='artigo' else '')
def nav(pg,r):
    f=FX(pg) or 't'
    at=lambda *p:' aria-current="page"' if pg in p else ''
    sw=lambda cl:f'<div class="sw {cl}" role="group" aria-label="Trocar o público"><button aria-pressed="{str(f=="t").lower()}" data-a="t">Trabalhador</button><button aria-pressed="{str(f=="e").lower()}" data-a="e">Empresa</button></div>'
    return f'''<nav id="nav"><div><a class="br" href="{r}index.html"><img src="{r}img/logo.png" alt="" width="61" height="42"><span>Allan Oliveira<small>Advocacia e Consultoria Jurídica</small></span></a>
<div class="l" id="menu">{sw('ms')}<a href="{r}index.html"{at('inicio')}>Início</a><a data-p="t" href="{r}direitos.html"{at('direitos')}>Seus direitos</a><a data-p="e" href="{r}empresas.html"{at('empresas')}>Sua empresa</a><a class="b fx" href="{r}simule.html"{at('simule')}>Ferramentas</a><a href="{r}guia.html"{at('guia')}>Guias</a><a href="{r}na-pratica.html"{at('na-pratica','artigo')}>Na prática</a><a href="{r}index.html#sobre">Sobre mim</a><a class="b" href="#contato">Contato</a></div>
<button id="mb" aria-expanded="false" aria-controls="menu" aria-label="Abrir menu"><i></i><i></i></button></div><span id="pr" aria-hidden="true"></span></nav>
'''
VID=lambda r:f'<div class="pa vc"><div><h2>Vamos <span class="s">conversar</span>?</h2><p>Conte o que aconteceu, com as suas palavras.</p></div><a class="b" data-wa href="{WA}" {NB}>Falar pelo WhatsApp</a><a class="b o" href="mailto:allanoliveiraadv@outlook.com">Prefiro e-mail</a></div>'
PLAY='<span class="pl" aria-hidden="true"><svg viewBox="0 0 24 24" width="30" height="30"><path d="M8 5.200v13.600L19 12z" fill="currentColor" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg></span>'
EMW={'calc':794,'sim':556,'ris':715}
def breve():
    V=[('t','calc','Calculadora de Rescisão','Allan Oliveira sentado, mãos juntas'),('t','sim','Simulador de Direitos','Allan Oliveira de perfil, de óculos'),('e','ris','Análise de Riscos','Allan Oliveira de terno, braços cruzados')]
    AV={'calc':'calculadora','sim':'simulador','ris':'riscos'}
    um=lambda k,n,alt:f'<a class="ev ev-{k}" href="video/{AV[k]}.mp4" data-vd="{n}" aria-label="Assistir ao vídeo: {n}"><img src="img/em-{k}.webp" alt="{alt}" width="{EMW[k]}" height="{1000 if k=="ris" else 900}"><span class="evt">{PLAY}<b>Vídeo</b></span><div><h3>{n}</h3><p>Como usar e ler o resultado</p><span class="evb">Assista ao vídeo<i>1 minuto</i></span></div></a>'
    return '<section class="lt" id="videos"><div class="hd"><h2><span data-p="t">Eu te mostro <span class="s">como usar</span></span><span data-p="e">Eu mostro <span class="s">como usar</span></span></h2></div>'+''.join(f'<div class="evs" data-p="{p}">'+''.join(um(k,n,a) for q,k,n,a in V if q==p)+'</div>' for p in 'te')+'</section>'
LAMPADA='<svg viewBox="0 0 32 32" width="34" height="34" aria-hidden="true"><circle class="hl" cx="16" cy="13" r="12"/><path class="vi" d="M11.500 20.500c0-2-3-3.700-3-7.700a7.500 7.500 0 0 1 15 0c0 4-3 5.700-3 7.700z"/><path class="fi" d="M13.600 13.200l2.400 2.300 2.400-2.300M16 15.500v5"/><path class="so1" d="M12.500 23.700h7M13.600 26.700h4.800"/></svg>'
def contato(r):
    s=entre('<section class="navy co" id="contato">','</section>')
    s=re.sub(r'<h2>.*?</h2>',lambda m:VID(r),s,count=1,flags=re.S)
    s=re.sub(r'</ol><div class="row">.*?</div>','</ol>',s,flags=re.S)
    s,q=re.subn(r'<ol class="ps3 rv">.*?</ol>',lambda m:f'<div class="mesa"><img data-p="t" src="{r}img/contato.webp" alt="Allan Oliveira de tricô azul, mãos apoiadas" width="900" height="1105" loading="lazy"><img data-p="e" src="{r}img/contato-e.webp" alt="Allan Oliveira de terno bege, com o celular na mão" width="900" height="1146" loading="lazy">{m[0]}</div>',s,count=1,flags=re.S);assert q==1
    assert 'Me acompanhe' in s
    # as redes ficam só no rodapé, para não repetir
    return s.replace('<h3 class="sr">Me acompanhe</h3><div class="so2" data-so></div>','<p class="ft">Evite enviar documentos ou informações sensíveis antes de receber orientação sobre o meio adequado. O primeiro contato não substitui a análise jurídica do caso.</p>')
# barra de vidro do celular: segurar, deslizar e soltar na página (o movimento está em novo.js)
BI=[('inicio','index.html','Início','','M4 11.4 12 4.800l8 6.600V19a1.200 1.200 0 0 1-1.200 1.200h-4.300v-5.400h-5v5.400H5.200A1.200 1.200 0 0 1 4 19z'),
 ('direitos','direitos.html','Direitos','t','M12 4v16.200M8 20.200h8M4.800 7.200h14.400M4.800 7.200 2.300 13a2.700 2.700 0 0 0 5 0zM19.200 7.200 16.700 13a2.700 2.700 0 0 0 5 0z'),
 ('empresas','empresas.html','Empresa','e','M4.800 20.200V5.400a1.400 1.400 0 0 1 1.400-1.400h7.400A1.400 1.400 0 0 1 15 5.400v14.800M15 10.200h3a1.400 1.400 0 0 1 1.400 1.400v8.600M3 20.200h18M8.300 8h3.200M8.300 12h3.200M8.300 16h3.200'),
 ('simule','simule.html','Ferramentas','','M7.200 3.600h9.600a2 2 0 0 1 2 2v12.800a2 2 0 0 1-2 2H7.200a2 2 0 0 1-2-2V5.600a2 2 0 0 1 2-2zM8.600 7.600h6.800M8.700 12h.01M12 12h.01M15.300 12h.01M8.700 16.200h.01M12 16.200h.01M15.300 16.200h.01'),
 ('guia','guia.html','Guias','','M12 6.600C10 5.100 7 4.700 3.600 5v13.200c3.400-.300 6.400.100 8.400 1.600 2-1.500 5-1.900 8.400-1.600V5C17 4.700 14 5.100 12 6.600zM12 6.600v13.200'),
 ('na-pratica','na-pratica.html','Na prática','','M6.800 3.800h7.700l4.300 4.300v10.500a1.600 1.600 0 0 1-1.600 1.600H6.800a1.600 1.600 0 0 1-1.600-1.600V5.400a1.600 1.600 0 0 1 1.600-1.600zM8.700 12.200h6.600M8.700 15.800h4.400M14.300 4v4.300h4.300')]
def barra(pg,r):
    eu='na-pratica' if pg=='artigo' else pg
    return '<div class="bi" id="bi" role="navigation" aria-label="Páginas"><i class="le0" aria-hidden="true"></i>'+''.join(f'<a href="{r}{h}" draggable="false"{f' data-p="{p}"' if p else ''}{' aria-current="page"' if k==eu else ''}{' class="fe"' if k=='simule' else ''}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="{d}"/></svg><span>{n}</span></a>' for k,h,n,p,d in BI)+'</div>'
def fim(pg,r):
    wa=entre('<a class="wa" data-wa','</a>');dl=entre('<dialog id="dl"','</dialog>');ft=entre('<footer>','</footer>').replace('src="img/',f'src="{r}img/')
    ft=ft.replace('As ferramentas digitais são produtos de tecnologia, separados da atuação advocatícia.','As ferramentas digitais são produtos de tecnologia, separados da atuação advocatícia, e o uso ou a compra não inclui consulta, parecer ou contratação de serviços jurídicos. A atuação profissional observa o sigilo e as normas éticas da advocacia.')
    LAMP=LAMPADA;ft=ft.replace('Política de privacidade</button>','Política de privacidade</button><button type="button" id="sgb" class="lz">'+LAMP+'Sugestões de melhoria</button>')
    f=FX(pg) or 't'
    dk=f'<div class="sw dk" role="group" aria-label="Trocar o público"><button aria-pressed="{str(f=="t").lower()}" data-a="t">Trabalhador</button><button aria-pressed="{str(f=="e").lower()}" data-a="e">Empresa</button></div>'
    pol=entre('<template id="pol">','</template>')
    if pg=='links':wa=dk=ft=''
    return f'''{dk}{wa}{barra(pg,r) if pg!='links' else ''}{dl}{ft}{pol}
<script src="{r}novo.js?v={VS}"></script>
{'' if PREV else f'<script src="{r}contador.js" defer></script>'}</body></html>
'''
def pagina(arq,pg,miolo,r='',vivo=None,meta=None,com=True):
    if pg!='links':miolo=nav(pg,r)+'<main>'+miolo+(contato(r) if com else '')+'</main>'
    fx=FX(pg)
    h=cabeca(pg,r,vivo,meta)+f'<body data-pg="{pg}" data-r="{r}"{" data-pub="+chr(34)+fx+chr(34) if fx else ""}>\n'+miolo+fim(pg,r)
    open(f'{OUT}/{arq}','w').write(h)
def heroi(t,e,pt,pe,bt,be,fig,sw=False):
    h=lambda x:re.sub(r'\*(.+?)\*',lambda m:marca(m[1]),x)
    um=lambda p,x,ta,at='':f'<{ta} data-p="{p}"{at}>{x}</{ta}>'
    par=lambda a,b,ta:(um('t',a,ta) if t and e else f'<{ta}>{a or b}</{ta}>')+(um('e',b,ta) if t and e else '')
    bot=lambda L:''.join(f'<a class="b{" o" if k else ""}" href="{u}"{" "+NB if u.startswith("http") else ""}>{x}</a>' for k,(x,u) in enumerate(L))
    rows=(f'<div class="row" data-p="t">{bot(bt)}</div><div class="row" data-p="e">{bot(be)}</div>' if t and e else f'<div class="row">{bot(bt or be)}</div>')
    s='<div class="sw" role="group" aria-label="Quem é você?"><button aria-pressed="true" data-a="t">Sou trabalhador</button><button aria-pressed="false" data-a="e">Sou empresa</button></div>' if sw else ''
    return f'<section class="navy hero in" id="inicio"><div><div>{s}{par(h(t) if t else "",h(e) if e else "","h1")}{par(pt,pe,"p")}{rows}</div>{fig}</div></section>'
faq=lambda F,p='':f'<section class="lt"{p}><h2>Dúvidas <span class="s">rápidas</span></h2><div class="fq">'+''.join(f'<details><summary><b>{a}</b></summary><div class="an">{b}</div></details>' for a,b in F)+'</div></section>'
tira=lambda i:f'<div class="ps" data-s="{i}" aria-hidden="true"><i></i><span>Arraste para o lado<b>→</b></span></div>'
seta=lambda i,n:f'<div class="ar"><button data-rl="{i}" data-d="-1" aria-label="{n} anteriores">←</button><button data-rl="{i}" data-d="1" aria-label="Próximos {n.lower()}">→</button></div>'
PUB=lambda x:'e' if 'empresa' in x['pub'].lower() else 't'
mins=lambda a:max(2,round(len(re.sub('<[^>]+>',' ',a['corpo']).split())/200))
tools=lambda:entre('<section class="tl" id="ferramentas">','</section>')
sit=lambda id0,h2:f'<section class="lt" id="direitos"><h2>{h2}</h2>'+entre('<div class="sit">','</section>').replace('<div class="sit">','<div class="sit" id="situacao">')

# ---------- início
i0=c.index('<section class="navy hero"')
heroI=entre('<section class="navy hero"','</section>').replace('href="#ferramentas"','href="simule.html"')
tk=entre('<div class="tk"','</div></div>')
def guias(p,L):
    # um guia por vez na capa; a lista (computador) ou os pontos (celular) acompanham
    u=f'href="{SH}?para={"trabalhador" if p=="t" else "empresa"}#guias" {NB}'
    v=''.join(f'<a class="gdd{" on" if i==0 else ""}" {u}{"" if i==0 else " aria-hidden=true tabindex=-1"}><img src="img/g-{k}.jpg" alt="Capa do guia {t}" width="280" height="397" loading="lazy"><span><small>Guia em PDF</small><h3>{t}</h3><p>{d}</p><em class="b">Ver o guia</em></span></a>' for i,(k,t,d,_) in enumerate(L))
    n=''.join(f'<a {u}{" class=ag" if i==0 else ""}><span>{x[1]}</span><i aria-hidden="true">→</i></a>' for i,x in enumerate(L))
    o=''.join(f'<button aria-label="Guia {x[1]}" aria-pressed="{str(i==0).lower()}"></button>' for i,x in enumerate(L))
    return f'<div class="gd" data-p="{p}"><div class="gdv">{v}</div><div class="np">{n}</div><div class="avd">{o}</div></div>'
gui=''.join(guias(p,L) for p,L in GUIAS.items())
home=heroI+tk
home+=sit('',re.search(r'<section class="lt" id="direitos"><h2>(.*?)</h2>',c,re.S)[1]).replace('</section>','<div class="row" style="margin-top:34px"><a class="b o" data-p="t" href="direitos.html">Conhecer seus direitos</a><a class="b o" data-p="e" href="empresas.html">Ver tudo para empresas</a></div></section>')
idx=open(ORI+'/index.html').read()
av=re.findall(r'<img[^>]*src="(img/avaliacoes/(\d+)\.jpg)"[^>]*width="(\d+)" height="(\d+)" alt="([^"]*)"',idx);av=sorted({x[1]:x for x in av}.values(),key=lambda x:([1,4,3,5,2,7,9,6,8,10,11,12,13,14].index(int(x[1]))))
assert len(av)==14
FR=[('Um excelente profissional, que transmite segurança.','Gisele Karam'),('Homem comprometido com a verdade. Como um trabalhador deve ser.','Mateus Mendonça'),('… cuida com carinho do serviço que nós buscamos dele.','Clodovil Faria'),('Excelente atendimento, muito Educado e atencioso!','Jonas de Abreu Sodré Nascimento'),('É estudioso, detalhista, atento e combativo.','Thiago Garcia'),('Obrigada por todo empenho e cuidado.','Lerrania Araújo'),('Profissional muito competente, atencioso e educado!','Jose Ângelo Rodrigues'),('… é confiável, colaborativo e sempre disposto a ir além …','Claudia Oliveira'),('Ético e profissional.','Caius 88'),('Foi uma excelente experiência …','Mayara Pádua'),('Ótimo Profissional, muito prestativo. Recomendo.','Felipe Almeida'),('… minha sincera gratidão pelo seu excepcional serviço jurídico.','Michele Lopes de Oliveira'),('Profissional responsável, está sempre se atualizando, recomendo o Allan !','Marcos Miranda'),('Excelente Profissional','Carlos Henrique Carvalho Lima')]
# o texto precisa estar, igual, na captura da pessoa ("…" marca trecho)
for t_,n_ in FR:assert any(n_+' no Google' in x[4] and t_.strip('… ') in x[4] for x in av),n_
assert len({n for _,n in FR})==len(av)
home+='<section class="lt avf" aria-label="Avaliações no Google"><p class="avs" role="img" aria-label="5 estrelas">'+''.join(f'<i style="--i:{k}">★</i>' for k in range(5))+'</p><div class="avq" id="avq">'+''.join(f'<figure{" class=on" if k==0 else " aria-hidden=true"}><blockquote>{" ".join(f'<span style="--i:{i}">{w}</span>' for i,w in enumerate(("“"+t+"”").split()))}</blockquote><figcaption>{n}, no Google</figcaption></figure>' for k,(t,n) in enumerate(FR))+'</div><div class="avd" id="avd">'+''.join(f'<button aria-label="Avaliação de {n}" aria-pressed="{str(k==0).lower()}"></button>' for k,(t,n) in enumerate(FR))+'</div><button class="b o" id="avt">Ver todas as avaliações</button><template id="avm">'+''.join(f'<img style="background:{"#2d2e33" if int(n)<8 else "#1f2124"}" src="{s}" width="{w}" height="{h}" alt="{alt}" loading="lazy">' for s,n,w,h,alt in av)+'</template></section>'
home+=tools()+breve()
home+=f'<section class="lt" id="guias" style="background:var(--c2)"><div class="hd"><h2>Guias para ler e <span class="s">guardar</span></h2><a class="b o" href="guia.html">Ver todos os guias</a></div>{gui}</section>'
sob=entre('<section class="eu" id="sobre">','</section>')
for a_,b_ in (('Advogado trabalhista, com prática em indústrias e no RH.','Advogado trabalhista, pós-graduado em Gestão e Compliance Trabalhista, com prática em indústrias e no RH.'),('Advogado trabalhista. Conheço a rotina da empresa por dentro: trabalhei em indústrias e no RH.','Advogado trabalhista, pós-graduado em Gestão e Compliance Trabalhista. Conheço a rotina da empresa por dentro: trabalhei em indústrias e no RH.')):
    assert a_ in sob;sob=sob.replace(a_,b_)
home+=sob
home+='<section class="lt" id="pratica"><div class="hd rv"><h2>A lei, na <span class="s">prática</span></h2><a class="b o" href="na-pratica.html">Ver todos os artigos</a></div><div class="np" id="np">'+''.join(f'<a data-p="{PUB(x)}" href="na-pratica/{x["slug"]}.html"><span>{x.get("curto") or CURTO.get(x["slug"],x["titulo"])}</span><i aria-hidden="true">→</i></a>' for x in A)+'</div></section>'
home+=faq(FAQ_T,' data-p="t" style="background:var(--c2)"')+faq(FAQ_E,' data-p="e" style="background:var(--c2)"')
pagina('index.html','inicio',home,vivo='index.html')

# ---------- seus direitos
fig=lambda s,alt,w,h:f'<figure><span class="or" aria-hidden="true"></span><img class="gt" src="{s}" alt="{alt}" width="{w}" height="{h}"></figure>'
from PIL import Image
def foto(n,alt):
    w,h=Image.open(f'{OUT}/img/{n}').size;return fig('img/'+n,alt,w,h)
d=heroi('Seus direitos,<br>sem *enrolação*',None,'Escolha o que aconteceu e veja o que a lei prevê.',None,[('O que aconteceu?','#situacao'),('Ver os prazos','#prazos')],None,foto('pg-direitos-2.webp','Allan Oliveira de camisa rosa e braços cruzados'))
d+=sit('','O que <span class="s">aconteceu</span> com você?')
d+='<section class="navy" id="prazos"><h2>O relógio <span class="s">corre</span></h2><div class="lin"><div><i></i><b>5 anos</b><span>para trás podem ser cobrados</span></div><div><i></i><b>2 anos</b><span>para agir depois de sair</span></div></div><div class="du"><div class="gl"><h3>10 dias</h3><p>para a empresa pagar a rescisão. O atraso gera multa de um salário.</p></div><div class="gl"><h3>7 a 120 dias</h3><p>após a dispensa, para pedir o seguro-desemprego.</p></div><div class="gl"><h3>Antes de assinar</h3><p>O termo de rescisão só dá quitação aos valores escritos nele.</p></div></div><p class="ft">Constituição Federal, art. 7º, XXIX; CLT, art. 477; Lei 7.998/1990.</p></section>'
d+=f'<section class="lt" id="guias" style="background:var(--c2)"><div class="hd"><h2>O passo a passo está <span class="s">nos guias</span></h2><a class="b o" href="guia.html">Ver todos os guias</a></div>{gui}</section>'
d+='<section class="navy"><h2>Direitos em <span class="s">números</span></h2><div id="nm" data-t="1"></div></section>'+faq(FAQ_T)
pagina('direitos.html','direitos',d,vivo='direitos.html')

# ---------- empresas
m=RANK[0][1]
e=heroi(None,'Prevenir custa menos que *remediar*',None,'Veja onde a sua empresa está exposta e o que fazer.',None,[('Do que você precisa?','#situacao'),('Medir os meus riscos',SH+'?ferramenta=risco')],foto('pg-empresas.webp','Allan Oliveira de terno preto e camisa branca'))
e+=sit('','Do que a sua empresa <span class="s">precisa</span>?')
e+='<section class="lt" style="background:var(--c2)"><h2>O que mais leva empresas à <span class="s">Justiça</span></h2><ol class="rk">'+''.join(f'<li><b>{n}</b><em>{v:,}</em><i style="--w:{v/m*100:.0f}%"></i><span>{x}</span></li>'.replace(',','.') if False else f'<li><b>{n}</b><em>{format(v,",").replace(",",".")}</em><i style="--w:{v/m*100:.0f}%"></i><span>{x}</span></li>' for n,v,x in RANK)+'</ol><p class="ft">Processos novos em que o tema aparece; um mesmo processo pode tratar de mais de um. Fonte: Tribunal Superior do Trabalho, Coordenadoria de Estatística, “Assuntos mais recorrentes nas Varas do Trabalho”, 1º/1 a 31/12/2025. Sem o item “horas extras de servidor público”, que não se aplica a empresas privadas.</p></section>'
e+=tools()
e+='<section class="lt"><h2>Como o escritório <span class="s">ajuda</span></h2><div class="sv">'+''.join(f'<div class="gl"><span class="si" data-il="{k}"></span><h3>{n}</h3><p>{p}</p><ul>{"".join(f"<li>{x}</li>" for x in L)}</ul></div>' for k,n,p,L in SERV)+'</div></section>'
e+='<section class="navy"><h2>Números para o <span class="s">RH</span></h2><div id="nm" data-t="1"></div></section>'+faq(FAQ_E)
pagina('empresas.html','empresas',e,vivo='empresas.html')

# ---------- ferramentas
passo=lambda L:'<ol class="ps3 rv">'+''.join(f'<li><b>{k+1}</b><div><h3>{a}</h3><p>{b}</p></div></li>' for k,(a,b) in enumerate(L))+'</ol>'
rel=lambda k,p,h:f'<img class="gt" data-p="{p}" src="img/pg-rel-{k}.webp" alt="Página do relatório, com dados fictícios" width="840" height="{h}">'
def leque(p,ks,pre='img/g-',ex='.jpg'):
    n=len(ks);return f'<figure class="li" data-p="{p}"><div class="lq">'+''.join(f'<img src="{pre}{k}{ex}" alt="" width="280" height="397" style="--r:{(j-(n-1)/2)*13:.0f}deg">' for j,k in enumerate(ks))+'</div></figure>'
s=heroi('Simule antes<br>de *decidir*','Meça antes<br>de *decidir*','Responda, veja o resultado na hora e leve o relatório.','15 perguntas sobre a rotina e um plano de ação.',[('Ver as ferramentas','#ferramentas'),('O que elas não fazem','#limites')],[('Ver a ferramenta','#ferramentas'),('O que ela não faz','#limites')],leque('t',['rescisao-1','rescisao-2','direitos-1'],'img/pg-','.webp')+leque('e',['riscos-1','riscos-2','riscos-3'],'img/pg-','.webp'),True)
s+=tools()+breve()
s+='<section class="navy co" id="como"><h2>Pronto em <span class="s">minutos</span></h2>'+passo([('Responda','De 3 a 5 minutos, no celular mesmo.'),('Veja','O resultado aparece na hora.'),('Guarde','O relatório sai em PDF.')])+'</section>'
s+='<section class="lt" id="limites"><h2>O que elas <span class="s">não</span> fazem</h2><p class="li0"><span>São produtos de tecnologia, separados da atuação advocatícia, com finalidade informativa e estimativa. O uso ou a compra não inclui consulta, parecer ou contratação de serviços jurídicos.</span></p><div class="row" style="margin-top:28px"><a class="b o" href="guia.html">Ver os guias em PDF</a></div></section>'
s+=f'<section class="lt" data-p="e" style="background:var(--c2)"><div class="pa"><div><h2>Uma ferramenta para o seu <span class="s">negócio</span></h2><p>Calculadoras, diagnósticos com relatório em PDF e sites, com a identidade visual da sua empresa. Serviço prestado de forma independente da advocacia.</p></div><a class="b" href="{WA}?text={quote("Olá, tenho interesse em uma ferramenta digital para o meu negócio e gostaria de conversar.")}" {NB}>Conversar sobre isso</a></div></section>'
pagina('simule.html','simule',s,vivo='simule.html')

# ---------- guias
card=lambda p,x:f'<a href="{SH}?para={"trabalhador" if p=="t" else "empresa"}#guias" {NB}><img src="img/g-{x[0]}.jpg" alt="Capa do guia" width="280" height="397" loading="lazy"><h3>{x[1]}</h3><p>{x[2]} {x[3]} páginas.</p></a>'
g=heroi('Leia com calma,<br>confira com *checklist*','Sua equipe<br>com *roteiro*','Um tema por guia, do começo ao fim.','Um tema por guia, com checklists para a rotina.',[('Ver os guias','#guias')],[('Ver os guias','#guias')],leque('t',['horas-extras','rescisao','escala-5x2'])+leque('e',['contratar','demitir','pgr-nr1']),True)
g+='<section class="lt" id="guias"><h2 style="margin-bottom:50px">'+tp('Para quem <span class="s">trabalha</span>','Para a sua <span class="s">empresa</span>')+'</h2>'+''.join(f'<div class="gg" data-p="{p}">'+''.join(card(p,x) for x in L)+'</div>' for p,L in GUIAS.items())+'</section>'
g+='<section class="navy co" id="como"><h2>Como você <span class="s">recebe</span></h2>'+passo([('Escolha','O guia do seu tema.'),('Receba','O acesso chega no seu e-mail.'),('Guarde','Fica na sua conta, sem prazo.')])+'<p class="ft">O acesso é enviado logo depois do pagamento pelo Mercado Pago (Pix ou cartão). Edição de dezembro de 2026, com as regras em vigor nessa data: o PDF não muda depois, e novas edições são vendidas à parte. Os guias têm caráter informativo e não substituem a análise de um profissional sobre o caso concreto.</p></section>'
pagina('guia.html','guia',g,vivo='guia.html')

# ---------- na prática
def meta_art(x):
    v=open(f'{REPO}/na-pratica/{x["slug"]}.html').read() if os.path.exists(f'{REPO}/na-pratica/{x["slug"]}.html') else None
    return v
q=lambda s:re.sub('<[^>]+>','',s).replace('"','&quot;')
AUT={"@type":"Person","name":"Allan Oliveira","jobTitle":"Advogado trabalhista","url":U+"/"}
def metas(t,desc,path,img,ld,tipo):
    return f'''<title>{t} · Allan Oliveira</title>
<meta name="description" content="{q(desc)}">
<meta name="theme-color" content="#19203a">
<link rel="canonical" href="{U}{path}">
<meta property="og:type" content="{tipo}"><meta property="og:locale" content="pt_BR"><meta property="og:site_name" content="Allan Oliveira · Advocacia Trabalhista">
<meta property="og:title" content="{q(t)}"><meta property="og:description" content="{q(desc)}"><meta property="og:url" content="{U}{path}"><meta property="og:image" content="{U}{img}">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">{json.dumps(ld,ensure_ascii=False)}</script>'''
M='janeiro fevereiro março abril maio junho julho agosto setembro outubro novembro dezembro'.split()
dt=lambda d:f"{int(d[8:])} de {M[int(d[5:7])-1]} de {d[:4]}"
fo=lambda x,r,lz=' loading="lazy"':f'<img src="{r}img/blog/{x["foto"]}.jpg" alt="{q(x["alt"])}" width="1080" height="668"{lz}>'
desc='O direito do trabalho visto no dia a dia, com o que a lei diz e o que fazer.'
n=heroi('A lei, na<br>*prática*','A lei, na<br>*prática*','Cenas do dia a dia, em dois minutos de leitura.','A rotina da empresa, em dois minutos de leitura.',[('Ler os artigos','#artigos')],[('Ler os artigos','#artigos')],'<figure><span class="or" aria-hidden="true"></span><span class="msa" data-p="t"><img class="gt" src="img/pg-pratica-t.webp" alt="Allan Oliveira de camisa clara" width="100" height="100"></span><img class="gt" data-p="e" src="img/pg-pratica-e.webp" alt="Allan Oliveira de blazer azul e óculos" width="100" height="100"></figure>',True)
for k in 'te':
    w,h=Image.open(f'{OUT}/img/pg-pratica-{k}.webp').size;n=n.replace(f'pg-pratica-{k}.webp" alt="Allan Oliveira de {"camisa clara" if k=="t" else "blazer azul e óculos"}" width="100" height="100"',f'pg-pratica-{k}.webp" alt="Allan Oliveira de {"camisa clara" if k=="t" else "blazer azul e óculos"}" width="{w}" height="{h}"')
def lista(p):
    L=[x for x in A if PUB(x)==p];um=len(L)%2
    return ''.join(f'<a{" class=pr1" if um and k==0 else ""} href="na-pratica/{x["slug"]}.html">{fo(x,"")}<span><small>{mins(x)} min de leitura</small><h2>{x["titulo"]}</h2><p>{x["linha"]}</p></span></a>' for k,x in enumerate(L))
n+='<section class="lt" id="artigos">'+''.join(f'<div class="ar2" data-p="{p}">'+lista(p)+'</div>' for p in 'te')+'</section>'
ld={"@context":"https://schema.org","@type":"Blog","name":"Na prática","description":desc,"url":U+"/na-pratica.html","inLanguage":"pt-BR","author":AUT}
pagina('na-pratica.html','na-pratica',n,meta=metas('Na prática',desc,'/na-pratica.html','/img/og-allan-2.jpg',ld,'website'))
for k,x in enumerate(A):
    pubart=PUB(x);r='../';ct=x['cta'];path=f'/na-pratica/{x["slug"]}.html';img=f'/img/blog/{x["foto"]}.jpg'
    ld={"@context":"https://schema.org","@type":"Article","headline":x['titulo'],"description":x['linha'],"image":U+img,"datePublished":x['data'],"inLanguage":"pt-BR","author":AUT,"mainEntityOfPage":U+path}
    ou=[y for y in A[k+1:]+A[:k] if PUB(y)==pubart][:3]
    b=f'''<article><header class="navy at0" id="inicio"><a class="vo" href="{r}na-pratica.html">← Na prática</a><h1>{x['titulo']}</h1><p class="le">{x['lead']}</p><div class="by"><img src="{r}img/allan-autor.jpg?v=5" alt=""><span><b>Allan Oliveira</b>Advogado trabalhista, OAB/SP 514.374<br><time datetime="{x['data']}">{dt(x['data'])}</time> · {mins(x)} min de leitura</span></div></header>
<div class="tx0" style="padding-inline:var(--x)">{fo(x,r,'').replace('<img ','<img class="cp" ')}<div class="at">
{x['corpo']}
<div class="sum"><h2>Em resumo</h2><ul>{''.join(f'<li>{y}</li>' for y in x['resumo'])}</ul></div>
<div class="cta"><h2>{ct[0]}</h2><p>{ct[1]}</p><a class="b" href="{ct[3]}" {NB}>{ct[2]}</a></div>
<div class="base"><h2>Base legal</h2><p>{x['base']}</p><p>Conteúdo informativo. Cada caso precisa ser analisado individualmente.</p></div></div></div></article>
<section class="lt"><h2>Continue <span class="s">lendo</span></h2><div class="ar3">'''+''.join(f'<a href="{y["slug"]}.html">{fo(y,r)}<small>{mins(y)} min de leitura</small><h3>{y["titulo"]}</h3><p>{y["linha"]}</p></a>' for y in ou)+'</div></section>'
    pagina(f'na-pratica/{x["slug"]}.html','artigo',b,r=r,meta=metas(x['titulo'],x['lead']+' '+x['linha'],path,img,ld,'article'))
pubart=''

# ---------- links e não encontrada
bt=lambda p,h,a,b,cl='gl':f'<a class="go0 {cl}"{p} href="{h}"><span>{a}<small>{b}</small></span><i aria-hidden="true" style="font-style:normal">→</i></a>'
l=f'''<main class="navy lk"><img class="fc0" src="img/allan-links.jpg" alt="Allan Oliveira"><h1>Allan Oliveira</h1><p>Advocacia e Consultoria Jurídica<br>OAB/SP 514.374</p><div class="sw" role="group" aria-label="Quem é você?"><button aria-pressed="true" data-a="t">Sou trabalhador</button><button aria-pressed="false" data-a="e">Sou empresa</button></div>
{bt(' data-wa',WA,'Falar pelo WhatsApp','Resposta em até 24 horas','pri')}{bt(' data-p="t"',SH+'?para=trabalhador','Ferramentas','Calcule a rescisão e confira direitos')}{bt(' data-p="e"',SH+'?ferramenta=risco','Análise de riscos','15 perguntas sobre a sua empresa')}{bt('','guia.html','Guias em PDF','Um tema por guia, com checklists')}{bt(' data-p="t"','direitos.html','Seus direitos','Escolha o que aconteceu')}{bt(' data-p="e"','empresas.html','Sua empresa','Prevenção, defesa e contratos')}{bt('','na-pratica.html','Na prática','Artigos de dois minutos')}
<div class="so2 mi" data-so></div><p class="ft">Conteúdo de caráter informativo. As informações e ferramentas não constituem consulta ou parecer jurídico e não representam promessa de resultado.</p><p class="fp"><button type="button" id="pvb">Política de privacidade</button><button type="button" id="sgb" class="lz">{LAMPADA}Sugestões de melhoria</button></p></main>'''
pagina('links.html','links',l,vivo='links.html')
z=heroi('Esta página<br>*mudou*',None,'Ou o endereço foi digitado errado. Escolha por onde continuar.',None,[('Voltar ao início','index.html'),('Ver as ferramentas','simule.html')],None,foto('pg-404.webp','Allan Oliveira de suéter preto, braços cruzados'))
pagina('404.html','404',z,vivo='404.html')

css=open(AQ+'/base.css').read().replace('#np','.np').replace('#gs','.rl[id^=gs]').replace('body{margin:0;','body{margin:0;overflow-wrap:break-word;')
open(OUT+'/novo.css','w').write(css+open(AQ+'/paginas.css').read())
open(OUT+'/novo.js','w').write(open(AQ+'/novo.js').read())
print('ok',len(A),'artigos')

if OUT==REPO:
    s=open(OUT+'/sitemap.xml').read();s=re.sub(r'  <url><loc>[^<]*/na-pratica.*?</url>\n','',s)
    novo=f'  <url><loc>{U}/na-pratica.html</loc><lastmod>{max(a["data"] for a in A)}</lastmod></url>\n'+''.join(f'  <url><loc>{U}/na-pratica/{a["slug"]}.html</loc><lastmod>{a["data"]}</lastmod></url>\n' for a in A)
    open(OUT+'/sitemap.xml','w').write(s.replace('</urlset>',novo+'</urlset>'))
