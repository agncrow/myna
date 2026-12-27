<p align="center"><img src="assets/myna.svg" width="128" alt="Myna"></p>

# Myna

A workbench over [Magpie](https://github.com/agncrow/magpie), written in
Crow, and the platform an app is built on: workspaces of projects, each
project a repository of code and a folder of data, with the catalog,
queries, notebooks, dashboards, experiments and models, a model to ask
and the jobs that run it all. Code is files in the project; data is
Magpie logs. Every page but the model to ask is built, and its page says
so; what the design still lacks is listed in `docs/platform.md`.
Experiments and Models do what MLflow does, and answer MLflow's own
client.

**The article and the Myna Book:** <https://agncrow.github.io/myna/>
(the book's chapters are `docs/book/src`, rendered by
`docs/book/site.co`; `.github/workflows/pages.yml` publishes both on
every push to main that touches them).

Myna needs Crow 0.8.2 or later
(`curl -fsSL https://raw.githubusercontent.com/agncrow/crow/main/install.sh | bash`).
`crow install` fetches Magpie and links the kit the pages are drawn with,
`packages/kit` of Lory's repository, which is cloned beside this one. Two
more packages are read from beside it and are in no crowfile yet, so each
is linked by hand: Lory's `packages/design`, which reads a page's design,
and Finch's `packages/market`, which knows the days the NYSE trades (a
schedule may run on those alone):

```
git clone https://github.com/agncrow/myna
git clone https://github.com/agncrow/lory
cd myna
crow install
ln -s ../../lory/packages/design crow_modules/design
ln -s ../../finch/packages/market crow_modules/market   # Finch's repository, beside this one too
crow run main.co
```

serves it on port 3800. `crow run -i main.co` interprets it instead, with
no build, though it takes about two minutes to read the program before
it serves.

What Lory draws in WebGL for Myna — the Code page's editor
(`drawn/edit.co`) and the drawn workbench (`drawn/main.co`) — is built
for the web once, with
Lory, Kite and Lory's window installed beside it from Lory's repository
(`drawn/crowfile` names them; `crow install` links them):

```
cd drawn
crow install                       # Lory, Kite and Lory's window → crow_modules/
crow build --target web edit.co    # the editor → edit_web/, served at /edit/
crow build --target web main.co    # the workbench → main_web/, served at /drawn/
```

`myna/web/` links the builds (and Lory Studio's page,
`../../../lory/studio/web`, at `/studio/`), and the server answers their
files. An app on Myna links the
same from its own `web/` (`studio -> ../crow_modules/myna/web/studio`).
Without the editor's build, the Code page's cells say the editor did not
load. The server says nothing of caching when it answers a built file,
so a browser keeps an older build for hours: `widgets/editor.js` names
the editor's files by a stamp (`BUILD`) to move on with each build, and
the drawn workbench wants a reload after its own.

### Any page in a headset

**Headset** in the sidebar leads to the page it was pressed on drawn by
Lory from its own view, at `/_drawn` and the page's path
(`/_drawn/experiments` for `/experiments`): one of Myna's pages or an
app's. Crow serves it so where the server was started with `CROW_DRAWN`
naming Lory's drawn page (`packages/drawn/web` in Lory's repository):

```
CROW_DRAWN=../lory/packages/drawn/web crow run main.co
```

Nothing is pictured: the drawn page reads the page's semantic tree over
the page's own connection, draws every control, table and chart, and
sends what the reader does as the HTML page would, so every control works
in a headset, in VR and in AR. In a browser that can open a headset's
session every page also shows Lory's **View in VR**, to the same address.
Lory's guide (`site/guide/headset.md`) says what it draws, what it costs
and how it is tested; Lory Studio, served at `/studio/`, holds a page on
a desk as a made-up headset sees it.

The room that came before it (`drawn/room.co`: the page pictured into a
window of Lory's, its charts standing out of it) was retired on
2026-11-17; its sources are left on disk, unhooked from the build, the
tests and the sidebar, and the book's chapter on it (`room.md`) says what
replaced it.

### A headset, reached

WebXR asks for a secure address, and the server listens on this machine
alone, so a Quest reaches it over USB, with the headset in developer mode
(turned on in Meta's phone app, once that app is paired with the
headset):

```
adb reverse tcp:3800 tcp:3800     # the Quest's localhost:3800 is this machine's
```

then `http://localhost:3800/` in the Quest's browser, and **Headset** in
the sidebar (or the page's **View in VR**). `adb` is in Android's platform tools (`brew install --cask
android-platform-tools`); the headset asks once whether to allow this
machine, and the forward is given again after the cable is replugged or
the headset restarted. An app's own server is reached the same way, by
its own port. Without `adb`, Chrome forwards a port over the same cable:
`chrome://inspect/#devices`, **Port forwarding…**, `3800` to
`localhost:3800` (Chrome's documents and Meta's WebXR tutorial describe
it; here it was adb's way that was run, and the two cannot hold one port
of the headset at once).

### The drawn workbench

`/drawn` is the workbench drawn by Lory on one canvas — Experiments, Runs
in 3D, Models, Catalog, Notebooks, Jobs — written by hand before the
room was: the same on a desktop, a phone and in a VR headset, where its
page shows an **Enter VR** button. In the headset the page hangs on a
panel two metres wide in front of you, a controller's ray is the pointer
and its trigger the press, and the runs of an experiment are a scene to
stand in: each a ball, placed by two of its parameters and its first
metric. The sidebar no longer leads to it — every page is drawn at
`/_drawn<path>`, these among them — and it stays at its address for the
runs in three dimensions. Held by tests to a Quest 3's frame, run in a headset
emulated in a desktop browser, and on 2026-11-12 opened in a Quest 3
over `adb reverse`, where **Enter VR** showed the workbench around its
reader and an experiment's runs as balls in the space.

## Myna as a package

An app built on Myna — finchdash is one — depends on the package folder
`myna/` (the modules, the styles, the widgets, the web builds' links) and
serves its pages in Myna's frame, from its own folder, which is the open
project:

```
name = 'finchdash'
deps = map[magpie = 'github.com/agncrow/magpie/packages/magpie@v0.1.2', myna = '../myna/myna']
```

```
use web, ui
use myna.host
use app.scanner
here = host.ready[3900]
serve[3900, wide = true, refresh = 10, files = host.builds[]]
pages = host.elsewhere[]
page['/scanner', scanner.render]
```

`host.ready` notes the app's folder as its project — the one its server
holds for as long as it runs — registers it in its workspace, links
Myna's `css/` and `widgets/` where the app has none of its own, and notes
the port for the scheduler and, in the workspace, where the server
answers. The workbench's own pages (Code, Catalog and the rest) are
served by the workspace's own server alone: Build writes them into this
checkout (`generated/`, `custom/`), outside the package. The frame's links
to them lead, in an app, to a page that says so and links to the page on
that server (`host.elsewhere`). An app that is to answer the workbench's
routes — MLflow's API, a served model, the drawn workbench — names `myna`
in place of `myna.host` (`myna.ready`, `myna.builds`) and registers them
with `myna.pages[]`.
An app is a workspace of its own (its records in `myna_data/` beside it)
until it joins one: then it reads that workspace's users, grants,
projects and shares (The workspace's folder, below).
An app with a widget of its own keeps `widgets/` as a folder holding its
module, and `host.ready` links Myna's widgets into it; one with a web
build of its own keeps `web/` holding a link to the build, and
`host.builds` links Myna's builds into it and names it as the server's
files (finchdash's charts: `widgets/chart.js`, `web/charts`). An app
with styles of its own keeps `css/app.css` and begins it with Myna's
stylesheet — `@import url("/myna-css/app.css");`, which its server
answers from a link among the web builds — so the workbench's styles are
never copied into an app; a colour that differs by theme is written
once, `light-dark(light, dark)`, and follows the theme the reader chose.
A dashboard of the manifest that names a page (`"page": "/scanner"`) is
listed in the sidebar.
The design is in `docs/platform.md`.

## The pages

- **Projects** (`/projects`): the workspace and its projects. The
  workspace's card says its name, its folder and what this server is to
  it; every project the workspace holds is listed with where its own
  server answers. On the workspace's own server, open a Crow project's
  folder by its whole path — it joins the workspace's projects, and the
  server works in it until you close it or open another. An app's server
  holds its own project, which nothing closes. A project is
  a folder with a `crowfile` and a manifest, `myna.json`, which names
  its data folder, the programs it compiles, its dashboards, its
  schedules and its settings; its notebooks are `notebooks/*.co` and its
  saved queries `queries/*.json`. Code is files in the project, data is
  logs in its data folder (`docs/platform.md`, The rule). The page lists
  each program with whether it is compiled. Compile builds every program
  into the project's `bin/` in the background and stamps each binary with
  a fingerprint of the sources, so a dashboard runs the binary while it
  is fresh. New project makes a folder with a Hello
  dashboard whose program writes a table, and `git init`. While no
  project is open, the workspace's own server works in its scratch
  project, `myna_data/scratch`. A project is known in its workspace by
  its name, one folder per name. The format is set out in finchdash's
  `docs/project-format.md`, and the design — workspaces, projects as
  apps built on Myna as a package, and what is still to build: the
  server that starts each app, a checkout per reader — in
  `docs/platform.md`.
- **Code** (`/`): the project's files in a tree, the notebooks first,
  each opened in place as a tab; a tab's ✕ closes its file (with the last
  one closed no file is open until one is picked), and the page's address
  keeps the tabs, so a reload opens the same files. A `.co` file is shown
  as cells — a
  notebook is a Crow program, `notebooks/<name>.co`, whose cells are
  marked by `--- %%` lines, and a file without marks is one cell — or as
  text; any other file (the manifest, styles, a note) as text. Cells run
  top to bottom as one program by the crow on the PATH, in the data
  folder, so a table a cell writes is a log beside the others, and told
  where the server's own folder is, so a cell that imports Myna (`use
  myna.tracking`) logs to the open project and the Experiments page shows
  its run; each
  cell's output, status and time are shown under it, a stop or a refusal
  under the cell it names, and the cells after it are skipped. More runs,
  tests or type-checks the file whole, its output in the console under
  the editor, and sets a schedule (kept in the manifest). The side panel
  names the variables the cells left and the tables they read and write.
  The cell or file being edited is drawn by Lory's editor in WebGL
  (`drawn/edit.co`, mounted by `widgets/editor.js`): line numbers, Crow
  coloured, Tab and Shift+Tab, Enter keeping the indent, the wheel
  scrolling by the pixel; a selection made with Shift and the arrows, a
  drag or a double press; copy, cut and paste; undo and redo (Ctrl+Z,
  Ctrl+Shift+Z or Ctrl+Y); and a search (Ctrl+F: Enter and Shift+Enter
  step through the matches, Escape closes it). It is drawn light or dark
  as the page is. A cell or a file being read is the page's own markup,
  drawn alike: its lines numbered, its Crow coloured. Ctrl+Enter saves
  and runs, Ctrl+Shift+Enter runs every cell, Ctrl+S saves and Escape
  cancels an edit. Every save
  writes the file; every run is kept with its output. History lists the
  runs and the file's commits and restores one; the Git drawer shows the
  branch and the changes, makes a repository, commits, pulls and pushes.
- **Query** (`/query`): one of Magpie's reading verbs over a table, asked
  as a form: the latest rows (the columns named, or all), a summary
  (grouped by columns, a column reduced by sum, count, mean, min, max,
  std, var, first or last, the rows a predicate admits), a search of a
  text column (words, phrases, prefixes `kit*`, fuzzy words `kitchn~`),
  or the newest run: the rows a program's newest run wrote to a table
  that marks each row with its `run`. The table is one of the open
  project's, or one another project of the workspace shares with it,
  named `project:table`.
  The answer is a table and, for a summary, bars. A query is saved by
  name as a file, `queries/<name>.json`, and opened again from the list,
  and Open as notebook writes it as the first cell of a new notebook.
- **Catalog** (`/catalog`): the open project's tables, each a Magpie log
  in its data folder, with their rows, their columns and who writes them
  (Myna, the open project or the notebooks), the one picked with its
  first thousand rows, each the newest of its key; and, listed apart, the
  tables other projects of the workspace share with it; Query this table
  opens the query page on it.
- **Dashboards** (`/dashboards`): queries side by side as tiles, each
  drawn as bars, a number or a table. A dashboard is the manifest's
  (`myna.json`, `dashboards`): a tile is added from a saved query, here
  or pinned from the Query page, and holds its query inline; tiles are
  moved and removed in place, and every change is written to the
  manifest. Refresh now asks every tile's query again, and a dashboard
  given an interval (1 min, 15 min, 1 h, 1 d) is refreshed by the
  scheduler. Each tile's answer is kept as a Parquet file under
  `data/.tiles/`, so a dashboard opens without asking its queries. A
  dashboard can name a program. Run runs that program with the
  dashboard's parameters (`name=value` lines, kept in the manifest's
  settings), then refreshes the tiles. It runs the binary in `bin/` when
  one was built from the sources as they are now, and interprets the
  program otherwise. Each run's output is kept with it on the Jobs page.
- **Experiments** (`/experiments`): MLflow's tracking. Each experiment's
  runs are shown with their params and metrics, searched in MLflow's
  grammar, sorted, compared and charted. Logged models and traces have
  tabs of their own. A run's page (`/runs/:id`) shows its overview, its
  metric curves and its files, and Compare (`/compare`) sets runs side
  by side.
- **Models** (`/models`): the registry. A model's versions have
  aliases, stages and tags, and a version can be tried on the page and
  served at `/serve/:model/:ref/invocations`. Prompts have their own
  tab. All of it is in the book's Part II (`docs/book/src`).
- **Jobs** (`/jobs`): the scheduler, the schedules and every run.
- **Users** (`/users`) and **Access** (`/access`), an admin's pages: who
  may sign in to the workspace, with a role (an admin does everything; a
  member what their grants allow); each project's grants (viewer, editor,
  owner), kept under the project's name; and the tables a project shares
  with another, or with every project, which the other reads as
  `project:table`. The users and the grants are the workspace's: its own
  server and every app that joined it read the same ones. A workspace
  with no users is one person's own: no page asks for a sign-in. Adding
  the first user, an admin, signs you in as them, and from then on every
  page asks for a sign-in; a reader with no grant on the open project is
  told so, and a reader without an editor's grant changes nothing on a
  page. The HTTP routes (MLflow's API, a served model, the drawn
  workbench's JSON) ask who calls from then on too: a call carries a
  token — `Authorization: Bearer <token>`, which MLflow's client sends
  where `MLFLOW_TRACKING_TOKEN` holds it — and does what the token's user
  may in the open project. An admin makes a token for a user on the Users
  page, where it is shown once (the workspace keeps its hash alone), and
  takes one back. The design, and what comes next: `docs/platform.md`.
- **Settings** (`/settings`): the workspace's name, kept in its folder,
  and how long a run in the open project may take before it is stopped
  (60 seconds unless set), kept in the project's manifest; and, the
  reader's own, the theme the pages are drawn in: the system's, light or
  dark.

The sidebar closes to its icons, each named by its tip, and opens again
by the button at its top; its switch at the bottom changes the theme.
Both are the reader's preferences, kept in the workspace, so every page
and every server of the workspace draws them alike.

The search in the top bar finds the open project's notebooks, by their
names and by what their cells hold, and its tables by name.

## The scheduler

A notebook's schedule is kept in the project's manifest, and the
scheduler runs it. The Jobs page starts the scheduler as a process of its own
(`crow run -i myna/scheduler.co 3800`). Every fifteen seconds it runs the
notebooks that are due and records each run as the schedule's; it runs
the flows an app's design puts on a schedule (`schedules.json` beside its
manifest, which Build writes), and refreshes the dashboards that are due.
It ends when the page asks it to, or when the page has not answered for
three rounds. `crow run myna/scheduler.co` runs it without a page, until
the file `_scheduler.stop` is written in the open project's data folder.
One scheduler works in a data folder at a time: a second one started
there ends, and one whose server opens a project that has its own waits
(`docs/book/src/jobs.md`).

## The workspace's folder

A workspace is the unit of people, access and sharing, and it is a
folder of records: its name (`workspace.json`) and, each a Magpie log,
its projects (`_projects`), where each one's own server answers
(`_servers`), its users and their grants (`_users`, `_grants`), the
tokens that call its routes (`_tokens`: their hashes, never the tokens),
what each reader prefers (`_prefs`: the theme, the sidebar) and the
tables its projects share (`_shares`).

A program's own folder is `myna_data/` beside it (`MYNA_DATA` names
another; for Myna's own server it must lie inside this checkout, where
the scratch project's programs find `crow_modules/`). For Myna's own
server that folder is the workspace's, and it also holds the scratch
project, `scratch/`: a project like any other (`crowfile`, `myna.json`,
`notebooks/`, `queries/`, `data/`) worked in while none is open, its
`crow_modules/` holding links to this checkout's packages and to Myna
itself, so a cell of its notebooks imports Magpie and Myna. A project
opened on Myna's own server that installed its packages is given the
link to Myna too. An
app's folder is its workspace's too until the app joins another
workspace: `projects.join_workspace['/…/myna_data']` (`use
myna.projects`), called by a program run in the app's folder, writes
`myna_data/.workspace`, and `MYNA_WORKSPACE` in the app's environment
names one and wins. Then only its own pointers stay there — the project
it serves (`.app`), its port — and the records it reads are the
workspace's.

A project's data folder holds `_runs` (every run and its output),
`_answers` (each tile's last refresh), the experiments and models, and
the tables its programs and notebooks write.

## Tests

```
./test.sh
```

runs every part's blocks interpreted, and those of the schedules, MLflow's
API and the experiments compiled too. Where Lory is installed in `drawn/`,
it types in the Code page's editor in a real browser, against a stand-in
for the page (`tests/editor/browser.py`; `SKIP_BROWSER=1` leaves it out).
It then holds a
model trained, served and evaluated in Myna to the same model trained in
Python (`tests/mlflow/house_prices.py`, which needs scikit-learn). The
tests make and remove a workspace of their own, `test_data/`, and refuse
to run in `myna_data/`. `./test.sh path/to/crow` tests another crow.
Then every page is held to its design and every flow played on Web, Phone,
VR and AR (Lory Studio's `conform.py` and `play.py`), on a copy of this
checkout served on a scratch workspace where `CONFORM_AT` names no running
Myna, a made-up experiment, two runs and a model logged in it first
(`tests/play_runs.co`; the model is taken back once the pages are held,
so the flows begin on a registry with none).
A flow marked `reader: admin` or `reader: member` is played signed in
as a made-up user that `tests/play_readers.co` adds to that scratch
workspace, its password made up there and kept in the scratch folder alone.
`tests/mlflow/client_check.py` drives MLflow's own Python client against
a running Myna on this machine. No test reaches past it: the browser's are
held there, and MLflow's client is told to report to nobody.

## The code

- `main.co` serves the pages; `myna/main.co` registers the workbench's
  routes, for Myna's own server and for an app that is to answer them;
  and `myna/host.co` is what an app needs to serve its own pages inside
  Myna's frame.
- `myna/workspace.co` is the storage: the workspace's folder and what
  its projects share, and the open project's files and logs.
- `myna/projects.co` is the workspace's registry of projects (each known
  by its name), where each one's server answers, an app joining a
  workspace, and a project's programs: compiled, stamped and run. The
  Projects page is written by Build from `design/`
  (`generated/projects.co`), its own code in `custom/project.co`.
- `myna/tally.co` answers a table's size and its columns off its files,
  a row never read, for the pages that list every table, and reads each
  file of the runs log once for the pages and the scheduler that ask for
  the runs again and again.
- `myna/engine.co` makes a notebook into one program, runs it, stops it
  with all it began at the project's limit, and reads its output back cell
  by cell.
- `drawn/room.co` was the room (retired 2026-11-17, unhooked: a page is
  drawn from its own view at `/_drawn<path>` now); it, `drawn/room_web/`,
  `drawn/walks/` and the links `myna/web/room` and `myna/web/room-build`
  are left on disk.
- `myna/workbench.co` is the frame every page shares: the sidebar (open,
  or closed to its icons), the top bar, the search and the reader's
  theme.
- `myna/access.co` is who may do what: the workspace's users and their
  roles, the grants, the sign-in, and the derivations every page reads
  (the reader, and whether they may read, write or grant);
  `myna/tokens.co` is who calls a route: a user's token made, checked and
  taken back. Their pages, Users (also where tokens are made) and Access
  (also where a project's tables are shared), are written by Build from
  `design/` (`generated/users.co`, `generated/access.co`), their own code
  in `custom/users.co` and `custom/grants.co`.
- `myna/tables.co` asks a table as it stands, each row the newest of its
  key and none that was removed: its latest rows, a summary, a search.
  Magpie's own verbs go through every version of a row.
- `myna/queries.co` runs a query, writes it as a cell's Crow and says
  it in a line; the dashboards read saved queries through it, as Ask
  is to.
- `myna/tiles.co` refreshes a dashboard's tiles and says when one is due.
- `myna/tracking.co`, `myna/registry.co`, `myna/search.co`,
  `myna/traces.co` and `myna/serving.co` are the experiments and
  models: the store, the registry, MLflow's search grammar, traces, and
  serving and evaluation. `myna/mlapi.co` answers MLflow's HTTP API over
  them. `myna/charts.co` writes a number short for an axis or a table, and
  draws lines and points as an SVG picture; the pages' own charts are the
  kit's.
- `myna/experiments.co` is what their pages share: a moment, a run's time
  and a metric's value in words, and the series the charts draw.
- `myna/drawn.co` answers the drawn workbench (`drawn/main.co`) with the
  tables, notebooks and runs, as JSON.
- Code, Ask, Catalog, Query, Jobs, Settings, Users, Access, Projects,
  Experiments, Runs, Compare, Models, a model's page and Dashboards are
  written by Build from `design/` (`generated/`, over their own code in
  `custom/`).
- `myna/scheduler.co` is the scheduler, and `myna/schedules.co` the flows
  an app's design puts on a schedule: when each is due, its runs kept, and
  which scheduler works in a data folder.
- `design/` is the workbench's definition, as Lory's design package
  reads one: `app.yaml` (Myna, the shell: its pages in the navigation's
  order and the frame's own elements), `pages/` (each page's groups, tabs
  and elements, with the ids its HTML carries), `flows/` and `journeys/`
  (what a person does on a page and what must then be so, played by
  Lory's `studio/play.py`; the one old step-only journey,
  `journeys/shell/close-sidebar.yaml`, is not: it waits for the frame's
  Show sidebar, there only once the sidebar is closed, to have an element
  in the design). A page marked `by-hand: true` has its code written by
  hand; none is, and Build writes them all.
  `myna/design.co` holds a page's HTML to its file in a unit test, and
  Lory's `studio/conform.py` holds the running pages to it in a browser.
- `docs/book/` is the Myna Book and `site/` the article;
  `.github/workflows/pages.yml` publishes them.

The design, the screens and the plan: the architecture document and the
design canvas (private for now). The name: the myna, the clever talking
bird of every Indian town; the mark is Crow's face between two amber
quotation marks, `"(o.o)"`, the one that talks.

## License

Business Source License 1.1: `LICENSE`, in plain words in `LICENSING.md`.
Free for development, testing and non-commercial use, and for commercial
production on one machine per application; hosted services need a
commercial license (vkotinaga@gmail.com). Each version becomes
Apache-2.0 four years after it is published.
