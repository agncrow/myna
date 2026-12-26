# Tests

```text
./test.sh
```

runs every part's test blocks interpreted, and those of the schedules,
MLflow's API and the experiments compiled too; then the checks against
Python ([How Experiments and Models Are Tested](ml-tests.md)); then,
where Lory's repository lies beside Myna's, it holds every page to its
design in a browser and plays the design's flows (`SKIP_BROWSER=1` leaves
both out, `SKIP_PLAY=1` the flows). `./test.sh path/to/crow` tests
another crow.

The tests make and remove a workspace of their own, `test_data/`, and
refuse to run in `myna_data/`: an early version of them, run while a
server was up, had removed the workspace it was serving.
