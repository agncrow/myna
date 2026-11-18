# Myna

Myna is a workbench for data and machine learning, written in Crow over
[Magpie](https://agncrow.github.io/magpie/). It holds everything a team
does with data in one place:

- the catalog of tables;
- queries, asked as forms, and dashboards made of them;
- notebooks of Crow cells;
- experiments and models, as MLflow keeps them;
- the jobs that run all of it on a schedule.

Its work is organised in workspaces of projects. A project's code —
its notebooks, saved queries, dashboards and schedules — is files in the
project's folder, and everything it produces is a Magpie log in its data
folder, the notebooks' tables beside Myna's own records. A workspace
holds the projects, the users and their grants. There is no second
database, no Python and no JavaScript framework: the pages are Crow
views, served by Crow, in both of its modes.

## What it is made of

| Part | Written in | Kept in |
|---|---|---|
| The pages | Crow views (`use ui`) | nothing: they are derived from the logs |
| Notebooks and their runs | Crow, run by the crow on the PATH | `notebooks/*.co` in the project; the runs in `_runs` |
| Queries and dashboards | Magpie's reading verbs | `queries/*.json` and `myna.json` in the project; each tile's answer in `_answers` |
| Experiments and models | Crow, answering MLflow's own client | `_ml_*` logs and `.mlartifacts/` |
| The scheduler | a Crow program of its own | the schedules in `myna.json`; the runs in `_runs` |
| The workspace | Crow | `_projects`, `_users`, `_grants`, `_shares` in the workspace's folder |

## Reading this book

Part I walks through the workbench, one page at a time, and ends with
the workspace: its projects, its users and what the projects share. Part II is
experiments and models: what MLflow's parts are, how Myna holds them,
and how a notebook, the pages and MLflow's own client reach them. Part
III is the reference: tests, the code, and what is not built.

## The name

The myna is the clever talking bird of every Indian town. The mark is
Crow's face between two amber quotation marks, `"(o.o)"`: the one that
talks.

## Status

Every page but the model to ask is built, and that page says so. Myna's
source is at [github.com/agncrow/myna](https://github.com/agncrow/myna),
under the Business Source License 1.1 ([Licensing](licensing.md)).
