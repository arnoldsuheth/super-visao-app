# Monta o Quadro fixo a partir do base.html: carimba a hora, gera quadro/index.html e confere no celular e no PC.
# Uso (na raiz do repositório super-visao-app): python3 quadro/fonte/build.py
import datetime,zoneinfo,pathlib,sys
AQUI=pathlib.Path(__file__).parent;SAIDA=AQUI.parent/'index.html';ART=AQUI/'index-artefato.html'
s=(AQUI/'base.html').read_text()
agora=datetime.datetime.now(zoneinfo.ZoneInfo('America/Sao_Paulo')).strftime('%d/%m às %H:%M')
s=s.replace('__QUANDO__',agora)
assert 'IMG_' not in s and '__QUANDO__' not in s,'sobrou marcador no base.html'
ART.write_text(s.replace('<title>','<link rel="icon" type="image/png" href="icone-192.png"><link rel="apple-touch-icon" href="icone-180.png"><title>',1))
cab='<meta name="robots" content="noindex"><link rel="manifest" href="manifest.webmanifest"><link rel="icon" type="image/png" sizes="192x192" href="icone-192.png?v=2"><link rel="apple-touch-icon" href="icone-180.png?v=2"><meta name="apple-mobile-web-app-title" content="Quadro"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="theme-color" content="#f6f4f0"><title>'
SAIDA.write_text(s.replace('<title>',cab,1))
try:
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        b=p.chromium.launch()
        for w in (390,1280):
            pg=b.new_page(viewport={'width':w,'height':800});e=[]
            pg.on('pageerror',lambda x:e.append(str(x)))
            pg.goto(ART.resolve().as_uri());pg.wait_for_timeout(500)
            sw=pg.evaluate('document.documentElement.scrollWidth')
            assert not e and sw<=w,(w,e,sw)
        b.close()
except ImportError: print('aviso: playwright não instalado, sem teste de tela')
print('ok',agora)
