# Artigos da seção Na prática. O primeiro da lista vira o destaque.
# Novo artigo: dict no topo de A com id, slug, data, foto (img/blog/), alt, pub, titulo, linha, lead, corpo, resumo, cta, base.
G='https://loja.allanoliveiraadv.com.br/'
# id, foto, alt, publico, titulo, linha, lead, corpo, resumo, (cta titulo, texto, botao, link), base
def calc(*c): return '<div class="calc">'+''.join(f'<div><b>{a}</b><span>{b}</span></div>' for a,b in c)+'</div>'
def steps(*c): return '<ol class="st">'+''.join(f'<li><b>{a}</b>{b}</li>' for a,b in c)+'</ol>'
A=[
dict(id='banco',slug='banco-de-horas-prazo',data='2026-12-31',foto='20',alt='Mala de viagem em um aeroporto',pub='Para empresas',
titulo='Banco de horas: o saldo tem prazo para acabar',linha='O que acontece quando a folga não sai a tempo.',
lead='Hora guardada parece problema resolvido. Só que ela tem data para virar pagamento.',
corpo='''<p>Gosto de viajar, então entendo bem quem vai juntando horas para emendar uma folga maior. O plano é bom. O que costuma estragar é o prazo.</p>
<p>Na empresa, acontece parecido. O saldo cresce um pouco a cada semana, ninguém reclama e o assunto só aparece quando alguém pede para sair.</p>
<h2>Quanto tempo a empresa tem</h2>
<p>Depende de como o banco de horas foi combinado:</p>'''+steps(
('No mesmo mês','A compensação pode ser ajustada diretamente com o empregado, até sem documento. Eu prefiro sempre por escrito.'),
('Em até seis meses','Exige acordo individual por escrito, assinado pelos dois.'),
('Em até um ano','Só com acordo ou convenção coletiva, com a participação do sindicato.'))+'''
<p>A norma coletiva da categoria pode trazer regras mais rígidas. Por isso, eu começaria a conferência por ela.</p>
<h2>E quando o prazo passa?</h2>
<p>Em regra, a hora deixa de ser folga e passa a ser devida como extra, com adicional de pelo menos 50%. Se o contrato terminar antes, o saldo positivo também precisa ser pago na rescisão, pelo valor do salário daquela data.</p>
<p>Imagine um salário de R$ 2.200, com jornada de 42 horas semanais e 46 horas no banco:</p>'''+calc(('R$ 10,48','valor da hora, divisor 210'),('R$ 15,71','hora com adicional de 50%'),('R$ 722,86','é o custo das 46 horas'))+'''
<p>Para uma pessoa, a empresa administra. Para uma equipe de vinte, com saldo parecido, a conta passa de R$ 14 mil, antes dos reflexos.</p>
<h2>A jornada mudou, o controle também</h2>
<p>Desde 16 de dezembro de 2026, o limite é de 42 horas por semana. Se o sistema ainda espera 44, ele deixa de lançar duas horas por semana no saldo de cada empregado. O erro não aparece no relatório, porque o relatório parte do número antigo.</p>
<h2>O que eu faria em janeiro</h2>'''+steps(
('Ache o acordo','Localize o documento de cada empregado e a norma coletiva. Sem ele, o prazo de seis meses fica difícil de defender.'),
('Ordene por data','A hora mais antiga vence primeiro. O total, sozinho, não mostra isso.'),
('Atualize a jornada','Confira se o sistema já calcula com 42 horas.'),
('Marque as folgas','Trinta horas se resolvem com uma conversa. Cem horas já pedem planejamento.'),
('Mostre o saldo','Envie o extrato todo mês. O empregado que acompanha não é surpreendido, e a empresa também não.'))+'''
<p>Banco de horas funciona bem quando os dois lados sabem quanto existe e até quando vale.</p>
<p>Na sua empresa, alguém sabe dizer qual é a hora mais antiga do banco?</p>''',
resumo=['O prazo é de até seis meses no acordo individual escrito e de até um ano na norma coletiva.','Passado o prazo, a hora é devida como extra, com adicional.','Na rescisão, o saldo positivo entra no pagamento.','Confira o acordo, a data de cada hora e a jornada de 42 horas no sistema.'],
cta=('Quer organizar o banco de horas?','Escrevi um guia sobre horas extras e banco de horas, direto e sem juridiquês.','Conhecer o guia',G+'?para=empresa#guias'),
base='CLT, art. 59, §§ 1º, 2º, 3º, 5º e 6º. Constituição, art. 7º, XIII e XVI. Emenda Constitucional 141/2026. Decreto 13.173/2026, art. 5º.'),
{'id': 'fgts', 'foto': '09', 'alt': 'Salão de restaurante com mesas postas', 'pub': 'Para você', 'titulo': 'A empresa não depositou o seu FGTS. E agora?', 'linha': 'Como conferir pelo celular, o que guardar e quais caminhos existem antes de pedir demissão.', 'lead': 'Antes de pedir demissão, vale saber que existem outros caminhos.', 'corpo': '<p>Em restaurante cheio, muita gente olha o salão e pensa que o negócio vai bem. Eu costumo pensar em quem está servindo as mesas, e se essa pessoa já abriu o aplicativo do FGTS neste ano.</p>\n<p>A maioria não abre. O salário cai na conta, o holerite chega e a gente supõe que o resto está em ordem. O FGTS só vira assunto na demissão, quando o saldo é bem menor do que deveria.</p>\n\n<h2>Quanto a empresa deveria depositar</h2>\n<p>O empregador deposita todo mês 8% da sua remuneração em uma conta no seu nome. Esse valor não sai do seu salário: é uma obrigação da empresa. A conta também inclui horas extras, adicionais e 13º.</p>\n<div class="calc"><div><b>R$ 2.500</b><span>de salário</span></div><div><b>R$ 200</b><span>de FGTS por mês</span></div><div><b>R$ 2.000</b><span>em 10 meses sem depósito</span></div></div>\n<p>A esse valor ainda se somam os encargos do atraso. E, em uma dispensa sem justa causa, a multa de 40% é calculada sobre tudo o que deveria ter sido depositado.</p>\n\n<h2>Como conferir</h2>\n<ol class="st"><li><b>Abra o aplicativo FGTS</b>Entre com a sua conta gov.br e procure o extrato da empresa atual.</li><li><b>Compare mês a mês</b>Cada mês trabalhado deve ter um depósito. Confira também se o valor bate com o salário do holerite.</li><li><b>Guarde as provas</b>Salve o extrato completo, os holerites e as mensagens em que o assunto apareceu.</li></ol>\n<p>Se faltar só o último mês, espere alguns dias, porque o prazo vai até o dia 20 e o sistema pode demorar a atualizar. O que preocupa é o buraco que se repete.</p>\n\n<h2>Os caminhos que existem</h2>\n<p><strong>Conversar com a empresa.</strong> Pergunte ao RH por escrito e peça uma previsão. Às vezes é um erro de sistema. Quando não é, a resposta fica registrada.</p>\n<p><strong>Denunciar.</strong> A fiscalização do trabalho recebe a denúncia pelo portal gov.br ou pelo telefone 158. O sindicato da categoria também pode ajudar.</p>\n<p><strong>Pedir a rescisão indireta.</strong> É, em termos simples, a justa causa aplicada ao empregador. O TST firmou, no Tema 70, que a falta ou a irregularidade dos depósitos pode justificá-la. Se a Justiça reconhecer, você recebe como em uma dispensa sem justa causa, com multa de 40% e acesso ao seguro-desemprego, se cumprir os requisitos.</p>\n<p>Um cuidado importante: o resultado depende das provas e das circunstâncias. Ainda se discute, por exemplo, se um atraso isolado basta. Por isso eu não deixaria de comparecer ao trabalho nem assinaria um pedido de demissão sem orientação.</p>\n\n<h2>Existe prazo</h2>\n<p>Depois que o contrato termina, você tem até dois anos para entrar com a ação. Nela, em regra, dá para cobrar os cinco anos anteriores. Quanto mais se espera, mais meses podem ficar para trás.</p>\n<p>Se eu pudesse deixar um só hábito, seria este: abrir o aplicativo uma vez por mês, como quem confere o extrato do banco. Você já olhou o seu?</p>', 'resumo': ['O depósito é de 8% do salário, até o dia 20 do mês seguinte.', 'Dá para conferir tudo pelo aplicativo FGTS.', 'A falta de depósito pode justificar a rescisão indireta, com as verbas de uma dispensa sem justa causa.', 'Pedir demissão antes de se informar pode custar caro.'], 'cta': ('A sua situação se encaixa na rescisão indireta?', 'Escrevi um guia que explica, passo a passo, quando ela é possível, o que reunir e o que evitar.', 'Conhecer o guia', 'https://loja.allanoliveiraadv.com.br/?para=trabalhador#guias'), 'base': 'Lei 8.036/1990, arts. 15, 18 e 22. CLT, art. 483, “d”. Constituição, art. 7º, XXIX. TST, Tema 70. STF, ARE 709.212.'},
dict(id='rescisao',foto='02',alt='Mesas de madeira de um restaurante',pub='Para você',
titulo='Rescisão: cinco linhas para conferir antes de assinar',linha='O que olhar no termo, com calma, antes de pegar a caneta.',
lead='A gente confere a conta do jantar. Por que não conferir anos de trabalho?',
corpo='''<p>No restaurante, quase todo mundo olha a conta antes de pagar. Se aparece uma sobremesa que ninguém pediu, a gente chama o garçom na hora.</p>
<p>Diante do termo de rescisão, a mesma pessoa costuma assinar sem ler. Eu entendo o motivo: a demissão mexe com a cabeça, tem alguém esperando do outro lado da mesa e ninguém quer parecer desconfiado. Só que aquele documento existe para ser conferido. A CLT exige que cada parcela apareça com a sua natureza e o seu valor.</p>
<h2>As cinco linhas</h2>
<p>Pensando em uma dispensa sem justa causa, eu começaria por aqui:</p>'''+steps(
('Saldo de salário','São os dias trabalhados no mês da saída. Confira a data do desligamento, porque um erro nela muda todo o resto.'),
('Aviso prévio','São 30 dias, mais 3 para cada ano completo na empresa, até o limite de 90. É a linha em que mais vale fazer a conta.'),
('13º proporcional','Conta um doze avos por mês. Mês com 15 dias ou mais de trabalho entra inteiro.'),
('Férias com um terço','Vale para as vencidas, se houver, e para as proporcionais. O terço precisa aparecer.'),
('Multa de 40% do FGTS','É calculada sobre os depósitos de todo o contrato, e não só sobre o que está na conta hoje. Quem já sacou uma parte precisa ter atenção.'))+'''
<h2>A conta do aviso, na prática</h2>
<p>Imagine alguém com salário de R$ 2.400 e oito anos completos de casa.</p>'''+calc(('30 dias','de aviso básico'),('+ 24 dias','pelos oito anos'),('R$ 4.320','é o valor dos 54 dias'))+'''
<p>Se o termo trouxer só 30 dias, a diferença passa de R$ 1.900, sem contar o reflexo nas outras verbas.</p>
<h2>O prazo da empresa</h2>
<p>O pagamento e a entrega dos documentos devem ocorrer em até dez dias, contados do término do contrato. O atraso pode gerar uma multa no valor de um salário, em favor do trabalhador.</p>
<h2>E se alguma coisa não bater?</h2>
<p>Pergunte e peça a memória de cálculo. É um pedido normal, e quem calculou certo não tem dificuldade para explicar. Se não houver resposta, você pode anotar uma ressalva ao lado da assinatura, com a data, e guardar uma cópia.</p>
<p>E se já assinou? Em regra, a assinatura comprova o que foi pago, mas não apaga o que ficou faltando. O prazo para cobrar na Justiça é de até dois anos depois do fim do contrato.</p>
<p>Um lembrete: no pedido de demissão, na justa causa e no acordo entre as partes, as verbas mudam. O primeiro passo é conferir qual tipo de saída está escrito no termo.</p>
<p>Qual dessas cinco linhas você nunca tinha parado para olhar?</p>''',
resumo=['Confira saldo, aviso, 13º, férias com um terço e multa do FGTS.','O aviso prévio cresce 3 dias por ano completo de casa, até 90.','A empresa tem até dez dias para pagar e entregar os documentos.','Assinar, em regra, não impede de cobrar o que faltou.'],
cta=('Quer uma referência antes de assinar?','Desenvolvi uma calculadora que mostra a rescisão verba por verba, em linguagem simples.','Abrir a calculadora',G+'?ferramenta=rescisao'),
base='CLT, art. 477, §§ 2º, 6º e 8º, e arts. 146 e 147. Lei 12.506/2011. Lei 4.090/1962. Lei 8.036/1990, art. 18, § 1º. Constituição, art. 7º, XVII, XXI e XXIX.'),
dict(id='ponto',foto='06',alt='Halter no chão de uma academia',pub='Para empresas',
titulo='Ponto sempre às 8h00? Isso enfraquece a sua defesa',linha='Por que o registro com minutos quebrados protege mais.',
lead='O cartão de ponto mais bonito do arquivo pode ser o que menos ajuda em um processo.',
corpo='''<p>O aplicativo da academia mostra a hora em que chego para treinar. Nunca é a mesma: 7h02 em um dia, 7h11 no outro. É assim com qualquer pessoa.</p>
<p>Por isso, uma folha de ponto com entrada às 8h00 e saída às 17h00, igual do primeiro ao último dia do mês, me chama a atenção. E chama a do juiz também.</p>
<h2>O que a Justiça entende</h2>
<p>É o chamado ponto britânico. A Súmula 338 do TST diz que cartões com horários uniformes não valem como prova. O efeito prático é importante: passa a ser da empresa o dever de provar a jornada. Se ela não conseguir, pode prevalecer o horário que o trabalhador informou na ação.</p>
<p>Ou seja, o documento que deveria defender a empresa sai de cena, e ela precisa se explicar sem ele. Cada processo tem as suas particularidades, mas ninguém quer começar uma defesa assim.</p>
<h2>Quase nunca é má-fé</h2>
<p>Em geral, alguém preencheu tudo no fim do mês ou “arrumou” o ponto para deixar organizado. Às vezes o próprio empregado foi orientado a anotar o horário do contrato, e não o real. A intenção era boa. O resultado é um registro que não convence ninguém.</p>
<h2>Os números que o RH precisa ter em mente</h2>'''+calc(('5 min','de tolerância por marcação'),('10 min','é o máximo no dia'),('+ de 20','trabalhadores: ponto obrigatório'))+'''
<p>Dentro dessa tolerância, a variação não vira hora extra nem desconto. Não há motivo, portanto, para esconder os minutos quebrados. Eles são sinal de que o registro é verdadeiro.</p>
<p>E o estabelecimento com até 20 trabalhadores? Não é obrigado a manter o controle, mas eu recomendaria. Sem registro nenhum, a discussão fica por conta das testemunhas.</p>
<h2>O que eu revisaria nesta semana</h2>'''+steps(
('Escolha três folhas ao acaso','Se os horários se repetem dia após dia, há um problema de rotina para corrigir.'),
('Oriente quem marca e quem confere','O horário anotado é o real, na hora em que acontece, inclusive no intervalo.'),
('Corrija do jeito certo','Esquecimentos existem. O ajuste precisa de justificativa, data e ciência do empregado.'),
('Compare com a vida real','E-mails, mensagens e acesso ao sistema fora do horário contam outra história se o ponto não bater.'))+'''
<p>Não adianta refazer o passado. O caminho é passar a registrar certo e tratar as horas extras que aparecerem, com pagamento ou compensação válida.</p>
<p>Se eu pedisse hoje o cartão de ponto da sua empresa, ele pareceria real?</p>''',
resumo=['Horários iguais todos os dias não valem como prova.','Nesse caso, a empresa passa a ter que provar a jornada.','Variações de até 5 minutos por marcação, com limite de 10 por dia, são toleradas.','Correções precisam de justificativa e da ciência do empregado.'],
cta=('Como está a rotina da sua empresa?','Desenvolvi uma análise de riscos com 15 perguntas, para você enxergar o dia a dia com olhos de advogado.','Fazer a análise',G+'?ferramenta=risco'),
base='CLT, art. 58, § 1º, e art. 74, § 2º. TST, Súmula 338.'),
dict(id='pj',foto='25',alt='Mesa e cadeiras de uma cafeteria',pub='Para empresas',
titulo='PJ ou empregado: a rotina pesa mais que o contrato',linha='Os sinais que a Justiça observa além do CNPJ.',
lead='Dois profissionais emitem nota. Só um deles trabalha como empresa.',
corpo='''<p>Em uma cafeteria cheia de notebooks, é impossível saber quem é empregado, quem é autônomo e quem é PJ. Todos parecem iguais.</p>
<p>No processo trabalhista, a aparência também não resolve. O juiz não para no nome do contrato: ele quer saber como era a segunda-feira daquela pessoa.</p>
<h2>Os quatro sinais do vínculo</h2>'''+steps(
('Pessoalidade','Só aquela pessoa pode fazer o trabalho. Ela não pode mandar outra no lugar.'),
('Frequência','O serviço faz parte da rotina da empresa, e não de um projeto com começo e fim.'),
('Pagamento','Há uma remuneração pelo trabalho, muitas vezes fixa e mensal.'),
('Subordinação','Alguém define horário, dá ordens, aprova folga e cobra presença. Costuma ser o ponto decisivo.'))+'''
<h2>Compare as duas rotinas</h2>
<div class="duo"><div><h3>Parece empregado</h3><ul><li>Entra às 8h, com controle</li><li>Pede autorização para sair</li><li>Responde a um chefe</li><li>Atende só aquela empresa</li></ul></div><div><h3>Parece prestador</h3><ul><li>Organiza o próprio horário</li><li>Pode ter outros clientes</li><li>Entrega um resultado combinado</li><li>Assume os custos e os riscos</li></ul></div></div>
<p>Nenhum item decide sozinho. O que pesa é o conjunto. Atender uma só empresa, por exemplo, não cria vínculo por si.</p>
<h2>O que está em jogo</h2>
<p>Se o vínculo for reconhecido, a empresa pode ter de pagar férias, 13º, FGTS, horas extras e verbas da rescisão, além de regularizar o registro. A economia do começo volta como dívida, e de uma vez.</p>
<h2>E o STF?</h2>
<p>O Supremo vai definir parâmetros sobre o tema no julgamento do Tema 1.389. Até a data deste artigo, a tese ainda não havia sido fixada. Por isso eu teria cautela com dois extremos: achar que todo PJ é fraude e achar que qualquer contrato de PJ está protegido.</p>
<h2>Antes de contratar</h2>
<p>Eu faria uma pergunta simples: quero a entrega de um resultado ou preciso de alguém à disposição? Se a resposta for a segunda, a CLT costuma ser o caminho mais seguro. Ela tem alternativas menos conhecidas, como o contrato parcial e o intermitente.</p>
<p>Se for a primeira, escreva no contrato o que será entregue, o prazo e o preço. E, principalmente, faça a rotina respeitar o que foi escrito.</p>
<p>O contrato da sua empresa descreve o que acontece de verdade?</p>''',
resumo=['A Justiça observa a rotina, e não só o nome do contrato.','Pessoalidade, frequência, pagamento e subordinação indicam vínculo.','O STF ainda vai definir parâmetros no Tema 1.389.','Quer alguém à disposição? A CLT costuma ser mais segura.'],
cta=('Qual formato combina com a sua necessidade?','Escrevi um guia que compara CLT, parcial, intermitente, PJ e estágio, com checklist de admissão.','Conhecer o guia',G+'?para=empresa#guias'),
base='CLT, arts. 2º, 3º, 9º, 58-A, 442-B e 443. STF, Tema 1.389 (ARE 1.532.603).'),
dict(id='assedio',foto='08',alt='Balcão de bar com duas banquetas',pub='Para você',
titulo='Cobrança ou assédio? Onde está o limite',linha='Como reconhecer, o que guardar e a quem recorrer.',
lead='Cobrar resultado faz parte do trabalho. Humilhar, não.',
corpo='''<p>Em mesa de bar, quando uma brincadeira passa do ponto, alguém percebe e muda de assunto. O grupo se corrige sozinho.</p>
<p>No grupo de mensagens da empresa, isso é mais raro. O gestor escreve “se fosse outra pessoa, já tinha batido a meta”, vinte colegas leem e ninguém responde. Na semana seguinte vem um apelido. Depois, o ranking dos piores.</p>
<p>Quem está do outro lado costuma ficar com a mesma dúvida: será que é exagero meu?</p>
<h2>O que é assédio moral</h2>
<p>A cartilha da Justiça do Trabalho descreve o assédio moral como a exposição a situações humilhantes e constrangedoras, de forma repetitiva e prolongada. A mesma cartilha lembra que exigir eficiência e estimular o cumprimento de metas não é assédio.</p>
<div class="duo"><div><h3>Costuma ser cobrança</h3><ul><li>Meta possível e explicada</li><li>Conversa em particular</li><li>Crítica ao trabalho feito</li><li>Critério igual para todos</li></ul></div><div><h3>Sinal de alerta</h3><ul><li>Exposição na frente dos outros</li><li>Apelidos, gritos e ironias</li><li>Isolar ou tirar as tarefas</li><li>Perseguir sempre a mesma pessoa</li></ul></div></div>
<p>A repetição importa, mas um episódio único não fica automaticamente de fora. Uma ofensa grave também pode gerar indenização, ainda que não receba o nome de assédio moral.</p>
<h2>Não é só chefe</h2>
<p>Pode partir de um colega ou até de um grupo. E a empresa responde pelos atos de quem trabalha em nome dela. Por isso ela tem interesse em saber o que acontece, e o dever de agir quando sabe.</p>
<h2>O que fazer</h2>'''+steps(
('Anote','Data, hora, local, o que foi dito e quem estava presente. Escreva no mesmo dia, enquanto a memória está fresca.'),
('Guarde','Mensagens, e-mails e áudios que você recebeu. Salve em um lugar seu, sem copiar dados sigilosos da empresa.'),
('Comunique','Use o canal de denúncia ou o RH, de preferência por escrito, e guarde o protocolo.'),
('Cuide de você','Se a situação afetou a sua saúde, procure atendimento. O registro médico também ajuda a contar a história.'))+'''
<p>Se a empresa não agir, há outros caminhos: o sindicato, o Ministério Público do Trabalho, a fiscalização do trabalho e a Justiça. Conforme a gravidade, cabe avaliar indenização e até a rescisão indireta.</p>
<p>Meu conselho é não pedir demissão no calor do momento. A decisão pode até ser essa, mas é melhor tomá-la com informação.</p>
<p>Para você, em que momento a cobrança passa do limite?</p>''',
resumo=['Meta e cobrança respeitosa não são assédio.','Humilhação repetida, exposição e isolamento são sinais de alerta.','Anote, guarde as mensagens e comunique por escrito.','Busque orientação antes de pedir demissão.'],
cta=('Precisa dar nome ao que está vivendo?','Escrevi um guia sobre como reconhecer o assédio, reunir provas e a quem recorrer.','Conhecer o guia',G+'?para=trabalhador#guias'),
base='Constituição, art. 1º, III, e art. 5º, X. Código Civil, arts. 186, 927 e 932, III. CLT, arts. 223-A a 223-G e 483. Lei 14.457/2022, art. 23. Cartilha de prevenção ao assédio, TST e CSJT.'),
dict(id='escala',foto='21',alt='Loja clara com araras de roupas',pub='Para empresas',
titulo='Escala 5x2: a conta da hora extra mudou',linha='O que revisar na folha com a jornada menor.',
lead='A escala foi para o quadro de avisos. Falta conferir se chegou à folha de pagamento.',
corpo='''<p>Em shopping cheio, enquanto as pessoas olham a vitrine, eu penso na escala de quem está atrás do balcão. E em uma conta que muita empresa ainda não refez.</p>
<p>Desde 16 de dezembro de 2026, com a Emenda Constitucional 141, o limite da jornada passou de 44 para 42 horas por semana, com dois dias de repouso remunerado e sem redução de salário. Em 16 de dezembro de 2027, o limite cai para 40.</p>
<h2>Por que a hora ficou mais cara</h2>
<p>O salário do mês continua igual, mas agora remunera menos horas. Logo, cada hora vale mais. Tecnicamente, o que muda é o divisor: o número pelo qual se divide o salário para achar o valor da hora.</p>
<p>Veja com um salário de R$ 2.200:</p>'''+calc(('R$ 10,00','44 horas, divisor 220'),('R$ 10,48','42 horas, divisor 210'),('R$ 11,00','40 horas, divisor 200'))+'''
<p>Os divisores 210 e 200 estão no Decreto 13.173/2026, que preserva o divisor mais favorável previsto em lei ou em norma coletiva. Com o adicional de 50%, a hora extra desse exemplo sai de R$ 15,00 para R$ 15,71.</p>
<h2>Centavos que viram passivo</h2>
<p>Setenta e um centavos parecem pouco. Mas pense em 30 empregados com 10 horas extras por mês cada um. Em um ano, a diferença passa de R$ 2.500, antes dos reflexos em férias, 13º e FGTS. E, como o erro está no sistema, ele se repete em todas as folhas.</p>
<h2>E o sábado?</h2>
<p>Quarenta e duas horas em cinco dias dão 8 horas e 24 minutos por dia. O Supremo manteve o início da mudança em dezembro, e a decisão trouxe uma regra de transição para quem não tem acordo ou convenção coletiva. Como o julgamento definitivo ainda vai acontecer, eu confirmaria a situação atual e a norma da categoria antes de fechar a escala.</p>
<h2>O que eu conferiria agora</h2>'''+steps(
('O divisor na folha','Pergunte ao responsável qual número o sistema está usando. Se for 220 para quem faz 42 horas, corrija.'),
('A escala real','Os dois dias de repouso precisam existir na prática, e não só no papel.'),
('O banco de horas','A jornada de referência mudou, então os saldos novos precisam seguir o novo limite.'),
('A convenção coletiva','Ela pode trazer regras próprias e um divisor menor.'),
('O calendário de 2027','Planeje desde já a passagem para 40 horas. Contratar ou reorganizar turnos leva tempo.'))+'''
<p>Se a folha de dezembro já fechou com o divisor antigo, dá para corrigir na próxima e pagar a diferença. Resolver cedo custa menos do que explicar depois.</p>
<p>Na sua empresa, alguém já perguntou qual é o divisor?</p>''',
resumo=['O limite é de 42 horas desde 16/12/2026 e cai para 40 em 16/12/2027.','O salário não pode ser reduzido, então a hora vale mais.','O divisor passa de 220 para 210 e, depois, para 200.','Confira a folha, a escala, o banco de horas e a norma coletiva.'],
cta=('Precisa adaptar a sua equipe?','Escrevi um guia sobre a nova escala, com checklist para a empresa se organizar.','Conhecer o guia',G+'?para=empresa#guias'),
base='Emenda Constitucional 141/2026. Decreto 13.173/2026, art. 5º. Portaria MTE 2.041/2026. Constituição, art. 7º, XVI. STF, ADIs 8.041 e 8.042 (decisão cautelar).'),
dict(id='contratacao',foto='04',alt='Halter, colchonete e faixa de treino em fundo claro',pub='Para empresas',
titulo='Contratou com pressa? O que precisa vir antes',linha='Exame, registro e equipamento, na ordem certa.',
lead='“Começa na segunda, depois a gente vê os papéis” é uma frase que costuma sair cara.',
corpo='''<p>Em academia, antes do primeiro treino vêm o cadastro, a avaliação e as perguntas sobre lesão. Ninguém acha burocracia. Todo mundo entende que é para evitar problema.</p>
<p>Na contratação, a lógica costuma se inverter. A vaga está aberta há semanas, a equipe está sobrecarregada e a pessoa certa apareceu. Então ela começa, e os documentos ficam para depois.</p>
<h2>O contrato já existe</h2>
<p>Para o Direito do Trabalho, o vínculo não nasce na assinatura. Ele existe desde o primeiro minuto de serviço, com ou sem papel. Se a pessoa se machuca na quarta-feira, a empresa responde por um empregado que, nos documentos, ainda não existe.</p>
<h2>A ordem certa</h2>'''+steps(
('Exame admissional','Vem antes de a pessoa assumir a função. Ele verifica a aptidão e mostra como estava a saúde na entrada.'),
('Registro no eSocial','A admissão deve ser informada até o dia anterior ao início. Se faltarem dados, existe um registro preliminar, que depois precisa ser completado.'),
('Contrato por escrito','Função, salário, jornada e local. No contrato de experiência, o limite é de 90 dias, com uma única prorrogação.'),
('Equipamento e treinamento','Quando a função exige proteção, o equipamento é entregue antes da atividade, com orientação de uso e recibo.'))+'''
<h2>Uma semana resolve</h2>
<p>Com alguma organização, esse caminho cabe em poucos dias:</p>'''+calc(('Quarta','exame e documentos'),('Sexta','eSocial e contrato'),('Segunda','primeiro dia de trabalho'))+'''
<h2>O que evitar</h2>
<p><strong>Teste sem registro.</strong> Pedir que a pessoa “fique uns dias para ver se dá certo”, trabalhando de verdade, já pode ser emprego. O período de avaliação que a lei prevê é o contrato de experiência, com registro desde o primeiro dia.</p>
<p><strong>Perguntas e exames proibidos.</strong> Teste de gravidez para admissão não pode. Critérios que discriminam, também não.</p>
<p><strong>Documento com data antiga.</strong> Se algo ficou para trás, regularize com a data real. Papel feito para parecer antigo cria um problema maior do que o original.</p>
<p>Quando falta um item, minha orientação é adiar o início. Dois dias de espera custam muito menos do que um acidente sem registro.</p>
<p>Na sua empresa, o que costuma ficar para depois?</p>''',
resumo=['O contrato existe desde o primeiro minuto de serviço.','O exame admissional vem antes do início.','A admissão é informada ao eSocial até o dia anterior.','Experiência também exige registro desde o primeiro dia.'],
cta=('Quer contratar sem deixar pontas soltas?','Escrevi um guia com os tipos de contrato e um checklist de admissão.','Conhecer o guia',G+'?para=empresa#guias'),
base='CLT, arts. 29, 41, 47, 168, 373-A, 442, 445, parágrafo único, e 451. Lei 9.029/1995. NR-1, NR-6 e NR-7. Manual de orientação do eSocial.'),
]

SLUG={'fgts': 'empresa-nao-depositou-fgts', 'rescisao': 'rescisao-o-que-conferir', 'ponto': 'ponto-britanico', 'pj': 'pj-ou-empregado', 'assedio': 'cobranca-ou-assedio-moral', 'escala': 'escala-5x2-hora-extra', 'contratacao': 'admissao-o-que-vem-antes'}
for a in A:
    a.setdefault('slug',SLUG.get(a['id'],a['id'])); a.setdefault('data','2026-12-23')
