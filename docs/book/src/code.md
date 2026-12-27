# The Code

Myna is a Crow program of parts, laid out as Magpie's repository is.

| File | What it does |
|---|---|
| `main.co` | Serves the pages |
| `myna/main.co` | Every route of the workbench, registered for Myna's own server and for an app that is to answer them |
| `myna/host.co` | What an app needs to serve its own pages inside Myna's frame |
| `myna/workspace.co` | The storage: the workspace's folder and what its projects share, the open project's files and logs |
| `myna/projects.co` | The workspace's registry of projects, an app joining a workspace, a project's programs compiled and run |
| `myna/access.co` | The workspace's users, their grants and the sign-in |
| `myna/tokens.co` | Who calls a route: a user's token made, checked and taken back |
| `myna/tally.co` | A table's size and its columns, read off its files and never off its rows |
| `myna/tables.co` | A table asked as it stands: its latest rows, a summary, a search, over the newest row of each key and none that was removed |
| `myna/engine.co` | Makes a notebook into one program, runs it, and reads its output back cell by cell |
| `myna/workbench.co` | The frame every page shares: the sidebar (open, or closed to its icons), the top bar, the search and the reader's theme |
| `myna/queries.co` | Runs a query, writes it as a cell's Crow, and says it in a line; the dashboards read saved queries through it |
| `myna/tiles.co` | Refreshes a dashboard's tiles and says when one is due |
| `myna/tracking.co` | The experiments' store: runs, params, metrics, tags, datasets, files |
| `myna/registry.co` | Registered models, versions, aliases, stages and prompts |
| `myna/search.co` | MLflow's search grammar, parsed |
| `myna/traces.co` | Traces, spans and feedback |
| `myna/serving.co` | A model's folder, serving and evaluation |
| `myna/mlapi.co` | MLflow's HTTP API over the store, the registry, the search and the traces |
| `myna/charts.co` | Lines and points drawn as an SVG picture, and a number written short for an axis or a table (the pages' own charts are the kit's) |
| `myna/experiments.co` | What the experiments' pages share: a moment, a run's time and a metric in words, the series the charts draw |
| `myna/drawn.co` | The tables, notebooks and runs as JSON, for the drawn workbench |
| `myna/scheduler.co` | The scheduler |
| `myna/schedules.co` | The flows an app's design puts on a schedule, and which scheduler works in a data folder |
| `myna/design.co` | A page's HTML held to its design, in the pages' tests |
| `design/` | The workbench's design: its pages, their elements and what a person does on them |
| `generated/`, `custom/` | Every page of the workbench: what Build writes from `design/`, and the pages' own code |

Nothing in Myna changes Crow's compiler. A bug Myna met in Crow was fixed
in Crow, with its test, before Myna went on: 31 of them so far, in
three of Crow's commits (f448e81, ce4683d and 8a96a3a).
