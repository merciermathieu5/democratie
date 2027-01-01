"""Assemble ../index.html. Lancer : cd sources && python3 batir.py"""
import base64,json,re,glob,os
b=lambda p:base64.b64encode(open(p,'rb').read()).decode()
IMG={os.path.basename(f)[:-5]:'data:image/webp;base64,'+b(f) for f in sorted(glob.glob('images/*.webp'))}
IMG['logo']='data:image/png;base64,'+b('logo-css.png')
CR=json.load(open('credits.json'))
P='polices/{0}-latin-{1}-normal.woff2';F=''.join(f"@font-face{{font-family:'{n}';font-weight:{w};font-display:swap;src:url(data:font/woff2;base64,{b(P.format(k,w))}) format('woff2')}}" for n,k,w in(('Alegreya','alegreya',800),('Source Sans 3','source-sans-3',400),('Source Sans 3','source-sans-3',600),('Source Sans 3','source-sans-3',700)))
js='\n'.join(open(f).read() for f in('votes.js','moments.js','moteur.js','son.js','ecran.js')).replace("if (typeof module !== 'undefined')","if (0)")
js=re.sub(r"if \(0\) module\.exports = .*?;\n",'',js)
h=f'''<!DOCTYPE html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Demokratia : prends la parole devant Athènes</title>
<meta name="description" content="Jeu sérieux d'histoire, 1re secondaire : convaincs l'assemblée d'Athènes et vois naître, tomber et revenir la démocratie.">
<meta name="theme-color" content="#16222f"><style>{F}
{open('style.css').read()}</style></head>
<body><div id="cadre"><header id="tete" hidden></header><main id="scene"><div id="fond"></div><div id="jeu"></div></main></div><div id="voile" hidden></div><div id="papier"></div>
<script>
/* Téléphone en mode « version pour ordinateur » : la page se croit large de 980 px et tout devient minuscule.
   On recharge alors le jeu dans un cadre à la vraie largeur du téléphone, puis on l'agrandit. */
window.PETIT = (() => {{
  if (window.top !== window.self || !navigator.maxTouchPoints) return false;
  const l = () => {{ const W = innerWidth, H = innerHeight, a = Math.min(screen.width, screen.height), b = Math.max(screen.width, screen.height), v = W > H ? b : a;
    if (a < 600 && W / v > 1.25) return v;
    return H / W > 1.62 && W >= 700 ? 400 : 0; }};
  if (!l()) return false;
  const c = document.createElement('iframe'); c.title = 'Demokratia'; c.src = location.href.split('#')[0] + '#telephone'; c.allow = 'autoplay; fullscreen';
  const pose = () => {{ const v = l() || innerWidth, f = innerWidth / v; c.style.cssText = `position:fixed;left:0;top:0;border:0;width:${{v}}px;height:${{innerHeight / f}}px;transform:scale(${{f}});transform-origin:0 0`; }};
  pose(); addEventListener('resize', pose); document.getElementById('cadre').remove(); document.body.append(c); return true;
}})();
</script>
<script>
if (!window.PETIT) {{
const IMG = {json.dumps(IMG)};
const CREDITS = {json.dumps(CR,ensure_ascii=False)};
{js}
}}
</script></body></html>'''
open('../index.html','w').write(h);print(len(h)//1024,'Ko')
