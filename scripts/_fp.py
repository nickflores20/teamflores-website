import re, glob, html, os
seen = {}
for f in glob.glob('dist/**/*.html', recursive=True):
    t = open(f, encoding='utf8').read()
    b = t[t.find('<div id="root">'):]
    b = re.sub(r'<script.*?</script>|<style.*?</style>|<svg.*?</svg>', '', b, flags=re.S).replace('<!-- -->', '')
    b = re.sub(r'<article[^>]*class="n-review"[\s\S]*?</article>', '', b)
    b = re.sub(r'<blockquote[\s\S]*?</blockquote>', '', b)
    b = re.sub(r'<label[\s\S]*?</label>', '', b)
    txt = html.unescape(re.sub(r'<[^>]+>', '\n', b))
    for sent in re.split(r'(?<=[.!?])\s+|\n', txt):
        if re.search(r"\b(I|I'm|I'll|I've|my|me)\b", sent) and not sent.strip().endswith('?') and 'I agree that' not in sent:
            seen.setdefault(sent.strip()[:150], os.path.relpath(f, 'dist'))
for k, v in sorted(seen.items(), key=lambda x: x[1]):
    print(v, '|', k)
