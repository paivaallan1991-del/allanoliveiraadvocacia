# Seção Na prática
- `artigos.py`: textos (o primeiro da lista é o destaque). `python3 _blog/monta.py` gera as páginas e o sitemap.
- Fotos em `img/blog/`, 1080x668, sem texto.
- Regras do texto: primeira pessoa, uma cena do dia a dia que leva à lei e à orientação, uma pergunta no fim, "Em resumo" depois do texto, convite para um guia ou ferramenta, base legal. Sem casos inventados, sem promessa de resultado, sem travessão.
- Só citar lei, súmula ou decisão conferida em fonte atual (várias súmulas do TST foram canceladas pela Resolução 225/2025).
- Visual novo (12/2026): `_site/monta.py` gera todas as páginas a partir de `corpo.html`, `partes.py`, `base.css`, `paginas.css` e `novo.js`. `origem/` guarda as páginas antigas, de onde saem metadados, 30 temas e textos das avaliações: não apagar. `python3 _blog/monta.py` chama esse gerador.
- Artigo novo: título curto para a capa em `CURTO` (`_site/partes.py`).
