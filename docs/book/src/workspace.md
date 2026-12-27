# The Workspace and Settings

## The workspace

A workspace is the unit of people, access and sharing. It holds
projects, its users and their roles, the grants that say what each user
may do in each project, and the tables its projects share with one
another. Code is files in a project; data is logs in Magpie.

The workspace is a folder of records. For Myna's own server it is
`myna_data/` beside the program, unless `MYNA_DATA` names another, and it
also holds the scratch project, the one worked in while no project is
open:

| In the workspace's folder | Holds |
|---|---|
| `workspace.json` | the workspace's name |
| `_projects` | its projects: each one's name, its folder and its data folder |
| `_servers` | where each project's own server answers |
| `_users`, `_grants` | who may sign in, and their grants on projects |
| `_tokens` | the tokens that call its routes: their hashes |
| `_prefs` | what each reader prefers: the theme, the sidebar |
| `_shares` | the tables its projects share |
| `scratch/` | the scratch project: a `crowfile`, `myna.json`, `notebooks/`, `queries/`, `data/` |

| In a project | Holds |
|---|---|
| `notebooks/<name>.co` | a notebook: a Crow program, its cells marked by `--- %%` lines |
| `queries/<name>.json` | a saved query |
| `myna.json` | the dashboards and their tiles, the schedules, the settings |
| `data/_runs` | every run and its output |
| `data/_answers`, `data/.tiles/` | each tile's last refresh and its kept answer |
| `data/_ml_*` | experiments and models ([how](mlflow.md)) |
| `data/<any other name>` | a table a program or a notebook wrote |

A log's change is a new row, and a read takes the latest row per key, so
nothing is edited in place and the history of every record is kept. A
file's history is git's.

## Projects

The Projects page (`/projects`) shows the workspace — its name, its
folder, and what this server is to it — and every project it holds, each
with where its own server answers.

A workspace has one server of its own and one per app:

- **The workspace's own server** is Myna's. It opens a project's folder
  by its whole path, which adds the project to the workspace; it works in
  that project until you close it or open another; and it makes a new
  project. While none is open it works in the scratch project.
- **An app's server** (a project with a `main.co` that uses Myna as a
  package) holds its own project for as long as it runs. Nothing closes
  that project, and the server opens no other.

An app is a workspace of its own until it joins one, by a program run in
the app's folder that names the workspace's folder, the `myna_data` of
the workspace's own server, by its whole path:

```crow,ignore
use myna.projects

joined = projects.join_workspace['/Users/ann/myna/myna_data']
```

From then on the app reads the workspace's users, grants, projects and
shares, and `projects.leave_workspace[]` undoes it. A project belongs to
one workspace: joining another leaves the one before. An app started with
`MYNA_WORKSPACE` naming the folder is in that workspace for as long as it
runs.

A project is known in its workspace by its name, the `name` of its
`myna.json`. The workspace holds one folder per name: a second folder
under a name another project holds is refused. Grants and shares are
kept under the name, so a project moved to another folder keeps them,
and a project renamed is a new name to the workspace.

## Settings

The Settings page (`/settings`) holds the workspace's name, kept in the
workspace's folder, and how long a run in the open project may take
before it is stopped (60 seconds unless set), kept in the project's
manifest. An admin changes them.

It also holds what is yours alone: the **theme** the pages are drawn
in — the system's, light or dark. The switch at the bottom of the
sidebar changes it too. The button at the top of the sidebar closes it
to its icons, each named by its tip, and opens it again. Both are kept
for you in the workspace, so every page, and every server of the
workspace, draws them alike. In a workspace with no users they are the
workspace's.

## Users and access

A workspace with no users is one person's own: the reader is the account
Myna runs as, an admin, and no page asks for a sign-in. The Users page
(`/users`) adds the first user — an admin, whatever role was asked — and
signs you in as them; from then on every page asks for a sign-in, and a
page draws nothing else until one is given. A user has a role: an admin
does everything, a member what their grants allow. The Access page
(`/access`) gives a member a grant on a project: a viewer reads it, an
editor reads and writes, an owner grants and shares too. A reader with no
grant on the open project is told so, and a reader without an editor's
grant changes nothing on a page: the handlers that write refuse them.

The users and the grants are the workspace's. Its own server and every
app that joined it read the same ones, so a user added on one signs in
on the other and a grant given on one holds on both.

Passwords are kept as Crow's password hash (Argon2id), never as
themselves, and the sign-in is Crow's signed cookie, good for thirty
days, until Sign out, or until an admin gives the user a new password: a
new password ends every sign-in made with the old one. Should the
workspace's users not be readable (a file of their log damaged, the
folder of a joined workspace gone or empty, a folder the server may not
open), every page asks for a sign-in and nobody passes it until they
are. Crow seals the cookie with `CROW_SECRET` or, where none is set,
with a key of the server's own folder: servers on one machine started
with the same `CROW_SECRET` share a reader's sign-in, and otherwise each
asks for its own.

## Tokens

A page knows who reads it by the sign-in. A route has no sign-in, so a
call to one — [MLflow's API](mlflow-api.md), a
[served model](serving.md) — says who it is with a **token**. On the
Users page an admin makes a token for a user and says what it is for.
The token is shown once: the workspace keeps its hash, never the token.
**Take back** ends it.

A call carries the token as the header `Authorization: Bearer <token>`.
MLflow's client sends it when `MLFLOW_TRACKING_TOKEN` holds it. The call
then does what the token's user may in the open project: an admin
everything, a member what their grant allows. Without a token a call is
answered 401, and 403 where its user may not.

A workspace with no users asks for no token, as it asks for no sign-in.
It still takes no change from a page of another address that is open in
the same browser: such a call is answered 403. What is still to build is
listed in `docs/platform.md`.

## Sharing tables

On the Access page a project's owner, or an admin, shares one of the
project's tables with another project, or with every project of the
workspace. The other project reads it under `project:table`:

- its Catalog lists it apart from the project's own tables;
- its Query page asks it, and a saved query over it is pinned to a
  dashboard like any other;
- a program reaches it through `workspace.at['project:table']`.

Whoever may read the project may read what is shared with it, and
nobody writes it there. A share taken back is gone from every page at
once.

## Search

The search in the top bar finds the open project's notebooks, by their
names and by what their cells hold, and its tables by name. It finds
nothing for a reader with no grant on the project.
