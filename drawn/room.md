# The Room: Any Page in a Headset

**Headset**, in the sidebar, opens the room for the page it was pressed
on: that page in a window before you, in a headset's browser. Nothing is
written for a page to have its room — a page of Myna's, a dashboard of an
app's, one written tomorrow.

It needs a headset whose browser has WebXR (the Meta Quest's has). On a
screen the same room is seen through one eye, the pointer its ray.

## What you see

One window, straight ahead: the page's main column, about as wide as you
can read without turning your head, a metre and three quarters off and a
little under your eyes. It is stood from where your head is when you
enter, so it is before you seated or standing. Its letters and its
controls are the sizes a headset's guidelines ask: larger than on a desk.

Under it a bar: **Move**, **Pages**, **A-**, **A+**, **Centre**, and the
page's title.

The page's charts stand out of the window in three dimensions: candles as
blocks, thick where much was traded, over their volume; a line as a
ribbon; bars as blocks. They stand in the columns the page lays them in,
scroll with the page and are cut at the window's edges.

A ray leaves each controller, and a ring shows where it meets the window.
What can be pressed under it is outlined.

## What you can do

| To | Do this |
| --- | --- |
| press a button, a link, a tick box | point at it and pull the trigger — it is felt in the hand |
| scroll the page | push a thumbstick up or down; or press the page's ground and draw it |
| scroll a wide table across | point at it and push a stick sideways |
| go to another page | **Pages**: the site's pages come up as buttons |
| choose from a list | press it: its choices come up before the window |
| type in a field | press it: a keyboard comes up by you, with the field over its keys; **Done** ends it. A date and a time are typed as their digits: `20261106`, `0930` |
| move a slider | press it and carry the press along it |
| move the window | hold **Move** (or squeeze a grip) and turn your hand: the window goes with it, facing you. That hand's stick brings it nearer or further |
| bring the window back before you | **Centre**, or hold B or Y |
| make the letters larger or smaller | **A+**, **A-** |
| see your own room about the window | leave, and enter with **Enter, with my room in sight** |

On a screen the pointer is the ray, a click the trigger, the wheel the
stick, and the C key Centre.

## How it works

The room has two halves, and both are Lory's window — the package
`packages/window/` in Lory's repository — with Myna's charts on it. Its
**host page** (the window's `web/room.js`) keeps the real page open beside the room's canvas, unseen but laid out
and alive — as wide as the window shows, and as tall as the page is. It
pictures the page's main column as the browser draws it, in tiles, and
puts each tile where the room's program can show it. A box that scrolls
within the page — a wide table's, a log's — is pictured as it is
scrolled. When the page changes by itself in the window — a session's
clock, a table's numbers — or such a box is scrolled, only the block that
changed is pictured, alone, and drawn over its place; when more changes
(a press, something that moves the page, a box scrolled with links or
buttons in it) it pictures the page again, the tiles near the window
first, and reads again what can be pressed: a link its box scrolled out
of sight can't be pressed. A change out of the window waits until the window
comes to it, and a change inside a widget only tells the program the
widget's new words.
When you point, it finds what of the page lies there — the control under
the pointer, or the nearest of those close by, since each answers to a
box grown toward the size a headset asks — and when you press, it presses
that control on the page itself. A list or a field is asked of you in the
room, and your choice or your words are given to the page's control.

Its **program** (`drawn/room.co`: the window's steps, drawn by Lory,
with Myna's own between them) stands the window, its bar, what is raised
before it and the keyboard as four panels, each where it belongs; shows
the page's tiles through the window and scrolls them; hands the words the
page gave its chart widgets to Kite's wall (`kite.wall` in Lory's
repository), which lays the charts out as the page does, tells the host
how tall each grid needs to stand, asks the app for their bars and draws
them; and tells the host where you point and what you press, in the
page's own pixels.

So nothing is written for a page to have its room, and a dashboard has
one the day it is written.

## A chart the room can stand out

A chart is a widget's: an element Crow mounted a widget in. Its words —
`spec` in the element's `data-crow-props` — name a grid: `min_w` (a
chart's least width: as many columns as fit stand side by side, never
more than there are charts), `max_cols`, `h` (a chart's height) and
`charts`, each with an `id`, a `kind`, a `title` and a `note`:

| Kind | What it takes |
| --- | --- |
| `bars`, `line` | `labels`, `values`, `tips`, `color` (`sign`, `blue`, `grey`, `red`, `green`), `unit` (`usd`, `pct`, `shares`, `count`), `y0` and `y1`, `area`, `dots`, `pick` |
| `candles` | `day`, `symbol`, `span` (a candle's seconds), `from`, `to`, `head` (the second reached), `playing`, `last`, `visible`, `vwap`, `volume`, and the trades: `marks`, `lines`, `bands` |
| `mini` | a small chart of a grid: `day`, `symbol`, `span`, `base`, `from`, `to`, `head`, `vwap`, `edge`, `pick` |

For candles the widget's own module says where its app answers the
bars, on the widget's element: `el.__room = { bars, candles, told }` —
`told(words)` is how it hears what the reader did to it in the room:
`pick id i` for bar `i` of chart `id` pressed (finchdash's sends it on
as the page's own pick).
`bars?day=&symbol=` answers a symbol's bars of a day as columns: `s`
(the second of the day), `o`, `h`, `l`, `c`, `v`, and `prev`.
`candles?day=&span=&from=&to=` answers every symbol's candles: `symbols`,
`counts`, and the same columns with `pv`. finchdash's charts are worded
this way, and its `widgets/chart.js` names its two routes.

## What it is not yet

- A picture is a picture: what moves on a page is pictured again a few
  times a second, not every frame. The charts are not pictures, and move
  as their bars do.
- A page past 6400 of its pixels shows its first 6400.
- A widget that is no chart (the Code page's editor) is a blank in its
  picture.
- A browser that will not draw markup into a picture (Safari) shows no
  window.
- A control set closely among others may stand a little under the size a
  headset asks at the usual letters; **A+** makes them larger.
- Bare hands point, press and draw the page to scroll it, but have no
  stick to bring the window nearer.
- Worn on a Quest 3 (finchdash's Simulation page, a session playing) it
  draws 70.9 of the headset's 72 frames a second. A page's tick that
  changed what the window shows was pictured whole then, about a tenth of
  a second's work and a few frames dropped; now only what changed is
  pictured, which has not yet been worn.

## The room on a desk

Lory Studio (in Lory's repository, `studio/`) is served beside the room at
`/studio/`. It holds the room's own page in a headset made up in the
browser: the pointer is a controller's ray, a click its trigger, a
right-drag and the keys W A S D move the head.

    /studio/?at=/room/index.html?at=/experiments&enter

The room says where its panels hang and what controls of its own it
shows, and its host page names every control and every run of words the
window shows (`window.lory_targets`), so the Studio outlines each by its
size in dp — the unit a headset's guidelines count in, 1.15 mm seen from
a metre: red under the 48 dp asked of a thing pressed, and underlined
where letters are under 14 dp. The same is told from a shell, with a
frame's cost and where its time goes:

    python3 ../lory/studio/studio.py walk drawn/walks/room.json
    python3 ../lory/studio/studio.py walk drawn/walks/simulation.json
    python3 ../lory/studio/studio.py profile drawn/walks/simulation.json

The first walks any site's room (the window, the menu, a press,
scrolling, moving, Centre); the second sets up and replays a simulation
in finchdash's, typing its date and its symbol on the room's keyboard.

With a headset on its cable, `studio.py device record` keeps what its
wearer does in the room and `device take` brings it to the desk, where the
Studio plays it back; `device cost` and `device profile` say how its frames
went there.


<!-- The README's sections on the room, as they were before it was retired (2026-11-17) -->

### The room: any page, before its reader

**Headset** in the sidebar opens the room (`/room/`) for the page it was
pressed on — one of Myna's or an app's: any page the server answers. In
a headset's browser (one with WebXR: the Meta Quest's) **Enter VR** stands
the page before its reader in a window; **Enter, with my room in sight**
does the same with the reader's own room about it, where the headset
offers that. On a screen the same room is seen through one eye.

The room is laid out as a headset's guidelines ask (Android XR's, Apple's
and Meta's: they agree on most of it), in their own unit — a dp, 1.15 mm
seen from a metre:

- **One window, straight ahead.** The page's main column, seen through a
  frame 1024 dp across and 720 tall, 1.75 m before the reader's head and
  5° under their eyes — stood from where the head is, so seated or
  standing it is before them. A pixel of the page is 1.3 dp: its letters
  come to 15 dp and more, and each control answers to a box grown toward
  48 dp, half way to its neighbours at most, so a press beside a small
  control lands on it.
- **It scrolls.** A thumbstick, a wheel, or a press on the page's own
  ground carried up or down moves the page through the window: nothing of
  a page is out of reach, however long it is. A table wider than the
  column scrolls across under a stick pushed sideways.
- **A bar under it.** *Move* is a handle: held (the trigger; or a grip
  squeezed anywhere), the window goes where the hand's ray turns, as far
  off as it was — a stick brings it nearer or further, and it keeps its
  size to the eye — always turned to face its reader. *Pages* raises the
  menu: what the page's side offers, as large buttons, so the side itself
  is not shown. *A-* and *A+* lay the page out for smaller or larger
  letters (1, 1.3 or 1.6 dp to a pixel). *Centre* — or a controller's B
  or Y held — brings the window before the reader wherever they have
  turned.
- **What is asked is raised.** A list's choices come up before the window
  as buttons, the rest dimmed. A field brings a keyboard of its own by
  the reader, near and leaned back, with the field's label and its words
  over the keys (a date and a time are typed as their digits).
- **The hand is shown and answered.** A ray from each controller, a ring
  where it meets a panel, an outline about what can be pressed, a pulse
  in the hand on a press and a lighter one as a new thing comes under the
  pointer. A slider follows the pointer while it is held.

Nothing is written for a page to have its room. The room's host page
(`web/room.js` of Lory's window, the package `packages/window/` in Lory's
repository) keeps the real page open beside the canvas —
unseen, laid out as wide as the window shows and alive — and

- **pictures it** in tiles: the browser's own drawing of the page's
  markup, each tile in a texture the program shows through the window and
  scrolls itself, laid out as the page is to half a pixel (the picture's
  body is a body: the page's own rules for it hold), and every box that
  scrolls within the page — a wide table's, a log's — pictured as it is
  scrolled. A change the page makes by itself in the window, or a box
  scrolled within it, is pictured alone — the block it is in (a table's
  cell by its table, or the box that scrolls it), drawn over its place in
  its tiles — where it stands still and what can be pressed in it has not
  moved; otherwise the page is pictured again, only the tiles near the
  window, and what can be pressed is read again with it (a link scrolled
  out of its box is pressed no more). A change out of the window waits
  until the window comes to it, and a change inside a chart widget only
  tells the program the chart's new words;
- **does on the page what the reader does in the room**: finds the control
  under the pointer (or the nearest whose grown box holds it), presses it,
  asks the reader for a list's choice or a field's words and gives them
  to the page's own control;
- **tells the program where the page's charts are**, and the program
  (`drawn/room.co`, its charts drawn by Kite's wall, `kite.wall`) stands
  them out of the window in three dimensions, laid in the columns the
  page's own grid lays them in (as many as fit, never more than there are
  charts), cut at its edges as they scroll: candles as blocks, thick
  where much was traded, over slabs of volume, the VWAP a ribbon before
  them, fills as wedges, levels as rails, stretches held as bands; bars
  as blocks from their baseline; a line as a ribbon over its area. The
  candle or the bar under the pointer is said, and a press on a bar a
  chart offers is the chart's own pick.

A chart the room stands out is a widget's: an element Crow mounted a
widget in whose words (`spec` in its `data-crow-props`) name a grid of
charts as finchdash's do — `min_w`, `max_cols`, `h` and `charts`, each
with an `id`, a `kind` (`candles`, `mini`, `bars`, `line`), a `title` and
what its kind takes (finchdash's `charts/main.co` lists them). For
candles the widget's module says where its app answers the bars, on the
widget's element: `el.__room = { bars, candles }` — `bars?day=&symbol=`
answering a symbol's bars of a day as columns (`s` the second of the
day, `o`, `h`, `l`, `c`, `v`, and `prev`), `candles?day=&span=&from=&to=`
every symbol's (`symbols`, `counts`, and the same columns with `pv`). An
app whose pages are built of Crow's views and such widgets has its room
with nothing more: a new dashboard has one the day it is written.

**Measured.** Lory Studio (Lory's `studio/`, its README) is served beside
the room at `/studio/`: the room's own page held in a headset made up in
the browser, the pointer a controller's ray, the keys the head.

    http://localhost:3800/studio/?at=/room/index.html?at=/experiments&enter

The room says where its panels hang and what controls of its own it shows
(`@panels`, `@chrome`), and its host page names every control and every
run of words the window shows (`lory_targets`), so the Studio measures
them. On a long page of an app, in dp on the panel a thing lies on, the
room as first built (the page folded about its reader as a wall of
panels) against the room as it is:

| | the folded wall | the window |
|---|---|---|
| controls under 48 dp | 112 of 112 (the least 16, most about 35) | 0 of 29 in view |
| runs of words with letters under 14 dp | 201 of 209 | 0 of 37 in view |
| where it lies about the reader | a whole circle, a fold straight ahead | 27° to the left, 22° to the right |
| a press felt in the hand | no | yes |
| a frame's drawing | 50 draws, a 198 KB buffer | 10 draws, 15 KB |

Two walks are kept, taken from a shell in a browser with no window:

    python3 ../lory/studio/studio.py walk drawn/walks/room.json         # any site: the window, the menu, a press, scrolling, moving, Centre
    python3 ../lory/studio/studio.py walk drawn/walks/simulation.json   # finchdash: a date and a symbol typed, a session started, its scrubber dragged

What the room is not yet: a picture is a picture — what moves on a page
(a clock, a filling table) is pictured again a few times a second, not
every frame; a page past eight tiles (6400 of its pixels) shows its first
eight; a widget that is no chart (the Code page's editor) is a blank in
its picture; a browser that will not draw markup into a picture (Safari)
shows no window; a control set closely among others may stand a little
under 48 dp at the usual letters (A+ makes them larger); the reader's bare
hands point and press, and scroll by drawing the page, but have no stick
to bring the window nearer. Held by the tests of `drawn/room.co`, by
Lory's own (its room, and the solid shapes of the charts, `lory.solid`),
the window's (`window`) and Kite's (the charts' wall, `kite.wall`, and
their candles, `kite.candles`), and by the two walks. It
has been worn (a Quest 3) as the folded wall on 2026-11-12, and as the
window on 2026-11-13: with a session's one-second chart
playing it draws 70.9 of the headset's 72 frames a second (`studio.py
device cost`, `device profile`), a playing chart's new candle added to
what it holds rather than all built again; a page's tick that changed
something in the window was pictured whole, two pauses of about 50 ms in
the headset. Such a tick now pictures only its blocks, one a task (on a
desk slowed six times, about a headset's pace: no frame lost at a tick,
where the whole picture lost one; not yet worn). On a desk a frame of a
session's charts costs about 1.2 ms.


- `drawn/room.co` is the room: Lory's window (its package `window`: the
  window on the page and its scrolling, the bar under it, the window
  stood and moved, what is raised before it — the Pages menu, a list's
  choices — and the keyboard by the reader, the rays and the cursor, the
  pointer told to its host; and its host page, `web/room.js`, the real
  page kept open, pictured in tiles and done to), with Myna's charts on
  it: a chart widget's words read in Myna's chart format and handed to
  Kite's wall (`kite.wall`), which answers the height their grid needs,
  asks the app for their bars and stands them out of the window, of the
  solid shapes Lory makes them of (`lory.solid`: blocks, ribbons, wedges,
  a scale's marks) and the candles Kite folds an app's bars into
  (`kite.candles`); `drawn/walks/` the room walked by Lory Studio from a
  shell.
