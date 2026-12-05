"""Bedienungstest der Handy-Ansicht: steuert Firefox headless per Marionette fern
(Klicks, Wischgesten, Auswahlfelder, Menü, Dreh-Hinweis) und speichert Screenshots.
Aufruf: python3 tools/handy-test.py <Ordner für Screenshots>"""
import socket, json, subprocess, tempfile, time, sys, base64, os
S = os.path.abspath(sys.argv[1])
URL = 'file://' + os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'index.html'))
# 390 px breit hochkant geht nur im iframe (Firefox-Fenster sind mindestens 500 px breit)
open(S + '/frame.html', 'w').write(f'<!doctype html><body style="margin:0;background:#888"><iframe id="f" style="border:0;width:390px;height:740px;background:#fff" src="{URL}#bild=21"></iframe></body>')
prof = tempfile.mkdtemp(dir=S)
open(prof + '/user.js', 'w').write('user_pref("marionette.port", 2899);\nuser_pref("dom.w3c_touch_events.enabled", 1);\nuser_pref("security.fileuri.strict_origin_policy", false);\n')
ff = subprocess.Popen(['firefox', '--headless', '--marionette', '--profile', prof], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
for _ in range(60):
    try: sock = socket.create_connection(('127.0.0.1', 2899)); break
    except OSError: time.sleep(0.5)
buf = b''
def recv():
    global buf
    while b':' not in buf: buf += sock.recv(65536)
    n, rest = buf.split(b':', 1); n = int(n)
    while len(rest) < n: rest += sock.recv(65536)
    buf = rest[n:]; return json.loads(rest[:n])
recv()
mid = 0
def cmd(name, params={}):
    global mid; mid += 1
    d = json.dumps([0, mid, name, params]).encode()
    sock.sendall(str(len(d)).encode() + b':' + d)
    r = recv()
    if r[2]: raise Exception(r[2])
    return r[3]
def js(src): return cmd('WebDriver:ExecuteScript', {'script': src, 'args': []})['value']
fails = 0
def check(name, cond, info=''):
    global fails
    print(('OK   ' if cond else 'FAIL ') + name + (f'  [{info}]' if info else ''))
    if not cond: fails += 1
def shot(name):
    png = cmd('WebDriver:TakeScreenshot', {})['value']
    open(f'{S}/{name}.png', 'wb').write(base64.b64decode(png))
cmd('WebDriver:NewSession', {})
def load(w, h, hash):
    cmd('WebDriver:SetWindowRect', {'width': w, 'height': h})
    cmd('WebDriver:Navigate', {'url': 'about:blank'})
    cmd('WebDriver:Navigate', {'url': URL + '#' + hash})
    time.sleep(0.3)
    print(f'--- {w}x{h} viewport', js('return innerWidth + "x" + innerHeight'))
bild = lambda: js('return location.hash')
swipe = '''const el=document.querySelector(arguments[0]||"#stage");const r=el.getBoundingClientRect();
const mk=(x,y)=>new Touch({identifier:1,target:el,clientX:x,clientY:y});
const cx=r.left+r.width/2, cy=r.top+r.height/2;
el.dispatchEvent(new TouchEvent("touchstart",{touches:[mk(cx,cy)],changedTouches:[mk(cx,cy)],bubbles:true}));
el.dispatchEvent(new TouchEvent("touchend",{touches:[],changedTouches:[mk(cx+DX,cy+DY)],bubbles:true}));'''
def doswipe(dx, dy, sel='#stage'): js(swipe.replace('arguments[0]', repr(sel)).replace('DX', str(dx)).replace('DY', str(dy)))

for (w, h) in [(844, 390), (667, 375), (932, 430)]:
    load(w, h, 'bild=1')
    check('Handy-Leiste sichtbar', js('return getComputedStyle(document.querySelector("#mbar")).display') == 'flex')
    check('Desktop-Kopf versteckt', js('return getComputedStyle(document.querySelector("header")).display') == 'none')
    check('Dreh-Hinweis versteckt (quer)', js('return getComputedStyle(document.querySelector("#rotate")).display') == 'none')
    check('kein waagerechtes Scrollen', js('return document.documentElement.scrollWidth <= innerWidth'), js('return document.documentElement.scrollWidth'))
    r = js('const r=document.querySelector("#stage").getBoundingClientRect();return [r.top,r.bottom,innerHeight]')
    check('Bühne komplett im Bild', r[1] <= r[2], r)
    t = js('const r=document.querySelector("#bild-title").getBoundingClientRect();return [r.bottom,innerHeight]')
    check('Bildtitel ohne Scrollen sichtbar', t[0] <= t[1], t)
    sizes = js('return [...document.querySelectorAll("#mbar button, #mbar select")].filter(e=>e.offsetParent).map(e=>[e.id,Math.round(e.getBoundingClientRect().width),Math.round(e.getBoundingClientRect().height)])')
    check('Bedienelemente groß genug (≥38px hoch, ≥44px breit)', all(s[2] >= 38 and s[1] >= 44 for s in sizes), sizes)

load(844, 390, 'bild=1')
check('◀ am Anfang deaktiviert', js('return document.querySelector("#m-prev").disabled'))
js('document.querySelector("#m-next").click()'); check('▶ → Bild 2', bild() == '#bild=2', bild())
doswipe(-120, 10); check('nach links wischen → Bild 3', bild() == '#bild=3', bild())
doswipe(120, -5); check('nach rechts wischen → Bild 2', bild() == '#bild=2', bild())
doswipe(20, 5); check('kurzes Antippen ändert nichts', bild() == '#bild=2', bild())
doswipe(-60, 150); check('senkrechtes Wischen (Scrollen) ändert nichts', bild() == '#bild=2', bild())
js('const s=document.querySelector("#m-phase"); s.value="3"; s.dispatchEvent(new Event("change"))')
check('Phase wählen → Abgang der Mitte, Bild 46', bild() == '#bild=46', bild())
check('Bild-Auswahl zeigt die 4 Bilder der Phase', js('return document.querySelectorAll("#m-bild option").length') == 4)
check('Stirnansicht neben der Bühne', js('const a=document.querySelector("#stage").getBoundingClientRect(),b=document.querySelector("#front").getBoundingClientRect();return !document.querySelector("#front").hidden && b.left>=a.right && b.top<a.bottom'))
doswipe(-120, 0, '#front-stage'); check('Wischen auf Stirnansicht → Bild 47', bild() == '#bild=47', bild())
js('const s=document.querySelector("#m-bild"); s.value="48"; s.dispatchEvent(new Event("change"))')
check('Bild wählen → Bild 49', bild() == '#bild=49', bild())
js('const s=document.querySelector("#m-person"); s.value="simon"; s.dispatchEvent(new Event("change"))')
check('Person wählen → Fokus Simon', 'fokus=simon' in bild() and not js('return document.querySelector("#focus").hidden'), bild())
js('scrollTo(0,0)')
for i in range(5): js('document.querySelector("#m-next").click()')
check('Blättern im Fokus scrollt die Seite nicht weg', js('return scrollY') == 0, js('return scrollY'))
cur = js('const l=document.querySelector("#focus-list"),c=l.querySelector(".current").getBoundingClientRect(),r=l.getBoundingClientRect();return [c.top>=r.top-1 && c.bottom<=r.bottom+1, l.scrollTop]')
check('aktuelles Bild in „Mein Ablauf“ sichtbar', cur[0], cur)
shot('m-fokus')
js('scrollTo(0, 300)'); shot('m-fokus-unten'); js('scrollTo(0,0)')
js('document.querySelector("#m-menu").click()'); check('Menü geht auf', not js('return document.querySelector("#m-panel").hidden'))
shot('m-menu')
js('document.querySelector("#stage").dispatchEvent(new MouseEvent("click",{bubbles:true}))'); check('Klick daneben schließt Menü', js('return document.querySelector("#m-panel").hidden'))
js('document.querySelector("#m-menu").click()')
js('document.querySelector("#m-panel [data-tab=katalog]").click()')
check('Menü → Posen-Katalog', not js('return document.querySelector("#tab-katalog").hidden') and js('return document.querySelector("#m-panel").hidden'))
check('Zurück-Knopf sichtbar', js('return getComputedStyle(document.querySelector("#m-back")).display') == 'block')
shot('m-katalog')
js('document.querySelector("#m-back").click()'); check('Zurück zur Choreo', not js('return document.querySelector("#tab-choreo").hidden'))
js('document.querySelector("#m-menu").click()'); js('document.querySelector("#m-labels").click()')
check('Text-Schalter im Menü wirkt (und Desktop-Schalter synchron)', js('return document.querySelectorAll("#stage .figs .label").length') == 0 and not js('return document.querySelector("#labels").checked'))
js('document.querySelector("#m-labels").click()')

load(390, 844, 'bild=10')
check('hochkant: Dreh-Hinweis sichtbar', js('return getComputedStyle(document.querySelector("#rotate")).display') == 'flex')
js('document.querySelector("#rotate-ok").click()')
check('„Trotzdem hochkant“ blendet ihn aus', js('return getComputedStyle(document.querySelector("#rotate")).display') == 'none')
check('hochkant: kein waagerechtes Scrollen', js('return document.documentElement.scrollWidth <= innerWidth'))
shot('m-hochkant')
cmd('WebDriver:Navigate', {'url': URL + '#bild=11'}); cmd('WebDriver:Refresh'); time.sleep(0.3)
check('Hinweis bleibt nach Neuladen weg', js('return getComputedStyle(document.querySelector("#rotate")).display') == 'none')

load(1200, 1000, 'bild=46')
check('Desktop: Handy-Leiste versteckt, Kopf da', js('return getComputedStyle(document.querySelector("#mbar")).display') == 'none' and js('return getComputedStyle(document.querySelector("header")).display') != 'none')
cmd('WebDriver:SetWindowRect', {'width': 600, 'height': 830})
cmd('WebDriver:Navigate', {'url': 'file://' + S + '/frame.html'}); time.sleep(0.5)
fd = 'const d=document.querySelector("#f").contentDocument, w=document.querySelector("#f").contentWindow;'
check('390 hochkant: Dreh-Hinweis', js(fd + 'w.sessionStorage.clear(); return w.getComputedStyle(d.querySelector("#rotate")).display') == 'flex')
shot('p-rotate')
js(fd + 'd.querySelector("#rotate-ok").click()')
check('390 hochkant: kein waagerechtes Scrollen', js(fd + 'return d.documentElement.scrollWidth <= w.innerWidth'), js(fd + 'return d.documentElement.scrollWidth'))
check('390 hochkant: Leiste zweizeilig, Bild-Auswahl volle Breite', js(fd + 'const r=d.querySelector("#m-bild").getBoundingClientRect(); return r.width > 340'))
shot('p-hochkant')
print('FEHLER:', fails)
cmd('WebDriver:DeleteSession'); ff.kill()
sys.exit(1 if fails else 0)
