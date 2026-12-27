#!/usr/bin/env python3
"""The Code page's editor in a real browser: the widget module
(myna/widgets/editor.js) with the program it mounts (drawn/edit.co, built for
the web first: `crow build --target web edit.co` in drawn/), driven in
headless Chrome against a stand-in for the page, which gives each text back
as the server does: one message at a time, in order, each after a while. The
clock is the test's own, stepped a frame at a time, so a slow page costs no
waiting. It then checks:

- What is typed while the page answers slowly (a cell running) is the text
  the editor holds and the text the page holds at the end, letter for letter.
- What is typed right before a press elsewhere, in the same frame, is in
  the text the press's handler reads.
- A text the page gives of its own replaces the one in the editor.
- A text whose lines end as Windows writes them keeps those line ends, the
  one edit apart.
- Cells edited one after another use two WebGL contexts at most (a browser
  keeps about sixteen), and an editor whose element left the page sends
  nothing more.
- The wheel and a finger over a cell that shows all its lines are left to
  the page; a longer one is scrolled by a finger, and a tap types there.

The page says what it found in its title, which this script reads.

    python3 -I tests/editor/browser.py      (from Myna's folder)

Nothing is installed: the browser is this Mac's Chrome (MYNA_CHROME names
another), and the rest is Python's own library.
"""
import functools
import html
import http.server
import json
import os
import re
import shutil
import socket
import subprocess
import sys
import tempfile
import threading
import time

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
WIDGET = os.path.join(ROOT, 'myna', 'widgets', 'editor.js')
BUILD = os.path.join(ROOT, 'drawn', 'edit_web')
CHROME = os.environ.get('MYNA_CHROME') or '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
# (held to this machine: it uses no proxy, and any other host is one it cannot find, so neither the page nor the
# browser itself sends anything out)
HELD = ['--no-proxy-server', '--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1, EXCLUDE localhost']

DRIVER = r"""<!DOCTYPE html><html><head><title>waiting</title>
<style>body{margin:0;background:#101418}canvas{display:block;width:700px;height:160px}</style>
</head><body><button id="elsewhere">Run</button><div id="cells"></div><script>
// the test's clock: timers and frames run as it is stepped
let clock = 1000, timers = [], frames = [], ids = 0;
window.setTimeout = (f, ms) => { ids++; timers.push({ at: clock + (ms || 0), f, id: ids }); return ids; };
window.clearTimeout = (id) => { timers = timers.filter((t) => t.id !== id); };
window.requestAnimationFrame = (f) => { frames.push(f); return frames.length; };
performance.now = () => clock;
const step = (ms) => {
  for (let t = 0; t < ms; t += 16) {
    clock += 16;
    const due = timers.filter((x) => x.at <= clock).sort((a, b) => a.at - b.at || a.id - b.id);
    timers = timers.filter((x) => x.at > clock);
    for (const d of due) d.f();
    for (const f of frames.splice(0)) f(clock);
  }
};
const troubles = [];
const say = console.error;
console.error = (...words) => { troubles.push(words.join(' ')); say(...words); };
window.addEventListener('error', (e) => troubles.push(String(e.message)));
const finish = (o) => { document.title = JSON.stringify(Object.assign({ troubles }, o)); };
</script><script type="module">
const found = {};
try {
  const editor = await import('/widgets/editor.js');
  // how many WebGL contexts were made
  let contexts = 0;
  const get = HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext = function (kind, ...rest) {
    if (kind === 'webgl2') contexts++;
    return get.call(this, kind, ...rest);
  };
  HTMLCanvasElement.prototype.setPointerCapture = () => {};
  const cells = document.getElementById('cells');
  // a cell's editor on the page, `delay` ms from a message to its answer
  const opened = async (text, delay) => {
    const el = document.createElement('div');
    el.setAttribute('data-crow-widget', 'editor');
    cells.appendChild(el);
    const page = { el, held: text, sent: [], told: JSON.stringify({ text, mode: 'cell' }), free: 0 };
    page.give = (words) => {
      const props = JSON.stringify({ text: words, mode: 'cell' });
      page.held = words;
      if (props === page.told) return;
      page.told = props;
      editor.update(el, JSON.parse(props));
    };
    const send = (event, words) => {
      page.sent.push([event, words]);
      page.free = Math.max(clock, page.free) + delay;
      setTimeout(() => page.give(words), page.free - clock);
    };
    editor.mount(el, { text, mode: 'cell' }, send);
    // (waited for by the wall's clock: the browser's own is given a budget
    // and runs ahead while the editor's build is made ready)
    for (let i = 0; i < 4000 && !el.querySelector('canvas'); i++) await (await fetch('/wait')).text();
    step(160);
    return page;
  };
  const press = (page, x, y) => {
    const canvas = page.el.querySelector('canvas');
    const box = canvas.getBoundingClientRect();
    const at = { clientX: box.left + x, clientY: box.top + y, bubbles: true, pointerId: 1, pointerType: 'mouse', button: 0 };
    canvas.dispatchEvent(new PointerEvent('pointerdown', Object.assign({ buttons: 1 }, at)));
    canvas.dispatchEvent(new PointerEvent('pointerup', Object.assign({ buttons: 0 }, at)));
    step(48);
  };
  const typed = (ch) => {
    const field = Array.from(document.querySelectorAll('body > textarea')).find((f) => f === document.activeElement);
    field.value = ch;
    field.dispatchEvent(new InputEvent('input', { data: ch, inputType: 'insertText', bubbles: true }));
  };
  const type = (words, each, rest) => {
    for (const ch of words) {
      typed(ch);
      step(ch === ' ' ? rest : each);
    }
  };
  const elsewhere = () => document.getElementById('elsewhere').dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerId: 2 }));
  const last = (page) => page.sent.length ? page.sent[page.sent.length - 1][1] : null;

  // typed while the page answers in 900 ms
  const words = ' --- the quick brown fox jumps over the lazy dog';
  const slow = await opened('log[1]', 900);
  press(slow, 600, 14);
  type(words, 96, 512);
  step(30000);
  elsewhere();
  step(2000);
  found.typed = { wanted: 'log[1]' + words, sent: last(slow), held: slow.held };
  // typed, and a press elsewhere before the next frame
  press(slow, 600, 14);
  typed('#');
  elsewhere();
  found.pressed = last(slow);
  step(3000);
  // a text of the page's own
  slow.give('log[2]');
  step(100);
  press(slow, 600, 14);
  type('!', 96, 96);
  step(3000);
  found.given = last(slow);
  // Windows line ends
  slow.el.remove();
  step(64);
  const windows = await opened('a = 1\r\nb = 2\r\n', 30);
  press(windows, 600, 14);
  type('0', 96, 96);
  step(2000);
  found.windows = last(windows);
  // cells edited one after another
  let before = windows;
  for (let i = 0; i < 8; i++) {
    before.el.remove();
    before = await opened('log[' + i + ']', 30);
  }
  found.contexts = contexts;
  const sent = windows.sent.length;
  press(before, 600, 14);
  type('?', 96, 96);
  step(2000);
  found.after = { gone: windows.sent.length - sent, shown: last(before) };
  // the wheel and a finger: the page's, or the text's
  const kept = (page) => {
    const canvas = page.el.querySelector('canvas');
    const turn = new WheelEvent('wheel', { deltaY: 120, bubbles: true, cancelable: true });
    canvas.dispatchEvent(turn);
    return [turn.defaultPrevented, canvas.style.touchAction];
  };
  const finger = (page, places) => {
    const canvas = page.el.querySelector('canvas');
    const box = canvas.getBoundingClientRect();
    places.forEach(([x, y], i) => {
      const at = { clientX: box.left + x, clientY: box.top + y, bubbles: true, pointerId: 7, pointerType: 'touch', button: 0, buttons: 1 };
      if (i === 0) canvas.dispatchEvent(new PointerEvent('pointerdown', at));
      else canvas.dispatchEvent(new PointerEvent('pointermove', at));
      if (i === places.length - 1) canvas.dispatchEvent(new PointerEvent('pointerup', Object.assign({}, at, { buttons: 0 })));
      step(32);
    });
  };
  found.short = kept(before);
  before.el.remove();
  step(64);
  const long = await opened(Array.from({ length: 60 }, (_, i) => 'line ' + i).join('\n'), 30);
  finger(long, [[300, 400], [300, 390], [300, 200]]);
  const quiet = document.activeElement && document.activeElement.tagName === 'TEXTAREA';
  finger(long, [[600, 14]]);
  type('!', 96, 96);
  step(2000);
  found.finger = { typed_before: quiet, line: (last(long) || '').split('\n').findIndex((l) => l.endsWith('!')) };
  found.long = kept(long);
  finish({ found });
} catch (e) {
  finish({ found, error: String(e && e.stack || e) });
}
</script></body></html>
"""


def free_port():
    with socket.socket() as s:
        s.bind(('127.0.0.1', 0))
        return s.getsockname()[1]


class Quiet(http.server.SimpleHTTPRequestHandler):
    """The folder's files, and `/wait`, which answers a moment later: a
    request on its way holds the browser's clock where it is."""
    extensions_map = dict(http.server.SimpleHTTPRequestHandler.extensions_map, **{'.wasm': 'application/wasm', '.js': 'text/javascript'})

    def log_message(self, *words):
        pass

    def do_GET(self):
        if self.path != '/wait':
            return super().do_GET()
        time.sleep(0.025)
        self.send_response(200)
        self.send_header('Content-Length', '0')
        self.end_headers()


def checked(got):
    """What the page found, against what the editor should do: the failures,
    each in words."""
    failures = []
    if got.get('troubles'):
        failures.append(f"the page said: {got['troubles'][:3]}")
    if got.get('error'):
        failures.append(f"the driver failed: {got['error'][:400]}")
    f = got.get('found', {})
    typed = f.get('typed')
    if typed:
        print('typed while the page was slow:', repr(typed['sent']))
        if typed['sent'] != typed['wanted'] or typed['held'] != typed['wanted']:
            failures.append(f"typed {typed['wanted']!r}, the editor held {typed['sent']!r} and the page {typed['held']!r}")
    if 'pressed' in f:
        print('typed right before a press elsewhere:', repr(f['pressed']))
        if typed and f['pressed'] != typed['wanted'] + '#':
            failures.append(f"typed '#' right before a press elsewhere, the page was sent {f['pressed']!r}")
    if 'given' in f:
        print("a text of the page's own, typed after:", repr(f['given']))
        if f['given'] != 'log[2]!':
            failures.append(f"given 'log[2]' and typed '!' after it, the editor held {f['given']!r}")
    if 'windows' in f:
        print('Windows line ends, typed after the first line:', repr(f['windows']))
        if f['windows'] != 'a = 10\r\nb = 2\r\n':
            failures.append(f"the line ends of 'a = 1\\r\\nb = 2\\r\\n' did not stay: {f['windows']!r}")
    if 'contexts' in f:
        print('ten editors, one after another:', f['contexts'], 'WebGL contexts')
        if f['contexts'] > 2:
            failures.append(f"ten editors shown one at a time made {f['contexts']} WebGL contexts")
    if 'after' in f:
        if f['after'] != {'gone': 0, 'shown': 'log[7]?'}:
            failures.append(f"typing in the last editor: {f['after']}")
    if 'finger' in f:
        print('a cell of all its lines and one of sixty:', f.get('short'), f.get('long'), f['finger'])
        if f.get('short') != [False, 'pan-y'] or f.get('long') != [True, 'none']:
            failures.append(f"whether the wheel is kept from the page, and what a finger may do: {f.get('short')} over a short cell, {f.get('long')} over a long one")
        if f['finger'] != {'typed_before': False, 'line': 10}:
            failures.append(f"a finger drawn up by ten lines, then a tap on the first and a letter typed: {f['finger']}")
    for name in ['typed', 'pressed', 'given', 'windows', 'contexts', 'after', 'short', 'finger', 'long']:
        if name not in f:
            failures.append(f'the page did not come to say: {name}')
    return failures


def main():
    if not os.path.exists(os.path.join(BUILD, 'edit.wasm')):
        print('no build: run `crow build --target web edit.co` in drawn/ first')
        return 1
    folder = tempfile.mkdtemp(prefix='myna-editor-browser-')
    try:
        os.makedirs(os.path.join(folder, 'edit'))
        os.makedirs(os.path.join(folder, 'widgets'))
        shutil.copy(WIDGET, os.path.join(folder, 'widgets'))
        for name in ['crow.js', 'edit.wasm']:
            shutil.copy(os.path.join(BUILD, name), os.path.join(folder, 'edit'))
        with open(os.path.join(folder, 'drive.html'), 'w') as f:
            f.write(DRIVER)
        port = free_port()
        server = http.server.ThreadingHTTPServer(('127.0.0.1', port), functools.partial(Quiet, directory=folder))
        threading.Thread(target=server.serve_forever, daemon=True).start()
        dom = subprocess.run([CHROME, '--headless=new', *HELD, '--use-angle=swiftshader', '--enable-unsafe-swiftshader',
                              '--window-size=900,700', '--force-device-scale-factor=1',
                              f'--user-data-dir={folder}/profile', '--virtual-time-budget=120000', '--dump-dom',
                              f'http://127.0.0.1:{port}/drive.html'],
                             capture_output=True, text=True, timeout=600).stdout
        server.shutdown()
        title = re.search(r'<title>(.*?)</title>', dom, re.S)
        said = html.unescape(title.group(1)) if title else ''
        if not said.startswith('{'):
            print('✗ the page said nothing of what it found:', said[:200] or dom[:200])
            return 1
        failures = checked(json.loads(said))
        for f in failures:
            print('✗', f)
        if not failures:
            print('✓ the editor in a browser: typing outruns a slow page, line ends stay, contexts are shared')
        return 1 if failures else 0
    finally:
        shutil.rmtree(folder, ignore_errors=True)


if __name__ == '__main__':
    sys.exit(main())
