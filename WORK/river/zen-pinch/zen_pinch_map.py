"""A native trackpad pinch, injected into a headless Zen (Firefox's engine, Wolfgang's browser) through Marionette at
spots across the river view, and whether the page zooms (visualViewport.scale). Start the browser first, with a
throwaway profile whose user.js sets marionette.port to 2899:
  MOZ_HEADLESS=1 /opt/zen-browser-bin/zen-bin --headless --marionette -remote-allow-system-access -no-remote --profile DIR
then: python3 -I WORK/river/zen-pinch/zen_pinch_map.py <site url>. A pinch over the masthead zooms the page to 1.6, which
shows the harness can see a page zoom.
"""
import json, socket, sys, time

class M:
    def __init__(self, port):
        self.s = socket.create_connection(("127.0.0.1", port)); self.id = 0; self.buf = b""; self.read()
    def read(self):
        while b":" not in self.buf: self.buf += self.s.recv(65536)
        n, rest = self.buf.split(b":", 1); n = int(n)
        while len(rest) < n: rest += self.s.recv(65536)
        self.buf = rest[n:]; return json.loads(rest[:n])
    def cmd(self, name, params=None):
        self.id += 1; msg = json.dumps([0, self.id, name, params or {}]).encode()
        self.s.sendall(str(len(msg)).encode() + b":" + msg)
        r = self.read()
        if r[2]: raise RuntimeError(f"{name}: {r[2]}")
        return r[3]
    def js(self, script, args=None):
        return self.cmd("WebDriver:ExecuteScript", {"script": script, "args": args or []}).get("value")

url = sys.argv[1]
m = M(2899)
m.cmd("WebDriver:NewSession", {"capabilities": {}})
m.cmd("WebDriver:SetWindowRect", {"width": 1500, "height": 1100})
results = []
spots = ["river middle", "river top edge", "river bottom edge", "river left margin", "year strip", "map tools", "river, scrolled half off"]
for spot in spots:
    m.cmd("Marionette:SetContext", {"value": "content"})
    m.cmd("WebDriver:Navigate", {"url": url})
    for _ in range(60):
        if m.js("return document.getElementById('river-area')?.dataset.ready === 'true'"): break
        time.sleep(0.5)
    time.sleep(0.5)
    p = m.js("""
      const spot = arguments[0], a = document.getElementById('river-area');
      if (spot === 'river, scrolled half off') { window.scrollTo(0, a.getBoundingClientRect().top + scrollY - innerHeight / 2); } else a.scrollIntoView({block: 'center'});
      const r = a.getBoundingClientRect(), vis = (y) => Math.max(10, Math.min(innerHeight - 10, y));
      const pick = { 'river middle': [r.left + r.width / 2, vis(r.top + r.height / 2)], 'river top edge': [r.left + r.width / 2, vis(r.top + 4)], 'river bottom edge': [r.left + r.width / 2, vis(Math.min(r.bottom, innerHeight) - 4)], 'river left margin': [r.left + 8, vis(r.top + r.height / 2)],
        'year strip': (() => { const s = document.querySelector('.river-axis-strip').getBoundingClientRect(); return [s.left + s.width / 2, s.top + s.height / 2]; })(),
        'map tools': (() => { const s = document.querySelector('.map-tools').getBoundingClientRect(); return [s.left + s.width * 0.6, s.top + s.height / 2]; })(),
        'river, scrolled half off': [r.left + r.width / 2, vis(innerHeight - 30)] }[spot];
      const [x, y] = pick;
      return { x, y, sx: (mozInnerScreenX + x) * devicePixelRatio, sy: (mozInnerScreenY + y) * devicePixelRatio, top: document.elementFromPoint(x, y)?.tagName + '.' + (document.elementFromPoint(x, y)?.getAttribute('class') ?? '').split(' ')[0] };
    """, [spot])
    steps = [(0, 1.0)] + [(1, 1 + 0.03 * i) for i in range(1, 21)] + [(2, 1.6)]
    m.cmd("Marionette:SetContext", {"value": "chrome"})
    m.cmd("WebDriver:ExecuteAsyncScript", {"script": """
      const [steps, x, y, done] = arguments; let i = 0;
      const next = () => { if (i >= steps.length) return done(true); const [ph, s] = steps[i++]; window.windowUtils.sendNativeTouchpadPinch(ph, s, x, y, 0); setTimeout(next, 12); };
      next();""", "args": [steps, round(p["sx"]), round(p["sy"])]})
    m.cmd("Marionette:SetContext", {"value": "content"})
    time.sleep(0.8)
    vv = m.js("return visualViewport.scale")
    print(f"{spot:26} over {p['top']:28} page zoom {vv:.2f}", "ZOOMS THE PAGE" if vv > 1.01 else "")
m.cmd("WebDriver:DeleteSession")
