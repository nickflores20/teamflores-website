import re,glob,html
bad=set()
for f in glob.glob('dist/**/*.html',recursive=True):
    t=open(f,encoding='utf8').read()
    b=t[t.find('<div id="root">'):]
    b=re.sub(r'<script.*?</script>|<style.*?</style>|<svg.*?</svg>','',b,flags=re.S)
    b=b.replace('<!-- -->','')
    txt=html.unescape(re.sub(r'<[^>]+>','',b))
    for m in re.finditer(r'\b(Financial|Flores|Nick|SunnyHill|Nevada|Zillow|Bankrate|HUD|FHA|NMLS|Henderson|states|loan|loans|home)([a-z]{3,})\b',txt):
        bad.add(m.group(0))
print(sorted(bad))
