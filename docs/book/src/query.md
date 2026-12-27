# Query and the Catalog

## The Catalog

The Catalog (`/catalog`) lists the open project's tables, each a Magpie
log in its data folder, with their rows and columns; the one picked shows
its first thousand rows, each the newest of its key. A table with a
damaged file is listed with no rows, and says what is wrong with it when
it is picked. The tables other projects of the workspace share with it
are listed apart, each named `project:table`
([Sharing tables](workspace.md)). **Query this table** opens the Query
page on it.

## Query

The Query page (`/query`) asks one of Magpie's reading verbs of a
table, as a form:

- **Latest rows**: the rows written last, the newest first, in the
  columns named, or all.
- **A summary**: grouped by columns, a column reduced by sum, count,
  mean, min, max, std, var, first or last, over the rows a predicate
  admits.
- **A search** of a text column: words, phrases, prefixes (`kit*`) and
  fuzzy words (`kitchn~`).
- **The newest run**: the rows a program's newest run wrote to a table
  that marks each row with its `run`.

The answer is a table and, for a summary, bars. The table asked is one
of the project's own or one shared with it.

A question is asked of the table's rows as they stand. A log keeps a
row's older versions, and a row that a page removes is one more version,
marked `_removed`; a summary counts each row once, a search finds what a
row holds now, and a removed row is in no answer.
Magpie's own `summary` and `search`, in a program, go through every
version the log still holds. In a notebook, `use myna.tables` gives the
page's: `tables.latest`, `tables.summary` and `tables.search`, which
take what Magpie's take.

A query is saved by name as a file of the project, `queries/<name>.json`,
and opened again from the list. One is saved over only by the reader who
opened it or saved it, and not where another reader has changed it since.
**Open as notebook** writes it as the first cell
of a new notebook, so a question asked as a form can grow into a
program. **Pin to** puts it on a dashboard.
