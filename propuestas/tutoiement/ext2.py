import re,sys
f=sys.argv[1]; s=open(f).read()
s=re.sub(r'<script type="application/ld\+json">.*?</script>','',s,flags=re.S)
s=re.sub(r'<style.*?</style>','',s,flags=re.S)
pat=re.compile(r"\b(vous|votre|vos|nous-mêmes)\b|-vous\b|-moi\b|-nous\b|\b[A-Za-zéèêîôûàç]+(ez|ons)\b(?! de| à)|\bVenez|\bParlez",re.I)
# keep inline tags visible as ‹›, split on block-ish tags
s=re.sub(r'<(/?)(p|div|li|h\d|section|label|option|summary|button|a|small|span|b|strong|em)\b[^>]*>',lambda m:'\x00',s)
for part in s.split('\x00'):
    t=re.sub(r'<[^>]+>','',part).strip()
    if len(t)>2 and pat.search(t): print('•',t[:400])
