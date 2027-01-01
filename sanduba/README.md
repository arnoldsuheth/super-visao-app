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

Bloco D (contrato e saída): `python3 teste-v4/juntar.py D` monta esta pasta (`v4d1`) com `contrato.py`, `contrato.js` e `contrato.css` por cima do calendário.

Bloco D2 (situações e processo): `python3 teste-v4/juntar.py D2` monta esta pasta (`v4d2`). Ordem: contrato, e1, f1, decisoes, motor. Textos em `situacoes.js`; os seis cartões delicados ficam desligados pela chave `PROFISSIONAL_LEU`, no começo de `partes/motor.js`. Testes: `situ.js` e `mostrarF.js`.

Bloco E (celular): `python3 teste-v4/juntar.py E1` monta esta pasta (`v4e1`), com `celular.py`, `.js` e `.css` por cima do D2. Testes: `celular-teste.js` e `mostrarH.js`.

Bloco E2 (faixa e conversas): `python3 teste-v4/juntar.py E2` monta esta pasta (`v4e2`), com `mensagens.py`, `.js` e `.css` por cima do celular, já com os consertos do E1. Números no ar: a v4f usa `?v=9`, o D2 `?v=10` e o celular `?v=11`. Testes: `mensagens-teste.js`, `celular-teste.js`, `mostrarI.js` e `mostrarK.js`; `robo.js` e `longo.js` com `FX=1 SIT=1` respondem a faixa e os cartões.

Bloco E3 (resumo da manhã, Foco, Agenda e Ajustes): `python3 teste-v4/juntar.py E3` monta esta pasta (`v4e3`). Ordem: `e2b.py` (consertos do verificador no E2), `resumo.py`, `.js` e `.css`, e `e2c.py` (consertos do revisor-visual no E2). O resumo toma o lugar dos avisos "dia" e "conta"; `S.foc` = 1 deixa aparecer só o que é grave ou vence hoje. Testes: `resumo-teste.js` e `mostrarL.js`. `manha.js` mede quantos clientes chegam a cada meia hora; `robo.js` aceita os modos `equipe-poupa` (guarda tudo para a Nova loja) e `equipe-meio` (gasta metade do lucro).

Bloco E4: `python3 teste-v4/juntar.py E4` monta esta pasta (`v4e4`): E3 + `e3b.py` (7 consertos do verificador), `iphone2.py` e `.css` (tela inteira no iPhone, na Tela de Início), `h2.py` e `.css` (tocar num campo não fecha a janela; comprar direto na Lista) e `loja2.py` e `.css` (missão, quadrado e janela da Nova loja com o valor inteiro, sem mudar o preço). `manha.py` (movimento da manhã com 2 ou mais funcionários) ficou de fora: baixou o lucro da loja grande; `juntar.py E4m` monta com ele. Testes: `loja2-teste.js`, `iphone-teste.js` e `h2-teste.js`.

v4g (`?v=12`): `python3 teste-v4/juntar.py G` monta com a marca nova em `v4g`; `juntar.py Gs` monta sem ela em `v4g-semlogo`. Ordem, por cima do E4: `cargos.py` (roupas, plaquinhas e memória), `gerente.py`, `placas.py`, `logo.py` (com `marca.js` e `tela.js`) e `logo2.py`. Esta pasta: E4 + cargos + gerente + placas + `logo.py` e `logo2.py` (marca nova). Testes: `placas-teste.js`, `logo-teste.js` e `gerente/prova.js`. Por último, `peso.py` e `peso.js` (cada pessoa vira um desenho só); para tirar, `SEM_PESO=1 python3 teste-v4/juntar.py G`.

v5b, parte A (`?v=13`): `python3 teste-v4/juntar.py H` monta esta pasta: v4g + `peq.py` (a ficha diz quem cobre, uniforme acompanha o símbolo da loja, plaquinha some embaixo do botão do celular, "Almoço" em tela de 320, a janela de ingredientes chama "Comprar"). Teste: `peq-teste.js`.

v5b2, parte B (`?v=14`): `python3 teste-v4/juntar.py H2` monta esta pasta: v5b + quadro de pedidos (congelada-v13c) + `lista.py` (equipe em lista por dentro, sem mudança na tela; jogo salvo na chave `sanduba-v5`, a `sanduba-v4` só é lida). Testes: `lista-teste.js` (conversão), `lista-jogo.js` (jogo idêntico, com códigos trocados), `troca14.js` (troca de versão). `ponte.js` traduz os testes antigos.

v5b3 (espera das 13h): v5b2 + `espera.py`. Teste: `espera-teste.js`.

v5b4 (pequenos): congelada-v14c + `peq2.py` (confirma "Rosa almoça às 12h", resumo da manhã em 320, atendente só anota antes com gerente ou outro atendente).

v5b5 (`?v=15`): v5b4 + `peq3.py`. Teste: `peq3-teste.js`.

v5d (`?v=16`, chave `sanduba-v6`): v5b5 + `carreira.py` + `turnos.py` (turnos, reserva, promoção, salários sobre vendas, trava de toque duplo). Testes: `turnos-teste.js`, `abas-teste.js`, `dedo-teste.js`, `mostrarC5.js`; com o salão de 12: `cx2lista.py` e `cx2lista-teste.js`.

v5e (`?v=16`, chave `sanduba-v6`): congelada-v5d + `ajuste5e.py`. Avisos ao promover (nível que cai, posto que fica vazio), confirmação no alto da janela, 25% sempre com a mesma palavra, segundo toque em Reserva, almoço com mais de um atendente, aumento depois da promoção, salário do posto só para o mesmo cargo, rescisão dia por dia. Saiu a regra do prato de 12 s. Testes: `ajuste5e-teste.js` e `dinheiro5e-teste.js`.

v18 (`?v=18`, chave `sanduba-v7`, só lê a `sanduba-v6`): food truck, MEI, curso e autorização da rua, metas, passagem para a loja de 6 mesas (v7h) e os acertos leves de v17b/ajuste.py. Montagem: loja sem barraca (congelada-v5e + v6f + ajuste) e `v7h/monta18.sh`. `REGRAS.barraca.liga` desliga metas, curso e compras pequenas. Testes: `volta18.js`, `saida2.js`, `toque.js`, `das.js`.

v20 (`?v=20`, chave `sanduba-v7`, igual à 18): congelada-v18b + `v9a/carrinho.py`. Na barraca e no food truck: carrinho com quantidade, caminhão do fornecedor trazendo o pedido, câmera na distância da loja e rua nova na frente do food truck. Testes: `v9a/car.js`, `v9a/duro.js`, `v9a/volta20.js`.
