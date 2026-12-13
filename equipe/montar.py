# Junta o dados.json dentro da pagina (copia de reserva, caso o arquivo nao carregue).
# Rode de qualquer pasta: python3 equipe/montar.py
import json, os
aqui = os.path.dirname(os.path.abspath(__file__))
with open(os.path.join(aqui, 'dados.json'), encoding='utf-8') as f:
    d = json.dumps(json.load(f), ensure_ascii=False).replace('<', '\\u003c')
pag = os.path.join(aqui, 'index.html')
s = open(pag, encoding='utf-8').read()
tag = '<script type="application/json" id="base">'
i = s.index(tag) + len(tag); j = s.index('</script>', i)
tmp = pag + '.tmp'
open(tmp, 'w', encoding='utf-8').write(s[:i] + d + s[j:])
os.replace(tmp, pag)
print('ok')
