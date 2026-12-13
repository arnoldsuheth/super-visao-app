# Junta o dados.json dentro da pagina (copia de reserva, caso o arquivo nao carregue). Rode: python3 montar.py
import json
d=json.dumps(json.load(open('dados.json',encoding='utf-8')),ensure_ascii=False).replace('</','<\\/')
s=open('index.html',encoding='utf-8').read()
i=s.index('<script type="application/json" id="base">')+len('<script type="application/json" id="base">'); j=s.index('</script>',i)
open('index.html','w',encoding='utf-8').write(s[:i]+d+s[j:]); print('ok')
