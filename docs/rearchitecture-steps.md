# The re-architecture's eleven steps

The working plan for [rearchitecture.md](rearchitecture.md), section 13.
Vijay said on 2026-11-18: "document these steps and implement 1 through
11." That note says why each thing is built; this one says what each step
is, where its code goes, when it is done and how that is checked, and it
keeps the state of the work.

## State

**In short, on 2026-11-21 at 09:30** (everything merged into the working
trees and uncommitted; each app's `test.sh`, run whole, passes: finchdash's
with the test of `jobs/parity.co` left out):

- At their done-criteria: steps 3, 6, 7, 8, 9, 10 and 11, and step 4 for
  a saved definition (the designer still reads the text being typed, not
  yet saved, with its own reader).
- Step 1 is built and waits for Vijay to build a flow in the designer
  himself.
- Step 2 lacks three things that need Crow's compiler, which is frozen:
  roles, a changed module read again without a restart, a package's own
  stylesheet.
- Step 5's first cut is done and waits for his restart of Myna on 3800
  and finchdash on 3902.
- Step 10's import has never been run against finch's databases: his to
  say.
- Not checked in a worn headset: everything VR and AR was held in the
  Studio's made-up headset alone.

The table says each in full; the log at the end says what was done when.

| Step | What | State |
| --- | --- | --- |
| trial | Two flows from a definition to a page on four device types | done 2026-11-18 (`designer-trial/`) |
| 1 | The designer's first working part | built and installed 2026-11-19 (`lory/studio`, uncommitted): its walk passes, it was used by hand twice and the faults found were fixed; open at http://localhost:3990/studio/design.html on the samples app (`designer-samples/`). Left: Vijay has not built a flow in it yet |
| 2 | Crow's fixes | seven landed on Crow's main 2026-11-19 (669e6aaf, pushed; the whole gate passed first): ids, classes and tips on bound inputs, `change = handler`, tests by id, looped views' ids, table cell formats, a tip on a long press, derivation counts. Installed 2026-11-19 at Vijay's word ("Yes, install": main 669e6aaf by Crow's `install.sh --source`; the design package, the trial, the kit sample, the samples page, three Myna and three finchdash page tests pass with it, and the Studio on 3990 runs on it). The focused-field fix landed on Crow's main 2026-11-19 (d85c4911, pushed after the whole gate), with the disabled button's look; installed 2026-11-19 at Vijay's word ("Yes, install it"), and the field emptied after Enter seen empty by hand on Web and Phone. The wrappers and extra buttons are out (2026-11-19, merged, uncommitted): the kit's five, the pages Build writes, and 137 in Myna's and finchdash's own pages; four buttons gone (Simulation's Seek, Execution's Set, Budgets' Show, Experiments' Search), Settings' Keep kept (see the log). Left: a focused select renamed in place shows a stale choice (Crow's loader, to fix there); a few wrappers round a caption and a control stay (Jobs, Query); roles, reload and a package's own stylesheet not made |
| 3 | The component kit | first slice done 2026-11-19: `lory/packages/kit` (nine manifests, a stylesheet, a sample app), Build reads a component from its manifest, the stat, the section and the button drawn by Lory's own in a headset, the button's look (text, icon, both) on four device types. The other components merged 2026-11-19 (uncommitted): select, slider, toggle, radio, tabs, pagination, toolbar, list, chip, empty state, notice, dialog and drawer, each a manifest with its looks (chip and notice tone, drawer side), its least sizes, Lory's own component in VR and AR (drawn's `drawing.co`, the drawn web rebuilt), a test in the kit (`parts.co`), and the kit sample's Parts page (by hand), whose flow holds on Web, Phone, VR and AR (20 of 20 plays with the sample's other flows); the designer's three walks pass. Since 2026-11-20 (merged, uncommitted) Build fills a choice's options, a list's entries (and a pressed entry), a toolbar's buttons, a dialog's or drawer's line of words and a pagination's pages, the kit sample's Parts page is written by Build (15 flows held on four displays; its hand page is gone), a stat is written with its format and its tone, and VR and AR have a monospace face. Not built: the shell as a manifest (both frames are called alike, so a manifest would remove no special case; the frame's code as a view of the kit is the better move). The pages' helpers and the phone rules merged 2026-11-19 (uncommitted, see the log): Myna's six pages and finchdash's seven draw their cards, stats, chips, badges and tabs with the kit's views, Myna's stylesheet takes the kit's (`@import` of `/kit-css/kit.css`), the component rules and the shared phone block moved into `kit.css`; every page test passes in place, conform on four displays as before (Settings' label fault gone). Since 2026-11-20, 19:06 (merged, uncommitted): **no phone rule is left in Myna's stylesheet** (its 10 `@media` blocks: the frame's five moved with the frame, five proved dead and deleted, Query's became the kit's look `wide: phone` on a text field, given through Build), and **the frame is the kit's**: its views in `lory/packages/kit/framing.co` (Myna's frame and the frame of an app that stands alone), its styles, the phone and narrow-window layout among them, in `kit.css`; `myna/myna/workbench.co` and Build's standalone frame draw with them, every id, class and word as it was (measured the same at a wide window, a phone and a desktop window under 600 px). The code editor's and a listing's rules are the kit's too. **Since 2026-11-21, 04:13 (merged, uncommitted) finchdash's three pages by hand draw with the kit's views** (Reports, Scanner and Execution: their cards, stats, panels, chips and a table or its empty words through `kit.views`, the new `rows_or`, `panel`, `stats_card` and `chip_while` among them; no card, stat or tab markup of their own is left), their six `@media` blocks are the kit's rules on the kit's classes (one named hunk of `kit.css`), Myna's stylesheet lost the plain rules no page used (160 lines to 64) and the Code page's three (its console wraps by the kit's looks `lays: wrapped` and `wrapped-block`), and a drawn table's rows are the theme's least in a headset (Lory's `gui.co`, `_table_row_h`: 49 dp where they were 43). **At its done-criterion since 2026-11-21, 05:46 (merged, uncommitted):** no phone rule is left in either app's stylesheet (finchdash's last two, the hand Simulation page's, went with every `.simpage` rule: none is found in the tree or in the served page) and no page of either app draws a stat, a card or a tab of its own. Since 07:34 a list laid as a row keeps a phone's least height where its entries are pressed (Simulation's pattern chips and limit-sell steps were 34 px tall on a phone, 44 now; 33 on a desktop as before: one rule of `kit.css`, measured on the page). Changed for a reader: Reports' calendar keeps its seven days in a desktop window under 600 px and scrolls sideways (it fell to one column there; on a phone it is one column as before); Scanner's pins and restricts are pill chips in the kit's tones (they were violet). Not checked by the helper: no table of finchdash's was pressed in a headset (the checker and the flows hold there on VR and AR), and the pins were not seen live (the made-up rows have none) |
| 4 | The design package | done 2026-11-19 and merged (uncommitted): `lory/packages/design` is the reader, checker and Build (its own `test.sh`, and the trial's, pass in place; `designer-trial/build/` is gone, the Studio runs on the package), `app.yaml` takes what `myna.json` holds, `convert.co`, `new.co`; **finchdash and Myna are on `design/`** (their `spec/` folders moved, the old step-only flows under `journeys/`; every test, script and document follows; the Design page and the browser checker read the moved folders and hold all 20 pages on four device types as before). Since 2026-11-20 (merged, uncommitted) the unit tests' reader `myna/myna/design.co` reads a definition through the package's `design.yaml`, and Build needs no kit where every page is by hand. Since 2026-11-20, 23:09 the browser checker reads a definition through the package too (`conform.py` over `describe.co`, which now says a page's `nav`, `from`, `reach`, `on` and tabs, an element's `on`, `place`, `caption`, `order` and tab, and the app's type, host and shell; its output for the three apps is fault for fault what it was). **At its done-criterion for a saved definition since 2026-11-21, 01:39 (merged, uncommitted):** every check that was `spec.js`'s alone has a twin in the package (a key a part does not take, for the application, the host, a page's entry, a page, a group, a tab, an element, a chart, a reach and a flow; a missing label; a group with no element; a display name in `on:`; the host; `reach` and `from` targets; the frame's elements; an id used twice), said by describe with its file and place (`faults_at`; `describe.co DESIGN --among OTHER...` for what needs the designs open beside it), and the Design page's problem list, the run view's routes, the frames and the browser checker read them there. **What `spec.js` still reads itself:** the text being edited (its model of a page and of app.yaml, which it writes over the text it read, and its check of what is typed and not yet saved, listed as "typed, not saved" until a save hands it to the package) and a workflow in the older `spec/` form, which no app has any more; `myna.json` is Build's to write since 14:07: what a reader saves into it while the app runs (a setting's value, a dashboard's tiles and interval, a schedule) is kept by a rebuild, told from the design's by `generated/myna_designed.json` (the manifest as `app.yaml` alone said it at the last Build), and finchdash's `test.sh` holds its manifest byte for byte |
| 5 | Myna split into a library and a workbench | first cut done 2026-11-19 (`myna/host.co`, uncommitted): a generated app is served in Myna's frame without the workbench's pages, 9 s to its first answer where it took 21; the workbench's own start is unchanged. finchdash on it 2026-11-19 at Vijay's word ("Yes, host only"): its `main.co` uses `myna.host`, so its server serves finch's seven pages in the frame and no workbench page (their addresses link to the workspace's own Myna), and its `test.sh` checks only those seven in the browser (uncommitted; its type check passes in every round since). Left: finchdash on 3902 restarted on it (Vijay's), the services as a package of their own if one is wanted (no service uses a page, so the line already holds); `myna.json` is Build's since 2026-11-20 (step 4) |
| 6 | Flows, the rest | first part done 2026-11-19 and merged (uncommitted): a flow writes, changes or removes a row of a table (asked first where it says), takes the row a reader pressed, sets an input, asks a question again, goes to a page; a row's buttons are shut until a row is picked; `clears` empties inputs once an action is done; a column marked `needed` must be filled; every write goes by one checked path (`design.rows`, the table's declaration built once a page); `seed.co` puts a table's sample rows back and refuses a table of an app's own rows. The kit sample's Things page has three such flows: 16 of 16 plays hold on Web, Phone, VR and AR, in either order and one flow alone twice. The designer's forms for these cards, to agreed screen 7, merged 2026-11-19 (`lory/studio/web/flow.js`, uncommitted): Write, Change, Remove, Custom code and behind More… Set, Ask again, Go; a write's columns with their faults at the column; the row chip; asks first; afterwards (asked again, emptied); the graph equal to describe's, the row picked drawn as a back link in its own lane. Its walk (`tests/designer_acts_walk.py`) builds Things and its three flows from controls alone and Build writes the sample's page byte for byte; walked by hand: Remove switched to Write and back saves the file unchanged. Sharing and custom code merged 2026-11-19 evening (uncommitted, to agreed screens 8 and 9): a flow takes another's output (`takes: - { flow, output }`), on another page when its reach is `app` (Build asks the question again on the taking page, or keeps a function's answer whole through `design.shared`); circles, an output in use removed, a reach too narrow are refused by name; a step's custom code is a Crow function (`as: function`, `custom: file.fn`) or a notebook (`as: notebook`, `keeps:` a table whose `filled-by` is the notebook, run by Myna's `engine.kept_run`), describe saying missing, no function, not written yet or written; the designer's From another flow card, the taken output's panel, the custom-code panel with Try (through `/flow/call`). The kit sample's Counts page shows it (Count things, Weigh things): 28 of 28 plays on four displays, conform clean, the four walks pass (the acts walk builds Counts from controls alone, byte for byte). Dialogs and drawers merged 2026-11-19 evening (uncommitted, to agreed screen 13): a step `dialog:` or `drawer:` with the row it is handed, what it shows, what it asks (kind and bounds, `to: count`) and its buttons, each with what it does next (`then: save-count`, or `close`); a drawer shows only; Build writes the kit's dialog and drawer (`modal[views.dialog[...]]`, `drawer[...]`), a Save that refuses a value out of its bounds and keeps the dialog open; faults said for a `then` naming nothing, a bound on a column the row lacks, a dialog with no way to close, a drawer that asks; drawn dims the page under a raised layer and now draws every panel's ground (the clip was set after it). The kit sample's Things page has Count again (a dialog) and Details (a drawer): 36 of 36 plays (9 flows) on four displays, conform clean, the four walks pass (the acts walk builds both from controls alone). Timers and schedules merged 2026-11-19 night (uncommitted, to agreed screen 14): `starts: { every: 1, while: clock-on, at-most: 5 }` with set and ask-again steps, run by Crow's refresh (main.co's `refresh` the intervals' common divisor; runs counted from the clock, so none piles up); `starts: { schedule: { days: each|weekdays|market, at: '16:05', zone: America/New_York } }` with custom code that writes a declared table, Build writing `scheduled/<flow>.co` and `schedules.json`, Myna's `schedules.co` running them from its scheduler every 15 s and keeping each run (flow, at, took, said, fault) in `_schedule_runs`, market days from finch's `packages/market` (linked); about 20 faults said; drawn now sends a bound input's change handler (`then`), without which no toggle's handler ran in VR or AR. The kit sample's Clock page (Count up, Sum up things, Day totals): 48 of 48 plays (12 flows) on four displays, five pages conform clean, the five walks pass (`designer_timer_walk.py` new). Combining merged 2026-11-19 night (uncommitted, to agreed screen 16): a question `combine: { of: [a, b], how: join|stack|add-up, on, keep: both|first, columns: [{column, formula}], same-name }`, Build writing a function over the two outputs (`join`, `frame.stack`, `group`) and a derive worked out again when either changes; formulas are column names and numbers with `+ - * /` and brackets; about 25 faults said; the designer's panel with Try. The kit sample's Price things joins all-things (taken from Things) with the shop's prices: 52 of 52 plays (13 flows) on four displays once the sample tables are seeded at start, five pages conform clean, the five walks pass. Who may merged 2026-11-19 night (uncommitted, to agreed screen 15): `may-see:` on a page in app.yaml, `may-run:` in a flow's file, `when-refused: hide` (off by default: the control shut, saying who may), roles Myna's own (owner, editor, viewer; the screen's member is Myna's editor; an admin is an owner); a flow's roles narrowed by its page's and by those of every flow it takes from; Build shuts or hides the controls, refuses at the server in `design.rows.written_by` (writes nothing, says why) and at the start of other handlers, and a page someone may not see says so and leaves Myna's sidebar (`see` in the manifest, `workbench.app_pages_seen`); the designer's Who may view. The kit sample: Remove only an owner's, Counts not a viewer's; as a viewer Remove is shut and refused when sent anyway. Since 2026-11-20 timers, combines and a dialog's non-writing buttons carry their grants (a schedule that says who may is a fault). (play.py and conform.py sign in as made-up readers since 2026-11-20: step 9.) Step 6's agreed screens (7, 8, 9, 13 to 16) are all built. Done since 2026-11-20: tables are declared at an app's start, a column's and a stat's `format`, tones, tips. Left: a timer's own runs are not kept and one 1-second timer re-renders every session (needs Crow: a page's own refresh); no Try for a notebook in the designer (a question over an earlier output and a notebook's output taken on another page, left then, were built on 2026-11-20: below). Telemetry is built from its definition since 2026-11-19 night (`generated/telemetry.co` over `custom/telemetry.co`; `app/telemetry.co` retired); the designer's cards for a question asked by custom code and a custom action's `fills:`, with Try, came with step 7. Budgets and Jobs are built from their definitions since 2026-11-20 (`generated/budgets.co`, `generated/jobs_finch.co` over `custom/budgets.co`, `custom/jobs.co`; `app/budgets.co` and `app/jobs.co` retired), so the three pages of item 8 have no hand-written page code. Left of item 8: Simulation. Its logic is custom code (`finchdash/custom/simulation.co`, with the hand page's behaviour test) and its 30 flows are written in full (`design/drafts/simulation/flows/`), but the page is still by hand: Build stops at 23 faults for want of five forms (a list shown from an output, a list's entry pressed and handed to an action, a slider's ends from an output, a button's words from an output, steps that press the frame's links on a built page); they were added on 2026-11-20 and the page switched the night after (the end of this row). Left of the pages' looks on 2026-11-20 (the tips, the toned stats, a group shown under a condition and the words once an action is done have since been built): tips, toned stats, groups shown under a condition (`while` may cover it), words once an action is done, the requester's name handed to custom code; Build's tests do not play a flow's `after:`. Since 2026-11-20, 14:07: a question over an earlier output (`query: { output: X }`) and a notebook's output taken on another page are built, which is the rest of item 5. **Simulation is switched since 2026-11-21, 01:26 (merged, uncommitted), so the step is at its done-criterion:** the page is `generated/simulation.co` (2,039 lines, written by Build from `design/pages/simulation.yaml`, 79 elements) over `custom/simulation.co`; `app/simulation.co` (2,472 lines) and the drafts are gone from the app (kept in the session's backup and in git); its 33 flows are in `design/flows/` (three new: a row's own Pin, Skip and Replay). It was held on 2026-11-20 because the built page was clumsier than the hand page; eight look forms came with the switch (a list as a row of chips, a button's weight and width, a group as a grid and its buttons at the end, a row's own button, a table's height cap, a text's tone, a chart's own title, the words custom code chooses once done; a column's tone was there already). Side by side with the hand page with a session on, the built page is no taller (3,230 px against 3,375), the charts 2 by 2, BUY and SELL ALL half the card each, Replay one press. Held in place: its 32 tests, the checker clean on four displays, 29 of its 33 flows on four displays. **Since 2026-11-21, 05:46 it is the hand page's before a session too:** Session setup and Past sessions alone (1,123 px on the web, as the hand page; the Play bar, Scanner, Charts, Order ticket and Trades drawn once a session is on: a group shown only `while:` something holds, said on those five), Expand card widens the charts to one column and back (a grid's columns read from an output, `across:`), Patterns stands beside Auto-trade, and in a headset a danger button is drawn as one (Lory's `gui.danger`). Walked by hand in place on the web and at a phone's width: a session started, a row put in focus, Expand and Collapse, a buy refused where the made-up day has no quote and made where it has, sell all, Stop (the session saved to Past sessions), Replay from its row in one press. Left as they are: Random symbol/date stands on a line of its own (the built fields are wider than the hand page's were), a headset's row does not share its widths among its buttons, the Trades total is toned whole (the hand page toned each part). Changed for a reader: a press on a scanner row also puts it in focus; in a headset a row's own button is two presses (the row, then its button); the page's address parameters are `sim_date` and `sim_symbols` (they were `day` and `symbols_text`, so an old bookmark opens the page without them) |
| 7 | The designer, the rest | done 2026-11-20 and merged (uncommitted): the Design page is `lory/studio/web/page.js` and `page.css`; the wireframe's code (`design.js`, `design.css`, `chart.js`) is deleted. A project is started from the designer (screen 1: in Myna or standing alone, its device types; `new.co` writes it, Build builds it, it joins the list without a restart; `--projects`, `--ports`), a folder with a design is opened, each page is shown running on the app's device types with Check against the design (conform) and its faults pressed to the element they name, a question asked by custom code and a custom action's `fills:` have cards and Try, and text in hand survives a redraw (`keep_typed`). Ten walks. The Studio on 3990 runs on it (new projects go to `designer-projects/`). Since 2026-11-20: its tabs, + buttons, "+ group" and pencil are 44 px at a phone's width; a choice typed into a select survives a redraw (the timer walk's chance failure: fixed in `page.js`, held by the typing walk); eleven walks. Since 2026-11-20, 18:21 (merged, uncommitted) it has controls for every form the package has: **none of the 88 flows of the four apps opens read-only** (all 15 of Myna's and 7 of finchdash's did that morning), each opened, its fields set to their own values and saved, all 180 definition files byte for byte; its `beyond` is a short guard for forms the package gains later. The Data page starts Build and removes or renames a table (refused while a flow uses it, the flows named). At a phone's width every control of the Design page is 44 px (129,443 of some 230,000 measured were under it before, none after). Fourteen walks, run with no flow excused. Since 23:09 also: controls for a row's `lets-go`, for a flow played as a made-up reader, and for how a page is reached (`from`, `reach`); a page and app.yaml are written over the text they were read from (quotes, comments and blank lines kept; one edit changes one line); Save keeps a flow by hand, and says so, where describe gives a key the page does not know; the walks' helper is waited for 90 s and stopped by its process group, so the walks pass under Python 3.9.6 and 3.15.2 alike. Fifteen walks; none of the 93 flows of the four apps opened read-only on 2026-11-20. Since 2026-11-21, 01:39 the Design page's problem list, the run view and the frames read a saved definition through the package's describe (step 4): a problem pressed picks the element, group, tab or page it names, and what is typed and not yet saved is listed apart. Since 2026-11-21, 07:43 (merged, uncommitted) it has controls for Simulation's look forms (an element's looks as its manifest declares them, a group's look, a chart's title, the words custom code chooses once done) and for the two forms a group gained that night (shown `while:` something holds, a grid's columns `across:` an output): **none of the 96 flows of the four apps opens read-only**, each opened and saved, all 158 definition files byte for byte, and the walk that builds pages from controls alone makes one with every such form (the Shelf) and holds Build's page byte for byte. Three faults of Save found on the way are fixed (a changed show rewritten in block style lost a one-line `columns`, `every` and `empty`; a chart's card dropped its `empty`; an action's save added a `gives:` of another flow's output); a problem of a flow pressed in the page's list opens the flow. Fifteen walks, under Python 3.9 and 3.15. Left: Vijay has not used it yet |
| 8 | The chart component | done 2026-11-20 and merged (uncommitted): the chart is a component of the kit (`lory/packages/kit/charts.co`, `manifests/chart.yaml`, `widgets/chart.js`), Kite's page program is Lory's (`lory/examples/page-charts`, built for the web, linked by Myna's host into every app it serves), a show's `chart: { kind, time, values, series }` is read, checked and written by Build (bars and lines from an output), and finchdash's Simulation, Scanner and Reports draw through `kit.charts` with `finch/bars.co`; finchdash's `charts/` program, its widget and `app/charts.co` are gone from the app (kept in the session's backup). Since 2026-11-20 Build writes candles from an output, and the kinds `lines` and `points` (see the log). Left: a picture of a chart inside the headset view, and Myna's room build (`myna/drawn/room_web`), which is not rebuilt and so draws no `lines` or `points` chart (it waits for a worn check); the designer's card for a chart came with step 7 |
| 9 | Scenarios | **both apps' `test.sh` run every flow and journey on four device types since 2026-11-20, 21:05 (merged, uncommitted).** With nothing named, each serves a copy of its app in a temporary folder on a free port with a scratch workspace, seeds it with made-up rows (`myna/tests/play_runs.co`: an experiment, two runs, a model; `finchdash/tests/play_rows.co`: the design's samples, a made-up week of paper trading on account 1 and a made-up day of bars; each refuses a folder that is not scratch or holds rows), holds every page with conform and plays every flow and journey with play.py. Myna's then adds two made-up readers (`tests/play_readers.co`: an admin and a member, their random passwords kept in the temporary folder alone), plays the five flows that say a `reader:` signed in, and holds Users and Access as the admin. A page reached by a pick and a press says so (`reach: { pick, rows, press }` in app.yaml) and the checker reaches Runs, Compare and a model's page that way; in a headset a select is named by its label. **Myna: everything holds** (the app is its design on 15 pages, four displays; 17 flows signed out, 5 as readers; its whole `test.sh` passed for the helper). **finchdash: everything holds since 2026-11-21, 08:40** (the app is its design on 7 pages and four displays; 53 flows and 2 journeys, 218 plays, every step held), **so the step is at its done-criterion: each app's `test.sh`, run whole on 2026-11-21 on the merged code, passes** (Myna's as it is written, at 09:28: 63 test files, three of them compiled, the model held to Python, 15 pages, 17 flows and 5 as made-up readers, "every test passed"; finchdash's at 09:19 with one line left out, the test of `jobs/parity.co`, which this work does not run: 25 test files, the manifest, 27 type checks, the imports over fake sources, 7 pages, 53 flows and 2 journeys). The 18 plays that failed after the Simulation switch were four flows and a journey: three found no bar at 04:00 in the made-up day (it has a thin premarket now), the journey pressed a row already in focus (its order is fixed), one pressed a control the design leaves to the headset (the player presses the drawn page's own Stand out), and the scrubber in a headset failed by a race in the drawn page's slider hold (fixed: the log's last entry). My own check of finchdash in place was not what `test.sh`'s block does until 2026-11-21, 02:40 (a scratch script that set `FINCHDASH_DATA`, which the block unsets, and whose copy kept an old `data/` folder, so the pages Build writes were played on old rows): the block itself is what is run since. To know before running either script: a play against a running app (`CONFORM_AT=`) acts on that app, so never name a real one; finchdash's `test.sh` begins with `crow test jobs/parity.co` (in git since before this work), whose module opens handles to ClickHouse and Postgres (nothing is asked of them: it has no test and its `main` is not run); the made-up week is of fixed days, so a step that waits for a figure of Reports under its default range holds only while those days are within 15 of today in New York (reach-reports waited for one and failed from the night of 2026-11-20: it waits for the range's buttons now) |
| 10 | Data in the designer | done 2026-11-20 and merged (uncommitted), but for one thing only Vijay can do: the new import has never been run against finch's databases. A design declares its sources (a database read only, its address in an environment variable of the machine, never in the definition) and its imports (a source, a query file of one SELECT, the table and key it fills, its arguments, a schedule or by hand); the checker refuses a source that is not read only and a query that is not one SELECT, and the import refuses it again when it runs; Build writes `imports/<id>.co`, `imported.co` and `all.co`. The designer has a Data page (screen 11): tables by what fills them, sources, a table's links, columns, samples, an import's source, query and schedule. Build's `main.co` declares every table at start (no more "could not be asked") and seeds samples where the app says `seed: if-empty`. finchdash's `jobs/import.co` is written as a definition beside it (two sources, `FINCH_POSTGRES` and `FINCH_CLICKHOUSE`; 15 imports, every one by hand, PAPER accounts only, no `config_json`; what a query cannot say is `custom/imports.co`), held by `tests/import_fake.sh` over SQLite files it makes (18 checks). Left: Vijay's word to run it for real and to point the Data dashboard at it (the Data page's Build button and its remove and rename of a table came with step 7) |
| 11 | Myna's workbench rebuilt with the designer | **at its done-criterion since 2026-11-20, 16:47 (merged, uncommitted): all 13 pages are written by Build** (Code, Catalog, Query, Dashboards, Projects, Experiments, Models, Ask, Jobs, Settings, Users, Access, and Runs, with Compare and a model's own page beside them: 15 modules in `myna/generated/`, over `myna/custom/`, one or more flows each in `myna/design/flows/` (17), the hand pages' behaviour tests carried to `myna/tests/pages/`); no page of `myna/design/app.yaml` is by hand and `myna/main.co` serves every one; the hand pages are gone from `myna/myna/` (kept in the session's backups and in git). Every write guard is on the server, in the custom code handed the reader and the reader's role, and has a tested refusal (Code's 21, Experiments' 6, Dashboards' 9, Models' 7 among them). Held in place: 78 test files, Build run again writes what R holds, the 17 flows on Web, Phone, VR and AR. Closed since: the checker's six faults of that day (Runs reached by a pick and a press, Query's select in a headset) by step 9, the app being its design on all 15 pages and four displays; Experiments' flow opens for editing in the designer. Left on the pages: Experiments (fixed 2026-11-20, 19:06: run picks are let go when another experiment is picked; a span's Attributes line wraps in the drawer; the sort heads measured 49 dp in a headset, not the 41 first reported); Code: typing into the editor inside a headset was not walked, its Save and Run bar is not a toolbar (fixed 19:06: a listing's numbers stand 16 px from its code on all four displays); Models: the stage radio keeps the reader's choice after a refusal; Myna's room build is not rebuilt, so the room does not draw the chart kinds `lines` and `points` and the made-up headset cannot enter AR on it (it waits for a worn check) |

The log at the end says what was done on each day.

## How the work is run

These hold for every step. Each is a rule Vijay has given.

- **Nothing is committed or pushed until Vijay says so.** Each step's
  work stays in the repositories' working trees. Before any push to main
  the full suites are run once and what they find is fixed.
- **Vijay's servers are not restarted.** A change is tried in a copy
  served on a spare port (3950 the designer's preview, 3951 to 3953
  checks of the kit, 3991 the staged Studio) and put into the real
  folder when it holds. Myna on 3800 and finchdash on 3902 are his.
- **A new crow is installed only at his word.** Crow's changes are built
  in a worktree of their own and used from there.
- **Tests are run narrowly** while a thing is built: what the change
  touches. One heavy run at a time on the machine.
- **Every change to what a reader sees is checked on Web, Phone, VR and
  AR** before it is called done, and the report says what was seen on
  each. A check in a worn headset waits for Vijay and is said to.
- **VR and AR are the same** unless he asks for a difference. **Where
  Lory has a component, it is used.**
- **A new screen is shown as a mock first.** The designer's twelve
  screens are agreed; a screen not among them is drawn before it is
  built.
- **Paper trading only.** The copied paper data is read; nothing is
  written to finch's databases, no order goes to a broker.
- **Free disk stays above 100 GB.**
- **Helpers that implement run on Opus 5.5 at medium effort.**

## Step 1. The designer's first working part

*What:* Lory Studio's Design page writes a definition and runs it, for
what the trial's generator covers. Agreed screens 2, 3, 4, 5, 9 and the
Build half of 12.

*Where:* `lory/studio/` (the helper `studio.py`, the page under `web/`);
`designer-trial/` (the trial's app and Build).

*Work:*

1. **The trial's app runs by itself.** Until now its page ran inside a
   copy of finchdash with three things added by hand. It gets its own
   crowfile, manifest and data folder (a copy of the paper data), links
   to Myna, Magpie and finchdash's rule modules, and a `main.co` that
   Build writes. A preview of it is served interpreted on port 3950.
2. **Build writes the app, not only the page:** `generated/main.co`
   (the pages registered) and the page's entry in the manifest.
3. **Describe:** the definition as one JSON answer for the page: the
   app, its pages, each flow as cards and links, the tables, the
   samples, and every fault. It is the Crow reader's answer, so the page
   and Build read a definition the same way.
4. **Try:** one question asked with the inputs as given, its rows, their
   count and the time taken.
5. **The helper's new asks:** describe, write a flow, build, try, run
   (start the preview, play a flow's steps), stop.
6. **The page:** the flows listed; New flow (name, sentence, page,
   section); the graph worked out from the flow; a card's form under the
   graph (an input, a question with Try, a table's columns, a stat, a
   custom-code action); Add a card; Build with its faults under
   Problems; Run with the page on four device types and the steps'
   outcome.
7. **A walk that proves it:** a script deletes the trial's two flows,
   builds them again through the page as a person would, presses Build,
   and holds the page written to `build/expected/sim_trial.co` byte for
   byte.

*Done when:* that walk passes, and Vijay has built a flow in it himself.

*Checked by:* the walk; the trial's `test.sh`; the browser checker on the
generated page on four device types; the designer's own page looked at
on a desktop (it is a desktop tool: Phone, VR and AR do not apply to the
designer itself, only to what it builds).

## Step 2. Crow's fixes

*What:* the things generated pages and the kit need from the language.

*Where:* Crow's repository, in a worktree of this work's own. Each fix
has its spec text, tests in both modes and a changelog line, as that
repository asks.

*Work,* in the order the later steps need them:

1. A bound input takes an `id` and a `class`. (Ends the 141 wrappers.)
2. A select, a slider and a tick act alone: `change = handler`. (Ends
   the extra Keep, Seek and Apply buttons.)
3. Views made in a loop keep their ids. (Built already in the scratch
   build; brought over.)
4. A value that can fail, handed to a view, arrives as it is, for the
   view to check. Else: a derivation is kept for one render.
5. A test finds, presses and types into an element by its id.
6. Roles: an element carries a role to the HTML and to the drawn tree.
   The existing pages' HTML stays byte for byte the same where no role
   is given.
7. A changed module is read again by a running interpreted server,
   without a restart.
8. A table shows a cell in a format (money, a date, a whole number).
9. A package serves its own stylesheet and widgets, with a version in
   the address.
10. A tip is reachable without hover: a long press on a phone, a resting
    ray in a headset.

*Done when:* each has its tests passing in both modes; then, after the
new crow is installed, the wrappers and the extra buttons are gone from
finchdash's and Myna's pages and those pages hold on four device types.

*Needs Vijay:* (the install: given 2026-11-19, "Yes, install") the commits in Crow's repository, which other
sessions also work in.

## Step 3. The component kit

*What:* every component defined once, with a form for each device type
and one manifest (rearchitecture.md, section 6).

*Where:* `lory/packages/kit/` (new: the views, the readers of a cell,
the manifests, the stylesheet); `lory/packages/drawn/` (draws a named
component with Lory's own); `lory/studio/conform.py` (look rules for VR
and AR); Build's templates.

*Work:*

1. **The manifest's form:** name, the design type it draws, properties,
   the shape it shows, the events it sends, states, look options, its
   form on each device type with that device's least sizes, sample
   data, how a test knows it.
2. **The first slice:** the trial page's components (group, stat,
   table with its empty state, date, time, text and number fields,
   button). Each drawn in a headset by Lory's own component, named by
   class until Crow has roles. One look option carried through all four
   device types: the button as text, an icon, or both.
3. **The rest:** the shell, tabs, dialogs and drawers, a toolbar,
   pagination, lists and chips, a select, a tick, a slider, an empty
   state and a notice. Each one's look options.
4. **The phone rules move into the kit:** the 17 `@media` blocks leave
   the apps' stylesheets.
5. **The pages' own helpers go:** `_stat`, `_toned`, `_card`, the tab
   strips.

*Done when:* no page of finchdash or Myna has a stat, card or tab helper
of its own, or a phone rule in its stylesheet; Build, the drawn page,
the checker and the designer read a component from its manifest alone.

*Checked by:* each component's tests in Lory (what a reader can enter
or do); the browser checker's look rules on four device types; the
pages' own design tests.

## Step 4. The design package

*What:* one reader and checker of a definition, and the generator for a
whole app, as a package.

*Where:* `lory/packages/design/` (the reader, the checker, Build,
describe, try: moved from `designer-trial/build/`); `finchdash/design/`
and `myna/design/` (each app's one definition).

*Work:*

1. The trial's reader and generator moved into the package, with their
   tests.
2. **The merged definition:** `app.yaml` takes what `myna.json` holds
   (the data folder, the programs, the dashboards and their tiles, who
   may see a page), so a page is listed once.
3. A converter from today's `spec/` and `myna.json` to `design/`, run
   once for finchdash and for Myna.
4. Build writes routes, navigation and the manifest Myna reads, until
   Myna reads `design/` itself (step 5).
5. The tests' reader (`myna/design.co`), the browser checker and the
   Studio read a definition through the package. `spec.js` keeps only
   what the page draws with.

*Done when:* each page is listed once, and the Studio, the tests and
the checker read the definition through the one reader.

## Step 5. Myna split into a library and a workbench

*What:* Myna's services usable without its pages.

*Where:* `myna/`.

*Work:*

1. The map of what each of Myna's modules uses, and the line between
   services (workspace, catalog, queries, the notebook engine, jobs and
   the scheduler, users, tokens, grants) and pages.
2. The library: those services and the frame (sign-in, access, the
   shell) with no page of the workbench behind them.
3. The workbench: its 13 pages as an app on that library.
4. finchdash and a generated app depend on the library alone.
5. Run the flow's wait measured again (it was 21 s inside the
   workbench, 7 s without it).

*Done when:* a generated page is served without the workbench's pages.

*Needs Vijay:* Myna on 3800 and finchdash on 3902 restarted on the new
layout, when he chooses.

*The map (2026-11-18),* from each module's `use` lines:

| Part | Modules | Uses |
| --- | --- | --- |
| Services, no page in them | `workspace` (with `tally`), `projects`, `queries`, `tiles`, `engine`, `scheduler`, `tracking`, `registry`, `traces`, `search`, `tokens` | Magpie and each other; never `ui` |
| The frame | `workbench` (the shell: `workbench.screen`), `access` | `ui`, and the services |
| The workbench's API | `mlapi`, `serving`, `drawn` | the services |
| The workbench's 13 pages | `code`, `catalog`, `query`, `dashboards`, `project`, `experiments`, `runs`, `models`, `jobs`, `settings`, `users`, `grants`, `soon` | the frame and the services |
| The test reader | `design` | nothing |
| The entry | `main`: `ready`, `builds`, `pages` | every page, so every hosted app loads all of the workbench |

So the line already runs through the code: no service uses a page. What
ties a hosted app to the workbench is the entry alone. The first cut is
therefore a second entry, `myna/host.co`, with `ready` and `builds` and
no page behind it, which a generated app uses; `main` keeps its three
names, so today's apps run as they are. The workbench's routes answer in
a hosted app with a short page that says where the page lives, so the
frame's navigation stays as the design has it. finchdash's own `main.co`
is not changed in this cut: whether its server stops serving the
workbench's pages is Vijay's to say.

## Step 6. Flows, the rest

*What:* what a flow can say beyond the trial's two.

*Where:* the design package (Build and the checker); the platform
library (the services a flow calls); the designer (each new card's
form).

*Work:*

1. **Actions on a table:** write, change or remove a row; ask first;
   check before writing; every write through one checked path (the
   table's declared shape, the reader's grants).
2. **Other actions:** set a value, ask a question again, open or close a
   dialog or a drawer, go to a page.
3. **Triggers:** a timer, a schedule.
4. **Sharing:** an output's reach (its flow, its page, the app); a flow
   that takes another's output, on its page or another; circles
   refused; an output in use cannot be removed.
5. **Combining:** a question over an earlier output; two outputs joined.
6. **A notebook as custom code,** run with the flow's inputs, its answer
   kept as a table.
7. **A reshaping program's kept answer,** read by a plain query.
8. Then the pages: Budgets, Telemetry and Jobs built wholly from
   definitions; Simulation's flows calling only custom code.

*Screens agreed:* the "Designer workflow" canvas. Screens 8 (sharing)
and 9 (custom code) since 2026-11-19 morning; 13 (an action that opens a
dialog or a drawer), 14 (a flow on a timer or a schedule), 15 (who may see
a page and run a flow) and 16 (combining two outputs) agreed by Vijay on
2026-11-19 evening ("Yes, build them"). Grants (15) is what item 1's
"the reader's grants" is drawn as.

*Done when:* Budgets, Telemetry and Jobs have no hand-written page code,
and Simulation's flows call only custom code.

## Step 7. The designer, the rest

*What:* agreed screens 1, 6, 7, 8 and 10, and the running app in place
of the wireframe.

*Where:* `lory/studio/`.

*Work:*

1. The palette and the property panel read from the kit's manifests.
2. A look picked on the running page: click a control, its options
   appear, a pick shows on four device types.
3. The app's links: every flow listed, and for the flow picked what it
   takes from and who takes from it.
4. Start a project, hosted in Myna or standing alone.
5. The running app shown for every page; the browser checker built in.
6. The wireframe's code deleted.

*Done when:* the wireframe's code is deleted.

## Step 8. The chart component

*What:* one chart component for four device types, set up by a
configuration and fed by an output.

*Where:* `lory/packages/kite/`, the kit, finchdash.

*Done when:* finchdash's `charts/` program, its widget and its page glue
are deleted, and its charts hold on four device types.

## Step 9. Scenarios

*What:* flows in order as a journey, run on four device types.

*Where:* the design package (a journey as a test), the browser checker
(steps played in a browser), the apps' `test.sh`.

*Done when:* finchdash's 34 flows and their journeys, and Myna's, run on
four device types in `test.sh`.

## Step 10. Data in the designer

*What:* agreed screen 11: a table, what fills it and who reads it;
sources, imports and schedules as definitions.

*Where:* the design package, the platform library, Magpie (a table
declared before it has rows), the designer.

*Done when:* finchdash's `jobs/import.co` is a definition.

*Needs Vijay:* nothing new is read from finch's databases without his
word; a source's address and password stay in the machine's settings.

## Step 11. Myna's workbench rebuilt with the designer

*What:* the workbench's 13 pages as definitions and custom code.

*Where:* `myna/`.

*Done when:* its 13 pages are generated.

## Log

- **2026-11-18.** The trial built and run. The designer's workflow
  agreed as twelve mock screens. This plan written. Step 1 started.
- **2026-11-18, evening.** Step 1: the trial's app runs by itself on
  port 3950 (Build writes its `main.co` and manifest); the generator
  became a library (`designer-trial/build/design.co`) with Build,
  describe and try over it; the Studio's helper gained its flow asks
  (describe, build, try, run, steps, stop), tried in a staged copy on
  port 3991: Build 0.8 s, a question tried in 5 ms, the page's three
  tests 12.5 s, the preview up in 19 s. The page's flow view is being
  built. Step 3: the kit is Lory's package `packages/kit` (two view
  files and nine manifests); Build reads a component from its manifest
  and writes the same page as before; in a scratch copy of Lory the
  drawn page draws the kit's stat as Lory's statistic on a tile and its
  group as Lory's card, and the browser checker holds the trial page on
  Web, Phone, VR and AR with them (no fault, 13 of 13 shown). Not yet in
  Lory's real packages. Step 2: a worktree of Crow made for it. The test
  copy of finchdash on port 3940 was stopped and old builds cleared, at
  Vijay's word to free disk.
- **2026-11-18, night.** Step 1: the Design page's flow view built in
  the staged Studio (Page, Flow and Run modes; the flows listed, New
  flow, the graph, a form for each kind of card, Add a card, Try, Build
  with its faults, Run with four device frames and the tests' outcome).
  Its walk makes the trial's two flows again through the page's own
  controls (159 presses) and Build then writes the expected page byte for
  byte, in 22 s. Used by hand as a developer would, at Vijay's word, on a
  working copy of the trial: a question changed and tried on the copied
  paper data; a new flow made from nothing (a date, a question over the
  universe table, a table of the day's movers) and seen working in the
  running app; a flow with a button and custom code, for which Build
  wrote the function's first lines and the function was then written by
  hand; a broken question refused by Build with its reason; a card
  removed; the page opened again with everything kept; the old designs
  still drawn. Fifteen faults of use were found and are being fixed (the
  flow view squeezed between the tree and the details against the agreed
  screens, the headset frames showing the Bench's measures, a suggested
  id that was already taken, a failed step said as a line number, no way
  to take an input the page already has or to remove a flow, ten seconds
  to open). Step 5 started: the map of Myna's modules above, and a
  second entry for hosted apps under way in a worktree.
- **2026-11-19, early.** Step 1: the fifteen faults fixed (the flow view
  has the whole page with the app's flows and its problems in a rail, an
  input the page has can be taken by another flow, a flow can be renamed
  and removed, a failed step is said in words with the sample file
  named, Build's faults are listed and choose their cards, the page
  opens in under a second, the headset frames are plain). Walked by hand
  again, and the walk run again (it still makes the expected page). A
  file the designer removes is kept under `.removed/` in the design's
  folder. The Studio's files are in `lory/studio` (uncommitted) and the
  Studio on port 3990 runs them, with the samples app
  (`designer-samples/`, the flows made by hand) and the kit's sample as
  designs. Step 3: the button's look (text, an icon, both) read from its
  manifest by Build and the checkers, drawn in a headset by Lory's own
  button with its icon; the kit has a stylesheet and a sample app; all in
  `lory/packages` and `designer-trial/build` (uncommitted). Step 5:
  `myna/host.co` (uncommitted): `ready`, `builds` and `elsewhere`, which
  answers the workbench's addresses in a hosted app with a page that says
  where the page lives; Build writes a hosted app on it; 9.2 s to the
  first answer against 21; the workbench's own start measured the same
  with and without it (120 s and 118 s, a fresh data folder). Step 9:
  `lory/studio/play.py`, tried on the samples' four flows on four device
  types (every step held, 51 s) and on a flow broken on purpose (said on
  each device). Step 2: the first four of Crow's fixes written in a
  worktree with their tests.
- **2026-11-19, paused.** Vijay: "pause the development, i will tell
  when to resume". Stopped: the round then under way (the design package
  of step 4, the designer's third round with the step player inside Run
  and the look choices, Crow's second batch). None of it was finished,
  checked or put into the repositories; it is in the session's scratch
  folders. What is in the repositories is the checked state the entries
  above describe. The Studio on port 3990 and its two previews were left
  running, idle. The crow-records worktree's build folder was cleared at
  his word (free disk 174 to 217 GB).
- **2026-11-19, Crow's fixes resumed, then paused again.** At Vijay's
  word the second batch of Crow's fixes was restarted alone. He then
  asked whether these are language issues. Mostly they are not (the
  `ui` vocabulary, the web runtime, the test harness, the server, the
  loader, packages), but the first batch had been built partly inside
  the compiler, which Crow's rule 24 freezes and which is changed only
  after asking him: about 205 lines in the lowering, inference, the
  interpreter and the emitter, so that a bound input takes `id`, `class`,
  `tip` and `change`. That was not asked first. The helper was told to
  make no further compiler edit, to set the half-made derivation change
  aside as a patch and to write down each compiler change for his
  decision. He then paused all development. Step 2 stands as: written in
  a scratch worktree, not accepted, waiting for his answer on the
  compiler.
- **2026-11-19, resumed.** Vijay: "you can resume", then on Crow:
  "if there are any compiler fixes make to crow language, they must be
  immediately merged and pushed to main". So Crow's fixes are no longer
  kept apart: a landing branch (`one-view-ui-fixes`, a worktree in the
  session's scratch folder) was made on the tip of Crow's working branch
  `toward-1.0` and the one-view work brought onto it (it applied
  cleanly; it equals what the Crow checkout's working tree holds, plus
  the looped-view fix). Asked of him, not yet answered: whether Crow's
  main, which has not moved since 2026-11-14, is to move forward to take
  in `toward-1.0` (six commits of other sessions, two unpushed) with
  these. Nothing pushed. The designer's third round finished, checked
  and installed in `lory/studio`: Run plays the flow in view with the
  step player on Web, Phone, VR and AR and ticks each device's frame
  (14.6 s a flow), "Run all" plays every flow and marks each in the rail
  (51 s for four), a button's look is picked from the manifest's choices
  with Crow's icons drawn (in its card, and from Run, 12 s to see it on
  four devices), the view stays on flows after one is removed. Its walk
  and a new looks check pass when run by me; walked by hand.
- **2026-11-19, Crow landed.** Vijay: "merge all changes of crow to main
  and delete toward 1-0 branch". Crow's `main` is 669e6aaf on the
  server: the six commits `toward-1.0` had, the one-view work as one
  commit (5979e970, 105 files), and the fixes as one (669e6aaf: ids,
  classes and tips on bound inputs, `change = handler`, tests by id,
  table cell formats, a tip on a long press, derivation counts, looped
  views' ids). The repository's whole list of checks passed on that tree
  before the push (three hours; coverage over every floor).
  `toward-1.0` is deleted on the server and locally, and the Crow
  checkout is on `main` with nothing uncommitted. The installed crow was
  not replaced. Roles and reload were not made: they need more of the
  compiler and are to be put to him first. Step 6 begun beside it: flows
  that write, change and remove a row, written by a helper in a scratch
  folder and not yet run through its tests.
- **2026-11-19, the design package and the flows that act, merged.** Both
  were checked by me in their scratch folder, then copied into place and
  checked again there. Step 4: `lory/packages/design/` (the reader, the
  checker, Build, describe, try, `convert.co`, `new.co`, `rows.co`; its
  `test.sh`: the reader's 16 tests, the library's 7, the write path's 2,
  Build against the trial's page, a broken definition refused);
  `designer-trial/build/` is retired (the trial's `test.sh` runs the
  package's and holds its own app to the package's fixture), and the
  Studio, its player and its two tests name the package. Step 6, first
  part: `write`, `change`, `remove` (with `ask-first`), `set`, `again`,
  `go`, a flow taking `{ row: TABLE }`, a step `pick` of a table;
  `design.rows.written` holds every write to the table's declaration in
  data.yaml; the kit sample has a Things page with three such flows.
  One of the library's tests expected a wrong name (the helper had not
  run it) and was corrected. Played on four device types the three
  flows failed in the headset at first, for three faults of the tools
  and none of the page: the player took a drawn table's line of column
  names for its first row; Lory's typing hook (`drawn_type` in
  `packages/drawn/web/drawn.js`) pressed the drawn keyboard's shift for
  a capital and never again for the small letter after it (the shift is
  a lock); and the player typed into a number field over the 0 it held.
  All three corrected: 12 of 12 hold (44 s), and the designer's Run
  plays them through the package. Walked by hand on the web page (a
  thing added by Enter, its row pressed, its count changed, removed
  after the question, the question cancelled). Found there and not yet
  made: Remove asks its question when no row is picked (its buttons
  are to be shut until one is); the form keeps what was typed after a
  thing is added; a thing with no name is taken. Found in the designer:
  its flow view knew actions as custom code alone and would have written
  such a flow's file without its `write`; it now shows a flow that acts
  as the reader describes it (the true cards and links) and leaves its
  file as it is, until its forms are made. A flow that writes changes
  the rows of the app it is played on: the sample's rows were put back
  by hand, and putting them back before each play is being made. The
  designer's walk passes against the package in its place (the trial's
  page byte for byte, 159 controls, 27 s); the page's check after Save
  now holds what it wrote key by key, since the package's reader says
  more of an action than the page writes (without that every Save of a
  flow with custom code was reported as read back differently).
- **2026-11-19, two helpers started.** One finishes the flows that act
  in the package, from the hand walk and the agreed screen 7: a row's
  buttons shut until a row is picked, `clears`, a column `needed`,
  `seed.co` and the player putting the samples back before each play,
  and the graph without a card of its own for the row picked (the line
  runs from the table's card, as the screen draws it). The other moves
  finchdash and Myna from `spec/` (and finchdash's `myna.json`) onto
  `design/`, with the tests, the browser checker and the Design page
  reading the moved folders. Each works in a scratch copy; neither is
  checked or merged yet. Next after the first: the designer's forms for
  an action on a table (its brief is drafted).
- **2026-11-19, both helpers' work checked and merged.** Each helper's
  checks were run again by me before a file was copied, then the merged
  state was checked in place. *Flows that act, finished in the package:*
  a button whose action names a row is written shut until a row is picked
  (the manifest's `shuts`), so Remove no longer asks about nothing;
  `clears: [inputs]` on a write, change or remove; `needed: true` on a
  column in data.yaml, held by `design.rows.written` and by the checker;
  a table's declaration is one value a page builds once
  (`things_declared[]`) and every action hands over, where a call took
  ten arguments; `seed.co`, and the player and the Studio's Run using it;
  describe's graph has no card for the row picked (the line runs back
  from the table's card, as agreed screen 7 draws it), every link says
  `back`, a custom action's `hands` is empty and an action's label is the
  file's own. In place: the package's `test.sh` (16, 12 and 3 blocks, the
  trial's page byte for byte, seed), the sample's pages, the designer's
  Run all (4 flows on four device types in 82 s, every step held).
  *finchdash and Myna moved onto `design/`:* the folders moved (plain
  moves; a commit will see renames), 34 files patched (each then equal to
  the helper's copy), Myna's 13 page tests and finchdash's 7 pass, the
  Design page draws all 454 states as it did from `spec/` and Save leaves
  every file byte for byte after an edit and its undo, and the browser
  checker's report over `design/` equals the one over `spec/` (20 pages,
  the one known fault). A running Myna reads nothing under the folder
  (only tests and the Studio did), so the server on 3800 was not touched.
  Not taken from the helper: finchdash's `myna.json` rewritten by Build.
  Myna writes that file while it runs (`workspace.put_setting`,
  `put_tiles`, schedules), so Build cannot own it yet: the file is left
  as it was, `test.sh` holds it to `design/app.yaml` by everything but
  the settings' values, and the README says how the two writers are kept
  apart until Myna keeps what it saves in the workspace (step 5).
  *Found and corrected on the way:* finchdash's Reports test passed on
  one day only (its trips are of 3 and 4 November and the page opens on
  15 days back from the clock: it held on the 18th alone); the page now
  takes a day a test names (`today_pin`, empty when served) and the test
  names the 18th. A shut button looked like any other on Web and Phone
  (Crow's stylesheet has no rule for a disabled button): the kit's
  stylesheet dims it, and the headset already drew it shut. The
  designer's graph laid a flow with a back link out across twenty
  columns: back links are left out of the columns.
  *Found and not yet corrected:* after Add by Enter the field that still
  has the focus goes on showing what was typed although the page's
  variable is emptied, and the next row is written from the variable:
  Crow's loader never writes the focused input. A helper is making that
  fix in Crow (no compiler file); it lands on Crow's main after the whole
  gate. A page left open does not show rows changed from outside until it
  is reloaded or acted on. Build needs the kit named even where it writes
  no page. *Started:* the designer's forms for an action on a table, to
  agreed screen 7 (merged the same day: below).
- **2026-11-19, the install.** Crow's main 669e6aaf installed at Vijay's
  word into `~/.cargo/bin/crow` (the 2026-11-17 binary kept in the session
  scratchpad). With it: the design package's checks and the trial's
  (16, 12, 3 blocks; the golden page; seed), the kit sample's Things (4)
  and Looks (2), the samples page (5), Myna's design reader (12), Soon (1),
  Catalog (4), finchdash's Reports (3), Jobs (2), Scanner (2) and its
  manifest check, and a probe of the new forms. The Studio on 3990 now runs
  on the installed crow. Myna on 3800 keeps its old binary until it is
  restarted. `select` takes its options first and no label
  (`select[options, var]`): a probe that gave it a label had its options
  taken for `id`, refused as "given more than once".
- **2026-11-19, the focused field landed.** Crow's main d85c4911 (pushed):
  the page numbers each message a bound input sends, and a focused input
  takes the value its program set when the server has answered all of them,
  the value moved and nothing typed is unsent; a disabled button looks
  disabled. No compiler file. The whole gate passed but for one test,
  `live::views::tests::an_idle_tick_brings_up_to_date_only_what_answers_by_the_moment`,
  which fails about once in seven parallel runs on 669e6aaf too (2 of 14)
  and never on one thread: a race among Crow's tests, to be fixed apart.
  Installed the same day at Vijay's word ("Yes, install it"; the 669e6aaf
  binary kept in the session scratchpad). With it the app checks of the
  first install pass again, served 53 holds, the kit sample's four flows hold
  on Web, Phone, VR and AR (16 of 16), and by hand: Bell and 4 added by Enter
  in Count leaves Count showing 0 with the focus in it and the row written
  with 4; Enter again is refused for the empty name; on a phone, Wren added
  by Enter in Name leaves Name empty. The Studio on 3990 runs on it.
- **2026-11-19, the designer's forms merged.** The helper's walks passed again
  with the installed crow (the acts walk and the trial's, both pages byte for
  byte), and in place. Found and not fixed (the design package's part):
  describe's components carry no `picks_row`, `asks_first` or `shuts` (the
  page guesses from the type and role); `again: []` cannot say "ask nothing
  again" when the flow has its own question; the checker refuses
  `set: X, value: ''` though the package's README shows it; a flow's list
  gives are written as a block where the sample has them inline (both read
  the same). The page marks a flow changed after an edit is undone by hand,
  though Save then writes it unchanged.
- **2026-11-19, the wrappers and the extra buttons.** With the crow that
  gives a bound input its id, its class and a change handler installed,
  two helpers started on the last of step 2, in copies: one on the kit's
  manifests (five wrap an input in a `div` for its id) and every page Build
  writes from them (the kit sample, the trial's golden page, the samples
  app); one on Myna's and finchdash's own pages (about 115 wrappers, and the
  buttons that only make a select, slider or tick act). Each holds its
  pages on four displays before and after; I check and merge.
- **2026-11-19, the kit's wrappers gone (merged, uncommitted).** The five
  kit manifests that wrapped an input in a `div` for its id (text, number,
  date and time fields, the tick) give the id and `ctl` to the input:
  `field[{label}, {value}, type = 'text', id = {id}, class = 'ctl']`. The
  pages Build writes lost theirs (kit sample 5, the trial's golden page 6,
  the samples app 7). The id now sits on the field's own box. Myna's
  `.ctl { display: contents }`, meant for the wrapper, would undo that box,
  so `kit.css` keeps a field's and a tick's display (`:where(.ctl)`, weaker
  than the frame's `.mainbody .crow-field`). Held: the package's and the
  trial's checks, the three generated pages' tests, the designer's two walks
  byte for byte, the kit sample's flows 16 of 16 on four displays; conform's
  reports before and after equal; every field's box measured the same on
  Web and Phone. Myna's own `.ctl` rules are the other helper's.
- **2026-11-19, Myna's and finchdash's wrappers and buttons (merged,
  uncommitted).** 137 wrappers gone (`div[INPUT[..], id, class]` and
  `div[label['X', select[..]], id, class]`); kept, as a caption and a
  control rather than an input: Jobs' four `_labelled` filters and Query's
  pickers and Pin to. Buttons gone, their inputs acting on their own
  `change`: Simulation's Seek (the scrubber seeks as it moves), Execution's
  Set (Day and Clock each set the moment, on Enter or on leaving), Budgets'
  Show (Day and Hour), Experiments' Search (the filter); their design
  elements and tests follow. Kept: every button that writes, runs, orders
  or loads. Both apps' stylesheets dissolve only a wrapper `div` now
  (`.ctl:where(div:not(.crow-field, ...))`), so Vijay's running Myna,
  which reads them live, draws its old pages as before. Held on the real
  folders: Myna's design reader (12), the 11 Myna and 7 finchdash pages
  changed, finchdash's manifest check; conform on four displays as before
  but Telemetry. Walked by hand on a served copy: Execution's clock by
  Enter (10:15:00), Budgets' hour by leaving it (11), the scrubber (06:45:47).
  **Settings' Keep put back by me:** the theme select lists the kept theme
  first and empties its choice once kept, so a pick renames the options in
  place while the select has the focus, and Crow's page loader then goes on
  showing the old choice (picked System, shown Light). With Keep the focus
  is on the button and the select resets. The fault is the loader's (a
  focused select whose options are renamed in place keeps its index); to be
  fixed in Crow. **Telemetry in VR and AR is unsteady** before and after
  alike (four runs each: 26/26, 6/ok, 53/ok, 6/6 changed; 26/26, ok/53,
  26/26, 26/26 untouched): the drawn page's load timing, to look at apart.
- **2026-11-19, the pages' helpers give way to the kit (merged,
  uncommitted).** The kit gained views a hand page needs: `card_of` (a
  card with the page's own class for its inside), `labelled`,
  `explained_stat`, `toned`, `toned_stat`, `stat_with`, `figure`,
  `noted_stat`, `line_stat`, `badge`; `stat.yaml` names its looks (tone,
  lays; Build does not write them yet). Gone from finchdash's seven pages
  and Myna's six (experiments, runs, models, users, dashboards, project):
  `_stat`, `_toned`, `_card`, `_kpi`, `_tile`, `_fact`, the status words
  and the tab strips (now `tabs[...]`), every id and word kept. `kit.css`
  holds the stat tile, the field label and the card heading rules and one
  phone block (selects, labels, wrapping rows, one-column grids, tables
  that scroll inside themselves); the apps' stylesheets keep only page
  layout (finchdash 8 `@media` blocks, Myna 9). Myna's stylesheet imports
  the kit's; links: `myna/myna/web/kit-css`, `myna/crow_modules/kit`,
  `finchdash/crow_modules/kit`, `finchdash/web/kit-css` (Myna's host makes
  the last itself at start). Looks that changed, the kit's winning:
  Reports' KPI tiles tighter, Simulation's mirrored filters no longer
  dimmed (their tip kept), stat labels not bold, status words as pills.
  Held in place: Myna's design reader (12) and its eight pages' tests, the
  kit's two, finchdash's seven; conform over scratch copies on four
  displays: Myna 13 pages, 4 faults (Runs unreachable with no run in the
  data, as before), finchdash 7 pages, Reports' `rep-history` reading the
  empty-data words (the data, not the change). Vijay's running Myna on
  3800 reads the stylesheet live: its old pages lose the removed component
  rules (`.exp-card`, `.run-card`, `.mdl-tab` and the like) until it is
  restarted on the new code. R's files before the merge:
  the session's `backup/before_pagekit_20261119`.
- **2026-11-19 evening, step 6's remaining screens agreed** (13 dialogs
  and drawers, 14 timers and schedules, 15 who may, 16 combining; Vijay:
  "Yes, build them"). Helpers for 8 and 9 (sharing, custom code), 13 and
  14 at work; 15 and 16 wait for sharing's merge.
- **2026-11-19 evening, sharing and custom code (merged, uncommitted).**
  The design package reads `takes: - { flow, output }` and `as:`/`keeps:`
  on a custom step; new checks (`share_faults`, `code_faults`), Build's
  hand-over on a page and across pages, `shared.co` and `call.co`; Myna's
  `engine.kept_run` runs a notebook with a flow's values and keeps its
  last cell's answer as a table. The kit sample gained the Counts page
  (`custom/counting.co`, `notebooks/heavy.co`, the table `heavy-things`).
  play.py empties a notebook's kept table before each turn. Held in place:
  the package's test.sh (library 22, shared 1), describe 0 faults over all
  four designs, Myna's engine (10), the four walks, the kit sample's 7
  flows on four displays (28/28) and its 4 pages on conform. Walked by hand
  on 3990: Count things' taken card and Try (things 4, total 11). R's files
  before: the session's `backup/before_sharing_20261119`. Helpers for
  screens 15 (grants) and 16 (combining) started from this tree.
- **2026-11-19 evening, dialogs and drawers (merged, uncommitted).** The
  helper had already rebased onto sharing and page-kit; its 13 files went
  in as they were. Drawn rebuilt (`lory/examples/drawn/main_web`), its
  tests 7 and 9 blocks. Held in place: the package's test.sh (library 25),
  describe 0 faults over all four designs, Myna's engine (10), the four
  walks (Things 14987 bytes, Counts 7179, byte for byte), the kit sample's
  9 flows on four displays (36/36) and its 4 pages on conform. Walked by
  hand by the helper on Web, Phone (375), VR and AR (pictures in the
  session's w8log). R before: `backup/before_dialogs_20261119`. The timers
  helper's first report conflicted with sharing (25 hunks) and was not
  merged; R was put back and it is rebasing.
- **2026-11-19 night, timers and schedules (merged, uncommitted).** The
  helper rebased onto sharing and dialogs (18 hunks resolved by hand; two
  fixes the merge needed: a scheduled function is handed `data`, and a
  `waits` step joins dialogs' check chain). Links: `myna/crow_modules/market`
  and the kit sample's, to `finch/packages/market`. Drawn rebuilt, tests 10
  and 7. Held in place: the package's test.sh (library 30, rows 5, shared
  1), describe 0 faults over all four designs, Myna's engine (10) and
  schedules (2), a scratch Myna started on the new scheduler (two rounds,
  no fault), the five walks, the kit sample's 12 flows on four displays
  (48/48) and its 5 pages on conform; screen 14 seen by hand on 3990. A
  derivation over a file another process writes is not seen until the
  program writes: Build adds `asked_at = now[]` to a question over a
  scheduled table (worth a line in Crow's notes). R before:
  `backup/before_timers2_20261119`. Combine and grants rebase onto it.
- **2026-11-19 night, combining two outputs (merged, uncommitted).** The
  helper rebased onto timers (7 hunks in design.co resolved: `struct Flow`
  ends `..., own_rows, starts, mixes`). Held in place: the package's
  test.sh (library 33), describe 0 faults over all four designs, the five
  walks (Things 15444, Counts 10611, Clock 7740 bytes, byte for byte), the
  kit sample's 13 flows on four displays (52/52; the first run failed
  price-things on all four because the scratch copy started with no
  `prices` table, the same fault as timers found; seeded first, it held)
  and its 5 pages on conform; Try seen by hand on 3990 (4 rows, Shop
  Corner). R's own sample tables seeded `--if-empty` (data/ is ignored).
  R before: `backup/before_combine_20261119`. Grants rebases onto it.
- **2026-11-19 night, who may (merged, uncommitted).** The last of step
  6's agreed screens. The helper rebased onto dialogs, timers and combine.
  Held in place: the package's test.sh (library 37, rows 6), describe 0
  faults over all four designs, Myna's access (5), workspace (7),
  workbench (1), host (1), engine (10), schedules (2), the six walks
  (`designer_grants_walk.py` new; app.yaml the sample's but for quotes the
  designer leaves off), the kit sample's 13 flows on four displays as an
  owner (52/52) and its 5 pages on conform; Myna's 13 pages and
  finchdash's 7 on conform as on empty data before (Experiments' tabs with
  no experiment, Runs with no run, Reports' history line). The helper
  played it as a viewer and an editor and saw the server refuse a forced
  Remove. R before: `backup/before_grants_20261119`.
- **2026-11-19 night, Telemetry from its definition (merged, uncommitted).**
  Step 6, item 8, the first of the three pages. Build writes
  `finchdash/generated/telemetry.co`; its questions call
  `finchdash/custom/telemetry.co` (the page's own reading of the copied
  log and its formulas). The package gained: a question asked by custom
  code, a select's choices from a column, a custom action's answer filling
  inputs (`fills:`), `set value ''`, and a table under its own label; the
  kit gained `view titled`. Four new flows (read-telemetry,
  focus-a-component, keep- and load-telemetry-controls), eight sample
  events. Looks that changed: no tint on error rows (only the picked row
  is marked), 50-row pages, no refreshed time in the header, five text
  lines shown as stats, url keys `tel_type`, `tel_window`,
  `tel_performance_picked`. Held in place: the package's test.sh (library
  39), the kit's parts (4), the generated page's tests (5) and the custom
  code's (1), the four flows on four displays (16/16) and finchdash's 7
  pages on conform as before (24 faults, all Reports' on empty data). Two
  things found while checking: the timer walk failed by chance (its press
  sometimes landed on Rename… as the page moved; the walks now press only
  what lies under the pointer, 4 of 4 after), and a served copy with
  `FINCHDASH_DATA` set reads its events from Myna's project data folder,
  not from that folder (the same folder when finchdash is served as it
  is). R before: `backup/before_telemetry_20261119`.
- **2026-11-20, just after midnight: the rest started at Vijay's word.**
  He said: "can you implement all the steps 1 to 11. not just mocks. i
  need full implementation". So the remaining designer workflows are built
  from the screens already agreed (1, 5, 9, 11, 12) without a further
  round of mocks. Four helpers started, each in its own sandbox, briefs in
  the session's `briefs/`: I1 Budgets and Jobs from definitions (step 6),
  I2 the chart component (step 8), J1 the designer's rest (step 7: start a
  project, the running app for every page with the checker built in, the
  wireframe deleted, cards for custom questions and `fills:`), L1 Myna's
  13 pages from definitions (step 11). K1, data in the designer (step 10),
  is written and starts once I1 and J1 are merged (it changes the same
  files). Step 10's import is never run against finch's databases: it is
  checked over a made-up source.
- **2026-11-20, about 00:50: paused at Vijay's word** ("can you pause the
  development i will tell when to resume"). The four helpers were told to
  stop their servers and checks and to write where they stand in
  `PAUSED.md` at the top of their sandboxes (the session's `w13` Budgets
  and Jobs, `w14` chart, `w15` designer, `w17` workbench). Nothing of
  theirs is merged: R is as the Telemetry merge left it, plus the walks'
  aimed press. `base_20261120` in the session's scratchpad is R as the
  helpers copied it, and `rsh/sandbox_merge.py` merges a sandbox against
  it. To resume: message each helper to go on from its `PAUSED.md`; then
  K1 (step 10) and Simulation's flows (step 6's last part) start after
  I1, I2 and J1 are merged.
- **2026-11-20, 01:05: resumed at Vijay's word** ("can you resume"). The
  four helpers go on from their `PAUSED.md`. Where they stood: Budgets and
  Jobs generated in `w13` (18 flows played once: 63 held, 7 failed on
  Phone, VR or AR, being looked into); the chart component and finchdash on
  it in `w14` (pictures before and after, the drawn tests and the walks
  left); the designer's project screen, running pages and custom-question
  cards written in `w15`, the wireframe's files deleted there (hand checks,
  two new walks and the after checks left); Ask, Catalog and Jobs of the
  workbench generated in `w17` (browser checks left; it reports those
  three, then the next pages go to a new run).
- **2026-11-20, 01:26 to 01:45: the workbench's first three pages (merged,
  uncommitted).** Step 11. Ask, Catalog and Jobs are definitions and custom
  code: `myna/design/flows/{open-the-notebooks,read-the-catalog,
  run-the-jobs}.yaml`, `myna/custom/{catalog,jobs}.co`, Build's
  `myna/generated/{ask,catalog,jobs}.co`, the hand pages' behaviour tests
  in `myna/tests/pages/`. Myna's own `main.co` serves them after
  `main.pages[]`; `myna/test.sh` runs `generated/`, `custom/` and
  `tests/pages/`. The package gained: a `text` show (lays words, labelled,
  block; the kit's `text.yaml`, `views.words`, `views.block`), a part shown
  `while` something holds, one-of tables, a question asked `fresh` and
  `its-own` columns, `reader-role` (custom code handed the signed-in
  reader's role, read on the server), a top bar, `go` to a by-hand page
  with hands; describe gives a show's `while` only where it says one.
  Guards kept: Start and Stop of the scheduler refuse any role but admin
  in `custom/jobs.co`, handed `access.reader_role`; every generated page
  is drawn through `workbench.screen`. Looks that changed (the kit's): no
  success notices, a refusal reads "<action>: <reason>"; Catalog's row is
  picked by a press (no Open button), its title is "Catalog"; a run's
  output shows in a card while its row is picked, not in a modal; tables
  page 50 rows. Held in place: the package's test.sh (library 41),
  describe 0 faults over the four designs (Myna's now has 3 flows), Myna's
  access (5), workspace (7), workbench (1), host (1), engine (10),
  schedules (2), settings (3), the generated pages (2 each), custom (1
  each), tests/pages (4 and 3); Build run again writes what R holds for
  finchdash, Myna, the samples app and the kit sample; the six walks; the
  kit sample's 13 flows on four displays (52/52) and its 5 pages on
  conform; a scratch Myna's 13 pages on conform as before (4 faults: Runs
  with no run) and its 3 flows on four displays (12/12). The helper's
  pictures: the session's `w17log/pictures/`. Not walked: Start and Stop
  pressed in a browser (unit tests hold the refusal), the Shared card with
  a shared table. Found beside it: in the headset view a panel keeps its
  scroll past the end when a part below disappears. R before:
  `backup/before_workbench_20261120` (the three hand pages are there).
  The inventory of the 13 pages, easiest first, with what each lacks:
  Settings (a select bound to the frame's theme handler, an edit state,
  an admin's save), Access (actions on a row of several lists, admin
  only), Users (a password field, row actions, words once done), Projects
  (editor-only actions, compile state, joining a workspace), Query (the
  verb, group and where builder, save, open as a notebook), Models (stage
  moves, serving requests, tabs), Runs (a chart per metric, tabs,
  compare), Dashboards (tiles of kept answers and their editing),
  Experiments (charts, tabs, traces), Code (the editor wrapped as a
  component, notebook cells, tabs).
- **2026-11-20, 01:48 to 02:25: Budgets and Jobs from their definitions
  (merged, uncommitted).** Step 6, item 8, the other two pages. Build
  writes `finchdash/generated/budgets.co` and `jobs_finch.co`; their
  questions and actions call `finchdash/custom/budgets.co` (accounts, the
  used line, the editor, the guardrails with the live page's checks; it
  writes only the project's settings) and `custom/jobs.co` (lists, counts,
  the catalog; Start, Stop, Delete, Clean up and Withdraw only record a
  request row in `job_requests` by the checked path: nothing runs a job).
  14 new flows, new tables in `data.yaml`, ten sample files. The package
  gained: a custom action handed the row picked (`with: [t]`, `row: t`;
  shut until a row is picked), `starts: opening` (actions run as the page
  opens), a whole-number `fills:`. The helper rebased onto the workbench
  merge by hand (design.co 3 conflicts, flow.js 1); its merged files keep
  all of R's. Looks that changed: a row's buttons became pick a row, then
  a page button; the edit card is always shown; the used line, the account
  and the counts are stats; no tips, no success notices, no toned Running
  and Failed stats, no tint on a live row; requests have no `who` column.
  Held in place: the package's test.sh, describe 0 faults (finchdash now
  50 flows), the generated pages' tests (budgets 7, jobs_finch 9,
  telemetry 5), custom (2, 1, 1), `crow build --ir main.co`, Build run
  again writes what R holds for all four apps, the six walks (the timer
  walk failed once by chance under load, "c.col.name.label holds 'name'",
  and passed run again), the kit sample's 13 flows (52/52) and 5 pages,
  finchdash's 7 pages on conform as before (24 faults, all Reports' on
  empty data) and its 18 generated-page flows on four displays: 68 of 72.
  The 4 that fail are VR and AR only and not the pages': read-budgets
  (the drawn keyboard has no `-` key, so a date cannot be typed in a
  headset) and stop-a-job (the player presses before the page has answered
  the pick). Both are given to a helper ("headset", brief R1) with the
  other faults of the drawn page found tonight: a panel's scroll kept past
  its end, a stat's tone, a go link and a text block not drawn as on the
  web. Found beside it: the Execution page breaks on `accounts` rows that
  lack `is_default` and `broker_kind` (the new sample rows; for step 9);
  Build rewrites `myna.json` in its own formatting. The timer walk's
  chance failure is text in hand lost when the panel is drawn again: given
  to the designer helper to fix in the page. R before:
  `backup/before_budgets_20261120` (the two hand pages are there).
- **2026-11-20, 02:36 to 03:00: the chart component (merged,
  uncommitted).** Step 8. `lory/packages/kit/charts.co` builds a chart's
  spec (candles, small charts, bars, lines, trades over them, a grid that
  names where its app answers bars and candles, a chart from an output's
  columns); `manifests/chart.yaml` (kinds bars, line, candles; least size
  250 by 190, 3.2 degrees in a headset, drawn there by `kite.wall`; look
  `tone`); `widgets/chart.js` mounts Kite's program, now
  `lory/examples/page-charts` (built for the web in place; 7 blocks),
  which `lory/packages/kite/web/build` links and Myna's host links into
  every app (`myna/myna/web/charts`, `myna/myna/widgets/chart.js`). The
  design package: a show's `chart:` read, checked and written by Build
  (bars and lines from an output; candles refused, said plainly).
  finchdash: `finch/bars.co` holds the bars glue and the two routes; the
  three hand pages call `kit.charts`. Moved out of the app into
  `backup/before_chart_20261120`: `finchdash/charts/`, `app/charts.co`,
  `widgets/chart.js`, `widgets/chart.drawn.json`, `web/charts`. Held in
  place: the page-charts build and its tests (7), drawn's (10 and 7), the
  package's test.sh, describe 0 faults, the kit's `parts.co` (4),
  `charts.co` (4) and the sample's hand page (2), finchdash's generated,
  custom and hand page tests and `crow build --ir main.co`, Build run
  again writes what R holds, Myna's tests, the six walks, the kit sample
  (52/52, 5 pages), finchdash (24 faults as before; 68 of 72, the same 4)
  and Myna (4 faults as before; 12/12). The helper's pictures of
  Simulation's charts on Web and a phone are the same before and after,
  byte for byte but 3 bytes. Three things it flagged, all dealt with: its
  script made three empty folders in R (`lory/packages/acts`, `palette`,
  `looks`: removed); the kit's own `parts.co` had failed since the
  workbench merge, a parameter named `words` in eight views clashing with
  the new `view words` (renamed `said` in R; the kit's tests are now in
  the in-place checks); and copies of `finchdash/data` in sandboxes (its
  own two, removed by it; seven more in old sandboxes, removed by me; R's
  folder untouched; briefs now say to check). Found beside it: a Crow
  lowering fault (one function called with a frame column in one place
  and a list in another: "the lowered program disagrees with itself";
  worked round by passing text; the compiler is not touched).
- **2026-11-20, 03:01 to 03:22: the headset view's faults (merged,
  uncommitted).** Found tonight by the helpers building pages; fixed by a
  helper ("headset"), each Lory change with a test. The drawn keyboard
  (`lory/packages/lory/gui.co`): its bottom row is `,` `-` `/` `:` space
  `.` enter, shifted `_` `@` `+`, every row ten keys wide (a date could
  not be typed in a headset before). `drawn.js`: `drawn_type` presses the
  shift for any face on the other face alone and leaves it as found; a
  character with no key is listed (`drawn_untyped`) and the call answers
  false. `play.py`: such a character fails the step by name; after a row
  is picked in VR and AR the player waits, bounded, until the audit shows
  the pick (it pressed before the page had answered). The drawn page
  (`lory/packages/drawn/main.co`, `drawing.co`): a panel's scroll is held
  within what it holds; a kit stat draws its tone; a `kit-go` link is
  drawn as Lory's button. The drawn page's web build rebuilt in place
  (`lory/examples/drawn`). Held in place: drawn's tests (12 and 8), Lory's
  gui (36), forms (32), editors (7), the six walks, the kit sample
  (52/52, 5 pages), Myna (4 faults as before, 12/12), finchdash (24 faults
  as before) and its 18 generated-page flows on four displays: 72 of 72,
  where 4 failed on VR and AR. Not done: a text block in the monospace
  face (Lory has one font: a second atlas, a `face` on `gui.text`, a
  second texture or one atlas for both); a picture of the scroll after
  Close (its test holds it). Not rebuilt: Myna's room builds
  (`myna/drawn/room_web`, `main_web`), which carry the old keyboard until
  they are; a rebuild with today's crow doubles their size (1.9 to 3.7 MB,
  1.36 to 2.28 MB), so it waits for a worn check. R before:
  `backup/before_headset_20261120` (the drawn build is there too).
- **2026-11-20, 03:24 to 03:55: the workbench's Settings, Users and Access
  (merged, uncommitted).** Step 11, three more pages (six of 13).
  `myna/design/flows/{keep-the-settings,pick-the-theme,keep-the-users,
  keep-the-grants}.yaml`, `myna/custom/{settings,users,grants}.co`, Build's
  `myna/generated/{settings,users,access}.co`, the carried tests in
  `myna/tests/pages/`; `myna/crow_modules/design` links the package (the
  built pages use `design.rows`). The package gained: an action started
  by a change of an input, the frame's own handler (`frame:`, the theme
  select), words shown once an action is done (`done:`, a notice that
  `tells: done`), a password (a take that is `secret`: its field hidden,
  emptied as soon as its action is answered, never in the address,
  `myna.json`, a fault's words or describe), the reader signed in as
  custom code's answer (`signs-in:`, the first user of a workspace),
  custom code handed the reader (`with: reader`), `clears` on custom
  actions, tabs as a select's choices; the kit's text field takes the
  look `typed: hidden`. Guards, each on the server with a test: every
  Users question answers no rows to a non-admin; add, new password, a
  role change (not one's own), deactivate (not oneself), tokens: an
  admin's alone; grant, take away, share, stop sharing: an admin or the
  project's owner (`access.allowed` over the reader's id), nobody who must
  sign in first. Passwords are hashed where they were (`access.add_user`,
  `access.set_password`). Looks that changed: lists became tables and a
  row's buttons pick a row, then act; the add-user and new-password
  dialogs became cards shown while their form is open; one notice a page
  says what was done; Access's address key is `acc_project`. Held in
  place: the package's test.sh, describe 0 faults (Myna now 7 flows), the
  kit's tests, Myna's library tests and the six pages' generated, custom
  and carried tests, Build run again writes what R holds, finchdash's
  tests, the six walks, a scratch Myna's 13 pages (4 faults as before)
  and 7 flows on four displays (every step held), the kit sample (52/52)
  and finchdash (24 as before, 72 of 72). Found: the page keeps its
  done-words across a sign-out and sign-in in one tab; in a page's `url`
  keys a module imported under another name is named by its file's name
  (Crow; not touched). R before: `backup/before_workbench2_20261120` (the
  three hand pages are there).
- **2026-11-20, 04:15 to 04:45: the designer's rest, and Simulation's
  first half (merged, uncommitted).** Step 7: the helper's work is as the
  State row says. It proved the timer walk's chance failure first: a
  redraw landing between a press of a field and the typing left the
  focus on the page's body, so what was typed went nowhere; `keep_typed`
  in page.js wraps every drawing (the focus, the words and the caret go
  to the new element of the same `data-k`; the words are committed once);
  the timer walk then held 5 of 5 beside other heavy runs. Also: Run of
  an app whose main.co is by hand uses the port it names (`hand_port`); a
  password's sample is shown as dots. Step 6: the Simulation helper did
  not make the switch. Merged of it: `finchdash/custom/simulation.co`
  (about 1700 lines, one behaviour test), the 30 flows in
  `design/drafts/simulation/flows/` (a folder Build does not read),
  candles in a show's `chart:` with overlays from an output's rows
  (`kit.charts.drawn_over`), an action handed its own flow's answer,
  `fills` of the row picked. Both were rebased by their helpers; the
  second went onto the first three ways with no conflict. Held in place:
  the package's test.sh, describe 0 faults over the four designs, the
  kit's tests (charts now 5), finchdash's generated, custom and hand page
  tests (custom/simulation 1, app/simulation 2), Build run again writes
  what R holds, Myna's tests, all ten walks, the kit sample (52/52),
  finchdash (24 faults as before, 72 of 72), Myna (4 as before, 7 flows).
  Seen by hand on 3990: the Design page, the New project screen (as
  screen 1; no project made), the kit sample run from it and its Things
  page on Web, Phone, VR and AR, Check: held on four displays in 6.3 s.
  The helper said plainly what it broke: it used ports 3956 and 3953 for
  a while, copied finchdash's data into a run copy once (removed), and a
  Check or Run pressed in the Studio runs outside the turn-keeper. R
  before: `backup/before_designer_20261120` (the wireframe's three files
  are there), `backup/before_simulation_20261120`. Started after it: a
  helper on Simulation's five forms and the switch, and one on step 9
  (Scanner, Execution and Reports held on made-up rows, the players
  signing in, each app's test.sh playing its flows).
- **2026-11-20, 05:32 to 05:54: the workbench's Projects and Query
  (merged, uncommitted).** Step 11, eight of 13. `myna/custom/project.co`
  and `query.co`, the flows `keep-the-projects` and `ask-a-query`, Build's
  `generated/projects.co` and `query.co`, the carried tests. The package
  gained: a `go` to another server (`at:`), a top-bar press shown under
  `while:`, a question by custom code or a table reading an output a
  custom action of its own flow gives, choices written for tabs. Guards,
  each on the server with a test: Projects: opening needs a grant on the
  project; closing and compiling an editor's; making one a sign-in, on
  the workspace's own server, and gives its owner's grant; forgetting,
  joining and leaving a workspace are an admin's. Query: asking and
  opening need a grant to read (new: the hand page asked without one);
  saving, removing, pinning and making a notebook an editor's. Looks that
  changed: a row's Open and x became pick a row, then act; the new
  project dialog is a card; Query's verb is tabs, a problem is the
  page's notice, its bars are the kit's chart, Open fills the form and
  does not run it, its answer table is not sorted by a press. Models was
  left by hand. Held in place: the package's test.sh, describe 0 faults
  (Myna 9 flows), 32 test files of the kit and Myna, Build run again
  writes what R holds, the ten walks, Myna's 9 flows on four displays
  (every step held) and the kit sample (52/52). Myna's conform has 6
  faults where it had 4: the 2 new are Query's `qry-op` in VR and AR,
  where a select is named by its binding (`eq generated·query·qry_op`),
  not its label: the drawn page's fault, not this page's; given to the
  step 9 helper. R before: `backup/before_workbench3_20261120` (the two
  hand pages are there).
- **2026-11-20, 06:02 to 06:45: data in the designer (merged,
  uncommitted).** Step 10, as the State row says. The real import was not
  run: nothing connected to Postgres or ClickHouse or called port 8000;
  the programs Build writes ran only over SQLite files made in scratch
  folders (the kit sample's stock, and finchdash's
  `tests/import_fake.sh`, which holds that only accounts 1, 16 and 17 and
  their orders, fills, positions and budgets are copied, that no
  `config_json` is, each table's columns, and the run's record). Checked
  before the merge: sources read only by the checker (`sources.co`) and
  again at run time (`imports.co`: one statement, SELECT or WITH, no
  INTO); all 15 of finchdash's imports `schedule: by-hand`; the two
  addresses only in environment variables that nothing sets but the fake
  test, to its own files. Where the definition differs from the hand
  job, by the helper's list: PAPER is a literal in the SQL; the bars' and
  quotes' days are the newest N of the copied universe; one connection an
  import; each run kept in `_schedule_runs`; kinds checked before a row
  is written; the data folder is an argument or app.yaml's, not
  `FINCHDASH_DATA`. Held in place: the package's test.sh (sources 4,
  imports 4 more), 41 test files, the 17 import programs type-checked,
  the fake-source test, Build run again writes what R holds (generated,
  scheduled and imports) for the four apps, all eleven walks (a new one
  makes a table, its source, its import and its samples in the Data page
  by controls alone and holds the files byte for byte), the kit sample
  (52/52), finchdash (24 faults as before, 72 of 72), Myna (6 as before,
  9 flows). R before: `backup/before_data_20261120`.
- **2026-11-20, 06:36 to 07:04: the workbench's Runs (merged,
  uncommitted).** Step 11, nine of 13. `myna/custom/runs.co`, the flow
  `read-a-run` (about 28 questions by custom code), Build's
  `generated/runs.co`, the carried tests; Compare split out as
  `myna/myna/compare.co` with its own design page. The package gained: a
  flow takes a name of its page's address (`takes: {address: run}`, the
  route `/runs/:run`; a `go` to the page puts the name into the path),
  two actions giving one output make one variable, a refused custom
  action's notice is quoted, tabs' choices from an output. The helper
  rebased twice (onto Projects and Query, then onto data in the
  designer). Guard: saving a run's description needs an editor's grant,
  in `custom/runs.co` handed the reader's role and id, with a test of
  each refusal. Looks that changed: kit tabs; the x axis a select; the
  metrics drawn by the kit's chart (no x labels); datasets, models and
  files as tables; files and their preview stacked; the status stat has
  no tone; the description one line. Experiments and Dashboards were
  left by hand, with what each needs. Held in place: the package's
  test.sh, describe 0 faults (Myna 10 flows), 33 test files, Build run
  again writes what R holds, the eleven walks, Myna's 10 flows on four
  displays (every step held), the kit sample (52/52). Myna's conform: 14
  pages, 6 faults, the known ones (Runs not reached with no run in the
  scratch workspace, Query's `qry-op` in VR and AR). Found by the
  helper: a group hidden under a condition is written as an empty stack
  and still takes its gap; a tab switch takes 2 to 4 s on a page of 28
  fresh questions; `tabs` is a builtin missing from `reserved.txt`. R
  before: `backup/before_workbench4_20261120` (the hand page is there).
- **2026-11-20, 08:40 to 09:13: the design package's leftovers (merged,
  uncommitted).** Step 6's "Left" lists and the faults found in the
  night, by a helper ("gaps") whose every check was run. In the package:
  every notice Build writes is quoted (a label with an apostrophe broke
  the page); a part hidden under a condition is `hidden_part[]` (class
  `kit-gone`, no gap left); done-words are the reader's they were said to
  (`done_for`, `done_reader`); who may: a timer's runs are held for a
  reader who may not run its flow, a combine's derive answers the
  refusal, a dialog's or drawer's buttons that write nothing are refused
  at their handler, a schedule that says `may-run` is a fault; a
  column's and a stat's `format:` (money, count, whole, percent, date,
  time, datetime); a stat's `tone:` (by its sign, by a column, above a
  number); an element's `tip:`; Build's tests play the flows a flow
  starts `after:` first; `myna.json` written key by key as Myna writes it,
  a rebuild keeping every setting Myna saved (a rebuild of an unchanged
  design changes no byte); `reserved.txt` 284 to 338 names (`tabs` among
  them, found by probing). The kit: `cells.formatted`, `sign_tone`,
  `above_tone`, `tone_named`; `.kit-gone[hidden]`. Put back where the
  hand pages had them: finchdash's Jobs' Running and Failed toned, its
  Budgets' 31 tips, Myna's Runs' status toned. Myna's Users: the Add
  form's role is member again after each add, with a test. Every built
  page of the kit sample, finchdash, Myna and the samples app rebuilt.
  Not built, said by the helper with what each takes: a question over an
  earlier output (about the size of combine); a timer's runs kept, and a
  one-second timer re-rendering every session (needs Crow: a page's own
  `refresh`); an action's output across pages (a notebook's kept table
  asked by the taking page). Left of "`myna.json` owned by Build": the
  tiles and schedules Myna saves into it are still written again from
  app.yaml. Held in place: the package's test.sh, describe 0 faults, 45
  test files (the kit's cells too), the 17 import programs and the
  fake-source test, Build run again writes what R holds, the eleven
  walks, the kit sample (52/52), finchdash (24 faults as before, 72 of
  72), Myna (6 as before, 10 flows). R before:
  `backup/before_gaps_20261120`.
- **2026-11-20, 09:35 to 10:12: the workbench's Compare and Models, and
  two chart kinds (merged, uncommitted).** `myna/custom/models.co` and
  `compare.co`, the flows `keep-the-models`, `read-a-model` and
  `compare-runs`, Build's `generated/models.co`, `model.co` and
  `compare.co`, the carried tests; the Model page at
  `/models/:model_name`, Compare at `/compare/:runs`. The chart gained
  the kinds `lines` (several lines on one chart) and `points` (a scatter
  of one value against another): in the package (`xy_faults`), the kit
  (`charts.co`, `chart.yaml`), Kite's page program and Kite's wall
  (`Cell` gained `xs`, `names`, `counts`; a ribbon or blocks a line);
  radio choices from an output. Guards: Models' seven writes (register,
  save the description, delete the model, move the stage, add and drop
  an alias, delete a version) need an editor's grant, each refusal
  tested. Looks that changed: the stage buttons are a radio and a "Stage
  now" stat; alias chips are a table; Compare's run links are a "Runs
  compared" table with Open run. Fault left: the stage radio keeps the
  reader's choice after a refusal until the page is loaded again.
  Experiments was left by hand (its needs are in the State row). Rebuilt
  in place: the chart program (`lory/examples/page-charts`) and the drawn
  page (`lory/examples/drawn`). Not rebuilt: Myna's room
  (`myna/drawn/room_web`): its source `room.co` follows `wall.Cell` and
  its tests pass, but the build that is served is the old one, so the
  room shows no `lines` or `points` chart until it is rebuilt (twice the
  size with today's crow: waits for a worn check). Held in place: both
  builds, Kite's wall (10), drawn's tests (12, 8, 5), the room's (4), the
  package's test.sh, describe 0 faults (Myna 13 flows), 49 test files,
  Build run again writes what R holds, Myna's 13 flows on four displays,
  the kit sample (52/52), finchdash (72 of 72). conform counts 2 more
  everywhere it reads Myna's design: Compare's and Model's routes name no
  `from` (they are reached by a pick and a press). Ten walks pass; the
  timer walk failed twice running, on a select's choice not taking
  ("step.verb shows 'Wait', not 'See change'"): the designer's fault,
  not this merge's; a helper ("choices") is proving and fixing it. R
  before: `backup/before_workbench5_20261120` (the two hand pages, the
  two builds).
- **2026-11-20, 10:15 to 10:56: the workbench's Dashboards, and tiles
  (merged, uncommitted).** `myna/custom/dashboards.co`, the flows
  `keep-the-dashboards` and `open-a-dashboard` (`starts: opening`),
  Build's `generated/dashboards.co` served at `/dashboards`, the hand
  page's three tests carried to `tests/pages/dashboards.co` with a
  fourth for the refusals; the hand page is gone from `myna/myna/`. New
  forms: **tiles of an output** (a grid of cards, each a title and a
  figure, bars, rows or a table; the kit's `manifests/tiles.yaml` and
  tile views; the package's `tiled` on a show, `TileConf`, the checker
  `tiles_faults`; a headset draws Lory's grid) and a text field's
  **several lines** (`typed: lines`). Guards: the nine writes (make and
  remove a dashboard, add, move and remove a tile, the interval, saved
  parameters, run) need an editor's grant in `custom/dashboards.co`,
  each refusal tested; "Refresh now" is anyone's. Looks that changed:
  the dashboards are tabs, not links; the five interval buttons are a
  select; New dashboard is a card, not a dialog; a tile's Earlier, Later
  and Remove are pick a tile, then act; the success notices are fixed
  words; the last run's status chip is a line of text; a table tile's
  cells are text. Left: an app's `myna.json` written by Build from
  app.yaml still writes over the tiles and intervals this page saves
  into it; the tiles in a headset were held by conform and play but not
  pictured or walked by hand; the role walks were on Web only. Code was
  left by hand (its needs are in the State row). Held in place: the
  package's test.sh, describe 0 faults (Myna 15 flows), 45 test files,
  Build run again writes what R holds, all eleven walks, Myna's 15 flows
  on four displays and its 15 pages (8 faults with no run made: Runs'
  reach 4, Query in VR and AR 2, the two routes 2: all known), the kit
  sample (52/52). R before: `backup/before_workbench6_20261120`.
- **2026-11-20, 10:58 to 12:26: five forms from the Simulation work, the
  designer's select fault, a narrow window (merged, uncommitted).**
  The forms, in the package, the kit and the drawn page, each with its
  checker's faults and README words ("Lists, a button's words, a
  slider's ends, the frame's links"): **a list of an output's entries**
  (`{ element: LIST, reads: OUTPUT, column: COLUMN, empty: WORDS }`); **an
  entry pressed** (`{ press: LIST }`, its words handed to the action with
  `with: [LIST]`; the kit's `pressed_entries`, Lory's list entry in a
  headset); **a button's words** read from an output of one row; **a
  slider's ends** (`ends: { reads, from, to }`); **the frame's links**
  pressed from a page Build writes. With them: a page's own file may name
  `seeds:` (custom code that writes the data its tests read) and a flow's
  test first runs the flows it starts `after:`. Two generated lines
  changed (`finchdash/generated/jobs_finch.co` 144,
  `myna/generated/settings.co` 59: the whole-number fill). Simulation
  itself is NOT switched: it is still `app/simulation.co` by hand; the
  switch waits on its 29 generated tests all passing, the headset
  scrubber and its looks.
  **The designer lost a choice typed into a select** (the timer walk's
  failure about 1 run in 3 under load): proved by watched runs, the
  answer to `/flow/runs` arriving drew the page again (`read_runs` calls
  `draw()`), the select in hand was replaced and the keys went to the
  body; a person lost the choice the same way. Fixed in
  `lory/studio/web/page.js` (the words typed toward a choice are kept
  and handed to the new select of the same key, with the focus), held by
  a new part of `tests/designer_typing_walk.py` that draws the page
  before every key; twenty timer walks of twenty, twice. Left: a list
  the drawing shut stays shut (the browser opens one only from a press).
  **A desktop window under 600 px wide** gave the sidebar's bar the whole
  width and the page none (the frame stayed a two-column grid while the
  sidebar went to a wrapping row; a phone, which has its own layout, was
  not touched by it; in the stylesheet since before 2026-11-20): fixed
  in `myna/myna/css/app.css` (the frame one column there), measured in a
  browser: the wide page as before (236 + 748), the phone as before, a
  narrow window the bar then the page at 540 of 540.
  Held in place, one round over all three: the drawn page rebuilt,
  drawn's tests (13, 8, 5), Kite's wall (10), the room's (4), the
  package's test.sh, describe 0 faults (finchdash 50 flows, Myna 15, the
  kit sample 13, the samples 4), 60 test files, the 17 import programs
  and the fake-source test, Build run again writes what R holds, all
  eleven walks, Myna's 15 flows on four displays (8 faults, all known),
  the kit sample (52/52, 2 known), finchdash (72 of 72, 26 known). R
  before: `backup/before_simforms_20261120`, `before_choices_20261120`,
  `before_narrow_20261120`.
- **2026-11-20, 12:29 to 13:43: the kit's leftovers and the one reader
  (merged, uncommitted).** In the package: Build fills **a toolbar's
  buttons** (a button whose `group:` is the toolbar's id; the checker:
  "X is in the toolbar T, and is a K: a toolbar holds buttons", "the
  toolbar T holds no button"), a dialog's or drawer's **line of words**
  (`says:`), **a pagination's pages** and the choices of select, tabs
  and radio; Build needs no kit where every page is by hand; and **a
  flow's test compares an output whole** (`design.whole[...]`: the frame
  saved to a csv and read back) where it compared the frame's printed
  form, which cut cells and rows, so `changes` and `stays` are exact:
  the generated pages of finchdash (Budgets, Jobs, Telemetry), the kit
  sample and the two sample apps were rebuilt for those lines (Myna's 13
  did not change). **One reader for the tests:** `myna/myna/design.co`
  reads YAML through the package's `design.yaml` (13 blocks). The kit
  sample's **Parts page is written by Build** (flows `parts-tools`,
  `parts-chart`, `parts-inputs`; `hand/parts.co` gone): the sample plays
  15 flows on four displays. **A monospace face in VR and AR**
  (`lory/packages/lory/main.co`, `gui.co`, drawn's `drawing.co`). The
  designer: 44 px targets at a phone's width, a button placed in a
  toolbar, `says` round trip. Not built, with reasons: the shell as a
  manifest; `spec.js` folded into the one reader (see rows 3 and 4).
  Also done in place: `designer-trial/app` rebuilt by Build (its page is
  the package's golden page again) and given its `crow_modules/design`
  link, which Myna's reader now needs. The helper's report said the
  sample app's page test fails in R: it does not (5 of 5 in a copy with
  R's sample rows, before and after; its own copy had no rows).
  A second half to the narrow-window fix: under 600 px the top bar's
  tools wrap under its name (a row is written `nowrap` on the element,
  so the stylesheet's plain rule never applied; Account was cut off at
  375 px in a desktop window: 424 px of page in 375, now 375). The phone
  and the wide page measured unchanged.
  Held in place: both web builds rebuilt, Lory's tests for what changed
  (main 5, gui 37, forms 32, editors 7, display 26), drawn's (14, 8, 5),
  Kite's wall (10), the room's (4), the package's test.sh, describe 0
  faults (the kit sample 15 flows), 72 test files (the kit sample's five
  built pages and the two sample apps' pages among them, new to the
  round), the import programs and the fake-source test, Build run again
  writes what R holds for all five apps, all eleven walks, Myna (15
  flows, 8 known faults), the kit sample (15 flows, 2 known), finchdash
  (18 flows, 26 known). R before: `backup/before_kit_20261120`,
  `before_narrow2_20261120`.
- **2026-11-20, 14:07 to 15:33: the package's second leftovers, the
  Experiments page, the designer's controls for every form (merged,
  uncommitted).** Three helpers' work, the last two laid over the first
  in a staging copy and tested there before they went in (the package's
  test.sh inside the copy; Build over its five apps: no difference).
  **The package:** Build keeps what a reader saved into `myna.json` (it
  writes `generated/myna_designed.json`, the manifest as `app.yaml`
  alone says it, and takes the manifest's value wherever it differs from
  that; a page taken out of the design takes its dashboard, tiles,
  interval and parameters with it and nothing else; every key stays in
  `myna.json`, so no reader of it changed); **a question over an earlier
  output** (`query: { output: X, rows, by, columns, conds, order, limit
  }`: written as one more derive; not handed across pages, refused with
  words); **a notebook's `gives`**, asked again by a flow of another
  page. The kit sample shows both (tally-by-day on Counts,
  heavy-on-things on Things: 17 flows). finchdash's `test.sh` manifest
  check had failed in R since step 10 (Build into an empty folder had no
  `queries/`): it is two `cmp`s now and passes.
  **Experiments** is written by Build: `myna/custom/experiments.co`, one
  flow (`keep-the-experiments`), `generated/experiments.co`, five
  carried tests; `myna/myna/experiments.co` is cut from 1053 lines to a
  108-line library the other pages call. Forms added: **several rows
  picked** (`{ rows: TABLE }`), **heads that sort** (`sort: true`),
  **columns that are the data's** (`more: true` on a custom question),
  **a group drawn as a layer** (`layer: dialog|drawer`, `in: GROUP`:
  the trace drawer, the New and Rename dialogs), **spans** (the kit's
  waterfall component, drawn by Lory in a headset), a go that hands a
  table's pick. Guards: the six writes (delete and restore runs, create,
  rename and delete an experiment, feedback) need an editor's grant in
  the custom code, each refusal tested. Looks that changed: the list of
  experiments is a table; Restore and the pick are pick a row, then act;
  a run's name is no longer a link (Open run); the tabs are one tabs
  element; the axis is a radio; the Escape shortcuts are gone. Two layer
  forms now stand side by side (a step's `dialog:` or `drawer:` that
  asks and has buttons; a group's `layer:` that holds elements of the
  page): kept both, to be folded into one later.
  **The designer:** controls for every form the package had at 12:30
  (see row 7), three new walks (`designer_forms_walk.py`: every flow of
  the four apps opened, its fields set to their own values, saved, all
  176 files byte for byte; `designer_rebuild_walk.py`: four of Myna's
  flows made from controls alone, Build's three pages byte for byte
  Myna's; `designer_tables_walk.py`: the Data page). Its `beyond` is a
  short guard now; I added clauses for the forms that came after its
  base. Both walks take `--kept` (flows read-only for now), which I
  added: the rebuild walk had exited 1 with every line passing, on the
  Experiments flow being read-only. In the merge the Studio's reader
  had lost "an element has no id": put back.
  Merging three helpers' edits of `design.co`: one textual conflict, and
  three constructor calls one field short (two helpers had each added a
  field to `Ask`), found by counting every constructor's arguments
  against its struct (384 calls).
  Held in place: both web builds, Lory's and drawn's tests (drawing 15),
  the package's test.sh, describe 0 faults (Myna 16 flows, the kit
  sample 17), 75 test files, Build run again writes what R holds for
  five apps (the designed manifests too), fourteen walks, Myna (16 flows
  on four displays; 6 faults: Runs' reach 4, Query in VR and AR 2), the
  kit sample (17 flows; the app is its design), finchdash (18 flows; 24
  faults, Reports on empty data). The two "design itself" faults (the
  compare and model routes naming no `from`) are no longer said: for a
  definition the Studio's reader leaves that to the package, which
  checks that a flow takes the name and a go hands it. R before:
  `backup/before_leftovers2_20261120`, `before_wave1_20261120`.
- **2026-11-20, 16:47 to 17:50: the Code page, the last of the 13
  (merged, uncommitted), and two generic fixes.** `myna/custom/code.co`
  (about 1050 lines), one flow (`keep-the-code`),
  `generated/code.co`, twelve carried tests; `myna/myna/code.co` (1831
  lines) is gone from the app. The page moved whole. Forms added: **a
  name of the address that holds a value** (`{ address: X, holds:
  text|list }`: the open files, kept in the address as one text); **a
  code editor** (the kit's `code-editor`: Lory's editor program, its
  keys pressing the page's Save, Run and Run-all buttons); **code
  cells** (`cells:` on a show; the kit's `code-cells`: a cell a card
  picked by its heading, one row of buttons acting on the cell picked);
  a text's look **`listing`** (numbered lines, Crow coloured). Guards:
  all 21 writes (create, save, delete, move, run, schedule, restore, Git)
  need an editor's grant in the custom code, each refusal tested; a
  viewer was seen refused on the server on Web, a phone and in a
  headset. Looks that changed: cells are cards picked by their heading;
  New notebook and New file are dialogs, Git and History drawers, a
  run's output a dialog; one notice where there were many; Restore and
  Delete ask first; in a headset the editor is Lory's text field with
  Save, Run and Run all. Left: see row 11.
  With it, from the Simulation work: **a slider's value is held while it
  is slid** in a headset (drawn's `main.co` and `drawing.co`: the thumb
  jumped back and repeated its steps, because the tree is drawn again
  only when it changes), and Build's tests read what a step watches
  through `watched_of` (a slider with `ends:` and no `reads` had made a
  line that does not parse).
  Laid over R in a staging copy and tested there first (the package's
  test.sh, library 80 blocks; Build over five apps: no difference;
  every constructor's arguments counted, 394 calls). Held in place: both
  web builds, Lory's and drawn's tests, the package's test.sh, describe
  0 faults (Myna 17 flows), 78 test files, Build run again writes what
  R holds for five apps, fourteen walks (the forms and rebuild walks
  with keep-the-code among the flows read-only for now), Myna (17 flows
  on four displays; 6 known faults; the Code page is its design on all
  four), the kit sample (17 flows; the app is its design), finchdash
  (18 flows; 24 known). R before: `backup/before_wave2_20261120`.
- **2026-11-20, 18:21 to 18:50: the designer's controls for every form
  (merged, uncommitted).** Five files of `lory/studio`: `web/flow.js`
  (controls for the forms that came after its first round: a take of
  several rows, a table's heads that sort, a custom question's columns
  that are the data's, a spans component, a notebook action's `gives`
  with its reach and columns, a question over an earlier output beside
  the combine, an address name that holds text or a list, the code
  editor as an input with the buttons its keys press, code cells with
  the page's elements drawn in their cards; an action may fill an
  address name), `web/page.js` (a group drawn in the page, as a dialog
  or as a drawer, and a group in a layer group), `web/flow.css` (one
  rule: at 760 px and under every control of the Design page is at least
  44 px each way, a tick by its label), the README, and
  `tests/designer_acts_walk.py` (the kit sample's tally-by-day,
  heavy-on-things and weigh-things' `gives` made from controls, where
  they were put back by file). Faults its own walks found and it fixed:
  a table over a combined question offered only some of its columns;
  what an action empties lost a picked table and was re-ordered; the
  Button card of a pressed list rewrote the list as a button (the page
  file changed on Save); a question over an output lost its columns
  when its rows were switched from Sum to Count and back. Held in place:
  the fourteen walks with no `--kept` (the forms walk: none of the 88
  flows of 4 apps opens read-only; the rebuild walk: flows read only,
  none; the acts walk: both of the sample's pages byte for byte). The
  helper's own, on the same files: twenty timer walks of twenty, a walk
  by hand of 40 steps on Web and at a phone's width, Build over five
  apps writing what R holds. R before:
  `backup/before_designer3_20261120`.
- **2026-11-20, 19:06 to 20:04: the phone rules and the frame into the
  kit; three faults (merged, uncommitted).** Step 3's criterion, as far
  as Myna goes. **Myna's stylesheet has no `@media` block** (359 lines
  to 160): the frame's blocks (the tokens on a phone, the frame under
  600 px, the mobile surface, the narrow desktop window) moved with the
  frame into `lory/packages/kit/css/kit.css`; `.about`, the bars, `.tree`,
  the runs' and experiments' grids were proved dead (no page, built or
  by hand, gives the class; none found in the live pages) and deleted;
  Query's field widths became a look of the kit's text field (`wide:
  phone`), written by Build. **The frame is the kit's**:
  `lory/packages/kit/framing.co` (the sidebar and its links, the top
  bar, the phone's Menu, the app bar, the screen, the sign-in page; and
  the frame of an app that stands alone), used by
  `myna/myna/workbench.co`, which keeps its own facts and handlers, and
  by the frame Build writes for `new.co --host none`. A move, not a
  redesign: the body markup of Jobs is identical before and after,
  Query's differs by the new class alone. **A row pressed that lets
  another table's pick go** (`{ row: exp-list, lets-go: [exp-runs] }`:
  the reader, three checker faults, Build, describe, README, a test;
  `Take` has five fields): on Experiments the runs picked are let go
  when another experiment is picked. **A span's Attributes line** wraps
  in its drawer (the kit's drawer blocks). **A listing's numbers** stand
  the kit's gap from its text on every display (in a headset they
  touched the code). The sort heads first reported as 41 dp tall in a
  headset measured 49; what is under 48 dp is every drawn table's row
  (see row 3). Laid over R in a staging copy and tested there first.
  My own measure of the frame after the move, in a browser on a copy
  served from R: a wide window (sidebar 236, page 748, the tools on the
  top bar's row), a phone with its Menu shut and open, and a desktop
  window 375 wide are number for number what they were before; at 580
  wide the tools stand on a line under the name (the wrap rule of
  12:33, not the move). Held in place: both web builds, Lory's and
  drawn's tests (drawing 17), the kit's (framing 2, parts 9), the
  package's test.sh (library 82), describe 0 faults, 79 test files,
  Build run again writes what R holds for five apps, fourteen walks
  (keep-the-experiments read-only for now: `lets-go` has no control in
  the designer yet), Myna (17 flows; 6 known faults), the kit sample (17
  flows; the app is its design), finchdash (18 flows; 24 known). R
  before: `backup/before_wave3_20261120`.
- **2026-11-20, 21:05 to 22:45: step 9, the flows held in the apps' own
  `test.sh` (merged, uncommitted).** 30 files. Both scripts' browser
  blocks (see row 9); `lory/studio/conform.py` (a page reached by a pick
  and a press, in an HTML table, a table the kit draws and a hand-drawn
  one; `--readers`, `--as`), `play.py` (`--readers`: a flow that says
  `reader: admin|member` is played signed in as a made-up reader),
  `web/spec.js` (`reach`, checked); the package's `reader` on a flow
  (Flow has 16 fields); drawn's `tree.co` (a select inside a label is
  named by the label: Query's two VR and AR faults are gone); Myna:
  `reach:` on runs, compare and model in app.yaml, five reader flows
  (change-a-users-role, grant-and-share, make-and-take-back-a-token,
  refuse-a-member-grants, refuse-a-member-users), the two seed programs;
  finchdash: the accounts and fills samples put right (Reports' 24
  "no paper fills" faults are gone), `/finch/candles` answering 400
  without a span or a day, `tests/play_rows.co`. In the merge the
  Studio's reader had again lost "an element has no id": put back.
  Read for safety before it went in: the copies are made without
  `myna_data` and without finchdash's `data/`, served on a free port,
  stopped by their own pid, and only their own temporary folder is
  removed; the seed programs refuse a workspace that is not scratch or
  that has users or rows.
  **A change of the machine in the middle of the round, not this
  work's:** at 21:09 Homebrew installed ffmpeg, yt-dlp and deno, and
  with them python@3.15, which became `python3` on PATH (the system's is
  3.9.6). Under 3.15 thirteen of the fourteen designer walks failed
  ("the helper did not answer on port N": the Studio's helper comes up
  later than the walk waits, and is then left running; the thirteen
  left were stopped by pid). Every check script of the session is
  pinned to `/usr/bin/python3` since; a helper is making the Studio and
  its walks sound under 3.15.
  Held in place: the drawn page rebuilt, Lory's and drawn's tests, the
  package's test.sh (library 83), describe 0 faults (Myna 22 flows), 80
  test files, Build run again writes what R holds for five apps; Myna
  on its seed: the app is its design (15 pages, four displays), 17
  flows signed out and 5 as the made-up readers, Users and Access as the
  admin, no password in any log; the kit sample: 17 flows, the app is
  its design; finchdash on its seed: the app is its design (7 pages),
  50 flows and 2 journeys played, failing only in Simulation's (42
  plays) and, after midnight in New York, in reach-reports and the
  journey replay-a-day (8 plays: the date, see row 9; the flow changed
  to wait for the range, and played again: it, filter-by-day and the
  journey hold on four displays); the fourteen walks, run again under Python
  3.9.6: all pass (93 flows of 4 apps, keep-the-experiments alone
  read-only for now). R before: `backup/before_wave4_20261120`,
  `before_reachfix_20261120`.
- **2026-11-20, 23:09 to 2026-11-21, 00:20: the designer's third round
  and the checker's reader (merged, uncommitted).** 13 files.
  `lory/studio/web/flow.js`: "Lets go" on a row's Input card (a tick per
  other table whose pick is let go: Myna's keep-the-experiments opens
  for editing again), "Played as" (signed out, a made-up admin, a
  made-up member: before, editing such a flow dropped its `reader:`
  line), a flow kept by hand where describe gives a key the page does
  not know (Save had thrown on one). `web/page.js`: how a page is
  reached (its own address, a link in an element of another page, rows
  picked and a button pressed). `web/spec.js`: a page and app.yaml are
  written over the text they were read from, only the changed entries
  written new (before, both were written whole, losing quotes, comments
  and blank lines: Myna's `pages/code.yaml` had a label quoted another
  way). `conform.py` reads a new-form definition through the package's
  `describe.co` (`--tools`, `--crow`); `flowtools.py` passes them. The
  package: describe gives a flow's `reader`, a page's `nav`, `from`,
  `reach`, `on` and tabs, an element's `on`, `place`, `caption`, `order`
  and tab, the app's type, host and shell (no struct changed; 84
  blocks). The walks under a new Python: `helper_up` waits 90 s (it was
  20 to 30), and a helper that does not answer is stopped by its process
  group before the walk fails (before, `start_helper` raised without
  handing the process back, so nothing stopped it); the cause of the
  slow start under 3.15 was not reproduced by the helper (the Studio
  answered in a second under both Pythons there). A fifteenth walk,
  `tests/designer_myna_walk.py` (the five new controls used on a copy of
  Myna, each change held to the file line by line, on Web and at a
  phone's width). Not done: see row 4.
  Laid over R in a staging copy and tested there first. Held in place:
  the package's test.sh (library 84), describe 0 faults, Build run
  again writes what R holds for five apps, fifteen walks with no flow
  excused (none of the 93 flows of 4 apps opens read-only), and, with
  the checker now reading through describe: Myna on its seed, the app
  is its design on 15 pages and four displays, 17 flows signed out and
  5 as the made-up readers, Users and Access as the admin; the kit
  sample, 17 flows, the app is its design; finchdash on its seed, the
  app is its design on 7 pages, 50 flows and 2 journeys played, the 42
  failing plays all Simulation's (the page by hand). R before:
  `backup/before_wave5_20261120`.
- **2026-11-21, 01:26 to 03:12: the Simulation switch, and the Studio
  reading through the package (merged, uncommitted).** Two merges, each
  laid over R in a staging copy and tested there first (the package's
  test.sh, Build over the five apps, and for the second describe over
  the five designs alone and beside each other), then one round in place.
  *The switch* (53 files, a helper's third part; R before:
  `backup/before_wave6_20261120`, where `finchdash/app/simulation.co`
  and `design/drafts/simulation/` were moved). finchdash's Simulation is
  the page Build writes: `generated/simulation.co` from
  `design/pages/simulation.yaml` (79 elements, 7 groups) over
  `custom/simulation.co`, 33 flows (new: pin-a-row, skip-a-row,
  replay-a-past-session), `main.co` using it. The forms it needed, each
  a look its kit manifest declares (`built: true`: Build writes it
  itself), with its faults, tests and README words: a list `lays: row`
  (`views.row_entries`, `pressed_row`); a button's `weight` (primary,
  secondary, success, danger) and `width` (fit, half, third, whole); a
  group `lays: grid` with `columns` 2 to 4, one column on a phone, and
  `buttons: end`; a button that `stands: in-rows` (the table's
  `actions` and `confirm`, a handler that picks the row and presses;
  play.py and conform.py know it); a table's `rows: N`, a cap on its
  height (the page went from 3,673 px to 3,230 by it); a text's `tone`;
  a chart's `title: COLUMN | none`; an action's `done: { column }`,
  said by the page's notice. The designer has no control for these yet:
  a guard in `flow.js` keeps 27 of Simulation's flows read-only there.
  Measured by the helper against the hand page on the same rows: 3,230
  px against 3,375 with a session on; 2,336 against 1,123 before one
  (the hand page hid five sections until a session started: not back
  yet); Pin, Skip and Replay one press each on the web and a phone, two
  in a headset. Looked at by me in a copy of R on 3989: the page before
  a session and with one started, as pictured; the scanner's headings
  the same raw names the hand page had.
  *The Studio's reader* (10 files, the designer's fourth round; R
  before: `backup/before_wave7_20261120`). The package: `Said[file, at,
  says]` and `Among`, a section of checks before `app_faults` that are
  the twins of `spec.js`'s own (row 4 lists them), describe's
  `faults_at`, `describe.co DESIGN [KIT] [--among DESIGN...]` (the host
  and what `reach` and `from` name are checked among the designs given;
  alone, the host is not). The Studio: `/flow/describe` gives the other
  open designs; `flow.js` places each fault by `faults_at` and keeps
  `spec.js`'s check for an app in the older form and for text typed and
  not saved (rows marked so); `page.js` reads the host, the type and a
  page's route from describe; `conform.py` passes the other folders;
  `spec.js` lost two dead branches and three unused exports. On a copy
  of the kit sample with faults put in: 21 by `spec.js` alone before,
  24 through describe after (the 21, a flow's key, and two the package
  already said). The helper served its kit copy on port 3953 for three
  minutes before setting its ports (stopped by pid, nothing held there).
  *Merging the two:* three ways, clean as text; one disagreement in
  meaning found by reading both: the new twin of the unknown-key check
  did not know a group's `look`, which the switch added (one word in
  `said_keys` and in the README's list, put in before staging). 449
  constructor calls counted against their structs, none short (Group 6
  fields, Step 23). `spec.js`'s line "an element has no id", dropped by
  a hand merge for the third time, put back.
  Held in place (round of 01:40 to 03:07): Lory's builds and tests, the
  drawn page's web build rebuilt; the package's test.sh (library 88),
  describe 0 faults for the four designs (finchdash 53 flows and 2
  journeys); every test file of the kit, Myna, finchdash (Simulation's
  32 blocks; the three pages by hand run in place for the first time)
  and the sample apps; Build run again writes what R holds for five
  apps; fifteen walks (96 flows of four apps: only the 27 said to be
  read-only for now are); Myna on its seed: the app is its design on 15
  pages and four displays, 17 flows signed out and 5 as the made-up
  readers; the kit sample: 17 flows, the app is its design; finchdash:
  the app is its design on 7 pages, 53 flows and 2 journeys played, 18
  failing plays where there were 42 (chart-stands-out in VR and AR,
  hide-the-charts, narrow-the-charts, scrub-to-a-time, the journey
  trade-a-replay). The Studio on 3990 runs the merged code: four apps
  open, "no problems", 27 of finchdash's 53 flows read-only.
  *A fault in my own checking, found by the helper now on Simulation and
  confirmed:* my scratch script for finchdash in a browser set
  `FINCHDASH_DATA=test_data/data` and reused a copy whose `data/` folder
  held rows of an earlier scratch seed. `test.sh`'s own block unsets
  that variable: the seed, the server and the player use the copy's own
  `data/`. finch's store reads the variable or `data/`; the pages Build
  writes read `workspace.at`, always the app's own `data/`. So my runs
  played Budgets, Jobs and Telemetry on old rows, not on the seed (a
  fresh copy the same way shows "no paper accounts in the copy yet").
  The block itself, run as written (a script takes test.sh's lines from
  `conform=` to its end, nothing before them), gives the same result on
  R: 7 pages clean, the same 18 failing plays. The helpers were told;
  it is what is run from now on.
  Started on what is left: a helper on Simulation (the group shown
  `while:`, the four flows and the journey, the slider's hold in a
  headset, the looks not back, the dead `.simpage` rules) and the
  designer's fifth round (controls for Simulation's forms). The kit
  helper's last part (finchdash's three pages by hand onto the kit's
  views) was told to rebase.
- **2026-11-21, 04:13 to 05:21: finchdash's three pages by hand onto the
  kit (merged, uncommitted).** 14 files, the kit helper's fourth and last
  part, laid over R in a staging copy first (the package's test.sh,
  library 89; Build over five apps; describe 0 faults). R before:
  `backup/before_wave8_20261120`.
  `finchdash/app/reports.co`, `scanner.co`, `execution.co`: their own
  drawing helpers replaced by the kit's views (Reports' `_stats_card`,
  `_table_or_none`, `_day_trades_body`; Scanner's `_table`,
  `_state_chip`, `_positions`, `_orders_table`, `_open_orders`;
  Execution's four `_*_table`); Reports keeps `_tab_body` as the chooser
  of the tab shown, its panels the kit's `panel`; Scanner keeps
  `_pin_entry` and `_restrict_entry` as views of the page (a button
  with `click = handler[arg]` written in a `for` and handed to another
  module's view is read by Crow as a plain function: worked round, the
  compiler is frozen). `lory/packages/kit/views.co`: `rows_or`, `panel`,
  `stats_card`, `chip_while`, `wrapped_words`, `wrapped_block`;
  `kit.css`: one hunk, "the parts of a page by hand" (`kit-panel`,
  `kit-removable`, `kit-sticky`, `kit-close-fields`, `kit-side-by-side`,
  `kit-detail-beside`, `kit-phone-wraps`, `kit-keeps-columns`,
  `kit-two-phone`), which is where the three pages' six `@media` blocks
  went; `finchdash/css/app.css` keeps two, both the hand Simulation
  page's. `manifests/text.yaml`: `lays: wrapped` and `wrapped-block`,
  written by Build's `text_lines`; Myna's Code page says them for what
  was run and what it printed (`generated/code.co`, 12 lines), so the
  three rules of Myna's stylesheet for it are gone with the rules no
  page used (each deleted name counted 0 times in the live pages).
  `lory/packages/lory/gui.co`: `_table_row_h[p] = max[_row_h[],
  p.least]` for a table's rows and its header, with a test that a press
  picks the right row (Myna's Experiments table in a headset: 43.3 dp a
  row before, 49.3 after, VR and AR alike; outside a headset 30 px as
  before).
  The helper's rebase onto the night's two merges: a `diff3 -m` merge
  dropped some 78 of R's lines with no conflict said; the package's
  tests caught it, and the files were made again as its own changes
  applied to R's. Its measures, before and after on the same rows:
  finchdash by test.sh's own block 7 pages clean and the same 18
  failing plays; Myna and the kit sample the same; the three pages
  pictured side by side at a wide window, a phone, and desktop windows
  of 580 and 375 px (I looked at Execution and Scanner wide, the same,
  and at the calendar at 580). What changed for a reader is in row 3.
  Seen by it and not fixed: the checker's reach of Myna's Compare fails
  about once in six holds (the player waits for the address to equal
  the link's, and the page writes the comma as %2C).
  Held in place (round of 04:13 to 05:21, the designer's walks left out:
  nothing of the Studio moved): Lory's builds and tests (gui.co among
  them), the drawn page's web build rebuilt; the package's test.sh,
  describe 0 faults; every test file of the kit, Myna, finchdash (the
  three pages' own tests) and the samples; Build run again writes what
  R holds for five apps; Myna: the app is its design on 15 pages and
  four displays, 17 flows and 5 as the made-up readers; the kit sample:
  17 flows, the app is its design; finchdash by its own block: the app
  is its design on 7 pages, 53 flows and 2 journeys, the same 18
  failing plays, all Simulation's.
- **2026-11-21, 05:46 to 09:28: Simulation as good as the page it
  replaced, the designer holding every form, and finchdash's flows all
  holding (merged, uncommitted).** Three merges and two fixes of mine.
  *Simulation after the switch* (15 files, a helper; three-way onto the
  kit's merge of 04:13, laid over R in a staging copy first: the
  package's test.sh, library 91; Build over five apps; describe 0
  faults; R before: `backup/before_wave9_20261120`). The package: a
  page's group may say `while:` (the conditions a show's takes: Build
  writes a derive `<group>_showing` and draws nothing while it does not
  hold, with a test a page, `the_groups_are_drawn_only_while_they_hold`;
  the checker's faults for a kind it does not know, a layer, an output
  nothing gives) and, laid as a grid, `across: { reads: OUTPUT, column:
  COLUMN }` (its columns the whole number in that output's first row;
  Crow refuses `grid[..., columns = name]`, a grid's columns must be
  written as a number, so Build writes a grid for each count from 1 to
  4 and the view picks one: worked round, the compiler is frozen). Group
  has 8 fields. A list laid as a row that reads a show stands in its
  group's line of controls. finchdash: Simulation's five groups say
  `while: { rows: replay }` and its Charts `across` what Expand card's
  action answers; the made-up day has a thin premarket from 04:00,
  where a session's window begins (three flows had found no bar there);
  the journey trade-a-replay puts a symbol in focus before the jump to
  the next in the gate (the jump already focused it, so the press after
  it changed nothing); every `.simpage` rule of the stylesheet deleted.
  The player presses the drawn page's own control for an element a
  design leaves to the headset (`on: [vr, ar]`, which Build leaves out
  of the page): chart-stands-out presses the chart's Stand out and sees
  the chart on a panel of its own. Lory: `gui.danger`, a button filled
  in the theme's danger tone, drawn for the kit's `kit-danger`. The
  helper's measure in its sandbox, by test.sh's own block: 18 failing
  plays before, none after; the page before a session 1,123 px (2,336
  before). It handed back early twice, its checks unrun, and was sent
  on each time; it also found the fault in my finchdash check (the
  entry before this one).
  *The designer's fifth and sixth rounds* (8 and 4 files, studio alone;
  R before: `backup/before_wave10_20261120`, `before_wave11_20261120`).
  Controls for Simulation's look forms (an element's looks and a
  group's "Its look" read from the manifests through describe, a chart
  card's Title, a custom action's "once done" words or a column of its
  answer, the press card's note of a button that stands in a table's
  rows), then for the two forms above on the group's panel ("Shown
  while", "Columns from": what they read offered from what the page's
  flows give and take). The flow writer keeps a file's order of parts
  and writes a changed item over its own lines; three faults of Save
  fixed (row 7). The player compares a page's address with a link's
  unescaped (Myna's Compare writes its comma as %2C: the checker's
  reach of it had failed about once in six). The acts walk builds a
  page with every such form from controls alone, the Shelf
  (`tests/acts_shelf/`), and holds Build's page byte for byte. The
  fifth round merged three ways with the Simulation helper's two
  clauses in the flow view's guard, which the sixth took out.
  *Two faults found in place, fixed by me* (R before:
  `backup/before_sliderfix_20261121`). (1) The round after the first
  two merges failed three plays of 218, the scrubber in a headset
  (reset-session in VR and AR, scrub-to-a-time in AR). The slider's new
  hold let go "once the server's tree shows the value moved to", and
  after Home the tree, not yet told of the press before it, still
  showed the scrubber's first value, which is the value Home moves to:
  the slider was let go at once, drawn at the press's late answer, and
  the sixty steps went on from there (a failing play's record: 24300,
  14400, then 24301 to 24360). Alone the plays passed; in the script's
  order one in eighteen failed here, three of six in the round. The
  server answers every numbered send with its number, so the hold is
  now by that: the host page tells the program each send's number
  (`drawn.js`), and the program lets a moved slider go when the last
  send made since the move is answered, whatever value the answer
  shows, or after 120 frames where no number comes (`main.co`: `Slid`,
  `Seq`, `_sent`; the test holds a tree that shows the very value and
  answers no send, an earlier send's answer, its own, a later send made
  while held, and no number at all). On a copy: 72 plays of 72, the old
  build beside it failing. (2) Walking Simulation by hand at a phone's
  width I found its pattern chips and limit-sell steps 34 px tall: the
  kit's rule for a row's words (`min-height: 0`) outranked the one for
  a pressed entry. One rule gives a row's pressed entry Crow's target
  (44 px on a phone, its own height on a desktop), measured on the
  page.
  Held in place: the round of 05:47 to 07:11 over the first two merges
  (every test file; Build run again writes what R holds for five apps;
  fifteen walks; Myna and the kit sample on four displays; finchdash's
  7 pages clean, 215 plays of 218), the round of 07:34 to 08:40 over
  the two fixes (the same, the walks left out: nothing failed, and
  **finchdash's own browser block passed whole: 53 flows and 2
  journeys on Web, Phone, VR and AR, 218 plays, every step held**), and
  the fifteen walks again on the last round's files with no flow
  excused (none of the 96 flows of four apps opens read-only; 158
  definition files byte for byte).
  Last, each app's own `test.sh` run whole on the merged code, in place:
  finchdash's at 09:19 (rc 0; the test of `jobs/parity.co` alone left
  out, a module that opens handles to ClickHouse and Postgres when it
  is loaded, in git since before this work; its type check, which only
  compiles, was run with the others) and Myna's at 09:28 (rc 0, "every
  test passed"). Three headless browsers of the studio tools, orphaned
  by earlier runs (their profiles `lory-studio-…`, no parent), were
  stopped by pid.
