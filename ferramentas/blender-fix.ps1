# Blender que funciona em placa de video antiga (ex.: Intel HD Graphics 4000)
# O que faz: 1) instala o Blender 3.6 LTS se nao tiver  2) coloca o "OpenGL por software" (Mesa)
# dentro da pasta do Blender, para ele usar o processador no lugar da placa  3) cria atalho na Area de Trabalho e abre.
# 12/12/2026 (revisao): pede administrador sozinho, confere se a instalacao deu certo e mostra os erros em portugues.
& {
$ErrorActionPreference = 'Stop'
$url = 'https://arnoldsuheth.github.io/super-visao-app/ferramentas/blender-fix.ps1'
$elevado = ($env:BLENDER_FIX_ELEVADO -eq '1')
function Passo($t){ Write-Host "`n>> $t" -ForegroundColor Yellow }
function Fim(){ if($elevado){ Read-Host "`nAperte Enter para fechar esta janela" | Out-Null } }

# 0) Precisa de administrador (instalar o Blender e copiar arquivos para C:\Program Files)
$adm = ([Security.Principal.WindowsPrincipal][Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)
if(-not $adm){
  Write-Host 'Este ajuste precisa de permissao de administrador.' -ForegroundColor Yellow
  Write-Host 'Vai aparecer a pergunta do Windows: clique em Sim. O resto continua numa janela nova.'
  if($PSCommandPath){ $cmd = "`$env:BLENDER_FIX_ELEVADO='1'; & '$PSCommandPath'" }
  else { $cmd = "`$env:BLENDER_FIX_ELEVADO='1'; irm '$url' | iex" }
  try { Start-Process powershell.exe -Verb RunAs -ArgumentList '-NoProfile','-ExecutionPolicy','Bypass','-Command',$cmd | Out-Null }
  catch { Write-Host 'Sem a permissao de administrador nao da para continuar. Rode de novo e clique em Sim.' -ForegroundColor Yellow }
  return
}

try {
  [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
  $tmp = Join-Path $env:TEMP 'blender-fix'; New-Item -ItemType Directory -Force -Path $tmp | Out-Null

  Passo '1/4 Procurando o Blender 3.6...'
  $dir = Get-ChildItem 'C:\Program Files\Blender Foundation' -Directory -ErrorAction SilentlyContinue | Where-Object { $_.Name -like 'Blender 3.6*' } | Select-Object -First 1
  if(-not $dir){
    $msi = Get-ChildItem (Join-Path $env:USERPROFILE 'Downloads') -Filter 'blender-3.6*windows-x64.msi' -ErrorAction SilentlyContinue | Sort-Object Name -Descending | Select-Object -First 1
    if(-not $msi){
      Write-Host 'Baixando o Blender 3.6 LTS do site oficial...'
      try { $page = (Invoke-WebRequest 'https://download.blender.org/release/Blender3.6/' -UseBasicParsing).Links.href | Where-Object { $_ -match '^blender-3\.6\.\d+-windows-x64\.msi$' } }
      catch { throw 'Nao consegui abrir o site do Blender. Confira a internet e rode de novo.' }
      $last = $page | Sort-Object { [int]($_ -replace '^blender-3\.6\.(\d+).*','$1') } | Select-Object -Last 1
      if(-not $last){ throw 'Nao achei o instalador do Blender 3.6 no site oficial. Mande um print para o Claude.' }
      $msi = Join-Path $tmp $last
      try { Invoke-WebRequest ('https://download.blender.org/release/Blender3.6/' + $last) -OutFile $msi -UseBasicParsing }
      catch { throw 'O download do Blender parou no meio. Confira a internet e rode de novo.' }
      $msi = Get-Item $msi
    }
    Write-Host "Instalando $($msi.Name) (pode demorar 1-2 minutos)..."
    $p = Start-Process msiexec.exe -ArgumentList '/i', "`"$($msi.FullName)`"", '/qn', '/norestart' -Wait -PassThru
    switch($p.ExitCode){
      0     { Write-Host 'Instalacao concluida.' -ForegroundColor Green }
      3010  { Write-Host 'Instalacao concluida. O Windows pede para reiniciar depois, mas pode seguir agora.' -ForegroundColor Green }
      1602  { throw 'A instalacao do Blender foi cancelada.' }
      1618  { throw 'Ja tem outra instalacao rodando no Windows. Espere ela terminar e rode de novo.' }
      default { throw "A instalacao do Blender nao deu certo (codigo $($p.ExitCode)). Mande um print desta tela para o Claude." }
    }
    $dir = Get-ChildItem 'C:\Program Files\Blender Foundation' -Directory -ErrorAction SilentlyContinue | Where-Object { $_.Name -like 'Blender 3.6*' } | Select-Object -First 1
  }
  if(-not $dir){ throw 'Nao consegui instalar o Blender 3.6. Mande um print desta tela para o Claude.' }
  Write-Host "Blender em: $($dir.FullName)" -ForegroundColor Green

  Passo '2/4 Preparando o 7-Zip (para abrir o pacote do OpenGL)...'
  $7z = 'C:\Program Files\7-Zip\7z.exe'
  if(-not (Test-Path $7z)){ try { winget install --id 7zip.7zip --silent --accept-package-agreements --accept-source-agreements | Out-Null } catch {} }
  if(-not (Test-Path $7z)){ throw 'Nao consegui instalar o 7-Zip. Mande um print para o Claude.' }

  Passo '3/4 Baixando o OpenGL por software (Mesa, gratuito)...'
  try { $rel = Invoke-RestMethod 'https://api.github.com/repos/pal1000/mesa-dist-win/releases/latest' -Headers @{ 'User-Agent' = 'blender-fix' } }
  catch { throw 'Nao consegui falar com o GitHub para baixar o Mesa. Confira a internet e rode de novo.' }
  $asset = $rel.assets | Where-Object { $_.name -match 'release-msvc\.7z$' } | Select-Object -First 1
  if(-not $asset){ $asset = $rel.assets | Where-Object { $_.name -match '\.7z$' -and $_.name -notmatch 'debug|devel' } | Select-Object -First 1 }
  if(-not $asset){ throw 'O pacote do Mesa veio diferente do esperado. Mande um print para o Claude.' }
  $pkg = Join-Path $tmp $asset.name
  try { Invoke-WebRequest $asset.browser_download_url -OutFile $pkg -UseBasicParsing }
  catch { throw 'O download do Mesa parou no meio. Confira a internet e rode de novo.' }
  $ex = Join-Path $tmp 'mesa'; Remove-Item $ex -Recurse -Force -ErrorAction SilentlyContinue
  & $7z x $pkg "-o$ex" -y | Out-Null
  if($LASTEXITCODE -ne 0){ throw "Nao consegui abrir o pacote do Mesa (7-Zip codigo $LASTEXITCODE). Mande um print para o Claude." }
  $x64 = Join-Path $ex 'x64'
  $copiados = 0
  foreach($f in 'opengl32.dll','libgallium_wgl.dll','libglapi.dll','dxil.dll'){
    $src = Join-Path $x64 $f
    if(Test-Path $src){
      try { Copy-Item $src -Destination $dir.FullName -Force }
      catch { throw "Nao consegui copiar $f para a pasta do Blender. Feche o Blender, se estiver aberto, e rode de novo." }
      $copiados++; Write-Host "  copiado: $f"
    }
  }
  if($copiados -eq 0){ throw 'O pacote do Mesa veio diferente do esperado. Mande um print para o Claude.' }

  Passo '4/4 Criando atalho e abrindo o Blender...'
  $exe = Join-Path $dir.FullName 'blender.exe'
  $lnk = Join-Path ([Environment]::GetFolderPath('Desktop')) 'Blender 3.6.lnk'
  $ws = New-Object -ComObject WScript.Shell; $s = $ws.CreateShortcut($lnk); $s.TargetPath = $exe; $s.WorkingDirectory = $dir.FullName; $s.Save()
  Start-Process $exe -WorkingDirectory $dir.FullName
  Write-Host "`nPRONTO! Blender 3.6 aberto. Atalho 'Blender 3.6' na Area de Trabalho." -ForegroundColor Green
  Write-Host 'Ele usa o processador para desenhar: funciona em qualquer PC, so e um pouco mais lento.'
}
catch {
  $m = $_.Exception.Message
  # Mensagens nossas ja vem em portugues; erro do Windows vira mensagem simples + detalhe para o Claude
  if($m -match '^(Nao |A instalacao|Ja tem|O download|O pacote)'){ Write-Host "`nPAROU: $m" -ForegroundColor Yellow }
  else {
    Write-Host "`nPAROU: algo deu errado no ajuste do Blender. Mande um print desta tela para o Claude." -ForegroundColor Yellow
    Write-Host "Detalhe tecnico: $m" -ForegroundColor DarkGray
  }
}
Fim
}
