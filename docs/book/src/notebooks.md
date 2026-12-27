# Notebooks

> Since 2026-11-07 the notebooks live on the Code page (`/`), the
> project's files in a tree with the notebooks first: a notebook is a
> file, `notebooks/<name>.co`, its cells marked by `--- %%` lines, and
> any `.co` file opens as cells or as text. The rest of this chapter
> holds: cells, runs, outputs, schedules and History are as described,
> with versions now the file's commits, made from the Git drawer.

The Code page (`/`) lists the open project's files, its notebooks
first. A notebook is a Crow program whose cells are marked by `--- %%`
lines.

A file opens as a tab. A tab's ✕ closes its file, and with the last one
closed no file is open until you pick one. The page's address keeps the
tabs, so a reload, or a link to the page, opens the same files.

A cell you are not editing is shown as the editor draws it: its lines
numbered, its Crow coloured. So is a file shown as text.

## Running a notebook

A run takes the cells top to bottom as **one program**, run by the crow
on the PATH in the project's data folder. So a name one cell sets is there
in the next, and a table a cell writes is a Magpie log beside the
others, which the Catalog then shows.

Under each cell are its output, its status and how long it took:

- A stop or a refusal is shown under the cell it names, by the cell's
  own line, and the cells after it are skipped.
- A run that takes longer than the project allows (60 seconds unless
  Settings says otherwise) is stopped, with every program it had started.
- A run's output is kept to its first million bytes and its last lines;
  how much was left out between is said there.
- The side panel names the variables the cells left and the tables they
  read and write.

## Keys

The cell being edited is drawn by Lory's editor (since 2026-11-07):
line numbers, Crow coloured, the caret placed by a press, the wheel
scrolling by the pixel. It is drawn light or dark as the page is.

| Key | Does |
|---|---|
| Ctrl+Enter | Save, then run the cells down to this one |
| Ctrl+Shift+Enter | Save, then run every cell |
| Ctrl+S | Save |
| Tab, Shift+Tab | Indent to the next four spaces, take four back; with lines selected, every one of them |
| Enter | A new line, indented as the one it came from |
| Home | The line's first character, then its start |
| Shift with an arrow, Home, End, Page Up or Page Down | Select from the caret |
| Ctrl+A | Select everything |
| Ctrl+C, Ctrl+X, Ctrl+V | Copy, cut, paste |
| Ctrl+Z | Undo: typing a word at a time |
| Ctrl+Shift+Z, Ctrl+Y | Redo |
| Alt or Ctrl with Left or Right | Move by a word |
| Ctrl+Home, Ctrl+End | The text's start, its end |
| Ctrl+F | Search: type what to find; Enter the next match, Shift+Enter the one before, Escape closes it |
| Escape | Cancel an edit (while the search is open: close the search) |

(Cmd stands for Ctrl on a Mac, except with the arrows: there Cmd with
Left or Right goes to the line's ends and Cmd with Up or Down to the
text's, and Alt with Left or Right moves by a word.)

A press places the caret, a drag selects, a double press selects the
word, and a press with Shift selects from the caret. The search ignores
case and has no replace. The editor draws one face, which is not
monospaced.

## History

Every save writes the file, and every run is kept with its output.
History lists the runs and the file's commits: it opens a run's output,
and restores a commit's text.

A save goes over the text the edit was opened on. Where another reader or
a program has changed that text since, nothing is written: the page says
so, and what you typed is still in the editor, to copy.

## A schedule

A notebook can run on a schedule, which the scheduler keeps (see
[Jobs and the Scheduler](jobs.md)). Each scheduled run is recorded
as the schedule's, and the Jobs page lists it.

## Logging experiments

A cell that trains a model logs into Experiments with a few calls: see
[Logging from a Notebook](logging.md).
