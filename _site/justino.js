/* Justino, o assistente virtual do site. Conversa guiada, com respostas prontas e conferidas (sem IA).
   Nada é guardado no navegador; as respostas só são enviadas ao escritório depois que a pessoa confirma. */
(()=>{
const ROSTO='<svg class="jus" viewBox="0 0 64 64" aria-hidden="true"><path class="c" d="M15 4h34a10 10 0 0 1 10 10v19a10 10 0 0 1-10 10H22L10 52V41.500A10 10 0 0 1 5 33V14A10 10 0 0 1 15 4z"/><g class="oc"><circle cx="22" cy="20" r="8.500"/><circle cx="42" cy="20" r="8.500"/><path d="M30.500 20h3"/></g><g class="o"><ellipse cx="22" cy="20" rx="4.200" ry="5.400"/><ellipse cx="42" cy="20" rx="4.200" ry="5.400"/><circle class="l" cx="23.600" cy="18" r="1.600"/><circle class="l" cx="43.600" cy="18" r="1.600"/></g><path class="b" d="M24 33q8 7 16 0"/><path class="g" d="M32 48.500l-11-5.500v12zM32 48.500l11-5.500v12z"/><circle class="n" cx="32" cy="48.700" r="3.200"/></svg>';
const st=document.createElement('style');st.textContent=`
.pcb{position:fixed;right:18px;bottom:88px;z-index:15;height:58px;padding:0 22px 0 18px;border:1px solid #dfb97f99;border-radius:29px;background:#141a35;color:#fff;font-family:inherit;font-size:16px;font-weight:500;line-height:1;display:flex;align-items:center;gap:10px;cursor:pointer;box-shadow:0 10px 26px #0a0e2455}
.jus{display:block;flex:none;overflow:visible}.jus .c{fill:#e9c78d}.jus .o ellipse{fill:#141a35}.jus .l{fill:#fff}.jus .b{fill:none;stroke:#141a35;stroke-width:3;stroke-linecap:round}.pcm a{color:#8a5a12;font-weight:600;text-decoration:underline;overflow-wrap:anywhere}.jus .oc{fill:#f6e6c8;stroke:#141a35;stroke-width:2.400}.jus .g{fill:#c0463a;stroke:#141a35;stroke-width:2;stroke-linejoin:round}.jus .n{fill:#c0463a;stroke:#141a35;stroke-width:2}
.jus .o{transform-box:fill-box;transform-origin:center;transition:transform .25s}
.pcb .jus{width:40px;height:40px;margin-left:-6px}
.pcb::before{content:"";position:absolute;inset:-1px;border-radius:inherit;border:2px solid #dfb97f;pointer-events:none;opacity:0}
.pco{position:fixed;right:18px;bottom:158px;z-index:15;width:min(262px,calc(100vw - 36px));padding:14px 44px 14px 17px;border-radius:20px 20px 5px 20px;background:#fffdf8;color:#141a35;font-size:16px;line-height:1.4;box-shadow:0 12px 34px #0a0e2466;cursor:pointer;border:0;text-align:left;font-family:inherit}
.pco b{display:block;font-weight:600}.pco[hidden],.pcx[hidden]{display:none}
.pcx{position:fixed;z-index:16;width:44px;height:44px;border:0;background:none;color:#5b607a;font-size:22px;line-height:1;cursor:pointer;right:18px;bottom:0}
.pch .jus{width:46px;height:46px}.pcp.pensa .pch .o{transform:translate(2.500px,-3px)}
.pcm .d{display:flex;gap:6px;align-items:center;height:47px}.pcm .d i{width:8px;height:8px;border-radius:50%;background:#8a6a35}
@media(prefers-reduced-motion:no-preference){
.jus .o{animation:jp 5.200s infinite}.pcp.pensa .jus .o{animation:none}@keyframes jp{0%,94%,100%{transform:none}97%{transform:scaleY(.08)}}
.pcb .jus{animation:jo 7s ease-in-out infinite}@keyframes jo{0%,78%,100%{transform:none}82%{transform:rotate(-11deg)}87%{transform:rotate(9deg)}92%{transform:rotate(-5deg)}}
.pcb::before{animation:jr 7s ease-out infinite}@keyframes jr{0%,76%{opacity:0;transform:none}80%{opacity:.8}100%{opacity:0;transform:scale(1.350)}}
.pcp:not([hidden]){animation:ja .32s cubic-bezier(.2,.8,.2,1)}@keyframes ja{from{opacity:0;transform:translateY(26px) scale(.94)}}
.pcp{transform-origin:100% 100%}.pcm p{animation:jm .26s ease-out}@keyframes jm{from{opacity:0;transform:translateY(9px)}}
.pco{animation:jm .35s ease-out}.pcm .d i{animation:jd 1.100s infinite}.pcm .d i:nth-child(2){animation-delay:.15s}.pcm .d i:nth-child(3){animation-delay:.3s}@keyframes jd{0%,60%,100%{transform:none}30%{transform:translateY(-6px)}}}
.pcb[hidden],.pcp[hidden]{display:none}
.pcp{position:fixed;right:18px;bottom:18px;z-index:40;width:390px;height:min(640px,calc(100dvh - 36px));display:flex;flex-direction:column;border-radius:24px;overflow:hidden;background:#fffdf8;color:#141a35;box-shadow:0 24px 70px #0a0e2470}
.pch{display:flex;align-items:center;gap:12px;padding:16px 14px 16px 20px;background:#141a35;color:#fff}
.pch div{flex:1}.pch b{display:block;font:400 21px/1.2 "Playfair Display",serif}.pch small{font-size:13.5px;color:#e6dcc8}
.pch button{width:44px;height:44px;border:0;border-radius:50%;background:none;color:#fff;font-size:28px;line-height:1;cursor:pointer}
.pcm{flex:1;overflow-y:auto;padding:18px;display:flex;flex-direction:column;gap:10px;overscroll-behavior:contain}
.pcm p{margin:0;max-width:86%;padding:12px 15px;border-radius:18px;font-size:16px;line-height:1.45;overflow-wrap:anywhere}
.pcm .a{background:#f8f0e2;border-bottom-left-radius:5px;align-self:flex-start}.pcm .v{background:#212b55;color:#fff;border-bottom-right-radius:5px;align-self:flex-end}
.pcs a{display:flex;align-items:center;text-decoration:none}.pcs .p{background:#141a35;color:#fff}.pcm .a{white-space:pre-line}.pcs{display:flex;flex-wrap:wrap;gap:8px;padding:0 18px 12px}.pcs button,.pcs a{min-height:44px;padding:0 16px;border:1px solid #141a3555;border-radius:22px;background:#fff;color:#141a35;font-family:inherit;font-size:16px;font-weight:500;cursor:pointer}
.pcp form{display:flex;align-items:flex-end;gap:8px;padding:12px 14px 6px;border-top:1px solid #141a351f}
.pcp textarea{flex:1;min-width:0;height:50px;max-height:130px;padding:12px 16px;resize:none;-webkit-appearance:none;appearance:none;margin:0;border:1px solid #141a3555;border-radius:24px;background:#fff;color:#141a35;font-family:inherit;font-size:17px;font-weight:400;line-height:1.4}
.pcp form button{width:48px;height:48px;border:0;border-radius:50%;background:#141a35;color:#dfb97f;font-size:22px;cursor:pointer}
.pcn{margin:0;padding:4px 18px 14px;font-size:13px;line-height:1.4;color:#5b607a;text-align:center}
.pcb:focus-visible,.pcp :focus-visible{outline:3px solid #c08a3e;outline-offset:2px}
@media(max-width:860px){.pcb{right:max(12px,50% - 270px);bottom:90px;width:64px;height:64px;padding:0;justify-content:center;border-radius:50%}.pcb span{display:none}.pcb .jus{width:43px;height:43px;margin:3px 0 0}.pco{right:max(12px,50% - 270px);bottom:166px}}
@media(max-width:560px){.pcp{inset:0;width:auto;height:100dvh;border-radius:0}}
@media(max-width:350px){.pcb{bottom:154px;width:56px;height:56px}.pcb .jus{width:37px;height:37px}.pco{bottom:222px}}`;document.head.append(st);
const h=document.createElement('div');h.innerHTML=`<button class="pcb" aria-label="Falar com o Justino, assistente virtual">${ROSTO}<span>Falar com o Justino</span></button>
<button class="pco" hidden><b>Oi, eu sou o Justino!</b><span>Aconteceu alguma coisa no trabalho? Conta para mim.</span></button><button class="pcx" aria-label="Fechar aviso" hidden>×</button>
<div class="pcp" role="dialog" aria-label="Conversa com o Justino" hidden><div class="pch">${ROSTO}<div><b>Justino</b><small>Assistente virtual do escritório</small></div><button aria-label="Fechar">×</button></div><div class="pcm" aria-live="polite"></div><div class="pcs"></div><form><textarea rows="1" aria-label="Escreva a sua mensagem" placeholder="Escreva aqui" enterkeyhint="send"></textarea><button aria-label="Enviar">↑</button></form><p class="pcn">Assistente automático. Não envie documentos nem senhas.</p></div>`;document.body.append(h);
const $=s=>h.querySelector(s),b=$('.pcb'),p=$('.pcp'),m=$('.pcm'),s=$('.pcs'),i=$('textarea');
/* telefone: confere o DDD e a quantidade de números */
const DDD=new Set('11 12 13 14 15 16 17 18 19 21 22 24 27 28 31 32 33 34 35 37 38 41 42 43 44 45 46 47 48 49 51 53 54 55 61 62 63 64 65 66 67 68 69 71 73 74 75 77 79 81 82 83 84 85 86 87 88 89 91 92 93 94 95 96 97 98 99'.split(' '));
function fone(x){
  const a=x.match(/\+?\d[\d\s().-]*\d|\(\d[\d\s().-]*\d/g);if(!a)return null;
  const c=a.sort((p,q)=>q.replace(/\D/g,'').length-p.replace(/\D/g,'').length)[0];let n=c.replace(/\D/g,'');
  if(n.length<4)return null;if(/^55\d{10,11}$/.test(n))n=n.slice(2);if(/^0\d{10,11}$/.test(n))n=n.slice(1);
  const ok=DDD.has(n.slice(0,2))&&(/^\d\d9\d{8}$/.test(n)||/^\d\d[2-5]\d{7}$/.test(n));
  if(!ok)return{ok};const f=`(${n.slice(0,2)}) ${n.slice(2,-4)}-${n.slice(-4)}`;return{ok,f,x:x.replace(c,f).replace(/\((?=\()/,'')}}

const WA='https://wa.me/5524999120047',U='https://allanoliveiraadv.com.br/',LEAD='https://pagamento.allanoliveiraadv.com.br/lead';
const sa=x=>x.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
/* dúvidas: [assunto, resposta]. Regra geral, conferida em dezembro de 2026 */
const REGRA=' É a regra geral: cada caso tem detalhes que o advogado analisa.';
const D=[
[/justino|seu nome|quem (e|eh) voce|por que (esse|este) nome/,'Eu me chamo Justino porque sou o assistente virtual mais justo que você vai conhecer, e o funcionário mais fiel do escritório. Sigo os princípios da casa: clareza, ética e cuidado. E a frase que guia o trabalho por aqui: “Ninguém deveria perder um direito por não saber que ele existe.”'],
[/\brobo\b|inteligencia artificial|chatbot|(voce|tu|isso|aqui) (e|eh) (um |uma )?(ia|humano|maquina|advogad|pessoa|gente)|(falar|falo|falando) com (um |uma )?(ia|humano|maquina|pessoa)|pessoa de verdade/,'Sou um assistente virtual, não uma pessoa nem um advogado. Mas escuto com atenção e carinho: anoto a sua história e tiro dúvidas gerais. Quem analisa o caso é o advogado Allan Oliveira, OAB/SP 514.374.'],
[/como (voce )?funciona|o que voce faz|como e que funciona/,'É simples: você me conta o que aconteceu, eu faço algumas perguntas e mostro um resumo. Só depois que você confirma eu envio tudo ao escritório, que responde pelo WhatsApp.'],
[/privacidade|meus dados|lgpd|sigilo|seguro (te |lhe )?(contar|falar)/,'As suas respostas só são enviadas depois que você confirma, e servem só para responder ao seu contato. O escritório não vende nem compartilha esses dados para propaganda. Você pode pedir para corrigir ou excluir pelo e-mail allanoliveiraadv@outlook.com.'],
[/^(?!.*(custa|valor|preco|cobra|gratis|gratuit|\bpag[ao]|\b(a|na|da|minha) (empresa|loja)\b|chefe|patrao|hora.? extra|recebo|\bfaco\b|trabalh)).*((qual|me (passa|manda|da)|cade).{0,12}endereco|endereco (de voces|do (escritorio|advogado))|onde (fica|e|esta|que fica)\b.{0,12}(escritorio|voces|advogado)|onde (voces|o escritorio) (fica|esta|atende)|^onde fica\W*$|(atend\w*|consulta)( \S+){0,3} (online|on.?line|a distancia|por video|presencial\w*|outr[ao]s? (cidades?|estados?)|brasil)|(voces?|escritorio|advogado) (abre|funciona|atende)m?\b.{0,40}(\bhoras?\b|horario|domingo|sabado|feriado|noite|madrugada|agora|hoje|cidade|estado|regiao|brasil|online)|horario (de|do) (atendimento|funcionamento|escritorio))/,'O atendimento é online, para todo o Brasil, e o escritório funciona 24 horas: você pode escrever a qualquer hora. O endereço é Rua Doutor João Cabral Flexa, 197, Cabral, Resende/RJ, CEP 27535-010.'],
[/consulta(?! (o |do )?fgts)|honorario|(voces?|advogado|escritorio|justino) cobra|cobra(m)? (quanto|pela|para (falar|atender))|e (cobrado|pago)\b|gratis|gratuit|de graca/,'Esta conversa não custa nada, mas não é uma consulta. A consulta é paga, dura 1 hora e o valor o escritório informa pelo WhatsApp.'],
[/seguro.?desemprego/,'O seguro-desemprego é para quem foi dispensado sem justa causa e cumpre o tempo de trabalho exigido: 12 meses nos últimos 18, no primeiro pedido; 9 meses nos últimos 12, no segundo; e os 6 meses anteriores à dispensa, nos demais.'+REGRA,'direitos.html'],
[/aviso.?previo|\baviso\b.*(dias|cumpr|trabalh)/,'O aviso prévio é de 30 dias, mais 3 dias por ano completo na empresa, até 90. Os dias a mais valem quando é a empresa que dispensa.'+REGRA,'simule.html'],
[/decimo terceiro|\b13 ?(º|o)(?![a-z0-9])|\b13 salario/,'O 13º vale 1/12 do salário para cada mês com 15 dias ou mais de trabalho. A primeira parte sai até 30 de novembro, e a segunda, até 20 de dezembro.'+REGRA],
[/assedi|humilh|xing|persegui/,'Humilhação, perseguição e ameaça no trabalho podem caracterizar assédio e gerar indenização, conforme as provas. Anote datas e quem presenciou, e guarde as mensagens. Se houver perigo, ligue 190.'+REGRA,'na-pratica/cobranca-ou-assedio-moral.html'],
[/atestado/,'O atestado médico justifica a falta. Em regra, a empresa paga os primeiros 15 dias de afastamento seguidos e, depois disso, o caso vai para o INSS.'+REGRA],
[/domingo|feriado/,'Quem trabalha em feriado ou no dia de descanso tem, em regra, folga em outro dia ou pagamento em dobro.'+REGRA],
[/vale.?transporte/,'O desconto do vale-transporte é de até 6% do salário básico. O que passar disso é pago pela empresa.'+REGRA],
[/(?<!sem )justa causa/,'A justa causa exige uma falta grave prevista na lei e uma punição proporcional, aplicada logo depois do fato. Em regra, ficam o saldo de salário e as férias vencidas. Ela pode ser discutida na Justiça.'+REGRA,'direitos.html'],
[/rescisao indireta/,'A rescisão indireta é para quando a empresa comete falta grave, como não pagar o salário ou não depositar o FGTS. Se for reconhecida, os valores são os da dispensa sem justa causa. Antes de parar de trabalhar, fale com o advogado.','direitos.html'],
[/(ped(i|ir|iu|e|indo|isse) (a |minha |minhas |as |para |pra )?(demissao|contas?|sair))|pedido de demissao/,'Quem pede demissão recebe, em regra, saldo de salário, 13º proporcional e férias com 1/3. Não há multa de 40%, saque do FGTS nem seguro-desemprego.'+REGRA,'simule.html'],
[/acordo(?! coletiv| ou convencao)/,'No acordo entre as partes, a multa e o aviso indenizado caem pela metade, dá para sacar 80% do FGTS e não há seguro-desemprego.'+REGRA,'direitos.html'],
[/prazo.*(process|justica|acao)|quanto tempo.*(process|justica|entrar)|2 anos|dois anos/,'Em regra, dá para entrar com a ação até 2 anos depois da saída, e ela alcança os últimos 5 anos. Quem já saiu não deve deixar para depois.'],
[/(prazo|quando|dias|demora).*(rescisao|acerto|verbas)|(rescisao|acerto).*(prazo|quando|dias)/,'O pagamento da rescisão deve sair em até 10 dias corridos depois do fim do contrato. O atraso pode gerar multa de 1 salário.'+REGRA,'simule.html'],
[/rescisao|acerto|mandad[oa]s? embora|demitid|demissao|dispensad/,'Na dispensa sem justa causa entram, em regra, saldo de salário, aviso prévio, 13º e férias proporcionais com 1/3, multa de 40% e saque do FGTS. O seguro-desemprego depende de cumprir as exigências. A Calculadora de Rescisão ajuda a conferir os valores.','simule.html'],
[/fgts/,'Em regra, a empresa deposita 8% do salário por mês. Dá para conferir cada depósito no aplicativo FGTS.','na-pratica/empresa-nao-depositou-fgts.html'],
[/hora extra|horas extras|banco de horas/,'A hora extra vale pelo menos 50% a mais, ou pode ser compensada dentro das regras do banco de horas.'+REGRA,'guia.html'],
[/5x2|6x1|escala|jornada|horas por semana/,'Desde 16/12/2026, a regra geral é de até 8 horas por dia e 42 por semana, com 2 folgas semanais. Em 16/12/2027 o limite cai para 40 horas. Há exceções, e a escala 12x36 tem regras próprias.','na-pratica/escala-5x2-hora-extra.html'],
[/almoco|intervalo/,'Em jornada acima de 6 horas, o intervalo para refeição é, em regra, de no mínimo 1 hora. Entre um dia e outro são 11 horas de descanso.'+REGRA],
[/noturno/,'Na cidade, o trabalho das 22h às 5h tem, em regra, adicional de 20%.'+REGRA],
[/insalubr|pericul/,'A insalubridade é de 10%, 20% ou 40%, em regra sobre o salário mínimo. A periculosidade é de 30% sobre o salário-base. As duas dependem de perícia e não se somam.','guia.html'],
[/ferias/,'Em regra, são 30 dias de férias a cada 12 meses de trabalho, com 1/3 a mais, tiradas nos 12 meses seguintes. Fora desse prazo, o pagamento é em dobro.'+REGRA],
[/salario.{0,12}atras|atraso.*salario|quinto dia|dia.*pagamento/,'O salário deve ser pago até o 5º dia útil do mês seguinte.'+REGRA],
[/licenca.?paternidade/,'A partir de 01/01/2027, a licença-paternidade é de 10 dias. Antes dessa data, eram 5. Empresas do programa Empresa Cidadã podem ter prazo maior.'],
[/sem (registro|carteira)|\bpj\b|vinculo/,'Quando há rotina de empregado, chefe, frequência e pagamento, o vínculo pode ser discutido, mesmo sem carteira ou como PJ. O tema PJ está em análise no STF.','na-pratica/pj-ou-empregado.html'],
[/acidente|\bcat\b|afastad|doenca/,'No acidente ou na doença do trabalho, a empresa deve emitir a CAT. Em regra, ela paga os primeiros 15 dias de afastamento.'+REGRA,'guia.html'],
[/ferramenta|calculadora|simulador|calcular/,'O site tem 3 ferramentas: a Calculadora de Rescisão, o Simulador de Direitos e a Análise de Riscos, para empresas. O acesso vale por 12 meses e cada uma tem um vídeo de 1 minuto que ensina a usar.','simule.html'],
[/\bguias?\b|\bpdf\b/,'São 13 guias em PDF, em linguagem simples, para trabalhadores e para empresas: rescisão, horas extras, gestante, assédio, contratação e outros temas.','guia.html'],
[/preco|quanto custa|valor (d[aeo]s? )?(ferramenta|guia|compra)|qual o valor\W*$/,'Os preços das ferramentas e dos guias aparecem na loja, antes da compra. O valor da consulta o escritório informa pelo WhatsApp.','loja'],
[/^(?!.*(\b(meu|minha|nosso|nossa) (chefe|patrao|gerente|encarregado|supervisor|colega|nome|empresa)|me chamo)).*(\ball?an\b|quem (e|eh|seria) (o |esse |este |seu |teu )?(advogado|doutor|dr|dono|chefe|chefinho)\b|\boab\b|(seu|teu) (chefe|chefinho)\b|quem (te |lhe )?criou( voce| o justino)?|(sobre|conhece|nome d)o? ?(advogado|doutor|dr)\b|advogado (e|eh) (bom|confiavel|de verdade|registrado|especialista))/,'Allan Oliveira é o advogado do escritório, inscrito na OAB/SP sob o nº 514.374. É mineiro de Juiz de Fora, atua na área trabalhista e conhece a rotina das empresas por dentro: trabalhou em indústrias e no RH. Atende trabalhadores e empresas, online, em todo o Brasil. É ele quem analisa o que você me conta.'],
[/\bsite\b|escritorio|quem atende|onde fica|horario de atendimento/,'O escritório é do advogado Allan Oliveira, OAB/SP 514.374, e atua na área trabalhista, para trabalhadores e para empresas. No site há explicações sobre direitos, ferramentas, guias e artigos grátis. O contato é pelo WhatsApp, com resposta em até 24 horas.']];
/* preços ao vivo da loja: mudam aqui quando mudam lá */
let PR=0;const puxa=()=>{if(PR)return;PR={};fetch('https://pagamento.allanoliveiraadv.com.br/precos.json').then(r=>r.json()).then(d=>{for(const k in d)if(/^\d+,\d\d$/.test(d[k]))PR[k]=d[k]}).catch(()=>{PR=0})};
const custa=k=>PR&&PR[k]?' Custa R$ '+PR[k]+', em pagamento único.':' O preço aparece na loja.';
const doisP=k=>PR&&PR[k]&&PR[k+'-pro']?` O Básico custa R$ ${PR[k]} e o Pro, R$ ${PR[k+'-pro']}, em pagamento único.`:' Os preços aparecem na loja.';
/* os 13 guias: [assunto, chave na loja, nome, o que traz] */
const GUIAS=[
[/evitar.*indireta/,'evitar-rescisao-indireta','Como evitar a rescisão indireta','o que o TST decidiu, quanto custa e as rotinas que previnem'],
[/indireta/,'rescisao-indireta','Rescisão indireta: você se enquadra?','um checklist para o seu caso, o que se recebe e como reunir provas'],
[/hora|noturno/,'horas-extras','Horas extras, banco de horas e adicional noturno','como calcular, reflexos, intervalos e provas'],
[/insalubr|pericul|adicional|adicionais/,'adicionais','Insalubridade e periculosidade','quem tem direito, valores, laudo, EPI e reflexos'],
[/gestante|gravid|maternidade|paternidade|licenca/,'gestante-licencas','Gestante, maternidade e paternidade','estabilidade, licença-maternidade e a nova licença-paternidade'],
[/doenca|acidente|afastamento|inss|atestado/,'afastamento-inss','Doença, acidente e afastamento pelo INSS','atestado, benefício do INSS, CAT e estabilidade'],
[/assedio/,'assedio','Assédio no trabalho','como reconhecer, reunir provas e a quem recorrer'],
[/contrat(ar|acao)|admissao/,'contratar','Como contratar certo','CLT, parcial, horista, intermitente, PJ, estágio e checklist de admissão'],
[/demitir|passivo/,'demitir','Como demitir sem gerar passivo','estabilidades, justa causa, aviso, prazos e documentos'],
[/pgr|nr.?0?1\b|psicossocia/,'pgr-nr1','PGR, NR-1 e riscos psicossociais','inventário de riscos, plano de ação e saúde mental no trabalho'],
[/5 ?x ?2|6 ?x ?1|escala/,'escala-5x2','Nova escala 5x2','o fim da escala 6x1, com checklist do trabalhador e da empresa'],
[/rescisao|acerto|demissao|demitid/,'rescisao','O que conferir na sua rescisão','verbas por tipo de saída, checklist do termo, FGTS e prazos'],
[/direitos/,'direitos-trabalhistas','Direitos trabalhistas do começo ao fim','da admissão à segurança no trabalho, tema por tema']];
const guiaDe=t=>{if(!/\bguias?\b|\bpdf\b|\be-?book|apostila/.test(t))return;const g=GUIAS.find(g=>g[0].test(t));
return g?[0,`O guia “${g[2]}” traz ${g[3]}. É em PDF, com checklists.`+custa('guia-'+g[1]),'loja']:/quanto|preco|valor|gratis|gratuit|custa/.test(t)?[0,'São 13 guias em PDF, vendidos separadamente na loja.'+(PR&&PR['guia-rescisao']?' Cada um custa R$ '+PR['guia-rescisao']+', em pagamento único.':''),'loja']:0};
/* o escritório, os serviços e as ferramentas */
const ESC=[
[/(diferenca|versao|plano|escolh|melhor).*\b(pro|basic[oa])\b|\bbasic[oa] (e|ou) (o |a )?pro\b/,()=>'O Básico faz a conta ou a análise e gera o relatório em PDF. O Pro traz tudo do Básico, mais detalhes e situações especiais, e inclui 1 orientação individual sobre o seu relatório, pelo WhatsApp, agendada em até 7 dias após a compra. Nos dois, o acesso vale por 12 meses.','loja'],
[/como (eu )?(compro|comprar|faco (para|pra) comprar)|(ferramenta|guia|relatorio|loja|\bcompra\b|calculadora).*(\bpix\b|cartao|pagamento)|aceita\w* (pix|cartao)|tem mensalidade|e assinatura/,'A compra é feita na loja, por Pix ou cartão, pelo Mercado Pago. É pagamento único, sem mensalidade, e o acesso chega no seu e-mail.','loja'],
[/combo|(as )?duas (ferramentas|juntas)/,()=>'O Combo do trabalhador junta a Calculadora de Rescisão e o Simulador de Direitos por um preço menor do que comprar as duas separadas.'+doisP('combo'),'loja'],
[/calculadora|ferramenta.*(rescis|acerto)|calcul\w* (a |minha |o |meu )+(rescisao|acerto)/,()=>'A Calculadora de Rescisão mostra, verba por verba, quanto deve vir no fim do contrato, com INSS, IR e FGTS. Leva de 3 a 5 minutos e gera um relatório em PDF. O resultado é uma estimativa.'+doisP('rescisao'),'loja'],
[/simulador|ferramenta.*direito/,()=>'No Simulador de Direitos, você escolhe o seu cargo, entre mais de 90, responde às perguntas e vê o que pode se aplicar ao seu caso e quais provas guardar. Leva de 5 a 10 minutos.'+doisP('direitos'),'loja'],
[/analise de riscos?|ferramenta.*risco|risco trabalhista/,()=>'A Análise de Riscos é para empresas: perguntas sobre a rotina, índice de risco de 0 a 100% e exposição estimada. Leva de 3 a 5 minutos. O Pro traz a comparação com o seu setor e um plano de ação de 30, 60 e 90 dias.'+doisP('risco'),'loja'],
[/(quanto|preco|valor).*(ferramenta|loja)/,()=>'As ferramentas são a Calculadora de Rescisão, o Simulador de Direitos e a Análise de Riscos.'+(PR&&PR.rescisao&&PR.direitos&&PR.risco?` Hoje, o Básico custa R$ ${PR.rescisao}, R$ ${PR.direitos} e R$ ${PR.risco}, nessa ordem, em pagamento único.`:' Os preços aparecem na loja.'),'loja'],
[/registr\w* .{0,12}marca|\binpi\b|patente|proteger (um |o |meu )?(software|aplicativo|sistema)/,'O escritório cuida do registro de marcas e patentes no INPI e da proteção de software. Conte o que você quer proteger, e eu anoto.','empresas.html'],
[/multas? (d[aeo]s? )?(frota|transito)/,'O escritório faz recursos de multas da frota de empresas. Conte o que aconteceu, e eu anoto.','empresas.html'],
[/divorcio|pensao alimenticia|inventario d|advogado criminal|usucapiao/,'O foco do escritório é a área trabalhista. Para esse assunto, vale confirmar direto pelo WhatsApp.'],
[/areas? (de|em que|que) (atua|voces|o)|area do direito|(voces|escritorio|advogado|allan) atuam?\b|especialidade|que tipo de (caso|causa)|o que (e que )?(voces|o escritorio|esse escritorio) (faz|fazem|oferece)|(quais|que) (sao )?(os )?servicos|servicos (do escritorio|que voces|oferecid)|voces (cuidam|pegam|defendem)/,'O escritório atua na área trabalhista.\n\nPara o trabalhador: rescisão, horas extras, FGTS, assédio, estabilidade, acidente de trabalho, vínculo sem carteira e outros direitos.\n\nPara a empresa: prevenção, com consultoria, auditoria, contratos, treinamentos, canal de denúncias e LGPD trabalhista; e defesa, com processos, acordos e fiscalizações.\n\nTambém cuida de marcas, patentes, software e recursos de multas da frota.'],
[/lei nova|leis novas|nova lei|novas leis|mudou na (lei|clt)|mudancas? na (lei|clt)|(voce|justino).*atualizad/,'As mudanças mais recentes que eu conheço são: a jornada de até 42 horas por semana, com 2 folgas, desde 16/12/2026; o contrato de primeiro emprego, desde 29/12/2026; e, a partir de 01/01/2027, a licença-paternidade de 10 dias e o salário mínimo de R$ 1.743.','na-pratica.html'],
[/(contrato|lei|programa|vaga) (de |do )?primeiro emprego|o que.*primeiro emprego|^primeiro emprego\W*$/,'O contrato de primeiro emprego vale desde 29/12/2026, pela Lei 15.601. É para quem tem de 18 a 29 anos e nunca teve vínculo formal, sem contar experiência, intermitente e avulso. Dura de 6 a 24 meses e só serve para vagas novas. O FGTS é menor: 2%, 4% ou 6%, conforme a empresa. Quem está fora da escola tem 2 meses para voltar a estudar.'+REGRA],
[/salario minimo/,'A partir de 01/01/2027, o salário mínimo nacional é de R$ 1.743. Quem trabalha a jornada completa não pode receber menos que o mínimo. A sua categoria ou o seu estado podem ter um piso maior.'+REGRA]];
/* assuntos que têm preferência quando a pergunta mistura temas */
const D1=[
[/licenca.?maternidade/,'A licença-maternidade é, em regra, de 120 dias, sem prejuízo do emprego e do salário. Em empresas do programa Empresa Cidadã, pode chegar a 180.'+REGRA,'guia.html'],
[/gravid|gestante|gestacao/,'Em regra, a gestante não pode ser dispensada sem justa causa da gravidez até 5 meses depois do parto, mesmo que a empresa não soubesse.'+REGRA,'guia.html'],
[/multa.*(fgts|40)|40 ?%/,'Na dispensa sem justa causa, a multa é de 40% sobre os depósitos do FGTS de todo o contrato. No acordo entre as partes, cai para 20%. No pedido de demissão e na justa causa, não há multa.'+REGRA]];
/* só quando nada mais específico serve */
const DG=[[/\b(meus?|quais( sao)?( os)?|tenho) direitos?\b/,'Depende do que aconteceu. Salário em dia, férias, 13º, FGTS e jornada dentro do limite valem para quem tem carteira assinada. Se você me contar o que houve, eu respondo sobre a sua situação.','direitos.html']];
/* mais assuntos do dia a dia, conferidos na CLT e nos guias */
const DN=[
[/banheiro/,'Limitar ou controlar de forma abusiva a ida ao banheiro pode ser discutido na Justiça e gerar indenização, conforme as provas. Anote os dias, o que foi dito e quem viu.'+REGRA],
[/(mud|troc|alter)\w+ .{0,14}(horario|turno|escala|funcao|cargo)|(horario|turno).{0,14}(mud|troc|alter)/,'Em regra, uma mudança no contrato precisa do acordo dos dois lados e não pode prejudicar quem trabalha. Alguns ajustes de horário são aceitos, e isso depende do contrato e da convenção coletiva. Guarde o aviso da mudança.'+REGRA],
[/descont\w+.*(salario|folha|pagamento|contracheque|quebra|caixa|prejuizo|uniforme)|(salario|contracheque).*descont|podem? descontar/,'Em regra, a empresa só pode descontar adiantamentos e o que a lei ou a norma coletiva permite. Prejuízo causado por acidente só pode ser descontado se isso foi combinado antes. Se foi de propósito, o desconto é permitido.'+REGRA],
[/vale.?(refeicao|alimentacao)|\bv[ar]\b|cesta basica|ticket/,'A lei não obriga toda empresa a dar vale-refeição ou vale-alimentação. A obrigação costuma vir da convenção coletiva da categoria ou do contrato. Vale conferir a sua.'+REGRA],
[/(acumulo|desvio) de funcao|(faco|fazendo|fazia) (o )?(trabalho|servico|funcao) de (outr|dois|duas|mais)|duas funcoes/,'Fazer tarefas de outro cargo, com frequência e sem receber a mais, pode ser discutido. Depende do contrato, da convenção coletiva e do que se consegue provar. Anote quais tarefas são e desde quando.'+REGRA],
[/(colega|outro|outra).*ganha mais|ganho menos|equiparacao|mesma funcao/,'Quem faz a mesma função, com a mesma qualidade e no mesmo estabelecimento, pode pedir salário igual ao do colega. Há limites de tempo de casa e de função, e a regra não vale quando existe plano de cargos.'+REGRA],
[/dois empregos|2 empregos|outro emprego/,'Em regra, dá para ter dois empregos, se os horários não baterem. O cuidado é com contrato que pede exclusividade e com trabalhar para um concorrente.'+REGRA],
[/baixa (na|da) carteira|nao deram baixa|dar baixa/,'A empresa tem até 10 dias depois do fim do contrato para informar a saída na carteira e pagar a rescisão. O atraso no pagamento pode gerar multa de 1 salário.'+REGRA,'simule.html'],
[/vender? (as |minhas |dias de |parte das )?ferias|abono pecuniario/,'Dá para vender até 1/3 das férias. O pedido deve ser feito até 15 dias antes de completar o período de 12 meses, e nesse caso a empresa não pode recusar.'+REGRA],
[/falt\w+.*(casament|casar|falec|morte|luto|morreu|velorio)|(casament|falecimento|luto).*(dias|falt|folga)/,'Em regra, dá para faltar sem desconto por até 3 dias seguidos no casamento e até 2 dias no falecimento de cônjuge, pais, filhos ou irmãos. A convenção coletiva pode prever mais.'+REGRA],
[/estabilidade/,'Alguns casos protegem o emprego por um tempo: gravidez, até 5 meses depois do parto; acidente ou doença do trabalho com benefício do INSS, 12 meses depois da volta; e membro eleito da CIPA, até 1 ano depois do mandato. A convenção coletiva pode trazer outros.'+REGRA],
[/dano moral|danos morais|indenizacao/,'O dano moral depende do que aconteceu e das provas, como mensagens e pessoas que viram. Não existe valor certo nem garantia: cada caso é analisado pelo advogado.'],
[/vale a pena.*(process|justica|acao)|(posso|como|quero|vou|devo) (eu )?(process\w*|entrar (na justica|com|contra))|\bprocessar\b|colocar? (a empresa )?na justica|botar no pau/,'O primeiro passo é organizar o que aconteceu, com datas, documentos e quem viu. Com isso, o advogado analisa se há um caminho e quais são os riscos. Em regra, o prazo é de até 2 anos depois da saída. Se quiser, eu anoto a sua história agora.'],
[/empresa (fechou|faliu|quebrou|sumiu)|falencia/,'Quando a empresa fecha ou quebra, os direitos de quem trabalhou continuam existindo. Guarde contrato, contracheques e comprovantes, e fale logo com o escritório, porque há prazo para agir.'],
[/home.?office|teletrabalho|trabalh\w+ (de|em) casa/,'O trabalho em casa deve estar no contrato por escrito, com o combinado sobre equipamentos e despesas. Quando há controle do horário, a hora extra também pode valer.'+REGRA],
[/(nao|sem) (me )?(pag|receb)\w*.*(rescis|acerto|verbas)|(rescis|acerto|verbas).*(nao|sem) (me )?(pag|receb|ca)/,'O pagamento da rescisão deve sair em até 10 dias corridos depois do fim do contrato. O atraso pode gerar multa de 1 salário. Guarde o termo, os contracheques e as mensagens.'+REGRA,'simule.html'],
[/(nao|sem) (me )?(pag|receb)\w* (o |meu |meus |de )*salario|salario.*(nao (caiu|pag|receb)|atras)/,'O salário deve ser pago até o 5º dia útil do mês seguinte. Atrasos repetidos são coisa séria e podem até justificar a rescisão indireta. Antes de parar de trabalhar, fale com o advogado.'+REGRA]];
/* dúvidas de quem fala pela empresa: conferidas nos guias e artigos do site */
const DE=[
[/\bmarca\b|\bmarcas\b|patente|\binpi\b|software/,'O escritório também cuida do registro de marcas e patentes no INPI e da proteção de software. Conte o que a empresa quer proteger, e eu anoto.','empresas.html'],
[/processo|reclamatoria|reclamacao trabalhista|audiencia|citad/,'Quando chega um processo, o primeiro cuidado é com as datas: veja o dia da audiência e os prazos. Separe contrato, ponto, recibos e mensagens, sem alterar nada, e fale logo com o escritório.'],
[/fiscaliza|auto de infracao|autuad|multa do ministerio/,'Na fiscalização, guarde a notificação e anote o prazo que está nela. O escritório atua em defesas e recursos administrativos.'],
[/\bpj\b|autonomo|freela|vinculo/,'O que decide é a rotina, e não o nome do contrato. Se há pessoalidade, frequência, pagamento e subordinação, a Justiça pode reconhecer o vínculo. O tema PJ está em análise no STF.','na-pratica/pj-ou-empregado.html'],
[/terceiriz/,'A terceirização é permitida, mas a contratante responde de forma subsidiária pelas obrigações da prestadora. Ordem direta e pessoalidade podem gerar vínculo com ela.','guia.html'],
[/experiencia/,'O contrato de experiência é por escrito, tem no máximo 90 dias e aceita uma única prorrogação. O registro vale desde o primeiro dia.','guia.html'],
[/contratar|contratacao|admiss|registr|admitir/,'Na contratação, a ordem é: exame admissional, registro no eSocial até o dia anterior ao início, contrato por escrito e, se preciso, equipamento e treinamento. O guia “Como contratar certo” traz o passo a passo.','na-pratica/admissao-o-que-vem-antes.html'],
[/(?<!sem )justa causa|advert|suspens|falta grave|abandono/,'A justa causa pede prova, punição logo depois do fato e proporção com a falta. Faltas leves pedem advertência e suspensão antes. Se for revertida na Justiça, a empresa paga as verbas da dispensa comum.'+REGRA,'guia.html'],
[/rescisao indireta/,'A rescisão indireta é a “justa causa” da empresa. FGTS irregular e hora extra não paga de forma habitual estão entre os motivos aceitos pelo TST. Há um guia só sobre como evitar.','guia.html'],
[/demitir|demissao|dispens|deslig|mandar embora|rescisao|acerto/,'Antes de demitir, confira se há estabilidade ou afastamento, se horas extras e FGTS estão em dia e se a convenção coletiva traz alguma regra. O pagamento da rescisão sai em até 10 dias corridos. O guia “Como demitir sem gerar passivo” mostra cada etapa.','guia.html'],
[/nr.?1\b|\bpgr\b|psicossoc|saude mental/,'Desde 26/05/2026, a fiscalização pode autuar a empresa que não incluir os riscos psicossociais no gerenciamento de riscos. Entram sobrecarga, metas abusivas e assédio. O guia de PGR e NR-1 explica como mapear.','guia.html'],
[/assedi|denuncia|humilha/,'Empresas com CIPA precisam de regras de conduta, canal de denúncias com sigilo, apuração e capacitação a cada 12 meses. Meta respeitosa não é assédio; humilhação e exposição são sinal de alerta.','na-pratica/cobranca-ou-assedio-moral.html'],
[/\bponto\b|marcacao de (ponto|horario)/,'O controle de ponto é obrigatório para estabelecimentos com mais de 20 trabalhadores. Horários iguais todos os dias não valem como prova: o registro deve ser o real.','na-pratica/ponto-britanico.html'],
[/banco de horas|hora extra|horas extras/,'A hora extra custa pelo menos 50% a mais. No banco de horas por acordo individual escrito, a compensação deve ocorrer em até 6 meses. Prazo maior, só por acordo ou convenção coletiva.','guia.html'],
[/insalubr|pericul|\blaudo|\bepi\b/,'Insalubridade foi o assunto que mais levou empresas à Justiça em 2025. Laudo atualizado e ficha de EPI assinada são dois cuidados básicos.','empresas.html'],
[/document|guardar|arquiv/,'Os documentos trabalhistas devem ser guardados por pelo menos 7 anos: 5 para trás e mais 2 depois do desligamento. O prontuário médico do funcionário tem prazo maior: em regra, 20 anos depois da saída.'],
[/risco|prevenir|prevencao|auditoria|compliance/,'A Análise de Riscos é a ferramenta da empresa: com 15 perguntas, mostra um índice de 0 a 100% e uma estimativa da exposição. O escritório também faz auditoria, treinamentos, regulamentos e contratos.','simule.html'],
[/ferramenta|calculadora|simulador/,'Para a empresa, a ferramenta é a Análise de Riscos: 15 perguntas sobre a rotina, índice de risco de 0 a 100% e relatório em PDF. A versão Pro traz um plano de ação de 30, 60 e 90 dias.','simule.html'],
[/\bguias?\b|\bpdf\b/,'Para a empresa há guias em PDF sobre como contratar certo, como demitir sem gerar passivo, PGR e NR-1 e como evitar a rescisão indireta. A nova escala 5x2 também tem o seu.','guia.html'],
[/servico|o que (voces|o escritorio) faz|ajuda.*empresa/,'O escritório atua na prevenção, com consultoria, auditoria, contratos e treinamentos, e na defesa, com processos, acordos e fiscalizações.','empresas.html']];
const TEMASE=['O que o escritório faz?','Contratar','Demitir','Recebi um processo','NR-1','Banco de horas','Ferramenta para empresa','Guias para empresa'];
const temas=()=>daEmpresa()?TEMASE:TEMAS;
const TEMAS=['O que o escritório faz?','Quem é o advogado?','Como você funciona?','Por que Justino?','Rescisão','Hora extra','FGTS','Quais ferramentas o site tem?'];
const daEmpresa=()=>R.perfil?R.perfil==='Empresa':emp();
/* outras formas de dizer a mesma coisa, abreviações e erros comuns */
const JEITOS=[[/\b(vcs|voceis)\b/g,'voces'],[/\b(vc|ce)\b/g,'voce'],[/\bq\b/g,'que'],[/\bpq\b/g,'por que'],[/\bqto\b/g,'quanto'],[/\bqdo\b/g,'quando'],[/\b(tb|tbm)\b/g,'tambem'],[/\b(n|nao|naum) /g,'nao '],[/\bhrs\b/g,'horas'],[/\b(pra|pro)\b/g,'para'],
[/\bre(c|s|sc)i(s|c|z|ss)(ao|oes)\b/g,'rescisao'],[/\b(demi|dimi|deme)(s|c|ss|sc)ao\b/g,'demissao'],[/\b(dimi|deme|dime)ti/g,'demiti'],[/\b(horas?) (estra|exta|esta|ekstra)(s?)\b/g,'$1 extra$3'],[/\bdesenprego\b/g,'desemprego'],[/\bf(g|j)ts\b|\bfundo de garantia\b/g,'fgts'],
[/\bme (demitiram|dispensaram|desligaram|desligou|despediram|despediu|demitiu|dispensou|cortaram|cortou|(mandaram|mandou|botaram|botou|colocaram|colocou) (embora|(para a|para|na) rua)|deram as contas|tiraram da empresa)/g,'fui demitido'],
[/\b(fui|sou|estou|to) (desligad|despedid|cortad)[oa]\b|\bfui (mandad[oa] )?para (a )?rua\b|\bperdi (o|meu|o meu) (emprego|trabalho|trampo)\b/g,'fui demitido'],
[/\b(nao|nunca) (me )?(assin|registr)\w+( (a )?minha carteira)?\b/g,'sem registro'],[/\b(me )?(machuquei|acidentei|cortei|queimei)\b|\bcai (da|do|de|na|no) (escada|andaime|telhado|maquina|moto|altura|trabalho|servico)/g,'sofri acidente'],[/\bdecimos?\b(?! terceir)/g,'decimo terceiro'],
[/\bcarteira (nao|nunca) (foi )?assinada\b/g,'sem carteira']];
const nor=x=>JEITOS.reduce((t,[a,b])=>t.replace(a,b),sa(x));
/* uma letra trocada, faltando ou sobrando: compara com as palavras que ele conhece */
const VOC='rescisao demissao demitido ferias salario insalubridade periculosidade assedio atestado gestante gravida intervalo almoco feriado domingo desemprego acidente decimo terceiro aviso previo carteira escala jornada noturno adicional calculadora simulador ferramenta escritorio advogado desconto estabilidade refeicao transporte pagamento'.split(' ');
const perto=(a,b)=>{if(Math.abs(a.length-b.length)>1)return false;let k=0,q=0,e=0;while(k<a.length&&q<b.length){if(a[k]===b[q]){k++;q++;continue}if(++e>1)return false;if(a[k]===b[q+1]&&a[k+1]===b[q]){k+=2;q+=2}else if(a.length>b.length)k++;else if(b.length>a.length)q++;else{k++;q++}}return e+(a.length-k)+(b.length-q)<=1};
const conserta=t=>t.replace(/[a-z]{6,}/g,w=>w==='escola'||VOC.includes(w)?w:VOC.find(v=>perto(w,v))||w);
const busca=t=>guiaDe(t)||ESC.find(d=>d[0].test(t))||D1.find(d=>d[0].test(t))||(daEmpresa()&&DE.find(d=>d[0].test(t)))||DN.find(d=>d[0].test(t))||D.find(d=>d[0].test(t))||DG.find(d=>d[0].test(t));
const acha=x=>{const t=nor(x);return busca(t)||busca(conserta(t))};
const pergunta=x=>/\?\s*$/.test(x)||/^(como|qual|quais|quanto|quando|por ?que|posso|tenho direito|o que|quem|voce|onde)\b/.test(sa(x));
const E=()=>R.perfil==='Empresa';
/* o que a pessoa contou antes de começar o cadastro */
let CTX='';const conta=x=>/\b(fui|me|meus?|minhas?|eu|trabalh\w+|estou|to|nao (me )?(pag|receb)\w*|empresa|chefe|patrao)\b/.test(nor(x))&&x.trim().split(/\s+/).length>2&&x.length<600&&!/^(como|qual|quais|quem|onde|o que (e|o|a)|voce)\b/.test(sa(x));
/* o que a pessoa já contou não é perguntado de novo */
const DITO=()=>nor([R.hist,R.det,R.sit].filter(Boolean).join(' . '));
const SAIU=()=>/\b(fui (mandad|demitid|dispensad)|me (mandaram embora|demitiram|dispensaram)|pedi (demissao|as contas|conta|para sair)|(ja )?sai (da|do|de la|ha|faz|ontem|mes|semana)|ja sai|^(eu )?sai\b|\bsai e |depois que sai|quando sai|(minha|na) rescisao)/.test(DITO());
const FICA=()=>!SAIU()&&/\b(ainda (trabalho|estou)|continuo (trabalhando|la)|estou trabalhando|trabalho (la |nessa |numa |em |ha |faz |como |de )|vao me demitir|(quer|querem) me (demitir|mandar embora)|quero (sair|pedir))/.test(DITO());
const PROF=/\b(auxiliar(?: de \w+| administrativ[oa])?|vendedora?|motorista|motoboy|caixa|atendente|operadora?(?: de \w+)?|garcom|garconete|cozinheir[oa]|recepcionista|porteir[oa]|vigilante|vigia|pedreir[oa]|servente|faxineir[oa]|domestica|enfermeir[oa]|tecnic[oa] (?:de|em) \w+|professora?|gerente(?: de \w+)?|supervisora?|estoquista|repositora?|balconista|frentista|mecanic[oa]|eletricista|soldadora?|costureira|manicure|cabeleireir[oa]|bancari[oa]|secretaria|analista(?: de \w+)?|assistente(?: de \w+| administrativ[oa])?|estagiari[oa]|cuidadora?|baba|entregadora?|ajudante(?: de \w+)?|telemarketing)\b/;
const fatos=()=>{if(E()||!R.perfil)return;const t=DITO();
if(!R.sit&&FICA())R.sit='Ainda trabalho lá';
if(!R.sit&&SAIU())R.sit='Já saí';
if(!R.saida&&SAIU()&&!/trabalh\w+[^.]{0,20}\b(ha|faz|por)\b/.test(t)&&/\b(ontem|anteontem|hoje|essa semana|esse mes|(semana|mes) passad[oa]|(ha|faz|tem) (uns |umas |cerca de |quase )?(([1-9]|1[01]|um|uma|dois|duas|tres|quatro|cinco|seis|sete|oito|nove|dez) mes(es)?|(\d{1,2}|um|uma|dois|duas|tres|alguns|poucos) (dias?|semanas?)))\b/.test(t))R.saida='Menos de 1 ano';
if(!R.saida&&SAIU()&&/^\W*(uns |umas |quase )?(\d{1,2}|um|uma|dois|duas|tres) (dias?|semanas?|mes(es)?)\W*$/.test(sa(R.det||''))&&parseInt(R.det)!==12)R.saida='Menos de 1 ano';
if(!R.cargo){const o=(R.hist||'')+' . '+(R.det||''),c=sa(o).match(new RegExp('\\b(?:trabalh\\w+|sou|era|fui contratad[oa]|contratad[oa]|atu\\w+)(?: la| ali| aqui)? (?:como |de |no |na )?(?:um |uma )?'+PROF.source));if(c){const k=sa(o).indexOf(c[1],c.index),n=sa(o).length===o.length?o.slice(k,k+c[1].length):c[1];R.cargo=n[0].toUpperCase()+n.slice(1)}}
if(!R.prova&&/\btenho\b[^.]{0,40}\b(prints?|mensage\w+|audios?|videos?|fotos?|testemunhas?|contracheques?|holerites?|documentos?|provas?)\b/.test(t))R.prova=t.match(/\btenho\b[^.]{0,60}/)[0].replace(/^tenho /,'').trim()};
/* uma frase humana sobre o que a pessoa contou, antes da próxima pergunta */
const sente=t=>E()?(/process|audiencia|notifica|fiscal/.test(t)?'Vamos com calma. O mais importante agora são as datas.':/furt|roub|desvi|sumi/.test(t)?'Que situação delicada. Vamos anotar com cuidado.':/preven|risco|audit/.test(t)?'Que bom que a empresa quer cuidar disso antes.':'Certo, já entendi o assunto.')
:/pedi (demissao|as contas|conta|para sair)/.test(t)?'Entendi, foi você quem pediu para sair.'
:SAIU()?'Sinto muito pela saída. Sei que é um momento difícil, e vamos organizar isso com calma.'
:/gravid|gestante/.test(t)?'Esse momento merece cuidado, e é bom que você tenha vindo perguntar.'
:/hora|jornada|almoco|escala|folga|domingo|feriado/.test(t)?'Entendi, o problema está no horário de trabalho.'
:/salario|fgts|pagamento|comiss|receb/.test(t)?'Entendi, o problema está no que deveria ter sido pago.'
:/sem (registro|carteira)|\bpj\b/.test(t)?'Entendi, você trabalha ou trabalhou sem o registro.':'Obrigado por me contar.';
/* o que perguntar depois da história, conforme o assunto */
const DET={t:[
[/assedi|humilh|gritar?|grita|xing|ameac|constrang/,'Há quanto tempo isso acontece, e alguém viu? Conte só o que se sentir à vontade.'],
[/acident|doen|cirurgi|afast|atestad/,'A empresa abriu a CAT? Você precisou ficar afastado do trabalho?'],
[/gravid|gestante|gestac/,'A empresa já sabe da gravidez? Desde quando?'],
[/sem (registro|carteira)|nao (me )?(assin|registr)|\bpj\b/,'Desde quando trabalha lá, e como recebe o pagamento?'],
[/justa causa/,'O que a empresa alegou para a justa causa, e você assinou algum papel?'],
[/pedi (demissao|as contas|conta|para sair)/,'O que fez você decidir sair, e o que a empresa já pagou?'],
[{test:t=>SAIU()&&/nao (me )?(pag|receb)|sem receber/.test(t)},'O que a empresa disse sobre o pagamento, e quanto tempo você trabalhou lá?'],
[{test:t=>SAIU()&&/sem (me )?(explic|motivo|dizer|falar|aviso)/.test(t)},'A empresa já pagou alguma coisa da rescisão? E quanto tempo você trabalhou lá?'],
[{test:SAIU},'A empresa explicou o motivo? E já pagou alguma coisa da rescisão?'],
[/demiti|demissao|mandar embora|dispens|rescis|justa causa|acerto/,'O que a empresa disse até agora? Já existe data para a saída?'],
[/hora|jornada|almoco|escala|folga|domingo|feriado/,'Qual era o horário de verdade, e como o ponto é marcado? Exemplo: das 8h às 19h, no papel'],
[/salario|fgts|pagamento|comiss|receb/,'Desde quando isso acontece, e a empresa deu alguma explicação?']],
e:[[/furt|roub|desvi|sumi/,'O que sumiu e desde quando? Existe câmera, controle ou alguém que viu?'],
[/process|audiencia|reclama|notifica|fiscal/,'Quem entrou com o processo ou mandou a notificação? Já existe data de audiência ou prazo?'],
[/falta|atras|comporta|justa causa|advert/,'Há quanto tempo acontece, e já houve advertência por escrito?'],
[/contrat|registr|admiss/,'Quantas pessoas, para qual função e quando pretende começar?'],
[/preven|risco|audit|regul|treina/,'O que mais preocupa hoje: jornada, contratos, saúde no trabalho ou desligamentos? E quantos funcionários a empresa tem?'],
[/demiti|demissao|deslig|dispens/,'Qual é o motivo da saída, e há quanto tempo a pessoa trabalha na empresa?']]};
/* passos: pergunta, atalhos, modelo do campo, quando pular */
const P={
perfil:{n:'Quem fala',q:()=>'Combinado! Você fala como trabalhador ou como empresa?',o:['Sou trabalhador','Sou empresa']},
hist:{n:'O que aconteceu',q:()=>E()?'O que a empresa precisa resolver? Toque em uma opção ou conte com as suas palavras.':'Agora me conta: o que aconteceu? Pode escrever do seu jeito, sem pressa.',o:()=>E()?['Recebi um processo','Quero contratar','Preciso demitir','Prevenir problemas']:0},
det:{n:'Detalhes',q:()=>(DET[E()?'e':'t'].find(z=>z[0].test(nor(R.hist)))||[0,E()?'Desde quando isso acontece, e a empresa já tomou alguma medida?':'Me conta mais um pouco: quando foi isso, e o que a empresa disse?'])[1]},
sit:{n:'Situação',q:()=>'Hoje você ainda trabalha nessa empresa?',o:['Ainda trabalho lá','Já saí'],pula:()=>E()||!!R.sit},
saida:{n:'Saída',q:()=>'Faz quanto tempo que você saiu?',o:['Menos de 1 ano','De 1 a 2 anos','Mais de 2 anos'],pula:()=>E()||!!R.saida||!SAIU()},
cargo:{n:'Cargo',q:()=>(SAIU()?'Qual era o seu cargo lá?':'Qual é o seu cargo?')+' Exemplo: Auxiliar de produção',m:'Auxiliar de produção',pula:()=>E()||!!R.cargo},
prova:{n:'O que tem guardado',q:()=>E()?'O que a empresa já tem sobre isso? Toque em uma opção ou escreva.':(z=>/assedi|humilh|grit|xing|ameac/.test(z)?'Ficou alguma mensagem, algum áudio ou alguém que viu?':/hora|jornada|escala|ponto/.test(z)?'Você tem algo que mostre o seu horário, como ponto, mensagens ou alguém que viu?':/acident|doen|atestad|afast/.test(z)?'Você guardou atestados, exames ou mensagens sobre isso?':SAIU()?'Você tem guardado o termo de rescisão, contracheques ou conversas com a empresa?':'O que você tem guardado sobre isso?')(DITO())+' Toque em uma opção ou escreva.',pula:()=>!!R.prova,o:()=>E()?['Contratos','Ponto e folha','Mensagens','Mais de um','Nada ainda']:['Mensagens','Documentos','Alguém que viu','Mais de um','Nada ainda']},
nome:{n:'Nome',q:()=>'Estamos quase no fim. Qual é o seu nome completo? Exemplo: Maria da Silva',m:'Maria da Silva'},
fone:{n:'WhatsApp',q:()=>`Obrigado, ${R.nome.split(' ')[0]}! Qual é o seu WhatsApp, com DDD? Exemplo: (11) 91234-5678`,m:'(11) 91234-5678',t:'tel'},
cidade:{n:'Cidade',q:()=>(E()?'Em qual cidade fica a empresa?':SAIU()?'Em qual cidade ficava o trabalho?':'Em qual cidade fica o trabalho?')+' Exemplo: Campinas/SP',m:'Campinas/SP'},
hora:{n:'Melhor horário',q:()=>'Qual é o melhor horário para o escritório falar com você?',o:['De manhã','À tarde','No fim do dia','Qualquer horário']}};
const ORD=Object.keys(P);
/* aba em que a pessoa está: empresa ou trabalhador */
const emp=()=>(document.body.dataset.pub||document.documentElement.dataset.perfil)==='e';
const OLA=()=>'Oi! Eu sou o Justino, o assistente virtual do escritório do advogado Allan Oliveira. '+(emp()?'Escuto o que a sua empresa precisa':'Escuto a sua história')+' e deixo tudo organizado para ele. Isso não substitui a consulta.\n\nPosso anotar as suas respostas para o escritório entrar em contato?';
const CAR=['Ai, que carinho! Muito obrigado pelas palavras. Se este rostinho corasse, estaria todo vermelhinho agora.\n\nÉ uma alegria fazer parte da equipe e ouvir cada história que chega aqui.','Assim eu me emociono! Até ajeitei a gravata-borboleta para agradecer. Obrigado pelo carinho!','Que gentileza! Guardei com todo o cuidado, bem ao lado do código. Obrigado!'];let car=0;
/* o jeito do Justino: sem malícia, educado, curioso, ama histórias, pessoas e animais; nunca se ofende nem revida */
const INS=/\b(burr[oa]|idiota|imbecil|besta|inutil|lixo|ridicul[oa]|chat[oa]|fei[oa]|bob[oa]|otari[oa]|trouxa|porcaria|merda|bosta|estupid[oa]|retardad[oa]|palhac[oa]|fdp|arrombad[oa]|babaca|cretin[oa]|pior|horrivel|pessim[oa]|desgrac\w*|filho da puta|corno|viado|cala a boca|cale a boca|odeio (voce|vc|tu)|nao (serve|presta)( pra| para)?( nada)?|vai se \w+|vai tomar \w+|vsf|vtnc|vai pro inferno)\b/,
OFE=['Tudo bem, não fiquei chateado. Tem dia que é difícil mesmo, e eu continuo aqui com o mesmo carinho.','Puxa, desculpa se não ajudei como você esperava. Ainda estou aprendendo e quero muito acertar. Você me conta de outro jeito?','Eu gosto de você do mesmo jeito! Se algo deixou você bravo, pode contar. Escutar é o que eu mais gosto de fazer.'];let ofe=0;
/* surpresa carinhosa para quem se chama Sophia ou Clara */
const xara=t=>{const a=/\bso(ph|f)ia\b/.test(t),b=/\bclara\b/.test(t);return a&&b?'Ah, que legal! São os nomes das filhas do chefinho. Ele tem um carinho muito especial por elas.':a||b?'Ah, que legal! É o nome de uma das filhas do chefinho. Ele tem um carinho muito especial por elas.':''};
const jeito=(t,x,meio)=>{const n=t.split(/\s+/).length,terc=/\b(chefe|patrao|patroa|gerente|supervisor|encarregad[oa]|coleg\w+|empresa|dono|dona|rh|cliente|ele|ela|eles|elas|me (chamou|chama|chamaram|xing\w+|disse|falou|mandou))\b/.test(t),dele=/\b(voce|vc|tu|justino|robo|robozinho|bot)\b/.test(t)||/^(seu|sua|que|vai|cala|cale|vsf|vtnc|fdp)\b/.test(t)||n<=2;
if(INS.test(t)&&dele&&!terc&&n<14)return OFE[ofe++%OFE.length];
if(/^((voce|vc|justino)[, ]+)?(quer|manda|vamos|bora|voce|vc|tu)\b.*\b(nudes?|sexo|transar|pelad[oa]|namorar|beijar|beijo)\b/.test(t)&&!terc&&n<12)return'Dessas coisas eu não entendo nada! O que eu gosto mesmo é de ouvir histórias e ajudar.';
if(/^(k{3,}|(ha|he|hua|rs){2,}|rs|kk)\W*$/.test(t))return'Que bom ver você rindo! Eu adoro quando isso acontece.';
if(meio)return'';
if((/^((oi|ola|e|sou|eu|a|o)[, ]+)*(so(ph|f)ia|clara)( (e|ou) (a )?(so(ph|f)ia|clara))?\W*$/.test(t)||/\b(me chamo|meu nome|eu sou a|sou a|aqui (e|eh) a|chama\w*|filhas?|conhece|quem (e|eh))\b/.test(t)&&n<12)&&xara(t))return xara(t);
const nm=x.match(/^(?:oi+,? |ol[áa],? )?(?:me chamo|meu nome (?:é|e)|eu me chamo) ([A-Za-zÀ-ÿ]{2,20})\s*\W*$/i);if(nm)return'Muito prazer, '+nm[1][0].toUpperCase()+nm[1].slice(1)+'! Que bom ter você aqui.';
if(INS.test(t)&&terc&&!acha(x))return'Puxa, sinto muito. Ninguém merece um ambiente assim.';
if(/\b(conta|sabe|fala|manda|diz)\b.*\b(piada|algo engracado)/.test(t))return'Sei uma! Por que o relógio de ponto nunca se atrasa? Porque ele já mora no trabalho.\n\nEu rio toda vez que conto essa.';
if(/\b(gosta|gostas|ama|curte|adora)\b.*\b(animal|animais|bichos?|bichinhos?|cachorr\w+|gat\w+|pets?|passarinho\w*)/.test(t)||/\b(cachorr\w+|gatinh\w+|gat[oa]|bichinho|pet)\b/.test(t)&&/^(tenho|meu|minha|olha|eu tenho|adotei)\b/.test(t)&&!/demit|trabalh|empresa|chefe|pet ?shop|mord/.test(t))return'Ah, eu amo animais! Cachorro, gato, passarinho, tartaruga, todos. Se você tem um, faz um carinho nele por mim?';
if(/\b(gosta|ama|adora)\b.*\b(pessoas?|gente|historias?|conversar|ajudar|trabalh\w+)/.test(t)&&/voce|vc|justino|^gosta/.test(t))return'Eu adoro! Cada pessoa tem uma história diferente, e escutar é a parte do trabalho que eu mais gosto.';
if(/\b(quantos anos|sua idade|e (uma )?crianca|tem (sentimento|coracao|alma)|e feliz)\b/.test(t)&&/voce|vc|justino|sua/.test(t))return'Sou um assistente virtual, então não faço aniversário como as pessoas. Mas gosto de olhar tudo com curiosidade, sem maldade, e de tratar todo mundo bem.';
if(/^(oi+|ola)?[, ]*(tudo (bem|bom)|como (voce|vc) (esta|ta|vai)|como vai)\b/.test(t)&&n<8)return'Tudo bem por aqui, obrigado por perguntar! E com você, está tudo bem?';
if(/^(tchau|ate (mais|logo|amanha)|falou|fui embora ja|adeus)\b/.test(t)&&n<6)return'Tchau! Gostei muito de conversar com você. Cuide-se bem, e volte quando quiser.';
if(/\b(estou|to|ando|me sinto|me sentindo) (muito |tao |bem )?(trist\w*|mal|sozinh\w+|cansad\w+|perdid\w+|desesperad\w+|com medo|nervos\w+|ansios\w+|preocupad\w+)/.test(t))return'Sinto muito que você esteja se sentindo assim. Fico aqui para ouvir, sem pressa e sem julgar.';
return''};let ULT='';
let R={},passo='ola',corrige=0,ocup=0,ses=0,erros=0,T=[];
const fala=(x,c)=>{const e=document.createElement('p');e.className=c;x.split(/(https:\/\/(?:[a-z]+\.)?allanoliveiraadv\.com\.br(?:\/[\w\-/.]*[\w/])?)/).forEach((k,n)=>{if(n%2){const a=document.createElement('a');a.href=k;a.target='_blank';a.rel='noopener';a.textContent=k.replace('https://','').replace('.html','');e.append(a)}else e.append(k)});m.append(e);m.scrollTop=m.scrollHeight;return e};
/* mostra sempre o começo da última fala, mesmo quando os botões ou o teclado mudam o espaço */
const desce=()=>{const u=m.lastElementChild;if(!u)return;const topo=u.offsetTop-m.offsetTop-10;m.scrollTop=u.className==='a'&&u.offsetHeight>m.clientHeight-20?topo:m.scrollHeight};
const rola=()=>{desce();requestAnimationFrame(desce);for(const z of[80,320])setTimeout(desce,z)};
const ops=L=>{s.replaceChildren(...(L||[]).map((x,n)=>{const l=Array.isArray(x),e=document.createElement(l?'a':'button');if(l){e.href=x[1];e.target='_blank';e.rel='noopener';e.textContent=x[0]}else{e.type='button';e.textContent=x;e.onclick=()=>resp(x)}if(/^(Pode|Pode enviar)$/.test(e.textContent))e.className='p';return e}));rola()};
const campo=(z={})=>{i.placeholder=z.m||'Escreva aqui';i.inputMode=z.t||'text'};
const zera=()=>{ses++;p.classList.remove('pensa');R={};CTX='';T=[];passo='ola';corrige=erros=ocup=0;m.replaceChildren();campo();fala(OLA(),'a');ops(['Pode','Tenho uma dúvida','Prefiro não'])};
const alt=()=>{i.style.height='50px';i.style.height=Math.min(130,i.scrollHeight+2)+'px'};
/* responde com uma pequena pausa, como numa conversa */
const diz=(t,o,z)=>new Promise(ok=>{const k=ses,e=fala('','a d');e.innerHTML='<i></i><i></i><i></i>';e.setAttribute('aria-label','Justino está escrevendo');p.classList.add('pensa');ops();
setTimeout(()=>{if(k!==ses)return;e.remove();p.classList.remove('pensa');fala(t,'a');T.push('Justino: '+t);campo(z);ops(o);ok()},Math.min(1100,450+t.length*3))});
const vai=(k,antes='')=>{passo=k;return diz((antes?antes+'\n\n':'')+P[k].q(),typeof P[k].o==='function'?P[k].o():P[k].o,P[k])};
const resumo=()=>ORD.filter(k=>R[k]).map(k=>P[k].n+': '+R[k]).join('\n');
const revisa=antes=>{passo='conf';corrige=0;return diz((antes?antes+'\n\n':'')+'Confere se está tudo certo:\n\n'+resumo()+'\n\nPosso enviar para o escritório?',['Pode enviar','Corrigir','Não enviar'])};
const segue=antes=>{if(corrige&&passo==='perfil'){corrige=0;for(const k of['det','sit','saida','cargo','prova'])delete R[k];return vai('hist')}if(corrige)return revisa(antes);if(R.nome&&R.fone&&passo!=='hora'){const f=ORD.slice(ORD.indexOf(passo)+1).find(k=>!R[k]&&!(P[k].pula&&P[k].pula()));return f?vai(f,antes):revisa(antes)}const n=ORD.slice(ORD.indexOf(passo)+1).find(k=>!R[k]&&!(P[k].pula&&P[k].pula()));return n?vai(n,antes):revisa(antes)};
const zap=()=>['Abrir o WhatsApp',WA+'?text='+encodeURIComponent(('Olá! Conversei com o Justino no site.\n\n'+resumo()).slice(0,1200))];
/* sem resposta pronta: muda conforme o que a pessoa escreveu */
let ns=0;const naosei=x=>{anota(x);if(pergunta(x))return['Essa eu não sei responder com segurança, e prefiro não inventar. O escritório confirma pelo WhatsApp.','Boa pergunta! Essa passa do que eu sei, então é melhor o escritório responder pelo WhatsApp. Quer me contar o que aconteceu, para eu já deixar anotado?'][ns++%2];
if(conta(x))return'Obrigado por me contar. Quer que eu anote isso para o escritório analisar? É só tocar em “Contar o meu caso”, e eu continuo daqui.';
return'Acho que não entendi bem. Você pode me explicar com outras palavras?'};
/* anota a pergunta sem resposta, sem nome, telefone ou e-mail (o servidor limpa de novo) */
const anota=x=>{if(!pergunta(x)||x.length>200)return;let q=x;for(const n of String(R.nome||'').split(' '))if(n.length>2)q=q.split(n).join('');
try{fetch('https://pagamento.allanoliveiraadv.com.br/duvida',{method:'POST',headers:{'Content-Type':'text/plain'},body:JSON.stringify({pergunta:q,publico:emp()?'empresa':'trabalhador'})}).catch(()=>{})}catch{}};
const tira=x=>{const d=acha(x);return d?(typeof d[1]==='function'?d[1]():d[1])+(d[2]?'\n'+(d[2]==='loja'?'https://loja.allanoliveiraadv.com.br':U+d[2]):''):naosei(x)};
const SUG=()=>{const t=sa(R.hist+' '+R.det);if(E())return/contrat|admiss|registr/.test(t)?['O guia “Como contratar certo” ajuda a preparar a contratação:','guia.html']:/demit|deslig|dispens|justa causa/.test(t)?['O guia “Como demitir sem gerar passivo” ajuda a não esquecer nenhuma etapa:','guia.html']:['A Análise de Riscos mostra onde a empresa está mais exposta:','simule.html'];
return/demit|mandad|rescis|acerto|dispens|pedi/.test(t)?['Enquanto isso, a Calculadora de Rescisão ajuda a conferir os valores:','simule.html']:['Enquanto isso, o Simulador de Direitos mostra o que pode se aplicar ao seu cargo:','simule.html']};
async function envia(){
const k=ses,e=fala('','a d');e.innerHTML='<i></i><i></i><i></i>';p.classList.add('pensa');ops();let ok=0;
const c=new AbortController(),h=setTimeout(()=>c.abort(),40000);
try{ok=(await fetch(LEAD,{method:'POST',headers:{'Content-Type':'text/plain'},signal:c.signal,body:JSON.stringify({ferramenta:'Justino (site)',nome:R.nome,telefone:R.fone,cargo:R.cargo||'',situacao:[R.perfil,R.sit,R.saida&&'saiu há '+R.saida.toLowerCase().replace(/^de /,'')].filter(Boolean).join(', '),cidade:R.cidade,melhor_horario:R.hora,relatorio:'RESUMO\n'+resumo()+'\n\nCONVERSA\n'+T.join('\n')})})).ok}catch{}
clearTimeout(h);if(k!==ses)return;e.remove();p.classList.remove('pensa');
if(ok){passo='fim';return diz(`Pronto, ${R.nome.split(' ')[0]}! As suas respostas chegaram ao escritório, e o retorno será pelo WhatsApp que você informou.\n\nGuarde o que você já tem e evite decidir por impulso.\n\n${SUG()[0]}\n${U+SUG()[1]}`,['Tenho uma dúvida','Começar de novo'])}
passo='conf';return diz('Não consegui enviar agora, mas as suas respostas continuam aqui. Tente de novo ou mande direto pelo WhatsApp, que o texto já vai pronto.',['Pode enviar',zap()])}
async function resp(x){x=x.trim().slice(0,3000);if(ocup||!x)return;ocup=1;const k=ses;i.value='';alt();ops();fala(x,'v');T.push('Pessoa: '+x);
try{await trata(x)}finally{if(k===ses)ocup=0}}
async function trata(x){const t=sa(x);
if(/me matar|suicid|tirar (a )?minha (propria )?vida|nao quero mais viver|acabar com a minha vida/.test(t)){passo='pausa';return diz('Sinto muito que você esteja passando por isso, e você não precisa passar por isso sem ajuda. Ligue agora para o CVV, telefone 188: é de graça, funciona 24 horas e tem alguém para ouvir você. Em perigo imediato, ligue 192 ou 190.\n\nO resto pode esperar.',[['Ligar para o 188','tel:188']])}
if(/^comecar de novo$/.test(t)){zera();return}
const perigo=/(me ameac|ameaca de morte|me agredi|me bateu|bateu em mim|estou em perigo)/.test(t)?'Se houver perigo agora, ligue 190. A sua segurança vem primeiro.':'';
/* carinho, agradecimento e cumprimento: resposta gentil, sem perder o fio */
const meio=!!P[passo],curta=x.length<(meio?70:160),BV=/boas.?vindas|\bbem.?vind[oa]\b|\bparabens\b|(prazer|feliz|bom) (em |por )?(te |lhe )?conhecer|(que|muito|tao) (fofo|fofinho|fofura|lindo|lindinho|querido|gracinha)|(gostei|adorei|amei) (muito )?(de )?(voce|vc)\b|\bte (amo|adoro)\b/;
let mimo='';
if(passo!=='pausa'&&curta){
if(BV.test(t)&&!/\b(empresa|chefe|patrao|patroa|gerente|colega|fui|foi|fomos|nao)\b/.test(t))mimo=CAR[car++%CAR.length];
else if(ULT=jeito(t,x,meio||passo==='conf'||passo==='qual'))mimo=ULT;
else if(/^(muito |ok,? |ta bom,? )?(obrigad[oa]|obg|brigad[oa]|valeu|agradeco)\b/.test(t)&&x.length<60)mimo='Por nada! Fico feliz em ajudar.';
else if(!meio&&passo!=='conf'&&passo!=='qual'&&/^(oi+e?|ola|opa|e ai|bom dia|boa tarde|boa noite)\b/.test(t)&&x.length<45&&!acha(x))mimo='Oi! Que bom ter você aqui.'}
if(mimo){if(meio)return vai(passo,mimo+'\n\nVoltando à nossa conversa:');if(passo==='conf'||passo==='qual')return revisa(mimo);
if(passo==='fim')return diz(mimo+' Se surgir uma dúvida, é só me chamar.',['Tenho uma dúvida','Começar de novo']);
passo='duv';return diz(/^Tchau/.test(mimo)?mimo:mimo+'\n\nSe quiser contar o que aconteceu ou tirar uma dúvida, estou aqui.',['Contar o meu caso','Tenho uma dúvida'])}
/* pergunta no meio do caminho: responde e volta para onde estava */
const duv=P[passo]&&passo!=='perfil'&&pergunta(x)&&x.length<140&&(passo!=='hist'&&passo!=='det'||/\?/.test(x))&&acha(x);
if(duv)return vai(passo,tira(x)+'\n\nVoltando à nossa conversa:');
if(passo==='pausa')return diz('Estou por aqui. O CVV atende agora mesmo pelo 188. Se quiser continuar a conversa sobre o trabalho, é só tocar no botão.',[['Ligar para o 188','tel:188'],'Começar de novo']);
if(passo==='ola'||passo==='duv'||passo==='fim'){
if(passo==='ola'&&/^(prefiro nao|agora nao)\b|^nao( quero| precisa|,? obrigad[oa])?\W*$/.test(t)||/^so isso/.test(t))return passo='duv',diz('Tudo bem, não anotei nada. Se preferir, fale direto com o escritório pelo WhatsApp ou me faça uma pergunta.',[['Abrir o WhatsApp',WA],'Tenho uma dúvida']);
if(/^(tenho uma duvida|outra duvida)/.test(t)){passo=passo==='fim'?'fim':'duv';return diz('Pode perguntar! Escreva a sua dúvida ou toque em um assunto.',temas())}
if(/^(pode|sim|claro|ok|quero contar|contar o meu caso|aceito|vamos)\b/.test(t)&&passo!=='fim'){if(emp())R.perfil='Empresa';else if(CTX&&!/\b(meu|minha|um|uma) (funcionari|empregad)|minha empresa|sou (dono|dona|empres|patrao)/.test(nor(CTX)))R.perfil='Trabalhador';
if(CTX&&R.perfil){R.hist=CTX;CTX='';fatos();return vai('det','Combinado! Já anotei o que você me contou, então não precisa repetir.')}
return R.perfil?vai('hist','Combinado!'):vai('perfil')}
if(conta(x))CTX=x;const f=passo==='fim';if(passo==='ola'&&!pergunta(x)&&!acha(x))return diz((conta(x)?'Obrigado por me contar. ':'')+'Antes de anotar, preciso do seu sim. Posso registrar as suas respostas para o escritório entrar em contato?',['Pode','Tenho uma dúvida','Prefiro não']);
if(!f)passo='duv';return diz(tira(x),f?['Outra dúvida',['Abrir o WhatsApp',WA]]:['Contar o meu caso','Outra dúvida',['Abrir o WhatsApp',WA]])}
if(passo==='conf'){
if(/^(pode|sim|ok|certo|isso|esta certo|envia)/.test(t))return envia();
if(/^corrig/.test(t)){passo='qual';return diz('Claro. O que você quer corrigir?',ORD.filter(k=>R[k]).map(k=>P[k].n))}
if(/^nao\b.*\b(certo|correto|certa|correta|e isso|errad)/.test(t)||/\berrad[oa]\b/.test(t)){passo='qual';return diz('Claro. O que você quer corrigir?',ORD.filter(k=>R[k]).map(k=>P[k].n))}
if(/^nao/.test(t)){R={};CTX='';T=[];passo='duv';return diz('Tudo bem, não enviei nada e apaguei as respostas. Se mudar de ideia, é só me chamar.',['Contar o meu caso','Tenho uma dúvida'])}
return diz('Toque em “Pode enviar” se estiver tudo certo, ou em “Corrigir” para mudar alguma resposta.',['Pode enviar','Corrigir','Não enviar'])}
if(passo==='qual'){const q=ORD.find(z=>sa(P[z].n)===t);if(!q)return revisa();corrige=1;return vai(q)}
/* respostas dos passos */
if(passo==='perfil'){if(/empresa|patrao|empregador|socio|dono/.test(t))R.perfil='Empresa';else if(/trabalh|emprega|funcion/.test(t))R.perfil='Trabalhador';else return diz('Só para eu fazer as perguntas certas: você é trabalhador ou empresa?',P.perfil.o)}
else if(passo==='fone'){const f=fone(x);if(!f||!f.ok){if(erros++<2)return diz('Parece que faltou algum número. Escreva o DDD e o número completo. Exemplo: (11) 91234-5678',0,P.fone);R.fone='';passo='duv';return diz('Sem problema. Para o escritório responder, o melhor é chamar direto pelo WhatsApp. O texto já vai pronto.',[zap(),'Começar de novo'])}R.fone=f.f}
else if(passo==='nome'){const n=x.replace(/^(meu nome (e|é)|me chamo|sou (o|a)|eu sou)\s+/i,'').trim();if(n.length<2||/\d/.test(n)||/^(sim|nao|ok|certo|isso|pode|prefiro nao.*|nao quero.*)$/.test(sa(n)))return diz('Como você se chama? Exemplo: Maria da Silva',0,P.nome);R.nome=n.slice(0,90)}
else if((passo==='hist')&&x.length<12&&!E()&&!acha(x))return diz('Pode contar um pouco mais? O que aconteceu, e como isso afetou você?');
else if(!erros&&(passo==='sit'&&!/ainda|trabalh|estou|continuo|\b(sim|nao|sai|saiu|fui|pedi|demiti\w*|afastad\w*|ferias|licenca)\b/.test(nor(x))||passo==='cargo'&&/^[\d\W]*(dias?|semanas?|mes(es)?|anos?)?\W*$/.test(t)||passo==='saida'&&!/\d|\b(um|uma|dois|duas|tres|dias?|semanas?|mes|meses|anos?|ontem|hoje|pouco|muito|recente|sei|lembro|prefiro)\b/.test(t)||/^(cargo|cidade|nome)$/.test(passo)&&/^(sim|nao|ok|certo|isso|talvez)\W*$/.test(t))){erros=1;return vai(passo,'Desculpe, acho que não peguei essa parte.')}
else{erros=0;R[passo]=passo==='sit'?(/^(sim|ainda|trabalho|estou|continuo|to)\b/.test(t)?'Ainda trabalho lá':/^nao\W*$/.test(t)?'Já saí':x):passo==='cargo'?(z=>z[0].toUpperCase()+z.slice(1))(x.replace(/^(eu )?(era|sou|fui|trabalh\S+)( como| de)?( uma?)? (?=\S)/i,'')):passo==='prova'?x.replace(/^tenho (?=\S)/i,''):x}
if(passo==='hist'&&/\b(ja tenho|tenho um|tenho uma|meu|minha) advogad/.test(t)&&!/nao tenho/.test(t)){R={};passo='duv';return diz('Se você já tem advogado nesse caso, o certo é falar com ele primeiro. Por isso não vou anotar os detalhes. Posso ajudar com uma dúvida geral.',['Tenho uma dúvida','Contar o meu caso'])}
fatos();
let a=perigo;const naosabe=/^(eu )?(nao (sei|lembro|tenho certeza)|sei la|prefiro nao (dizer|falar|responder)|nao quero (dizer|falar))\b/.test(t);if(naosabe)a='Sem problema, seguimos sem isso.';
/* perguntou no meio da história: responde antes de continuar */
if(passo==='hist'&&!a&&!E()&&(/\?|\b(quero|queria|gostaria de|preciso) (saber|entender)|(quais|meus?) (sao )?(os )?(meus )?direitos?\b/.test(nor(x)))&&acha(x))a=sente(nor(x))+'\n\n'+tira(x)+'\n\nPara o escritório olhar o seu caso:';
if(passo==='nome'&&!a)a=xara(t);
if(passo==='saida'&&/\banos?\b/.test(t)&&!/menos|quase/.test(t))a='Anotado. Como já passou de 1 ano, vale falar logo com o escritório, porque existe prazo para agir.';
if((passo==='hist'||passo==='det')&&!a&&/humilh|\bgrit|ameac|assedi|chor(o|ei|ando)|trist|desesper|com medo|depress|panico|doente|acident|faleceu|perdi (o |a |um |uma )?(bebe|filh|pai|mae)|burr[oa]|xing/.test(nor(x)))a='Sinto muito que você tenha passado por isso. Obrigado por confiar em mim para contar.';
if(passo==='hist'&&!a)a=sente(nor(x));
if(passo==='det'&&!a)a=/aguent|cansad|estress|esgotad/.test(t)?'Entendo. Obrigado por confiar em mim para contar.':/^(nao|nada|ainda nao|nenhum)/.test(t)?'Certo, vou deixar isso anotado.':['Obrigado por explicar, isso ajuda bastante.','Anotei tudo aqui.','Certo, agora ficou mais claro.'][x.length%3];
return segue(a)}
i.addEventListener('input',alt);i.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();resp(i.value)}});
/* com o teclado aberto, a janela se ajusta ao espaço que sobra */
const av=$('.pco'),ax=$('.pcx');let at;const some=()=>{clearTimeout(at);av.hidden=ax.hidden=true};
const chama=()=>{if(!p.hidden)return;av.querySelector('span').textContent=emp()?'Dúvida com funcionário, contrato ou processo? Conta para mim.':'Aconteceu alguma coisa no trabalho? Conta para mim.';av.hidden=ax.hidden=false;const c=av.getBoundingClientRect();ax.style.right=innerWidth-c.right+'px';ax.style.bottom=innerHeight-c.top-44+'px';};
/* aparece em toda página até a pessoa fechar ou abrir a conversa (vale para a visita) */
const viu=()=>{some();try{sessionStorage.setItem('justino','ok')}catch{}};let ja=0;try{ja=sessionStorage.getItem('justino')==='ok'}catch{}
if(!ja)at=setTimeout(chama,1500);ax.onclick=viu;addEventListener('resize',()=>{if(!av.hidden)chama()});
new MutationObserver(()=>{if(!av.hidden)chama();if(passo==='ola'&&!T.length&&m.children.length)zera()}).observe(document.documentElement,{attributes:true,attributeFilter:['data-perfil']});av.onclick=()=>b.click();
const vv=window.visualViewport,cabe=()=>{const c=innerWidth<=560&&!p.hidden&&vv&&vv.scale<1.05;p.style.height=c?vv.height+'px':'';p.style.top=c?vv.offsetTop+'px':'';p.style.bottom=c?'auto':'';if(c)rola()};
if(window.ResizeObserver)new ResizeObserver(desce).observe(m);
if(vv){vv.addEventListener('resize',cabe);vv.addEventListener('scroll',cabe)}
$('form').onsubmit=e=>{e.preventDefault();resp(i.value)};
const fecha=()=>{p.hidden=true;b.hidden=false;b.focus()};
b.onclick=()=>{puxa();p.hidden=false;viu();b.hidden=true;cabe();if(!m.children.length)zera();if(innerWidth>560)i.focus();else p.querySelector('.pch button').focus()};
p.querySelector('.pch button').onclick=fecha;p.addEventListener('keydown',e=>{if(e.key==='Escape')fecha()});
})();
