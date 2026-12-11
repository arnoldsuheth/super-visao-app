# Kit de agentes do Arnold (construção e revisão)

4 agentes para o Claude Code no VS Code:
1. construtor: planeja e constrói.
2. revisor-visual: tira prints no celular e no PC e confere cada tela (alinhamento, cortes, cores). Não altera nada.
3. revisor-de-codigo: procura erros reais no código. Não altera nada.
4. verificador: confere cada problema apontado e corta os falsos alarmes.

Fluxo: construtor > revisor-visual + revisor-de-codigo (juntos) > verificador > construtor corrige > revisor-visual de novo > só então vai para o Arnold.

## Instalar para todos os projetos (PC, PWS)
Copie a pasta agents para a pasta do Claude do seu usuário:
  New-Item -ItemType Directory -Force "$env:USERPROFILE\.claude\agents" | Out-Null
  Copy-Item ".\agents\*.md" "$env:USERPROFILE\.claude\agents\" -Force
Depois feche e abra o Claude Code. Digite /agents para ver se apareceram.

## De onde veio
Adaptado dos agentes oficiais da Anthropic (plugins feature-dev, code-review, pr-review-toolkit e a skill frontend-design, licença Apache 2.0) e das regras do Arnold. O revisor-visual foi criado para o problema de textos e botões desnivelados.
