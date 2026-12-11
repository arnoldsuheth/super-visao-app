# Trava a publicação se o painel ou o Quadro tiverem data velha ou número esquecido.
# Uso: python3 conferir-datas.py caminho/painel.html caminho/quadro-base.html
import re,sys,datetime,zoneinfo
hoje=datetime.datetime.now(zoneinfo.ZoneInfo('America/Sao_Paulo')).date()
def dm(t):
    d,m=map(int,t.split('/'));y=hoje.year if m>=hoje.month-6 else hoje.year+1
    return datetime.date(y,m,d)
erros=[]
for arq in sys.argv[1:]:
    s=open(arq,encoding='utf-8').read()
    for m in re.finditer(r'termina hoje \((\d{2}/\d{2})\)',s):
        if dm(m.group(1))!=hoje: erros.append(f'{arq}: "termina hoje ({m.group(1)})" com data que não é hoje')
    m=re.search(r"CONF_META='(\d{2}/\d{2})",s)
    if m and dm(m.group(1))!=hoje: erros.append(f'{arq}: anúncio conferido na Meta em {m.group(1)}, não hoje')
    m=re.search(r'<h2>ANÚNCIOS <span>(\d{2}/\d{2})',s)
    if m and dm(m.group(1))!=hoje: erros.append(f'{arq}: bloco ANÚNCIOS do Quadro com data {m.group(1)}')
    for m in re.finditer(r"\['(hoje[^']*)'",s): pass
    for m in re.finditer(r"ate:'(\d{2}/\d{2})'[^}]*st:'No ar'|st:'No ar',de:'[^']*',ate:'(\d{2}/\d{2})'",s):
        d=m.group(1) or m.group(2)
        if dm(d)<hoje: erros.append(f'{arq}: campanha "No ar" que já terminou em {d}')
if erros:
    print('TRAVADO. Corrigir antes de publicar:');[print(' -',e) for e in erros];sys.exit(1)
print('conferência ok')
