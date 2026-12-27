// The Code page's editor, drawn by Lory: the program drawn/edit.co, built
// for the web (drawn/edit_web/, served at /edit/), mounted in the widget's
// element by the page as `widget['editor', props = map[text = …, mode =
// 'cell' | 'file'], on = map[change = …, save = …, run = …, whole = …]]`.
//
// The page and the program speak as edit.co says: the module gives the
// program `props` then the text to edit, `ask` for the text as it is now,
// `blur` when the keyboard went elsewhere, `copy` and `cut` when the
// reader copies or cuts, and `look` then `light` or `dark` (the page's
// ground, read from its `--crow-bg`); the program prints `@rows`, `@edit`,
// `@text`, `@save`, `@run`, `@all`, `@focus`, `@copied` and `@find`. What
// the editor sends the page: `change` (the text, 400 ms after the last
// edit, and at once when a press lands elsewhere — so a handler the press
// reaches reads the latest text), `save` (Ctrl+S or Cmd+S), `run`
// (Ctrl+Enter) and `whole` (Ctrl+Shift+Enter: every cell, or the file),
// each with the text.
//
// Selecting, undoing and searching are the program's own (editor.co): the
// module keeps the browser's hands off their keys — Ctrl or Cmd with A, Z,
// Y and F, and Escape while the search is open — and answers the browser's
// copy and cut with the text the program says is selected.
//
// One editor is shown at a time (the cell or the file being edited), and
// its WebGL context is kept: an editor whose element left the page waits
// in a pool for the next mount, so a cell edited after another needs no
// new module, no new context.
'use strict';

// The built files' addresses carry the build's stamp. The server sends
// them with no word on caching, so a browser that fetched an older build
// goes on using it for hours (its own guess, from how old the file was),
// and would run this module against the older program. This module is
// always fetched fresh, so a new stamp here reaches every browser at
// once: move it on whenever drawn/edit_web is built again.
const BUILD = '2026-12-27';
const LOADER = '/edit/crow.js?v=' + BUILD;
const MODULE = '/edit/edit.wasm?v=' + BUILD;
const LINE = 19;   // a line's height in CSS pixels, as editor.co draws it
const PAD = 6;     // the editor's padding
const FEWEST = 4;  // a cell's editor shows at least this many lines…
const MOST = 40;   // …and grows to this many before it scrolls
const LOOK_EVERY = 500;  // how often the page's ground is looked at, in ms

let loading = null;
const pool = [];
let focused = null;

// crow.js, loaded once: a classic script that declares `Crow`
function loaded() {
  if (loading) return loading;
  loading = new Promise((ok, no) => {
    if (typeof Crow !== 'undefined') return ok();
    const s = document.createElement('script');
    s.src = LOADER;
    s.onload = () => ok();
    s.onerror = () => no(new Error('the editor\'s loader ' + LOADER + ' did not load'));
    document.head.appendChild(s);
  });
  return loading;
}

// an editor: its canvas and page, the element it is in, how to reach the
// page's handlers, the text as the program last had it, the texts sent
// that the page has not given back yet, an edit not yet sent, the look
// the program was last told (null: none yet), when the page's ground was
// last looked at, whether the search is open, and what a copy or a cut
// answered
async function instance() {
  if (pool.length) return pool.pop();
  await loaded();
  const canvas = document.createElement('canvas');
  canvas.className = 'editor-canvas';
  canvas.style.cursor = 'text';
  const inst = { canvas, page: null, el: null, send: null, known: null, sent: [], rows: 1, mode: 'cell', pending: false, timer: 0, active: false, answer: null, look: null, looked: 0, finding: false, copied: null };
  inst.page = await Crow.start({ canvas, module: MODULE, manual: true, said: (kind, text) => heard(inst, kind, text) });
  return inst;
}

// the text sent to a handler of the page's; the page gives a text back
// only where it is not the one it had
function tell(inst, event, text) {
  clearTimeout(inst.timer);
  inst.pending = false;
  const had = text === inst.known;
  inst.known = text;
  if (!inst.send) return;
  if (!had) inst.sent.push(text);
  inst.send(event, text);
}

// the text as it is now, asked of the program and answered in the same
// frame, sent as a change. What was typed since the last frame is taken in
// first: a press elsewhere right after it would find nothing to send, and
// the program, its keyboard then taken away, would pass it over
function flush(inst) {
  if (!inst.page || !inst.active) return;
  inst.page.step(performance.now());
  if (!inst.pending) return;
  clearTimeout(inst.timer);
  inst.answer = null;
  inst.page.give({ type: 'ask' });
  inst.page.step(performance.now());
  if (inst.answer !== null) tell(inst, 'change', inst.answer);
}

// whether a cell's editor shows every line it has: nothing in it goes up
// or down, so the wheel, and a finger drawn up or down over it, are the
// page's (what goes across a long line is the program's still)
function whole(inst) {
  return inst.mode === 'cell' && inst.rows <= MOST;
}

function sized(inst, rows) {
  inst.rows = rows;
  inst.canvas.style.touchAction = whole(inst) ? 'pan-y' : 'none';
  if (inst.mode === 'cell') {
    const shown = Math.max(FEWEST, Math.min(MOST, rows));
    inst.canvas.style.height = (shown * LINE + 2 * PAD) + 'px';
  } else {
    inst.canvas.style.height = '';
  }
}

function focusing(inst, on) {
  if (on) {
    if (focused && focused !== inst) {
      flush(focused);
      focused.page.give({ type: 'blur' });
    }
    focused = inst;
  } else if (focused === inst) {
    focused = null;
  }
}

// what the program printed
function heard(inst, kind, text) {
  if (kind !== 'log') {
    if (kind === 'error' || kind === 'stopped') console.error('editor: ' + text);
    return;
  }
  const at = text.indexOf(' ');
  const word = at < 0 ? text : text.slice(0, at);
  const rest = at < 0 ? '' : text.slice(at + 1);
  switch (word) {
    case '@rows': sized(inst, Number(rest)); break;
    case '@edit':
      inst.pending = true;
      clearTimeout(inst.timer);
      inst.timer = setTimeout(() => flush(inst), 400);
      break;
    case '@text': inst.answer = JSON.parse(rest); break;
    case '@save': tell(inst, 'save', JSON.parse(rest)); break;
    case '@run': tell(inst, 'run', JSON.parse(rest)); break;
    case '@all': tell(inst, 'whole', JSON.parse(rest)); break;
    case '@focus': focusing(inst, rest === '1'); break;
    case '@copied': inst.copied = JSON.parse(rest); break;
    case '@find': inst.finding = rest === '1'; break;
    default: break;
  }
}

// ---- the look: light or dark, as the page's ground is ----

// a CSS colour as its red, green and blue (0 to 255), null where it is
// none or shows nothing
function parsed(css) {
  const v = (css || '').trim();
  let m = /^#([0-9a-f]{3})$/i.exec(v);
  if (m) return m[1].split('').map((d) => parseInt(d + d, 16));
  m = /^#([0-9a-f]{6})([0-9a-f]{2})?$/i.exec(v);
  if (m) return [0, 2, 4].map((i) => parseInt(m[1].slice(i, i + 2), 16));
  m = /^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)(?:[\s,/]+([\d.]+%?))?\s*\)$/i.exec(v);
  if (!m) return null;
  if (m[4] !== undefined && parseFloat(m[4]) === 0) return null;
  return [Number(m[1]), Number(m[2]), Number(m[3])];
}

// any CSS colour (a name, hsl(…)) as the browser reads it
function resolved(css) {
  if (!css || !document.body) return null;
  const probe = document.createElement('span');
  probe.style.color = css;
  if (!probe.style.color) return null;
  probe.style.display = 'none';
  document.body.appendChild(probe);
  const read = getComputedStyle(probe).color;
  probe.remove();
  return parsed(read);
}

// the page's look: `light` where its ground (the token `--crow-bg`, else
// the body's own background) is bright, `dark` where it is not or there is
// none. The ground's text is read each time; it is worked out again only
// when it changed.
let ground_text = null;
let ground_look = 'dark';
function shade() {
  const root = getComputedStyle(document.documentElement);
  let raw = root.getPropertyValue('--crow-bg').trim();
  if (!raw && document.body) raw = getComputedStyle(document.body).backgroundColor;
  if (raw === ground_text) return ground_look;
  ground_text = raw;
  const rgb = parsed(raw) || resolved(raw);
  ground_look = 'dark';
  if (rgb) {
    const bright = (0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2]) / 255;
    if (bright > 0.5) ground_look = 'light';
  }
  return ground_look;
}

// the program told the page's look where it is not the one it was last
// told: `look`, then the look's name as the text that follows
function looked(inst) {
  const want = shade();
  if (inst.look === want || !inst.page) return;
  inst.look = want;
  inst.page.give({ type: 'look' });
  inst.page.give({ type: 'text', text: want });
}

// the props applied: the mode sizes the canvas, and a text the program
// does not have is given it. One it reported itself is not, however late
// it comes back: while a cell runs the page answers nothing, then gives
// back each text typed meanwhile, one after another, and the program given
// an old one would lose what was typed since, its caret at the start. The
// page's look is looked at again
function apply(inst, props) {
  inst.mode = props.mode === 'file' ? 'file' : 'cell';
  inst.canvas.className = 'editor-canvas editor-' + inst.mode;
  sized(inst, inst.rows);
  const text = typeof props.text === 'string' ? props.text : '';
  const back = inst.sent.indexOf(text);
  if (back >= 0) {
    inst.sent.splice(0, back + 1);
  } else if (text !== inst.known) {
    clearTimeout(inst.timer);
    inst.pending = false;
    inst.known = text;
    inst.sent = [];
    inst.page.give({ type: 'props' });
    inst.page.give({ type: 'text', text });
  }
  looked(inst);
}

// a frame a screen refresh: the program draws when something happened
// (twice a second the page's look is looked at: a theme switched, or the
// system's turning dark, reaches the editor without a new mount)
function loop(inst) {
  requestAnimationFrame((t) => {
    if (!inst.active) return;
    if (!inst.el || !inst.el.isConnected) {
      release(inst);
      return;
    }
    if (t - inst.looked > LOOK_EVERY || t < inst.looked) {
      inst.looked = t;
      looked(inst);
    }
    inst.page.step(t);
    loop(inst);
  });
}

function attach(inst, holder) {
  inst.el = holder.el;
  inst.send = holder.send;
  inst.active = true;
  holder.el.appendChild(inst.canvas);
  apply(inst, holder.props);
  loop(inst);
}

// an editor whose element left the page: back in the pool, its keyboard
// let go (the page moved on — a save or a cancel took the element — so an
// edit not yet sent is not sent). The next source it is given starts with
// the search closed, and it is told the page's look again.
function release(inst) {
  inst.active = false;
  clearTimeout(inst.timer);
  inst.pending = false;
  if (focused === inst) {
    focused = null;
    // (crow.js's hidden text field had the browser's focus: a phone's
    // keyboard stayed up, and what was typed on went nowhere)
    if (ours(document.activeElement)) document.activeElement.blur();
  }
  inst.page.give({ type: 'blur' });
  inst.canvas.remove();
  inst.el = null;
  inst.send = null;
  inst.known = null;
  inst.sent = [];
  inst.look = null;
  inst.finding = false;
  inst.copied = null;
  pool.push(inst);
}

export function mount(el, props, send) {
  const holder = { el, props, send };
  // (crow.js keeps every turn of the wheel over its canvas, and the page
  // stood still while the pointer was over a cell being edited)
  if (!el.__editor) {
    el.addEventListener('wheel', (e) => {
      const inst = el.__editor.inst;
      if (inst && whole(inst) && !e.shiftKey && Math.abs(e.deltaY) >= Math.abs(e.deltaX)) e.stopPropagation();
    }, { capture: true });
  }
  el.__editor = holder;
  instance().then((inst) => {
    if (!el.isConnected) {
      pool.push(inst);
      return;
    }
    holder.inst = inst;
    attach(inst, holder);
  }).catch((e) => {
    el.textContent = 'the editor did not load: ' + (e && e.message ? e.message : e);
  });
}

export function update(el, props) {
  const holder = el.__editor;
  if (!holder) return;
  holder.props = props;
  if (holder.inst && holder.inst.active) apply(holder.inst, props);
}

// ---- the page's keys and presses, once ----

// whether an element is an editor's: its canvas, or the hidden text field
// crow.js types through (a textarea it puts under the body, invisible)
function ours(t) {
  if (!t || !t.tagName) return false;
  if (t.tagName === 'CANVAS' && t.classList.contains('editor-canvas')) return true;
  return t.tagName === 'TEXTAREA' && t.parentElement === document.body && t.style.opacity === '0';
}

// crow.js listens for keys on the window, for every editor made: a key
// typed anywhere else on the page — a field, a button — never reaches
// them (it would stop a Backspace or a Tab there)
document.addEventListener('keydown', (e) => { if (!ours(e.target)) e.stopPropagation(); });
document.addEventListener('keyup', (e) => { if (!ours(e.target)) e.stopPropagation(); });

// Ctrl+S, Ctrl+Enter and Ctrl+Shift+Enter in an editor are the editor's
// (the page's own shortcuts leave a key whose default is prevented alone,
// and the browser does not save the page); so are Ctrl or Cmd with A
// (select all), Z and Y (undo and redo, Shift+Z too) and F (the search),
// which the browser would do to the page instead; and Escape while the
// editor's search is open closes the search, not the editing (the page's
// Cancel has Escape for its shortcut). Ctrl or Cmd with C, X and V are
// left alone: the browser's copy, cut and paste events are answered below.
const OWN_KEYS = ['s', 'a', 'z', 'y', 'f'];
window.addEventListener('keydown', (e) => {
  if (!focused || !ours(e.target)) return;
  const key = typeof e.key === 'string' ? e.key : '';
  if ((e.ctrlKey || e.metaKey) && (key === 'Enter' || OWN_KEYS.includes(key.toLowerCase()))) e.preventDefault();
  if (key === 'Escape' && focused.finding) e.preventDefault();
}, true);

// a copy or a cut in the editor with the keyboard: the program is asked,
// and answers in the same frame with the text selected (a cut takes it out
// of the text too), which goes onto the clipboard inside the reader's own
// gesture. Nothing selected: the clipboard is left as it is.
function clipped(e, kind) {
  if (!focused || !ours(e.target)) return;
  const inst = focused;
  if (!inst.page || !inst.active) return;
  inst.copied = null;
  inst.page.give({ type: kind });
  inst.page.step(performance.now());
  if (inst.copied && e.clipboardData) e.clipboardData.setData('text/plain', inst.copied);
  e.preventDefault();
}
document.addEventListener('copy', (e) => clipped(e, 'copy'));
document.addEventListener('cut', (e) => clipped(e, 'cut'));

// (WebKit offers a copy or a cut only where the page has text selected —
// and the editor's selection is the program's, not the page's — unless the
// event before it is prevented: then the copy or the cut above is fired)
function offered(e) {
  if (focused && ours(e.target)) e.preventDefault();
}
document.addEventListener('beforecopy', offered);
document.addEventListener('beforecut', offered);

// a paste goes to the editor with the keyboard as typed text
document.addEventListener('paste', (e) => {
  if (!focused || !ours(e.target)) return;
  const words = (e.clipboardData || window.clipboardData).getData('text');
  if (words) focused.page.give({ type: 'text', text: words });
  e.preventDefault();
});

// a press anywhere but an editor takes the keyboard from it, its latest
// text sent first: a Run or Save the press reaches reads it
document.addEventListener('pointerdown', (e) => {
  if (!focused || ours(e.target)) return;
  const was = focused;
  focused = null;
  flush(was);
  was.page.give({ type: 'blur' });
}, true);
