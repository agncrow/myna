# Myna as a platform: workspaces, projects, dashboards and apps

Written 2026-11-07, while finch's pages were being rebuilt as a project
on Myna, and settled with its owner in three rounds. It sets out the
design so the later parts (users and access, the workspace server) are
built on the same terms as what is built now. The parts not built yet
are marked so.

## The rule

**Code is files in a repository; data is logs in Magpie.** Magpie is a
data store, not a place for development: no notebook, query, dashboard,
schedule or setting is kept as rows. They are files, and git keeps their
history. What the system produces — tables, a run's output and status,
an experiment's metrics, a model's artifacts, a tile's cached answer —
is data, and is kept in the project's data folder as logs and files.

## The three words

**Workspace.** The unit of people, access and sharing. A workspace holds
its projects, its users and their roles, the grants that say what each
user may do in each project, and the tables its projects share with one
another; a company with several teams runs several. It is a folder of
records, each a Magpie log — `_projects`, `_servers`, `_users`,
`_grants`, `_shares` — beside its name (`workspace.json`): records about
people and folders, not code. Workspaces, below, sets it out.

**Project.** A git repository and its data folder. Every project is a
repository, an exploration included: someone exploring data gets a
project of their own, so it can be granted, backed up and retired on its
own. The repository is a Crow project: a `crowfile` naming its
dependencies, the manifest `myna.json`, its notebooks, queries and
dashboards as files, and — for an app — its pages, modules and programs.
The data folder (`data/` unless the manifest or the workspace says
otherwise) holds the logs its programs and notebooks write, copied data,
runs, experiments, models and tile caches. It is not committed. A
project may name several data folders (paper and production, say; not
built yet).

```
project/
  crowfile          deps: magpie; myna, lory, kite for an app
  myna.json         name, data folder, programs, dashboards, jobs' schedules, settings
  notebooks/        each a .co program with cell marks (below)
  queries/          each a saved query, one JSON file
  app/              an app's pages (scanner.co, …)        — app projects
  finch/            its modules                            — app projects
  jobs/             its programs (import.co, parity.co)    — app projects
  main.co           use myna; Myna's pages and the app's   — app projects
  css/app.css       the app's look                         — app projects
  data/             the logs and artifacts (not committed)
```

One shape for every project: an exploration is the lines not marked for
an app; an app adds the rest. New project makes the folder, runs
`crow install` and `git init`, and ignores `data/`, `bin/` and the
build's caches.

**Dashboard.** A page of a project that shows its data and acts on it:
inputs, buttons and tables, not only charts. Two kinds, one list under
Dashboards in the project's sidebar:

| Kind | Made where | Kept as | For |
|---|---|---|---|
| Tile dashboard | Myna's own pages, from saved queries | an entry in `myna.json` | a quick view, no code |
| App page | Crow code in the repository (`app/scanner.co`) | the file | a real UI: inputs, actions, orders |

A dashboard made in Myna's pages is written into `myna.json` as it is
made; there is nothing to export. A tile's answer is cached under
`data/.tiles/`.

## Workspaces

Written 2026-11-11, when the first app (finchdash) and Myna's own server
ran side by side and turned out to be two workspaces: each kept its
users, its grants and its registry in the `myna_data/` beside its own
program, so a user added in one was unknown in the other, a project
could be closed from under its own app, and nothing one project held
could be read from another.

**A workspace is a folder of records.** Whichever program serves, the
records it reads are the workspace's folder's:

| Record | Holds |
|---|---|
| `workspace.json` | the workspace's name |
| `_projects` | the registry: each project's name, its folder, its data folder, what it is |
| `_servers` | where each project's own server answers (and the workspace's own), noted as it starts |
| `_users` | who may sign in, each with a workspace role: admin or member |
| `_grants` | a user's role on a project: viewer, editor or owner |
| `_shares` | a table of one project shared with another, or with every project |
| `_tokens` | who may call a route: a token's hash, its user, what it is for |
| `_prefs` | what a reader prefers: the theme, whether the sidebar is closed |

**A workspace has one server of its own, and one per app.** The
workspace's own server is Myna's (`crow run main.co` in Myna's checkout,
whose `myna_data/` is the workspace's folder). It serves the projects
that have no app — one open at a time, the others a click away — and the
scratch project while none is open, and it is where a project is made or
added. An app project has a server of its own (its `main.co`), which
serves that one project for as long as it runs: `myna.ready` notes the
folder it started in (`myna_data/.app` beside the app), and from then on
nothing closes that project or opens another in its place. Each server
notes its address in `_servers` as it starts, so the Projects page of
every server lists every project of the workspace with where it answers,
and the sidebar's top — the workspace's name, the project's — leads
there.

**A project joins a workspace.** An app is a workspace of its own until
it joins one: its records are then in its own `myna_data/`, which is one
person's one project on their own machine. Join
(`projects.join_workspace`) takes the workspace's folder by its whole
path, registers the project in that workspace and writes the pointer
`myna_data/.workspace` beside the app; from then on the app reads the
workspace's users, grants, registry and shares, and Leave
(`projects.leave_workspace`) undoes it. `MYNA_WORKSPACE` in the
app's environment names the workspace too, and wins: that is how a
server that starts apps will tell each one where it belongs. The pointer
is about this machine, and is not committed. Where the folder it names
is not at its place (a folder moved, a disk not mounted, which leaves an
empty folder or none) the app makes none there, and keeps nothing of the
workspace's until it is back: an empty folder would be a workspace with
no users, which takes whoever comes for its admin. Nobody is let in
meanwhile, nor where the pointer cannot be read or says nothing.

**A project is known by its name.** The manifest's `name` (the folder's
own where it gives none) is the project's name in its workspace, and the
registry holds one folder per name: a second folder under a name another
project holds is refused while that folder is still a project, and takes
the name over where it is gone, so a project moved keeps its grants and
its shares. Grants and shares name the project, never its folder — a
reader names a project, never a path — and a folder holds its name's
grants and shares only while the registry says the name is its own. A
project renamed in its manifest is a new name to the workspace: its
grants and shares stay under the old one until they are given again.

**Access is the workspace's.** One list of users, and a grant per user
and project. Every server of the workspace reads the same two logs, so a
user added on the workspace's own server signs in to an app that joined
it, and a grant given on either holds on both. A page checks the reader's
grant on its server's project before it reads or writes: a viewer reads
(and refreshes a dashboard), an editor writes, an owner grants and
shares, and an admin does all three everywhere. Users who are there and
cannot be read are not a workspace without users, which takes whoever
comes for its admin: every page then asks for a sign-in, and nobody
passes it. The sign-in is Crow's cookie, which a new password ends; it is
sealed with `CROW_SECRET` or, where none is set, with a key of
the server's own folder: servers on one machine started with the same
`CROW_SECRET` share a reader's sign-in, and otherwise each asks for its
own.

**Projects share tables.** A project's owner, or an admin, shares one of
its tables with another project, or with every project of the workspace
(the Access page). The other project reads it under `project:table`: its
Catalog lists it apart from its own, its Query page asks it, a tile of
its dashboards draws it, and a program reaches it through
`workspace.at['project:table']`. Whoever may read the project may read
what is shared with it; nobody writes it there; and a share taken back is
gone from every page at once, since the name is resolved against
`_shares` at each read. What is shared is a table: the record's shape
leaves room for a model or a saved query later.

**What this leaves as it was.** The project a workspace's own server has
open is still one pointer for every reader of that server
(`myna_data/.project`): a process and a checkout per reader (A workspace
many people use at once, below) end that. An address in `_servers` is
where a server last started, not a promise that it is up: the server
that starts and stops apps will know. The HTTP routes had answered
without asking who calls — a page has a session and a route has none —
and Myna's own now ask for a token once the workspace has users (Access
to data, below); an app's own routes are the app's to guard the same
way.

## Making a dashboard, in finchdash

Three ways, by who is making it.

**A view with no code**, by anyone with an editor's grant. On the Query
page, pick a table (`report_trades`), a verb (Newest run), the columns,
and Run; Save it as a named query (`P&L by symbol`); Pin it to a
dashboard, new or existing. On the Dashboards page, New dashboard names
one; Add tile picks a saved query and how to draw it (table, number,
bars; Kite's lines and candles later); tiles are moved and removed in
place; a refresh interval is set; a program and its parameters are
named, so Run runs it and then refreshes the tiles. Every step writes
`finchdash/myna.json`, and the Code page (or git) commits it.

**A table written by a notebook**, by someone exploring. A notebook
`notebooks/gate_study.co` reads the day's bars and writes
`data/gate_by_minute`; the Jobs page schedules it (its schedule in
`myna.json`); queries over the table are pinned as above. The notebook
is the dashboard's program; the file is its code.

**A page with inputs and actions**, by a developer. On the Code page or
in any editor, a file `app/orders.co` holds the page: its variables are the
inputs, its functions the actions, its `render` view draws them inside
`myna.screen[…]` (the example above). Two lines register it: in
`main.co`, `page['/orders', orders.render]`; in `myna.json`,
`{"name": "Orders", "page": "/orders"}` under `dashboards`, so the
sidebar lists it with the others. `crow run main.co`, or Compile, and the
page is there. Its tests are Crow's own, in the file (`app[render]`,
`click`, `change`, as finch's views are tested), and the commit is git's.

## What Myna keeps where

| | Was (rows in the data folder) | Is (2026-11-07) |
|---|---|---|
| Notebooks and their versions | `_notebooks` | `notebooks/<name>.co`; git for history |
| Saved queries | `_queries` | `queries/<name>.json` |
| Dashboards and tiles | `_dashboards`, `_tiles` | `myna.json` (`dashboards`, each tile's query inline) |
| Schedules | `_schedules` | `myna.json` (`jobs`) |
| Settings | `_settings` | `myna.json` (`settings`; the workspace's name in the scratch project's) |
| Runs (status, time, output) | `_runs` | `data/_runs` — data, unchanged |
| Experiments, models, traces | the data folder | unchanged — data |
| Tile answers | `_tiles`, `data/.tiles/` | `data/_answers` (keyed by dashboard and title) and `data/.tiles/` |
| The project registry | `myna_data/_projects` | unchanged — records |
| The scratch work (no project open) | `myna_data/` itself | `myna_data/scratch/`, a project like any other |

**A notebook is a Crow program.** `notebooks/<name>.co` is plain Crow
with cell marks, `--- %% <title>` lines, so the file runs with
`crow run`, diffs and reviews as code, and opens in any editor; Myna's
Code page shows it as cells, runs it as one program,
and writes the file on save. A save over a file changed since it was
opened is refused with what changed.

## The layers

- **Crow** is the language and the runtime: programs, live pages (a view
  drawn on the server, its inputs bound to variables, its handlers plain
  functions), and widgets drawn in the browser.
- **Packages** are what a project depends on: **Magpie** (the data store,
  every table a log), **Myna** (the platform: the shell every page shares,
  the data services, notebooks, queries, jobs, experiments, models) and
  **Lory** with **Kite** (graphics: 2D and 3D scenes, charts, games).
- **Projects** are what people build: finchdash depends on all of the
  above and holds its own pages and programs. Myna holds nothing of any
  project.

An app is built *on* Myna the way a web app is built on a framework:
Myna is a dependency of the project, never the other way round.

## How a dashboard is built when the code lives in the project

A dashboard is a Crow page in the project's repository. Its inputs are
variables, its actions are functions, its view draws them:

```
use web, ui, frame, magpie
use myna
use finch.scanner, finch.paper

min_price = 2.0
max_price = 20.0
symbol = ''
qty = 100

fn save_settings[]
    w = magpie.batch['data/scanner_settings', frame.new[min_price = [min_price], max_price = [max_price]], by = ['key']]

fn buy[]
    placed = paper.place[symbol, 'BUY', qty]      --- the project's paper book, a log

view render[]
    return myna.screen['VWAP Scanner', stack[
        row[field['Min Price', min_price], field['Max Price', max_price], button['Save', click = save_settings]],
        table[scanner.rows[min_price, max_price], sort = true],
        row[field['Symbol', symbol], field['Qty', qty], button['Buy', click = buy, class = 'primary']]
    ]]
```

The page, the project's modules and the Myna package compile together
into one program: the project's `main.co`, which registers Myna's
standard pages (Code, Catalog, Query, Dashboards, Jobs, Experiments,
Models, and the workspace's: Projects, Users, Access, Settings) beside
the project's own and serves them. That program is **the
project's process**. Nothing of the project is loaded into Myna; Myna is
loaded into the project. The shell — the sidebar, the top bar, the theme —
comes from the package, so every project looks like Myna; the project's
`css/app.css` styles its own pages, after Myna's stylesheet, which it
imports and does not copy (`@import url("/myna-css/app.css")`: the
project's server answers it from a link `myna.builds` keeps among the web
builds). The theme is the reader's — the system's, light or dark, a
preference kept in the workspace (`_prefs`) with whether the sidebar is
closed to its icons — and the shell carries it as a class the stylesheet
sets the page's colours by, so a project writes a colour that differs by
theme once, `light-dark(light, dark)`. Every section of Myna is registered
for every app today (`myna.pages[]`): an app choosing among them is not
built. (Since Build writes the workbench's pages they are Myna's own
server's alone: What is built and what is not, below.)

A handler runs on the server, in the project's process, so it can do
anything the project's modules can: write a log, place a paper order, run
a program, read the broker's paper API. The browser is a live view of the
page and holds no logic.

## Reaching a project

**Now.** An app project's process is run from its folder (`crow run
main.co`, or the binary Compile built) and serves on its own port. A
project without an app is served by Myna's own server, the workspace's,
which lists the projects, opens one and makes new ones. Each notes its
address in the workspace, and an app that joined the workspace reads its
users, grants and shares (Workspaces, above). One person, one machine,
their own checkout.

**Later: the workspace server.** The same Myna server becomes the front
door of a workspace: sign-in, the users and their grants, the projects.
It starts an app project's process on the first visit and stops an idle
one, and forwards `/p/<project>/…` to that process — pages and their
sockets alike — after checking that the reader may see the project. The
process learns who is asking from a header the server adds, and listens
on a port only the server reaches. This needs two things in Crow's web
runtime that are not there yet: forwarding a route (HTTP and WebSocket)
to another server, and a base path, so a process serving under
`/p/finchdash/` writes its links and its socket path there. Nothing a
project builds now changes when this arrives: the unit is the process
either way.

## A workspace many people use at once

Several people work in the same workspace, on the same or different
projects, from their browsers, and none of them runs a server: one Myna
server per workspace, on a machine of its own, is the whole deployment.

- **A session is the reader's.** Each browser connection holds its own
  page state (Crow's live pages), and a signed cookie carries who is
  signed in (`sign_in`, `reader`). The project a reader is working in is
  their process's (below), never a pointer every reader shares.
- **A checkout per reader.** Code is edited in git's way: the server
  holds a bare repository per project and a checkout of it per reader
  (`users/<reader>/<project>/`). A reader's saves land in their checkout;
  Myna's Code page shows the changes and commits and pushes them; others
  pull. Two readers never write one file, and a conflict is git's to
  show. On one machine with one reader, their own checkout is all there
  is.
- **One data folder per project**, shared by every reader's checkout,
  under the workspace's data root. Magpie's design is one process writing
  a log, and the server is that process. A notebook's run, a program's
  run and an app project's process reach the logs through Myna's data
  route, which speaks Magpie's door protocol and checks the grant (Access
  to data, below): every verb given `http://…/data/<project>/<table>`
  answers as the directory would, so there is one store.
- **Users and grants** are logs of the workspace: `_users` (each with a
  workspace role, admin or member) and `_grants` (reader × project ×
  role: viewer, editor, owner). A page checks the reader's grant before
  it reads or writes a project. Passwords are hashed with Crow's
  `hash[…, 'password']` (Argon2id), and the sign-in is Crow's signed
  cookie (`sign_in`, `reader`).
- **A process per reader and project.** Crow hands a plain function no
  session fact — not the reader, not a module variable — and Myna's data
  layer is plain functions over one folder. So a process serves one
  project, fixed when it starts, and the workspace server starts one per
  reader and project (as JupyterHub starts a server per user) and
  forwards to it. The process runs in the reader's checkout, so a
  checkout per reader comes with it. On one machine, the one process is
  the reader's own.
- **Runs are processes.** A notebook or a program runs as a child process
  in the reader's checkout, under a time limit and, later, a memory limit
  and a queue, so one reader's heavy run stalls no page. Later still the
  scheduler hands runs to worker machines; the door makes the store
  reachable from them already.

What an exploration shares with an app: the project (a repository and a
data folder), Myna's pages, jobs and the scheduler, experiments and
models. What differs: no pages, no Compile and no process of its own; it
is served by the workspace server in process.

## Access to data

Every byte that is not code is in Magpie: a project's tables, its runs,
experiments, models and traces, and the workspace's own records of
projects, users and grants. What a reader may reach is the workspace's
decision, made the same way wherever the data is touched:

- **The workspace owns the data folders.** A project's data folder lies
  under the workspace's data root (`<root>/<project>/`), not in anyone's
  checkout; the manifest's `data/` is only the default for one person's
  own machine. A reader names a project, never a path, and the server
  resolves the folder and checks the grant.
- **Myna's pages check in process.** Catalog, Query, Code, Dashboards,
  Jobs, Experiments and Models read and write a project's logs only
  after the reader's grant on that project allows the verb: a viewer
  reads, an editor writes, an owner grants and shares.
- **Processes check through the server.** A notebook's run, a program's
  run and an app project's process hold no path to the logs: they are
  given a URL and a token for the run, and reach the data by Magpie's
  door protocol at a route of Myna's (`/data/<project>/<table>/<verb>`),
  which checks the token's grants and then calls the Magpie verb on the
  directory. Magpie stays a store: its one addition is a hook on the
  door, `door[root, port, allow = fn]`, a function asked per request
  with the token, the log and the verb, so Myna's check is the door's own
  and no second server is needed. A run writing a project it may only
  read is refused.
- **Myna's routes ask for a token.** A route has no session, so a call
  says who it is: `Authorization: Bearer <token>`, which MLflow's client
  sends for `MLFLOW_TRACKING_TOKEN`. A token is a user's, made by an admin
  on the Users page and shown once; the workspace keeps its SHA-256 alone
  (`_tokens`), so a token read from the log calls nothing, and a token
  taken back, or one whose user was deactivated, is refused. A call does
  what its user may in the open project — read for the routes that
  answer, write for the ones that change — and is told 401 where no token
  says who calls, 403 where its user may not (`myna/tokens.co`; MLflow's
  API, a served model and the drawn workbench's JSON ask; the version
  route does not). A token is opaque and kept by its hash, not signed and
  self-contained, so that taking one back needs no list of the refused.
- **On one machine with one reader**, the owner holds every grant, and
  the same code runs with the check always passing: a workspace with no
  users asks for no sign-in and for no token.

## Editing code

The code is edited in Myna's Code page (`/`, built 2026-11-07) or in
any editor: the page is the file tree, the cells or the text of a file,
the Run, Test and Check console, and the Git drawer over the reader's
checkout. The cell or file being edited is drawn by Lory in WebGL: the
editor began as Lory Studio (`lory/studio/`, 2026-11-07), a separate
server over a project's folder, and moved into Myna as `drawn/editor.co`
and `drawn/edit.co` when the page took it; Studio is retired, since Lory
is the graphics package, not an application. A project's notebooks are
to run in the project's folder, so a cell can `use finch.scanner`, read
the project's files by their paths and run its programs; as built, the
page runs a notebook's cells in the project's data folder, where a cell
names a table by its name alone (Not built, 3). The cells' program is
told where the server's own folder is (`MYNA_DATA`, by its whole path),
as a project's program is, so a cell that imports Myna — `use
myna.tracking` — finds the project the server has open and logs to it;
and Myna is among the packages of the scratch project, and of a project
opened on the workspace's own server that installed its packages, where
a link to it is made (an app's project names Myna in its crowfile).

How the editor is built: the Code page is a page of the workbench, so
the screen's sign-in and grant checks cover it, and the cell or file
being edited is `widget['editor', props = map[text = …, mode = …], on =
map[change = …, save = …, run = …, whole = …]]`. Its module,
`widgets/editor.js`, mounts the editor program (`drawn/edit.co`, built
for the web into `drawn/edit_web/` and served at `/edit/` — `web/` links
it beside the drawn workbench) in the widget's element, gives it the
text as props, and sends what the editor asks — the text as it is now,
Ctrl+S, Ctrl+Enter, Ctrl+Shift+Enter — as the widget's events, which
the page's handlers take as they take a field's text, so a save checks
the reader's grant as every writing handler does. No route and no token
were needed: the design had the editor reach the files through
`/code/api/…` routes with a token signed for the reader, which stays the
way for a client that is not the page itself. One editor is drawn at a
time (one WebGL context), and its context is kept between the cells
edited; the cells not being edited, and a file being read, are the
page's own markup, drawn as the editor draws them: their lines numbered,
their Crow coloured by Crow's own token rules (doc's highlighter), in
the editor's colours. The editor selects (Shift with the arrows, a drag,
a double press), copies and cuts (answering the browser's own copy and
cut events inside the reader's gesture), undoes and redoes (each edit a
replaced range, typing joined by the word) and searches (a bar drawn in
the canvas), and is drawn light or dark as the page is. A finger scrolls
it, puts the caret where it taps and selects where it rests; over a cell
that shows all its lines the wheel and the finger scroll the page. The
open files are tabs the page's address keeps; with the last one closed no
file is open.

## Myna's pages, each project's own

When a project is selected, every page of Myna reads that project: its
notebooks and queries from the repository, its catalog, runs, jobs,
experiments, models and traces from the data folder. The project's
programs are to be jobs too — the Jobs page running them, scheduling them
(the schedule in `myna.json`) and keeping their output — which is not
built yet (Not built, 3): the Jobs page schedules notebooks. The
sidebar's top names the workspace and the project and leads to the
Projects page, where the workspace's projects are; the workspace's own
pages (Projects, Users, Access, Settings) sit beside the project's.

## Graphics

A page draws a chart or a scene with a widget: the server owns the data
and hands it to the widget as props; Lory or Kite draws it in the browser
and redraws when the props change. Myna's drawn workbench (`drawn/`) is
built this way, and a project's pages use the same packages the same
way. Kite's charts (lines, candles) replace Myna's own bar and number
tiles once Kite is complete.

## What is built and what is not

Built: projects as folders with a manifest, a data folder and compiled
programs; the project registry; tile dashboards (the manifest's);
Run and Compile; every Myna page reading the open project; the project
format (finchdash/docs/project-format.md). The admin section (2026-11-07): users
and their roles, grants per project, sign-in with Crow's cookie, the
Users and Access pages, every page asking for a sign-in once the
workspace has users and showing a reader with no grant that they have
none, and the writing handlers refusing a reader without an editor's
grant (an admin needs none; a workspace with no users is one reader's,
an admin's).

Code as files (2026-11-07): notebooks, queries, dashboards, schedules
and settings are the project's files, as the table above says; New
project runs `git init`; a notebook's History lists its commits and
restores one; the scratch project is a project like any other.

The Code page (2026-11-07) absorbs the Notebooks page: the project's
files in a tree, the notebooks first, each opened as a tab; a `.co` file
as cells or as text, any other file as text; a file run, tested or
type-checked whole with the output in a console under the editor; a git
drawer with the branch, the changes, Init, Commit, Pull and Push; and
History listing a file's runs and commits. Its editor (2026-11-07) is
Lory's, drawn in WebGL in the cell or file being edited: line numbers,
Crow coloured, Tab and Shift+Tab, Enter keeping the indent, the wheel
scrolling by the pixel, Ctrl+S to save, Ctrl+Enter to run, a paste as
typed text (Editing code, above); Lory Studio's page and server are
retired.

Myna as a package (2026-11-07): the package is the folder `myna/` — the
modules, `css/`, `widgets/`, `web/` (links to the web builds) and the
scheduler — which an app names in its crowfile (`myna = '../myna/myna'`,
a release later) and imports with `use myna`. The app's `main.co` is
`myna.ready[port]` (its own folder opened as the project, the workspace
ready, the styles and widgets linked beside it, the port noted for the
scheduler), its own `serve[…, files = myna.builds[]]` — a server starts
only from a program's top level, so the line is the app's — and
`myna.pages[]`, then its own pages. A dashboard of the manifest with a
`page` is listed in the sidebar after Myna's sections; its tab on the
Dashboards page shows its program and tiles, as any other's. Myna's own
`main.co` begins with the same three lines. finchdash is the first app: `app/scanner.co` is finch's VWAP
Scanner page over the recorded day, with its inputs, its tables and its
order bar to the paper book.

An app's own widgets and web builds (2026-11-10): the page's shell reads
`widgets/*.js` from the program's folder and the server hands out one
folder of files, so an app that draws something of its own — finchdash's
charts, a Crow program drawn by Lory and Kite and built for the web —
keeps both folders itself. With a `widgets/` folder of its own modules,
`myna.ready` links each of Myna's widgets into it (the Code page's editor
beside the app's chart); with a `web/` folder holding a link to its
build, `myna.builds` links Myna's builds into it (`/edit/`, `/drawn/`
beside the app's `/charts/`) and answers `web` as the server's files.
Myna's own folders are linked whole where the app has neither, as before.
finchdash's seven pages — scanner, simulation, jobs, telemetry,
execution, budgets, reports — are built on it (2026-11-10).

Workspaces (2026-11-11; Workspaces, above): the workspace's records in
its own folder (`workspace.ws_dir`), which an app joins and leaves on its
Projects page (`projects.join_workspace`, the pointer
`myna_data/.workspace`, or `MYNA_WORKSPACE`), so the workspace's own
server and every app that joined it read one registry, one list of users
and one set of grants; an app's project fixed for as long as its server
runs (`myna_data/.app`, written by `myna.ready`: the Projects page
offers it no Close, and it opens no other); each server's address noted
as it starts (`_servers`) and shown beside each project; a project known
by its name, one folder per name, with grants kept under the name; the
workspace's name in its folder (`workspace.json`; the scratch project's
setting is read where an older Myna kept it); tables shared between
projects (`_shares`, the Access page) and read as `project:table` by the
Catalog, the Query page, a dashboard's tiles and `workspace.at`. With it
the writing handlers that had no check were given one: the Experiments
and Models pages, a run's description, the Query page's Open as
notebook, and the Code page's save of a cell left open.

What was noted and left on 2026-11-11, built the same day: the Code
page's tabs close, the last one too, and are kept in the address; a cell
or a file being read is numbered and coloured; the editor selects,
copies, undoes and searches, and has a light look; the sidebar closes to
its icons; the reader chooses the theme (`_prefs`); a notebook's cell
that imports Myna logs to the open project (the cells' program is told
`MYNA_DATA`, and Myna is linked among the project's packages); Myna's
routes ask for a token once the workspace has users (`_tokens`,
`myna/tokens.co`); and an app imports Myna's stylesheet instead of
copying it (`/myna-css/app.css`).

The workbench's pages written by Build (2026-11-20) are files of Myna's
checkout, `generated/` and `custom/`, and no part of the package, so
Myna's own server alone serves them. `myna.pages[]` registers the
workbench's routes (MLflow's API, a served model, the drawn workbench)
and no page. An app serves its own pages in Myna's frame by
`myna/host.co` (`host.ready`, `host.builds`), and `host.elsewhere`
answers each address of the workbench's pages with a page that says whose
it is and links to it on the workspace's own server. With the Projects
page there alone, no page of an app offers Join or Leave: a program run
in the app's folder calls them, or `MYNA_WORKSPACE` names the workspace.

One scheduler works in a data folder (`myna/schedules.co`): a second one
started there ends, one whose server opens a project that has its own
waits, and it runs an app's flows on a schedule beside the notebooks.

Not built, in the order to build it:

1. The rest of access: a token for a page's own calls — the drawn
   workbench's page and an app's routes that its pages call (finchdash's
   bars) send none, so in a workspace with users the first is refused and
   the second is the app's to guard; a member making their own tokens;
   the data route, and Magpie's `allow` hook on the door (waiting on a
   Magpie change under way).
2. Myna as a released package (a tag, the web builds shipped with it);
   an app choosing which of Myna's sections it serves.
3. Programs as scheduled jobs; a runner that builds, starts and stops a
   project's server, so an address the workspace holds is a server that
   is up; a notebook's cells run in the project's folder, as its programs
   are, so one path names a table in both.
4. Runs reaching the store through the door; a process and a checkout
   per reader, and with them a project open per reader instead of per
   server; the workspace server and its forwarding; several data folders
   per project.
5. The editor's monospaced face (Lory's atlas draws one font), replace
   beside its search, and a triple press for a line; an app's charts in
   the light theme (finchdash's keep their dark panels: its chart program
   draws one look).
6. Sharing more than tables (a model, a saved query, a dashboard), and a
   project's rename carrying its grants and shares with it.
7. In a headset (retired 2026-11-17, see Phase 6 below: a page is now
   drawn from its own view at `/_drawn<path>`): the room (`/room/`,
   **Headset** in the sidebar) showed
   any page of Myna or of an app in a window before its reader, sized
   and stood as a headset's guidelines ask, its charts standing out of
   it, and does on the page what the reader does in the room
   (2026-11-12: first a wall of panels folded about the reader, then,
   measured with Lory Studio and found too small and too wide, the
   window; the README's section and the book's chapter say how). Not
   built of it: a picture taken every frame (a page that moves is
   pictured a few times a second), a page past eight tiles, a widget
   that is no chart (the editor is a blank), browsers that draw no
   markup into a picture, a token for a page's own calls once the
   workspace has users; and as the window it has been walked on a desk,
   not yet worn. The drawn workbench (`/drawn`), written by hand
   before it, was opened in a real Quest 3 that day and stays at its
   address for the runs in three dimensions.

## Phase 6 of one view, four surfaces (2026-11-17)

Crow draws one `ui` view on four surfaces: as HTML on a desktop and on a
phone (its mobile theme), and drawn by Lory in a VR or an AR headset
(`/_drawn<path>`, which reads the page's semantic tree and never its
CSS). Phase 6 brought finchdash and Myna's own pages to it. What changed:

- **The sidebar on a phone.** On the mobile surface (Crow's mobile theme:
  a coarse pointer with a side under 600px, or `data-surface="mobile"`)
  the sidebar opens shut: the mark and a **Menu**, which opens the
  sections and shuts them again. The Menu is a disclosure the phone holds
  alone (`_phone_menu` in `myna/workbench.co`, `hidden` in the view, shown
  by `css/app.css` on the mobile surface), so nothing is sent, every page
  opens with it shut, and a desktop and a headset never see it. A
  desktop's sidebar is as it was.
- **Sizes through tokens.** `css/app.css` writes no text size in pixels
  but through its own tokens (`--myna-mono-control`, `--myna-mono-field`,
  `--myna-quiet-control`, `--myna-label-small`, `--myna-code`), which keep
  the pixel sizes on a desktop and take Crow's (`--crow-control-font`,
  `--crow-label-font`, 14px for code) on the mobile surface; `a.button`
  takes `--crow-control-font` itself. The file tree, the open files'
  tabs, the theme's switch, the query form's labels, a model's input and
  a cell's or a file's code are no longer under 16px on a phone (14px for
  code).
- **Meaning in the view, not in classes.** The tabs of Experiments, of a
  model list and of a run were buttons with the chosen one marked by a
  class (`boardtab on`); they are the vocabulary's `tabs`, so a headset
  shows the chosen tab chosen. Their facts hold the tab's name as shown
  (`Runs`, `Prompts`, `Metrics`); an address of before (`?tab=charts`)
  still opens its tab. A dashboard tile's bars and the Query page's
  summary bars were boxes the stylesheet coloured, nothing in a headset;
  they are the vocabulary's `progress`, drawn on every surface, styled as
  the bars they were.
- **Headset.** The sidebar's **Headset** leads to the page it is pressed
  on drawn, `/_drawn<path>` (`drawn_address` in `myna/workbench.co`). The
  room that pictured pages into a window (`drawn/room.co`, `/room/`) is
  retired: out of the sidebar, `./test.sh` and the book (its chapter says
  what replaced it). Its sources are left on disk, unhooked:
  `drawn/room.co`, `drawn/room_web/`, `drawn/walks/`, `drawn/room.md` (the
  book's and the README's text on it as they were), and the links
  `myna/web/room` and `myna/web/room-build` (which still serve `/room/`
  until they are removed). Lory Studio (`/studio/`) stays.
- **finchdash.** The scanner's movers are the vocabulary's table again,
  drawn as a table by the HTML page and a headset alike; Lory's data grid
  (`widgets/grid.js` over `grid/main.co`) is unhooked, its files kept.
  The chart widget stays (what it draws, Crow's own `chart` does not; a
  headset draws it with Kite's charts, `widgets/chart.drawn.json`).

Not done then: Myna's metric charts (`myna/charts.co`) stayed pictures,
since Crow's `chart` takes moments on its x axis and draws no scatter
(they are the kit's since, drawn on every surface); the Code page's open
file and chosen tree file, a chosen button (`primary`)
among several, a table's marked rows and coloured changes, a trace's
span bars and their indent, a chart legend's colours and the code's
colours are still the HTML page's alone, each needing the drawn renderer
or the vocabulary to say more.

