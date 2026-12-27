# MLflow's Known Bugs, and How Myna Avoids Them

MLflow's issue tracker was read for bugs in the parts Myna rebuilds, and
the ones that apply are held off by design:

- **Zero is a value.** A metric's step or time of 0 is kept, not read
  as missing. (A run sent with no start, or with a start of 0, starts
  now.)
- **NaN.** NaN is stored and shown as NaN. It fails every comparison and
  sorts last.
- **History.** The history of a key never logged is an empty list, in
  step-then-time order.
- **The latest metric** is the one at the greatest step, not the last
  row written.
- **Search is parsed, never pasted into a query.**
  - Numbers compare as numbers.
  - Operators may be in any case, either quote mark may be used, and
    backticked keys are read.
  - Paging has one stable order with the id last, so no run is seen
    twice or skipped.
  - A bad page token is refused with `INVALID_PARAMETER_VALUE`.
  - A value that is missing fails every comparison, `!=` too. It is
    found with `IS NULL`, asked of parameters, tags and a trace's
    metadata; of metrics and attributes that is refused.
  - A search of registered models or versions finds no prompts, unless
    the filter asks for their tag, as MLflow's client does.
- **Long values.** A parameter over 6,000 characters, and a run's or a
  trace's tag over 8,000, is cut to that and the training goes on. An
  experiment's, a model's or a version's tag that is too long is refused.
- **Names.** An experiment's name, deleted or not, stays taken. Default
  (id 0) is made once.
- **Deleted experiments** take no new name, tag or run. Restoring one
  that was never deleted is refused: it would bring back every run of it
  that was deleted by itself.
- **Renames.**
  - A run's rename changes its name and its `mlflow.runName` tag only.
  - A registered model's rename moves its tags, aliases and versions.
- **Versions.**
  - Deleting a version removes its aliases.
  - A version made of a run's files is that run's. One that names another
    run is refused.
  - A version is named by a whole number: `1.9` is not version 1.
  - A version copied of another (`models:/price/3`) answers with that as
    its source, and keeps the files it was made of when the other is
    deleted.
  - Asked for in no order, the last changed come first.
- **A model's name** holds neither `/` nor `:`, which part its address
  (`models:/price/3`).
- **A logged model's metric** keeps the dataset it was measured on. A
  search by that dataset's name alone, with no digest, finds the model.
- **Stages.** `archive_existing_versions` archives every other version
  in the stage.
- **Files.**
  - A path with `..`, an absolute path or a backslash is refused.
  - A version's source must lie among its run's files.
  - A missing file answers with the relative path, never the server's.
- **Prompts.** A prompt is formatted in one pass, so a value's text is
  never formatted again.
- **Child runs** are listed under their parent, however deep, until a
  head sorts the runs.
