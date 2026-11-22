# The Code

Myna is a Crow program of parts, laid out as Magpie's repository is.

| File | What it does |
|---|---|
| `main.co` | Serves the pages |
| `myna/workspace.co` | The storage: the workspace's folder and what its projects share, the open project's files and logs |
| `myna/projects.co`, `project.co` | The workspace's registry of projects, an app joining a workspace, a project's programs compiled and run; the Projects page |
| `myna/access.co`, `tokens.co` | The workspace's users, their grants, the sign-in and the tokens |
| `myna/tokens.co` | Who calls a route: a user's token made, checked and taken back |
| `myna/tally.co` | A table's size and its columns, read off its files and never off its rows |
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
| `myna/charts.co` | The experiments' charts, as SVG |
| `myna/query.co`, `dashboards.co` | The workbench's pages written by hand |
| `generated/`, `custom/` | The pages Build writes from `design/` (Ask, Catalog, Jobs, Settings, Users, Access), and their own code |
| `myna/experiments.co`, `runs.co`, `models.co` | The experiments' and models' pages |
| `scheduler.co` | The scheduler |

Nothing in Myna changes Crow's compiler. A bug Myna met in Crow was fixed
in Crow, with its test, before Myna went on: 31 of them so far, in
three of Crow's commits (f448e81, ce4683d and 8a96a3a).
