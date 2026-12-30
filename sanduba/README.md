# Sanduba da Esquina

Jogo de lanchonete em 3D (HTML, sem instalar).

## Arquivos
- `index.html` abre `jogo-v3.js`. `jogo-v2.js` e `jogo.js` são das versões 2 e 1 e ficam na pasta para quem ainda tem a página antiga guardada no celular.
- O jogo guarda em `sanduba-v3`. Os jogos da v2 e da v1 só são lidos.

## Origem do material (tudo livre para usar)
- Bonecos e livros: KayKit Character Pack Adventurers, de Kay Lousberg (CC0).
- Cozinha, mesas, comidas, caixotes, paredes: KayKit Restaurant Bits, de Kay Lousberg (CC0). Arquivo `m/cozinha.glb`.
- Prédios da rua, banco, arbusto, poste, hidrante e rodas do furgão: KayKit City Builder Bits, de Kay Lousberg (CC0). Arquivo `m/cidade.glb`.
- Furgão (carroceria), fachada, quadros, computador, estante, sofá, luminárias, chapéus, aventais, os 12 desenhos de logo, as três lojinhas, os acessórios dos clientes, a caixa registradora e as cédulas (inventadas, sem semelhança com dinheiro real): feitos no próprio jogo.
- 3D: three.js (licença MIT). Letra: Baloo 2 (licença OFL, Google Fonts).

Os `.glb` de cenário são gerados por `teste-v3/empacota.mjs`.

`jogo-v3.js` e `index.html` são montados por `python3 teste-v3/juntar.py` a partir de `teste-v3/partes-etapa1` e `teste-v3/partes`. Mudar as partes, não o arquivo pronto.
