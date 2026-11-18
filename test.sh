#!/bin/bash
# Myna's tests: every part's blocks, interpreted and then compiled.
#
#   ./test.sh [crow]
#
# The tests make and remove a workspace of their own, test_data/ (MYNA_DATA),
# and refuse to run in myna_data/, the workspace people work in. It lies
# inside the checkout so that the programs a notebook runs find the packages
# in crow_modules/.
set -euo pipefail
crow="${1:-crow}"
cd "$(dirname "$0")"
export MYNA_DATA=test_data
parts="myna/tally.co myna/workspace.co myna/engine.co myna/queries.co myna/query.co myna/tiles.co myna/projects.co myna/access.co myna/tokens.co myna/dashboards.co myna/project.co myna/users.co myna/grants.co myna/code.co myna/catalog.co myna/jobs.co myna/settings.co myna/tracking.co myna/search.co myna/registry.co myna/traces.co myna/mlapi.co myna/charts.co myna/experiments.co myna/runs.co myna/serving.co myna/models.co myna/drawn.co"
for part in $parts; do
    echo "== $part"
    "$crow" test "$part"
done
for part in myna/query.co myna/dashboards.co myna/project.co myna/users.co myna/grants.co myna/code.co myna/catalog.co myna/jobs.co myna/settings.co myna/mlapi.co myna/experiments.co myna/runs.co myna/models.co; do
    echo "== $part, compiled"
    "$crow" test --compiled "$part"
done
rm -rf test_data
# what Lory draws for Myna (drawn/): the workbench (main.co) and the Code
# page's editor (editor.co, edit.co), their own tests, run where Lory, Kite
# and Lory's window are installed beside them (`cd drawn && crow install`).
# (The room, drawn/room.co, that pictured a page for a headset is retired:
# a page is drawn from its own view at /_drawn<path> by Lory's drawn page,
# held by Lory's tests/drawn. Its source is left unhooked.)
if [ -e drawn/crow_modules/lory ] && [ -e drawn/crow_modules/kite ] && [ -e drawn/crow_modules/window ]; then
    for part in main.co editor.co edit.co; do
        echo "== drawn/$part"
        (cd drawn && "$crow" test "$part")
    done
else
    echo "== drawn/ skipped: Lory, Kite and Lory's window are not all installed in drawn/crow_modules/ (cd drawn && crow install)"
fi
# a model trained, tracked, registered, evaluated and served, every number
# held to the same model trained in Python (needs scikit-learn: the venv
# MLflow's client check uses, ~/.venvs/mlflow, or MYNA_PYTHON)
python="${MYNA_PYTHON:-$HOME/.venvs/mlflow/bin/python}"
if [ -x "$python" ]; then
    echo "== tests/mlflow/house_prices.co, held to Python"
    "$python" tests/mlflow/house_prices.py "$crow"
    "$python" tests/mlflow/house_prices.py "$crow" --compiled
else
    echo "== tests/mlflow/house_prices.py skipped: no Python with scikit-learn at $python"
fi
# every page held against its design (spec/) in a browser, on Web, Phone,
# VR and AR: what the unit tests cannot see (layout, sideways scroll, what
# the headset draws, VR against AR, the frame). It needs a running app, so
# it runs when CONFORM_AT names one (CONFORM_AT=http://127.0.0.1:3800), and
# Lory's studio beside this checkout (or at $LORY). No headset is needed.
conform="${LORY:-$PWD/../lory}/studio/conform.py"
if [ -n "${CONFORM_AT:-}" ] && [ -f "$conform" ]; then
    echo "== the design, in a browser at $CONFORM_AT"
    python3 -I "$conform" "$PWD/spec" --at "$CONFORM_AT"
else
    echo "== the design in a browser skipped: set CONFORM_AT to a running app's address (and LORY, if Lory is not at ../lory)"
fi
echo "every test passed"
