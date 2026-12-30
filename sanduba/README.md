# Sanduba da Esquina, versão 4 (blocos A, B e C)

Jogo de lanchonete em 3D (HTML, sem instalar).

## Arquivos
- `index.html` abre `regras.js` e `jogo-v4.js`. `jogo-v3.js`, `jogo-v2.js` e `jogo.js` são das versões antigas e ficam na pasta para quem ainda tem a página velha guardada no celular.
- `regras.js`: salário mínimo, encargos, tarifa de luz, consumo dos aparelhos, água, gás, aluguel. Cada número tem fonte e data; `ok:false` quer dizer A CONFERIR. Para atualizar, mude só esse arquivo.
- O jogo guarda em `sanduba-v4`. Os jogos da v3, v2 e v1 só são lidos.

## Calendário
1 dia de jogo = 1 dia e dura 10 minutos. Tudo sai de `tempo.segundosDoDia`, em `regras.js`: hora, almoço, rush e fechamento acompanham. Salário e contas são do mês e vencem no mês seguinte; toda noite a loja separa a parte do dia. O movimento (quantos clientes, dia da semana, dono parado) fica em `movimento`, também em `regras.js`: é ali que se equilibra, nunca nos valores de lei.

## Como montar
`python3 teste-v4/juntar.py`. Parte da v3 (`teste-v3/juntar.py`), aplica `iphone.py`, `visual2.py` e `visual3.py`, depois as partes de `teste-v4/partes` e, por último, as correções aprovadas do bloco A (`a1.py` e `a2.py`), as do bloco C (`c1.py`, quando houver) e o calendário (`calendario.py`, `.js` e `.css`). Mude as partes, não o arquivo pronto. `python3 teste-v4/juntar.py A PASTA` monta só o bloco A (`teste-v4/partes-blocoA`) e `juntar.py B PASTA` monta A e B (`teste-v4/partes-blocoB`).

## Origem do material (tudo livre para usar)
- Bonecos e livros: KayKit Character Pack Adventurers, de Kay Lousberg (CC0).
- Cozinha, mesas, comidas, caixotes, paredes: KayKit Restaurant Bits, de Kay Lousberg (CC0). Arquivo `m/cozinha.glb` (na v4 entram presunto, cebola, fatias e tigelas).
- Prédios da rua, banco, arbusto, poste, hidrante e rodas do furgão: KayKit City Builder Bits, de Kay Lousberg (CC0). Arquivo `m/cidade.glb`.
- Furgão, fachada, quadros, móveis do escritório, chapéus, aventais, logos, lojinhas, acessórios dos clientes, caixa registradora, cédulas (inventadas), vidro com portas, comandas, balões, pizza, esfirra, sorvete, massa, pote de sorvete, fornos, freezer, moto, capacete e sacola de entrega (a pizza usa a fatia de tomate do KayKit): feitos no próprio jogo.
- 3D: three.js (licença MIT). Letra: Baloo 2 (licença OFL, Google Fonts).

Os `.glb` de cenário são gerados por `teste-v4/empacota.mjs`.
