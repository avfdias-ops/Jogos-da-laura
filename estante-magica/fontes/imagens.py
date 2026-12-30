"""Copia as figuras usadas nos livros e na app: python3 imagens.py <pasta assets do @lobehub/fluent-emoji-3d>"""
import sys,re,glob,os
from PIL import Image
src=sys.argv[1]; raiz=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
em=set()
for f in glob.glob(raiz+'/livros/*.js'):
    t=open(f).read()
    for m in re.finditer(r"(?:c|capa): '([^']*)'",t):
        for o in m.group(1).split('|')[1:]: em.add(o.split(' ')[0])
    for m in re.finditer(r"premio: '([^']*)'",t): em.add(m.group(1))
for f in glob.glob(raiz+'/*.js'):
    for m in re.finditer(r"fig\('([^']+)'",open(f).read()): em.add(m.group(1))
for f in glob.glob(raiz+'/livros/*.js'):
    for m in re.finditer(r"'(\S+) [^']+'",open(f).read()):
        if ord(m.group(1)[0])>0x2100: em.add(m.group(1))
em|=set(open(raiz+'/fontes/extra.txt').read().split())
em.discard('')
falta=[]
for e in sorted(em):
    n='-'.join('%04x'%ord(c) for c in e); p=f'{src}/{n}.webp'
    if not os.path.exists(p): falta.append((e,n)); continue
    d=f'{raiz}/img/{n}.png'
    if not os.path.exists(d): Image.open(p).convert('RGBA').quantize(200,method=Image.Quantize.FASTOCTREE,dither=1).save(d,optimize=True)
print(len(em),'figuras; faltam:',falta)
