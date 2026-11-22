# Apps built in the designer: a re-architecture

A proposal, started 2026-11-18 from a conversation with Vijay. The goals
and rules in section 1 are Vijay's; the rest is the design that follows
from them. Where a part is a sketch or an estimate, it says so.

**Where it stands, 2026-11-18:**

- **Agreed:** the designer's workflow, as twelve mock screens (goal 9).
- **Built and run:** the trial (`designer-trial/`, section 13): a
  definition, a generator and a generated page that works on four device
  types. Where this note says "as the trial has it", it describes that
  code.
- **Built since, not yet in the packages:** the designer's first working
  part (section 9.1), in a staged copy of the Studio: a flow opened as
  its graph, made and changed card by card, tried, built and run on four
  device types. Flows were made in it by hand and seen working in the
  running app. The component kit's first pieces (section 6.1) are Lory's
  new package `packages/kit`.
- **Not built:** everything else.
- **Under way:** the eleven steps of section 13. Vijay's word on
  2026-11-18: "document these steps and implement 1 through 11". Each
  step, with its state and a log of what was done, is in
  [rearchitecture-steps.md](rearchitecture-steps.md).

It builds on two earlier notes and replaces neither:

- *One view, four surfaces* (`docs/one-view-design.md` in the Crow
  repository): how one `ui` view is drawn on four device types.
- *Myna as a platform* ([platform.md](platform.md)): workspaces, projects,
  and where code and data are kept.

Two words used throughout:

- A **device type** is one of Web, Phone, VR and AR. The earlier notes and
  the code call it a surface and write the four as `web`, `mobile`, `vr`
  and `ar`.
- A **flow** is one thing a reader can do or see, built end to end
  (section 4). It is the unit an app is built in.

## 1. The goals and the rules

The goals, Vijay's, 2026-11-18:

1. **Fix it in the package.** A fault found in one dashboard is fixed
   where every dashboard gets the fix, not page by page.
2. **Compose, don't write from scratch.** Pages are put together from
   components that already exist. A project may customize; it does not
   rebuild.
3. **Build apps in the designer, the backend included.** A dashboard app
   is made in the designer. A project such as finchdash keeps only a few
   customizations of its own.
4. **Build flow by flow.** Start a project, make a flow: a page, a section,
   inputs and filters, a Magpie query designed there, its output designed
   and linked to components. Run it end to end. Then extend it or add
   another flow that takes the first one's outputs, on the same page or
   another, until the whole scenario works.
5. **Custom code as a notebook or as regular Crow code.**
6. **Four device types, as equals.** Web, Phone, VR and AR, not the
   headset alone.
7. **Myna projects and independent projects.** Asked as a question; this
   design answers both (section 10).
8. **Change any control's look by picking.** On the finished page, click a
   control and choose how it looks from the options it offers: text, an
   icon or both, and so on.
9. **See it before it is built.** The designer's workflow is shown as mock
   screens and agreed before development starts. The first set is the
   canvas "Designer workflow"
   (https://claude.ai/artifact/DyRsp6GtXQFcqyM2Kzd3ey, private to Vijay):
   twelve screens in the order of the journey, a flow shown as a graph
   with each card's form in a panel under it. Vijay agreed to it as the
   workflow to build from on 2026-11-18.

The rules decided earlier, which this design keeps:

| Rule | From |
| --- | --- |
| One way to build an app: `ui`. | one-view note, decision 1 |
| One view on four device types. Nothing a page does is lost on any of them. | one-view note, decisions 2 and 3 |
| A view states meaning; a theme decides the look. Each device type has its own theme. | one-view note, decision 4 |
| VR and AR are the same unless Vijay asks for a difference. | 2026-11-17 |
| If Lory has a component, it is used. | 2026-11-17 |
| The design is YAML: an app, its pages, their elements, with workflows apart. No values in workflows, no meaning hidden in text, little repetition. A mockup is a layout sample only. | the design format's rules |
| Code is files in a repository; data is logs in Magpie. | platform.md |
| Everything is built on Crow and its packages. | standing |
| A page is held to its design on all four device types by tests that fail when they run, not on review. | 2026-11-18 |

## 2. What is wrong today

Measured on 2026-11-18 in finchdash, Myna, Lory and Crow.

| What | Measure | Why it matters |
| --- | --- | --- |
| Page code against rules | finchdash's pages (`app/`) are 11,600 lines; its trading rules (`finch/`) are 2,921. Myna's page files are about 8,800 more. | Most hand-written code is pages. |
| Components written again in each page | `_stat` in 6 page files, `_toned` in 6, `_card` in 5, a tab strip in 2. | Lory has a statistic, a card and tabs. `ui` has only primitives, so each page composes its own. |
| One kind of control, five definitions | The design's type list (`spec.js`); the designer's wireframe (`design.js`, `design.css`); each page's view and CSS; the headset's drawing (`drawn/drawing.co`); the tests' recognition (`conform.py`, `design.co`). | The mismatches of 2026-11-18 were these five disagreeing. |
| One page, four listings | `main.co` (a `use` and a `page[…]`), `myna.json`, `spec/app.yaml`. | |
| Workarounds for inputs | 141 wrappers (`class = 'ctl'`) because a bound input refuses an `id`. Extra Keep, Seek and Apply buttons because a select or a slider cannot act alone. | |
| Phone rules written a page at a time | 17 `@media (max-width …)` blocks in the two apps' stylesheets (10 in finchdash, 7 in Myna). | Phone is handled per page. |
| Roles | The one-view note (3.3) gives a page's own kind of thing "a role … declared once and given a look by each theme". As far as can be found it is not built: the drawn page reads only the ARIA roles `dialog` and `status`. | It is the missing mechanism for shared components on four device types. |
| Two readers of the design | `spec.js` (the designer's) and a hand-written YAML reader in `myna/design.co` (the tests'). Crow has no YAML reader. | The trial added a third, in Crow, which reads the new files (`designer-trial/build/yaml.co`); it is the one to keep. |
| The wireframe is a second app | 941 lines of `design.js`, 279 of CSS, 227 for charts. | It can differ from the real page, and did. |
| Charts | Kite reads a chart from a configuration (`charts_json.co`). finchdash still has its own chart program (1,511 lines), widget (259) and page glue (496). | |
| Workflows | 34 in finchdash's design, 1 in Myna's. They say what a person does. Nothing runs them, and nothing says what the app does in answer. | |
| Myna is one package | Its services (workspace, catalog, queries, jobs, users, grants) and its 13 pages are one package, and sign-in and access are applied by the workbench's own page frame (`workbench.screen`). | An app that wants the services gets the workbench with them. |

## 3. The new thing in one picture

```
   the designer (Lory Studio)
            |  edits
            v
   design/            the app's definition: YAML files in the project
            |  Build (the generator)
            v
   generated Crow code  ---- calls ---->  custom/   the project's own code:
            |  composes                              Crow functions, notebooks
            v
   the component kit    one definition for each component, four forms
            |
     +------+----------------+
     |                       |
   HTML renderer        drawn renderer (Lory)
   Web      Phone       VR        AR
```

Six parts, each set out below:

- **Flows** (section 4): how an app is built, one end-to-end piece at a
  time.
- **The component kit** (section 6): every component defined once, with a
  form for each device type.
- **The definition** (section 7): one set of YAML files for an app. It is
  today's `spec/` and `myna.json` merged, and extended with the flows'
  wiring and the tables.
- **The generator** (section 8): turns the definition into ordinary Crow
  code that composes the kit and calls the project's custom code.
- **The designer** (section 9): edits the definition, runs a flow, and
  shows the real app on four device types.
- **The platform** (section 10): Myna's services as a library an app can
  use with or without the workbench.

What changes in kind: today a person or an agent writes each page by hand
from the design, and tests compare the two afterwards. In the new shape
the page is generated from the design, so the two agree by construction,
and the tests guard the custom parts and the behaviour.

## 4. Building an app flow by flow

### 4.1 What a flow is

A flow is one thing a reader can do or see, built end to end. It is
today's workflow file grown. That file already holds the steps a person
takes (`enter`, `press`, `changes`, `shows`). A flow adds the wiring
behind them.

| Part | What it is | Examples |
| --- | --- | --- |
| `takes` | where its values come from | an input or a filter the reader sets; a press, or the row pressed; another flow's output; the reader, the address, the clock or a timer |
| `asks` | its questions: reads that change nothing | a query over Magpie tables, built in the designer; two outputs combined; a notebook; a Crow function |
| `does` | its actions: what a press, a change or a timer causes | write, change or remove rows; set a value; call a Crow function; run a notebook |
| `gives` | its named outputs, each with a shape: rows, one row or one value | used by this flow, by the page, or by the whole app |
| `shows` | the components that display its outputs | a table, stats, a chart, a list |
| `steps` | what a person does and what must change | `enter`, `press`, `changes`, `shows`: how the flow is run and how it is tested |

A page says what is on it and where. A flow says how those things work.
The designer shows the two together; the files keep them apart, as the
design format's rule has it.

### 4.2 The journey in the designer

As Vijay set it out, with what the designer writes at each step and how
much of it exists. From step 3 on, the work is done on the flow's graph
(section 4.8): each step adds a card or fills the form of one.

| Step | What you do | What the designer writes | Today |
| --- | --- | --- | --- |
| 1. New project | Name it. Say whether Myna hosts it or it stands alone. | the project's `crowfile` and `design/app.yaml` | Myna opens a project's folder; `crow new` scaffolds a plain one. Neither asks. |
| 2. New flow | Name it. Pick its page and section, or make new ones. | the page and its group in `design/pages/`, the flow's file in `design/flows/` | pages, groups and workflow files exist, made separately |
| 3. Inputs and filters | Add each from the palette: a date, a text, a select, a tick. | the elements in the section, and the flow's `takes` | elements exist; they hold nothing |
| 4. The question | Pick a table from the catalog. Say which rows, columns, grouping, order and limit. Link an input to a column. Press Try and see the rows. | the flow's `asks`: a query | Myna's Query page builds and runs a query with three verbs, takes no inputs, and keeps it as a file |
| 5. The output | Name it. Rename, format or hide its columns. | the flow's `gives`, with its shape | none |
| 6. Show it | Pick a component; the designer offers the ones that fit the output's shape. Link columns to its properties. | the elements, and the flow's `shows` | Myna's tiles show a query as a number, a table or bars; page elements show nothing |
| 7. Run it | Press Run. The section appears on four device types, live. What you just did is kept as the flow's steps. | the generated page; the flow's `steps` | none: a page change needs a rebuild and a restart of about two minutes |
| 8. Change a look | Click any control on the running page. Pick from the options it offers: a button as text, an icon or both, its weight, its size; a table's density; a stat's tone. | the element's `look` in the page's file | none: a look is CSS written by hand |
| 9. Extend | Add a question that takes an earlier output. Combine two outputs. Add components. Add an action a button starts: write or remove a row, or custom code. Or start a new flow that takes this one's outputs. | more `asks`, `does`, `gives`, `shows`; another flow's `takes` | none |
| 10. Other pages | Make flows on other pages. Take an output another page shares. | a `takes` that names a flow of another page | written by hand today |
| 11. Custom code | Where a question or an action is beyond the designer, choose a notebook or a Crow function. The designer writes its stub and runs it with the flow's inputs. | a file in `custom/` or `notebooks/` | notebooks and the Code page exist, tied to no flow |
| 12. The scenario | Put flows in order as a journey and run it on four device types. | a journey: today's `kind: journey` | written, not run |
| 13. Build and run | Build the app, run its tests, serve it. | everything under `generated/` | Compile builds a project's programs |

A table that does not exist yet is made first, on the designer's Data
page: its columns, its key and what fills it (section 7).

### 4.3 The Simulation page as flows

The page's own ids and tables, to show the model holds for a page with a
replay engine in it. The split into flows is a proposal.

| Flow | Takes | Asks or does | Gives | Shows |
| --- | --- | --- | --- | --- |
| Start a session | `sim-date`, `sim-symbols`, `sim-from`, `sim-to`, `sim-max-symbols`; the press of `sim-start` | does: a notebook that reads the day's `bars` and `quotes`, picks the symbols the gate admits and writes `sim_sessions` | `session` (one row), to the page | `sim-build`; the sections that need a session |
| The clock | `session`; a timer while playing; `sim-scrub`; the presses of `sim-play`, `sim-reset`, `sim-stop` | does: a Crow function that steps the replay; sets the clock | `clock` (one value), to the page | `sim-clock`, `sim-scrub` |
| The scanner at the clock | `session`, `clock`; the filters `sim-in-gate-only`, `sim-rsi-charts` | asks: a Crow function, the gate's rule at that moment; then a query that keeps the rows the filters admit | the scanner's rows; `focus`, set by the row pressed | `sim-scanner`, `sim-scanner-count` |
| Charts of the symbol in focus | `focus`, `session`, `clock` | asks: a query over `bars`: that symbol, that day, up to the clock | its bars | `sim-chart-daily`, `sim-chart`, `sim-chart-5m`, `sim-chart-30s` |
| Buy in the replay | `session`, `clock`, `focus`, `sim-qty`; the buy size, **from the Budgets page**; the press of `sim-buy` | does: a Crow function, the paper book, which writes `book_orders` and `book_fills` | the open trade, to the page | `sim-open-trade`, `sim-buy-size` |
| Sell all in the replay | the open trade, `clock`; the press of `sim-sell-all` | does: the paper book again; asks: queries over `book_orders` and `book_fills` | the fills, the profit and loss | `sim-net`, `sim-blotter`, `sim-pnl` |
| Past sessions | the press of `sim-past-refresh`; the row pressed | asks: a query over `sim_sessions`, newest first; does: remove a row, asked first | the sessions; `session`, set by Replay | `sim-past` |

What is custom here is three pieces: building a session, stepping the
replay, and the paper book. The rest is queries and components.

### 4.4 Running: a step, a flow, a scenario

| Run | What happens | Takes | Needs |
| --- | --- | --- | --- |
| Try a step | One question is asked with the inputs as they stand; its rows, their count and the time taken are shown beside it. | seconds; nothing is built | the platform's query service and notebook engine, which exist; a small harness for a Crow function |
| Run the flow | Build writes the page, the preview reloads, and the flow's steps are played on the device types chosen. The section is live. | about 20 s today: Build is half a second, the wait is the preview starting (section 15) | the generator, which the trial has; a preview that reloads; the tester |
| Run the scenario | A journey: several flows in order, on all four device types. | longer | the same |

A flow runs against the project's own data, or against sample rows kept
in the design. Tests always use the sample rows.

Each question says when it is asked: when what it takes changes, on a
press, on a timer, on a schedule. A heavy question runs as a program and
its answer is kept as a table the page reads, as Myna's dashboards do
today (`scanner_rows`, `report_kpis`).

### 4.5 Sharing between flows and pages

- An output has a reach: its flow, its page, or the app.
- A flow takes another flow's output by naming the flow and the output.
  The designer lists what can be taken, by page.
- An output that comes from a table can be taken on any page, because
  every page reads the same table. The Budgets page's buy size, read by
  the Simulation ticket, is this case; the page does it by hand today
  (`derive buy_budget`).
- A value the reader set on one page (a chosen account, a symbol in
  focus) reaches another page through a table or the address. Whether
  Crow can hold it across pages some other way is to confirm (section 15).
- The designer keeps a map of the app: every flow, the tables, and who
  takes what. An output in use cannot be removed, and a change to its
  shape marks every flow that takes it.
- Between apps, a table is shared as Myna shares it today
  (`project:table`).

### 4.6 Custom code: a notebook or a Crow function

A custom step declares what it takes and the shape of what it gives. The
designer writes its stub from that and never overwrites it.

| | A notebook | A Crow function |
| --- | --- | --- |
| Is | a Crow program with cells (`--- %%`), as Myna's notebooks are | a function in a module under `custom/` |
| Runs | whole, as a program, with what the flow takes as its arguments; its answer is kept as a table | inside the app, each time it is asked |
| Suits | a heavy question or action: building a session, a day's report | what happens at each press or tick: a fill, a step of the replay |
| Written in | the designer or Myna's Code page, cell by cell, each cell's result shown | the Code page or any editor |
| Tried | with the flow's inputs as they stand | with the flow's inputs as they stand |

Both are Crow, so a notebook that has settled can be made a function
later. A generated test runs each with the flow's sample inputs and holds
the answer to its declared shape.

### 4.7 What a flow becomes in Crow

A flow is Crow's own model, drawn. This is why the definition is turned
into code and not read while the app runs (section 8).

| Part of a flow | Generated as | In the trial |
| --- | --- | --- |
| an input the reader sets | a top-level variable, and a control bound to it | yes |
| a value shared on the page | a top-level variable of the page | yes: an action's output |
| a question asked when its inputs change | a function over the tables that is handed the inputs, and a derivation (`derive`) that calls it | yes |
| a press that asks a question again | a count the derivation reads, raised by the press's handler | yes |
| a question or action run as a program | a program run with the inputs as its arguments, its answer kept as a table | no |
| an action | a handler; custom code is called with the flow's inputs and what it gives is kept in a top-level variable | yes, custom code only |
| a timer | the server's `refresh` tick | no |
| an output | the derivation's value, or the kept table, with its declared columns | yes |
| a component | a kit view; one that shows a question's answer reads it itself, and says so in its place where the question cannot be asked | yes: a table, a stat |
| the steps | a test: each thing done, then the output an element reads held to have changed | yes |
| the sample rows | a function the tests call first, which writes them to the test's own data folder | yes |

As the trial has it: `designer-trial/app/generated/sim_trial.co`, 208
lines written from 200 lines of definition.

The Simulation page is already written this way by hand: its state is
top-level variables (`focus`, `playing`, `session_id`) and its questions
are derivations (`derive scanned`, `derive buy_budget`).

### 4.8 The graph: what is linked to what

A flow is shown as a graph, and the graph is how its links are seen and
made (Vijay, 2026-11-18: "where is the flow graph? how do i know what is
linked to what?"). It is the flow's main view, not a view beside its
forms (Vijay, the same day: "Yes, graph first").

- **The graph is what opens.** Opening a flow opens its graph. Click a
  card and its form opens in a panel under the graph: a question's
  query with Try and the rows it gave, a component's columns with a
  preview of its section. The forms of section 4.2 are these panels.
- **Cards are added from a row above the graph:** an input, a button, a
  question, an action, a component, or an output of another flow, which
  is ticked in a list grouped by page.

- **Every part is a card and every link is a line.** An input, a table, a
  press, a question, an action, an output and a component are each a
  card. Cards stand in the order of what feeds what, left to right, not
  in columns by kind: an action a component starts stands after it.
- **A card shows its links.** Click a card and its lines turn blue; its
  panel says what it comes from and what it goes to. Click a line and it
  says what it carries. A card taken from another flow has a button that
  opens that flow.
- **A link is made in the form of the card that takes it,** or by
  drawing it from one card to another. Picking the input Day in a
  question's Where draws the line from Day to the question. Both write
  the same lines of the flow's file.
- **A write is a link too.** An action that writes a table has a line to
  that table, and the table's line into a question shows the question is
  asked again.
- **A run shows on the graph.** Run the flow and each card is marked
  with what it gave: the day entered, the rows a question returned.
  The section on four device types is under it.
- **Across the app:** pick a flow from the list of every flow and see
  the flows and pages it takes from, and the flows that take from it.
- **A table has links too:** pick a table and see what fills it (an
  import, or the flows that write it) and the flows that read it. Its
  columns, its key and what fills it are set in the panel under them.
- **From the running page:** a control opens its flow's graph with that
  control selected.

The graph reads the definition and keeps nothing of its own: a card's
place is worked out, not stored.

## 5. Four device types

| Device type | Renderer | Theme | Hands | Reached as |
| --- | --- | --- | --- | --- |
| Web | HTML | desktop | pointer and keyboard | a page in a browser |
| Phone | HTML | mobile | touch, the phone's keyboard | the same address on a phone |
| VR | Lory, drawn on panels in a room | vr | a ray or a hand, Lory's drawn keyboard | the page, entered from a headset's browser |
| AR | Lory, drawn over the room seen through | ar | as VR | as VR |

There are two renderers and four themes, as the one-view note set out.
What "equals" means:

1. **A component has four forms.** Its form on a device type is how it is
   laid out there, how it is used with that device's hands, and how large
   its targets are. A component is finished only when all four forms pass
   their tests.
2. **A page has no stylesheet of its own.** Layout is stated as meaning (a
   group, a form, a row of stats, a table, tabs) and each theme lays it
   out. The 17 phone blocks in the apps' stylesheets move into the mobile
   theme's rules for the components.
3. **A difference between device types is a declared exception** in the
   definition (`on: [vr, ar]`, which exists today), never code or CSS in a
   page. VR and AR have none between them unless asked.
4. **Nothing is lost on any device type.** A meaning given only by a hover
   tip, a keyboard shortcut or a colour is a fault: a phone has no hover
   and a headset has no shortcuts.
5. **The designer shows four live previews side by side, and the tester
   runs every flow and every look rule on all four.** Today the look
   rules cover Web and Phone only.
6. **Each device type has limits the tester measures:** least target size
   (pixels on Web and Phone, degrees of view in VR and AR), text size, no
   sideways scroll on a phone, time to respond on a slowed phone, frame
   time in a headset (one-view note, section 4).

Proposed forms for the components where the device types differ most. The
ones marked *exists* are how the apps behave today; the rest are to
settle.

| Component | Web | Phone | VR and AR |
| --- | --- | --- | --- |
| Shell (the frame) | top bar and sidebar (*exists*) | top bar and a menu that opens the navigation (*exists*) | navigation panel beside the page, a bar under it (*exists*) |
| Table | columns side by side, a row's controls in the row (*exists*) | the columns that fit, the rest opened from the row; scrolls inside itself, never the page | Lory's table with its window of columns, the chosen row's controls beneath (*exists*, 2026-11-18) |
| Dialog | a box over the page (*exists*) | a sheet over the whole screen | a panel raised nearer the reader (*exists*) |
| Toolbar | its buttons in a line | what fits, the rest in a menu | its buttons in a line, wrapping |
| Date and time | the browser's inputs (*exists*) | the phone's own pickers (*exists*) | Lory's pickers (*exists*, 2026-11-18) |
| Tip | shown on hover (*exists*) | shown on a long press | shown while the ray rests on it |
| Chart | wheel to zoom, a crosshair on hover (*exists*) | pinch and drag, a tap for the values | a ray; may stand out of its panel in depth (*exists*) |

## 6. The component kit

A component is three things kept in one place:

1. **A Crow view** composed of `ui` elements, which carries a role: the
   component's name.
2. **Four forms:** what the desktop, mobile, vr and ar themes each do with
   that role. On Web and Phone that is the kit's stylesheet under Crow's
   desktop and mobile themes. In VR and AR the drawn page draws the role
   with Lory's own component of the same kind.
3. **A manifest** that says what the component is.

This builds the roles of the one-view note (3.3). It is not a second
mechanism.

What the trial showed about the first of the three: **a bound control
cannot be a view of the kit.** Crow binds an input to a variable by its
name, and a view in another module cannot be handed one. So in the trial
the kit holds the components that show something (a card, a stat, an
empty state, a refusal: `designer-trial/app/kit/`), and the generator
writes each field, tick and button into the page from one template for
its type. Until Crow lets a view take a binding, a form control's one
place is that template beside its manifest.

The manifest is what removes the five definitions of section 2. One file
for each component says:

- its name, and the type in a definition that it draws;
- its properties, each with its kind and default;
- the shape of output it shows (rows, one row, one value) and the events
  it sends (a press, a row pressed, a change);
- its states: empty, loading, disabled, refused;
- its look options: the short list of choices a designer may pick, each
  with its four forms (below);
- its form on each device type, with that device's least sizes;
- sample data, for the designer's palette and previews;
- how a test recognises it.

The designer's palette and property panel, the generator, the drawn page
and the tests all read that one file. The shape a component shows is how
the designer knows which components fit an output (section 4.2, step 6).

The first components, chosen as what the 20 pages of Myna and finchdash
use, each with where Lory already has it:

| Component | Type in the design today | Lory has it in |
| --- | --- | --- |
| shell (the frame) | the `shell` elements | `navigation.co`; the drawn page's own frame |
| group (a card) | `groups` | `display.co` |
| stat | `stat` | `display.co` (statistics) |
| text, list, chip | `text`, `list` | `display.co` |
| form and its fields | `textfield`, `number`, `select`, `checkbox`, `slider` | `gui.co`, `forms.co` |
| date and time | `datepicker`, `timepicker` | `pickers.co`, `calendar.co` |
| button, button group | `button` | `gui.co`, `forms.co` |
| tabs | `tabs` | `gui.co` |
| table with row actions, sorting and pages | `table` | `datatable.co`, `datagrid.co` |
| empty state, notice | none: each page writes its own | `display.co` |
| dialog, drawer, confirm | none: `order: free` stands in | `overlays.co` |
| toolbar, pagination, breadcrumbs | none | `navigation.co` |
| chart | `chart` | Kite |

**Look options.** A control's look is changed by picking, never by
writing CSS on a page. Each component offers a short list of its own:

| Component | Options (a proposal) |
| --- | --- |
| button | shows text, an icon, or both; weight: primary, secondary, quiet; size |
| stat | tone: plain or by sign; size; with or without a note |
| table | density; a row's controls as buttons or as a menu |
| select | a menu, a row of buttons, or a list to tick |
| tick | a tick box or a switch |
| group | with or without its heading; as a card or plain |

- A pick applies on all four device types. A different pick for one
  device type is a declared exception, as `on` is.
- A control shown as an icon alone keeps its label as its name: it is
  read aloud, shown on a long press on a phone, and shown while the ray
  rests on it in a headset. Nothing is lost (section 5).
- A look no option gives is a customization: the next levels below.

**Customizing**, from the lightest to the heaviest:

1. Properties and look options of a component, set in the definition.
2. Theme tokens, for the app and for each device type.
3. A component of the project's own, composed of kit components. It then
   works on four device types with no further work, and it appears in the
   designer's palette through its own manifest.
4. Custom code a flow names: a notebook or a Crow function (section 4.6).
5. A widget with its own program in the browser, as finchdash's chart is
   today. The last resort: it has to state its own form on Phone and in a
   headset.

Changing a component for every app means changing the kit.

### 6.1 When the kit is built

**What exists, 2026-11-18:**

- Lory has 28 modules of drawn components, about 63,000 lines, each with
  tests of its own.
- The headset's drawn page uses seven of them: `gui`, `icons`,
  `calendar`, `pickers`, and three for the room. It draws a page from its
  tags: a stat is two lines of text, a card is whatever carries
  `surface = 'card'`, a table is `gui`'s. It does not use Lory's
  statistic or card (`display.co`), its dialog (`overlays.co`), its data
  table (`datatable.co`), or its pagination and toolbar
  (`navigation.co`).
- The trial's kit is four views and three readers of a cell, for Web and
  Phone only. In a headset the trial's page is drawn from its tags, as
  any page is.
- There is no manifest and no role.

**Its first slice, beside step 1 of section 13 (a recommendation).** The
components the trial's page uses: the group, the stat, the table with its
empty state, the date, time, text and number fields, the button. For
each:

- one manifest;
- its Web and Phone form: the HTML the trial writes, its look from the
  kit's stylesheet, no CSS in a page;
- its VR and AR form: drawn by Lory's own component, which the manifest
  names;
- one look option carried through all four device types: the button as
  text, an icon, or both;
- tests in Lory of what a reader can enter or do, and the browser
  checker's look rules for VR and AR.

How a component's name reaches the headset before Crow has roles: as a
class. A page's classes already reach the drawn page, which reads
`primary` from one today. The class becomes the role when Crow has roles,
and the manifest does not change.

It is done when every element of the trial's page is drawn in a headset
by the Lory component its manifest names; when the generator, the drawn
page, the checker and the designer's list of components read that
manifest and nothing else for those components; and when the button's
look, picked in the definition, shows on four device types.

It can run beside the designer's first part because the two change
different code: this one `lory/packages/drawn` and the trial's kit, that
one `lory/studio`. They meet at the manifest, which the designer reads
once it is there.

**The rest of the kit, at step 3.** The other components of the list
above (the shell, tabs, dialogs and drawers, a toolbar, pagination, lists
and chips, a select, a tick, a slider; the chart at step 8), each one's
look options, the 17 phone blocks moved out of the apps' stylesheets, and
the helpers taken out of the pages.

## 7. The definition

One folder of YAML in the project, `design/`. It is today's `spec/` and
`myna.json` merged, so a page is listed once.

| Part | Says | Exists today | To add |
| --- | --- | --- | --- |
| The app | name, navigation, its host or its own frame | `spec/app.yaml`, and again in `myna.json` | one file; who may see a page |
| Pages | what is on each page and where: groups, tabs, elements with an id, type and label | `spec/pages/*.yaml` | dialogs and drawers as containers; a row's own parts; when an element is shown; the look options picked for an element (`look`) |
| Flows | how it works: `takes`, `asks`, `does`, `gives`, `shows`, `steps` | `spec/flows/*.yaml`, with `steps` only | the other five parts (section 4.1) |
| Tables | columns, kinds, key, what fills each | nothing: a table's shape comes from its first write | all of it |
| Sources, imports, schedules | where copied data comes from and when | hand-written programs named in `myna.json` | each as a definition |
| Samples | sample rows for each table | chart samples | rows, for previews and tests |

The trial's two flows, as they are written
(`designer-trial/app/design/flows/`). The generator reads exactly this;
the words are still working names.

A question built from a query, with a filter the reader sets and a press
that asks it again:

```yaml
flow:
  id: past-sessions
  label: Past sessions are listed, newest first, for the day chosen
  page: sim-trial
  takes:
    - { element: sim-past-day }
    - { press: sim-past-refresh }
  asks:
    - id: sessions
      query:
        table: sim_sessions
        rows: latest
        where: [{ column: trade_date, is: sim-past-day, unless-empty: true }]
        columns: [created_et, mode, trade_date, trade_count, win_count, loss_count, realized_pnl]
        sort: [{ column: created_ms, newest-first: true }]
        limit: 50
      runs: live
      again: [{ press: sim-past-refresh }]
  gives:
    - { id: sessions, shape: rows, reach: flow }
  shows:
    - element: sim-past
      reads: sessions
      empty: No sessions for that day
      columns:
        - { column: created_et, label: At }
        - { column: realized_pnl, label: 'P&L', format: money, tone: by-sign }
  steps:
    - enter: sim-past-day
    - changes: sim-past
```

(Five more columns are named the same way in the file.)

A flow whose one step is custom code, a Crow function the project keeps:

```yaml
flow:
  id: start-a-session
  label: A session starts from a picked day
  page: sim-trial
  takes:
    - { element: sim-date }
    - { element: sim-symbols }
    - { element: sim-from, default: '04:00' }
    - { element: sim-to, default: '09:30' }
    - { element: sim-max-symbols, default: 100 }
    - { press: sim-start }
  does:
    - id: start
      trigger: { press: sim-start }
      custom: session.start
      as: function
      with: [sim-date, sim-symbols, sim-from, sim-to, sim-max-symbols]
      gives: session
  gives:
    - id: session
      shape: row
      reach: page
      columns: [day, mode, symbols, hours]
  shows:
    - { element: sim-session-day, reads: session, column: day }
  steps:
    - pick: sim-date
    - press: sim-start
    - changes: sim-session-day
```

(Three more figures of the session are shown the same way.)

The rest of this section's files are sketches, not built. A flow that
takes other flows' outputs, one of them from another page, and calls a
Crow function:

```yaml
flow:
  id: buy-in-replay
  label: A buy is taken at the play-head and shows as the open trade
  page: simulation
  takes:
    - { flow: start-session, output: session }
    - { flow: the-clock, output: clock }
    - { flow: scanner-at-the-clock, output: focus }
    - { flow: account-budgets, output: buy-size }
    - { element: sim-qty }
  does:
    - id: buy
      trigger: { press: sim-buy }
      custom: paper.buy
      with: [session, clock, focus, sim-qty, buy-size]
      writes: [book_orders, book_fills]
      gives: open-trade
  gives:
    - { id: open-trade, shape: row, reach: page }
  shows:
    - { element: sim-open-trade, reads: open-trade }
    - { element: sim-buy-size, reads: buy-size, format: money }
  steps:
    - press: sim-buy
    - changes: sim-open-trade
    - changes: sim-blotter
```

The tables a flow reads are declared, and the generator holds every
query to the declaration. As the trial has it (`data.yaml`; a column's
kind is text, whole, number or money):

```yaml
tables:
  - id: sim_sessions
    key: [id]
    filled-by: jobs/import.co
    columns:
      - { id: created_et, kind: text }
      - { id: trade_count, kind: whole }
      - { id: realized_pnl, kind: money }
```

Sample rows are kept beside it, one file a table, with what a test
enters where a step says `enter` or `pick`
(`samples/sim_sessions.yaml`, `samples/inputs.yaml`):

```yaml
samples:
  table: sim_sessions
  rows:
    - { id: 2, created_et: '2026-11-06 00:35:00', trade_date: '2026-11-06', trade_count: 1, realized_pnl: -45.08 }
```

```yaml
inputs:
  sim-past-day: '2026-11-06'
```

A sketch, not built: a table with where its rows come from.

```yaml
tables:
  - id: budget_accounts
    key: [account]
    columns:
      - { id: account, kind: text }
      - { id: cap, kind: money }
      - { id: used, kind: money }
    filled-by: import-paper-budgets
sources:
  - { id: finch-postgres, kind: postgres, access: read-only }
imports:
  - id: import-paper-budgets
    source: finch-postgres
    query: queries/paper-budgets.sql
    into: budget_accounts
    every: day
```

Rules for the format, added to those of section 1:

- A page says what it shows, never how it looks. A flow says how it
  works.
- Every reference is an id, and a reference that names nothing is a fault
  the checker reports.
- Flows may not take from each other in a circle.
- A flow holds no values. What a test enters is in the samples.
- Where a source is and its password are the machine's settings, never in
  the repository.
- A query is a short fixed set of choices: the table; which rows (all,
  the latest of each key, those a condition admits, a span of time, those
  matching words); the columns; grouping and what each group is reduced
  to; order; limit. Anything more is custom code.
- An action is a short fixed list: set a value; write, change or remove a
  row; ask a question again; open or close a dialog or a drawer; go to a
  page; ask first; check before writing; call custom code.
- Every write goes through one checked path: the table's declared shape
  and the reader's grants.

## 8. The generator

Build reads the definition and the components' manifests and writes
ordinary Crow code:

```
generated/
  main.co         the app: its pages registered, or handed to its host
  pages/<id>.co   a page: its values, its derivations and handlers from
                  its flows, its view composed from the kit
  data/<id>.co    an import, or a question run as a program
  tests/<id>.co   each page held to its definition on four device types,
                  and each flow's steps
custom/
  <name>.co       the Crow functions the flows name, written by hand
notebooks/
  <name>.co       the notebooks the flows name, written by hand
```

- Generated files are never edited. Build writes them again.
- The first time a flow names custom code, Build writes its stub with
  what it takes and gives, and never overwrites it.
- A custom function that is missing or takes the wrong things fails when
  the program is compiled.
- Generated pages carry the definition's ids, so the source reads as the
  design does.

As the trial has it (`designer-trial/build/generate.co`, 1,136 lines of
Crow, with a YAML reader of 820):

- Build writes a page in half a second, from `app.yaml`, the page's file,
  its flows, `data.yaml` and the samples.
- A definition that does not hold together is refused and nothing is
  written. Build names every fault: 28 kinds, such as a column the table
  does not declare, an input no flow takes, a button nothing listens to,
  a step that enters a value the samples lack.
- A page is one file, `generated/<page>.co`, with its tests in it: a test
  reads the page's own values, so it stands with them. There is no
  `tests/` folder.
- The first lines of a custom function are written once and never again.
- Not yet: `generated/main.co`. The host's two lines for the page and its
  entry in the manifest were added by hand. Nor `data/`, nor notebooks.
- It covers what the two flows need and nothing more: inputs, a press, a
  query over one table, a table that shows rows, a Crow function that
  gives one row, stats that show it. Anything else in a definition is a
  fault that says "not in the trial yet".

**Why generate, and not read the definition while the app runs.** A flow
is Crow's own model (section 4.7): Crow binds an input to a declared
variable and checks a derivation and a handler when the program is
compiled. Generated code gets both, fails early, and is the same `ui`
code a person would write, so there is still one way to build an app.
Reading a definition at run time would need variables and calls made up
while running, which Crow restricts. One exception stays as it is: tiles
a reader adds on Myna's Dashboards page are read at run time.

What stays code: a rule that decides something. In finchdash that is the
VWAP gate, the replay, the paper fills and the report measures. The
designer names such a rule, shows what it takes and gives, and runs it;
it does not draw its logic.

## 9. The designer

Lory Studio's Design page, grown from what it is.

| Part | Today | Target |
| --- | --- | --- |
| Projects | opens design folders named on the command line | new project, hosted or standing alone |
| The flow graph | none | the flow's main view: one flow as cards joined by lines (section 4.8). Click a card to light up its links and open its form in a panel under the graph; add cards from a row above it; Try inside a question's panel |
| Links across the app | none | for the flow picked, the flows and pages it takes from and the flows that take from it; and a list of every flow |
| Palette | a fixed list of 13 types | the components, read from their manifests |
| Canvas | a wireframe drawn by the designer's own code | the generated app itself, running, four device types side by side |
| Property panel | id, label, type, group, device types | every property the manifest declares, with the exceptions for each device type |
| Look of a control | none | click any control on the running page; its look options appear; a pick shows at once on all four device types |
| Query builder | none; Myna's Query page has three verbs | the choices of section 7, with the flow's inputs linked to columns |
| Data | none | tables, sources, imports, schedules, sample rows |
| Custom code | none | a flow's notebook or function, opened with its inputs as they stand |
| Run | none | a step, a flow, a scenario (section 4.4) |
| Checks | the format's own faults | the browser checker of 2026-11-18 (`conform.py`), built in |

The journey through these is section 4.2.

Where the designer cannot go today: it edits structure and labels and
draws a wireframe. It generates no code, links no data and runs nothing.
The trial did not change it: the trial's definition was written by hand.

### 9.1 When the designer is reworked

In two parts, as a recommendation. The first is next.

**Its first working part, next (step 1 of section 13).** The trial showed
that a definition becomes a working page. What is still only mock screens
is the designer that writes the definition, and it is the part of the
goals furthest from tried. It can be built now because it needs only what
the trial built: it edits the trial's files and calls the trial's Build.

What it does, held to the agreed screens:

| In the designer | Agreed screen |
| --- | --- |
| Open a definition in the new form; list its flows; make a flow with its page and section | 2 |
| The flow's graph as its main view, worked out from the flow's file: inputs, presses, tables, questions, outputs, components, actions | 3, 4 |
| A card's form in the panel under the graph: an input; a question (table, rows, where, columns, order, limit, asked again on) with Try; a table's columns; a stat; an action that is custom code | 3, 4, 9 |
| Add a card: an input, a button, a question, a component, an action | 3 |
| Build, with the definition's faults listed as they are made | 12 |
| Run: the page on four device types from a running preview, and the flow's steps | 5 |

It leaves for later steps: starting a project (screen 1), picking a look
(6), an action on a table (7), another flow's output (8), the app's
links (10), tables and their data (11), scenarios (12).

It is done when the trial's two flows are deleted and built again in the
designer, with no file edited by hand but the body of the custom
function, and Build writes the page the trial holds today.

What becomes of today's Design page:

| Today | In the first part |
| --- | --- |
| Structure, on the left: apps, pages, groups, elements | stays, and lists flows |
| The wireframes, in the middle | stay for a page that is not generated; a generated page is shown running |
| The chosen flow as a row of steps, under the wireframes | stays as the flow's steps; the graph is added over it as the flow's main view |
| Details and YAML, on the right | stay for a page's things; a flow's card opens its form under the graph |
| `spec.js` reads and writes the files | still does for a design in today's form; the new files are read by the Crow reader and written by one new writer |

**The rest, at step 7.** The palette read from the components' manifests,
looks picked on the running page, the app's links, and the running app
in place of the wireframe for every page. These wait for what they are
made of: the kit and its manifests (step 3) and the one reader (step 4).
The wireframe's code is deleted then, not before. Tables and their data
come to the designer at step 10.

Why not the whole designer now: its palette, its look options and its
canvas are the kit's, and the kit does not exist. Why not later than
next: every step after it would again be judged from documents and
finished pages, which is what the goals set out to end.

## 10. Myna projects and independent projects

The same designer and the same definition serve both. What differs is one
part of the definition and what the generated app is handed to.

| | Hosted in Myna | Standing alone, on the platform | Standing alone, on Crow only |
| --- | --- | --- | --- |
| Frame | Myna's | its own, the kit's shell | its own, the kit's shell |
| Sign-in, users, grants | Myna's | the platform library's | its own, or none |
| Tables | the workspace's project | the platform library's | Magpie directly |
| Jobs and schedules | Myna's Jobs page | the platform's scheduler | its own |
| The definition says | `host: myna` | no host; its own `shell` | no host; its own `shell` |
| Example | finchdash | none yet | finch, the Crow trading app |

For this to hold, Myna is split in two:

- **The platform library:** workspaces and projects, the catalog,
  queries, the notebook engine, jobs and the scheduler, users, tokens and
  grants. No pages.
- **The workbench:** an app built on that library with the same designer,
  like any other.

The designer uses the platform library to try a step, whether or not Myna
hosts the project.

Opening the designer:

- **A Myna project:** from the Projects page, on the open project. Build
  and Compile are there.
- **An independent project:** from its folder. Today that is
  `python3 studio/studio.py --spec <the design folder>`, once for each
  app, the host first. A `crow new` scaffold with a `design/` folder and a
  command to open the designer would replace it.

## 11. What each package needs

| Package | Has today | Needs |
| --- | --- | --- |
| **Crow** | the language, `ui` primitives, the HTML renderer with desktop and mobile themes, the view tree, variables and derivations, the test harness | Inputs accept an `id` and a change handler. Views made in a loop keep their ids (fixed in a scratch build only). Roles, carried to both renderers. Tests press and type by an element's id. A YAML reader. A package serves its own stylesheet and widgets, with a version in the address. A tip that works without hover. Found by the trial: a value that can fail handed to a view, or a derivation kept for one render; a changed module read again without a restart; a table's cell shown in a format (money). |
| **Magpie** | tables as logs with keys, a time column, commits that refuse a conflict, reading from a position | A table declared before it has rows (columns, kinds, key), with writes checked against it. A standard remove by key. Not confirmed absent. |
| **Lory** | 28 modules of drawn components; the drawn page that draws a `ui` tree in VR and AR | The drawn page draws a role with the matching component, in place of working it out from tags. The frame as the shell component's VR and AR form. Look rules for VR and AR. |
| **Kite** | charts, a chart read from a configuration, charts standing out of a wall | One chart component for four device types, set up by a configuration and fed by an output. An app ships no chart program. |
| **The kit** (new) | four views and three readers of a cell, in the trial's app (`designer-trial/app/kit/`); no package | The components of section 6, each with four forms, a manifest and tests on four device types. |
| **The design package** (new) | parts in four places: `spec.js`, `myna/design.co`, `conform.py`, and the trial's reader and generator in Crow (`designer-trial/build/`); no package | One reader and checker of the definition, in Crow, flows included: shapes, who takes what, circles refused. The generator, grown from the trial's. The test rules. |
| **Lory Studio** | the Design page (structure, wireframes), the Bench (a made-up headset, walks), the browser checker | Section 9. |
| **Myna, the platform** | the services, inside the workbench: queries with three verbs, kept answers for tiles, the notebook engine, the scheduler | Split out as a library. Queries that take a flow's inputs, with conditions, order, limit and combining. A kept answer for any output, not tiles alone. A notebook run with a flow's inputs. One checked path for writes. Imports and schedules run from definitions. Reads `design/`, not `myna.json`. |
| **Myna, the workbench** | 13 pages written by hand | Rebuilt with the designer. Its tiles drawn by kit components. |

## 12. A project afterwards

```
project/
  design/      app.yaml, pages/, flows/, data.yaml, samples/
  custom/      the Crow functions the flows name
  notebooks/   the notebooks the flows name
  components/  the project's own components, if any
  generated/   never edited
  data/        the tables (not committed)
```

finchdash, as an estimate that has not been tested:

| Page | Built in the designer | Custom code kept |
| --- | --- | --- |
| Budgets, Telemetry, Jobs | all of it: tables, forms, filters | validation of a budget |
| Scanner, Execution, Reports | pages, flows, queries | the gate, the paper book, the measures |
| Simulation | pages, flows, queries (section 4.3) | building a session, stepping the replay, the paper book |

What leaves the project: its page views and stylesheet, `main.co`,
`myna.json`, the dashboard programs that only reshape a table, the chart
program and its widget.

## 13. Order of work

A trial comes first, because the first three items of section 15 decide
whether the rest is worth doing: **two flows on one page, taken from the
designer's files to a running page on four device types** by the shortest
path. One built from a query (Past sessions) and one that calls custom
code (Start a session).

**The trial was run on 2026-11-18** (`designer-trial/`; its README has
every measure). A definition of 200 lines of YAML and a custom function
of 58 lines became a generated page that compiles, runs both flows in the
test copy of finchdash, and holds to its design on Web, Phone, VR and AR
with no fault. What it found is in section 15.

The order below is the one recommended after the trial. It differs from
the first draft's in four ways, each from something the trial found:

- **The designer's first working part comes first** (section 9.1). The
  first draft had the designer fifth. The trial built the half of "a
  flow from a query" that is the generator; the half that is the
  designer needs nothing more to start.
- **Crow's fixes run beside it,** in Crow's own repository, with three
  more asked: a value that can fail handed to a view (or a derivation
  kept for one render), tests that find an element by its id, and a
  changed module read again without a restart.
- **Myna is split into a library and a workbench earlier,** before the
  rest of the designer. The split decides how long Run the flow waits:
  14 of its 21 seconds are the workbench.
- **Reshaping stays a program.** A query over one table cannot say what
  Past sessions shows today. A program whose answer is kept as a table,
  read by a plain query, covers it and is the smaller change. The
  alternative is a query that grows: a second table, counts from
  another, columns made of words.

Each step, with what shows it is done:

| Step | Done when |
| --- | --- |
| 1. The designer's first working part (section 9.1) | The trial's two flows are built again in the designer, with no file edited by hand but the custom function's body. |
| 2. Crow's fixes, beside step 1 | The 141 wrappers and the extra buttons are gone from the pages. A view is handed an output that can fail, a test presses by id, and a changed page is served again without a restart. |
| 3. The kit: roles, and the first components on four device types. Its first slice runs beside step 1 (section 6.1) | No page of finchdash or Myna has a stat, card or tab helper of its own, or a phone rule in its stylesheet. |
| 4. The design package: one reader, the merged definition, the generator for pages, routes, navigation and tests | Each page is listed once. The Studio, the tests and the browser checker read the definition through the one reader. |
| 5. Myna split into a platform library and a workbench | A generated page is served without the workbench's pages, and Run the flow's wait is measured again. |
| 6. Flows, the rest: actions on a table, triggers, sharing between flows and pages, combining, a notebook as custom code, a reshaping program's kept answer | Budgets, Telemetry and Jobs have no hand-written page code, and Simulation's flows call only custom code. |
| 7. The designer, the rest: the palette from manifests, looks picked on the running page, the app's links, the running app for every page | The wireframe's code is deleted. |
| 8. The chart component on four device types | finchdash's `charts/` is deleted. |
| 9. Scenarios | The 34 flows and their journeys run on four device types in `test.sh`. |
| 10. Data in the designer: sources, imports, schedules | `jobs/import.co` is a definition. |
| 11. Myna's workbench rebuilt with the designer | Its 13 pages are generated. |

Steps 3 to 6 each add to what the designer of step 1 can make, so each
is seen in the designer as it lands.

Vijay agreed to this order on 2026-11-18 ("implement 1 through 11").
Each step's work, where it goes, how it is checked and its state are in
[rearchitecture-steps.md](rearchitecture-steps.md).

## 14. Open decisions

Each with a recommendation. The order of work (13) is settled: Vijay
agreed to it on 2026-11-18. The others are taken as recommended when the
work reaches them, by his standing word ("if you have any questions, go
with your recommendation"), and can be changed until then.

1. **Generate code, or read the definition while the app runs?**
   Generate (section 8).
2. **Is generated code committed?** Yes, with a test that fails when it is
   stale, so a fresh clone runs with `crow run`.
3. **Where do the kit and the design package live?** In Lory's
   repository, beside the drawn page and the Studio.
4. **Is the designer rewritten as a Crow app?** Not yet. Move its logic
   (reader, checker, generator, test rules) into Crow first and keep its
   web page and Python helper until step 7 is done. The trial's reader
   and generator are that logic's first part.
5. **Is Phone still HTML with the mobile theme, or an app of its own?**
   HTML. Adding it to a phone's home screen can come later.
6. **Is Myna split into a platform library and a workbench app?** Yes.
7. **Are `spec/` and `myna.json` merged into `design/`?** Yes.
8. **Does a flow's file hold its wiring, with the page's file holding only
   what is where?** Yes: a flow is then one whole piece, as it is built.
9. **A table on a phone:** the columns that fit with the rest opened from
   the row, or a sideways scroll inside the table as today? The first.
10. **May a project add a component of its own?** Yes, composed of kit
    components; a widget with its own program only as a last resort.
11. **How far does the query builder go before custom code takes over?**
    The fixed choices of section 7, and no expressions typed as text.
    The trial's Past sessions needed more than that (section 15): a
    reshaping program whose answer is kept as a table would cover it.
12. **The names:** "kit", "design", `takes`, `asks`, `does`, `gives`,
    `shows`. Working names, to settle.
13. **Is the designer's first working part built next, before Crow's
    fixes and the kit?** Yes (section 9.1), with the kit's first slice
    beside it (section 6.1).
14. **Where does a generated page of a real project run while it is
    designed?** In a preview of the project's own folder, run
    interpreted beside the served app, never in the served app itself.
    The trial ran in a copy.
15. **May two pages of an app carry the same id?** No, as today. A
    section moved from a hand-written page to a generated one takes its
    ids with it; the trial's page could not be listed beside the page it
    copies.

## 15. What the trial tested, and what is still untested

The first three were tested by the trial (2026-11-18,
`designer-trial/README.md`):

- **Reload.** Build writes a page in half a second. The wait is Crow
  starting: 170 s for the whole app compiled, 21 s for the generated page
  served interpreted inside the workbench, 7 s without the workbench,
  0.02 s for an empty page. Run the flow can be a preview run
  interpreted. It is live only if Crow reads a changed module again
  without a restart, which it does not. Not measured: the same with the
  kit and the split of Myna in place.
- **Crow's limits.** Generated code compiled, interpreted and compiled.
  It met seven limits and none stopped it. Two shape a generated page: a
  value that can fail cannot be handed to a view, so each component reads
  its own output; and a test cannot find an element by its id, so a
  flow's test holds its steps on outputs.
- **How much a definition holds,** for two sections of Simulation only.
  Start a session: all of it but the rule, which is the custom function.
  Past sessions: the list by day, not the second table merged in, the
  counts from a third, the columns made of words, or a row's actions.
  Scanner, Execution and Reports are still estimates.

Still untested:

- Whether a value held on one page can reach another page without a table
  or the address.
- Whether roles can be added to Crow with the HTML of existing pages left
  byte for byte the same, as the one-view note requires.
- Whether Magpie already has a way to declare a table before it has rows.
- The frame time of generated pages in a headset.
- The cost. This is a platform build, and work on finchdash's own
  features waits while it is done.
