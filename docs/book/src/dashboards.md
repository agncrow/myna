# Dashboards

A dashboard (`/dashboards`) sets saved queries side by side as tiles.
Each tile is drawn as bars, a number or a table.

- A query is added from the dashboard, or pinned from the Query page.
- Tiles are moved and removed in place.
- A tile's answer is kept under its title, so two tiles of one dashboard
  that ask different queries have different titles.
- **Refresh now** asks every tile's query again.
- The line under a tile says which query it shows and the time its answer
  is of: when it was asked, or, over the rows a program's run wrote, when
  that run began, so figures left by an earlier run say so after one that
  failed.
- A dashboard given an interval (1 min, 15 min, 1 h or 1 d) is
  refreshed by the scheduler.

Each tile's answer is kept as a Parquet file under `.tiles/` in the
project's data folder, so a dashboard opens without asking its queries
again; it goes with its tile. The dashboards and their tiles are kept in
the project's manifest, `myna.json`, each tile holding its query.

A dashboard of a project can name a program: **Run** runs it with the
dashboard's parameters and then refreshes the tiles. A dashboard can
also name a page of the project's own app: the sidebar lists the page,
and the dashboard's tab here shows its program and tiles as any other's.
