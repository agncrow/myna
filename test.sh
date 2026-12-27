#!/bin/bash
# Myna's tests: every part's blocks, interpreted, and those of three parts
# (the schedules, MLflow's API, the experiments) compiled too.
#
#   ./test.sh [crow]
#
# The tests make and remove a workspace of their own, test_data/ (MYNA_DATA),
# and refuse to run in myna_data/, the workspace people work in. It lies
# inside the checkout so that the programs a notebook runs find the packages
# in crow_modules/. What an earlier run or a server left there is removed
# first; a workspace named in the shell this is run from is no part of them.
set -euo pipefail
crow="${1:-crow}"
cd "$(dirname "$0")"
export MYNA_DATA=test_data
unset MYNA_WORKSPACE
rm -rf test_data
parts="myna/tally.co myna/tables.co myna/workspace.co myna/engine.co myna/queries.co myna/tiles.co myna/projects.co myna/access.co myna/tokens.co myna/schedules.co myna/host.co myna/workbench.co myna/design.co myna/tracking.co myna/search.co myna/registry.co myna/traces.co myna/mlapi.co myna/charts.co myna/experiments.co myna/serving.co myna/drawn.co tests/saves.co docs/book/site.co"
for part in $parts; do
    echo "== $part"
    "$crow" test "$part"
done
# the pages Build writes from design/ (generated/), their own code
# (custom/) and the tests carried over from the pages they replace
# (tests/pages/)
for part in generated/*.co custom/*.co tests/pages/*.co; do
    echo "== $part"
    "$crow" test "$part"
done
for part in myna/schedules.co myna/mlapi.co myna/experiments.co; do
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
# the Code page's editor in a real browser (its widget and the program it
# mounts, built for the web first), against a stand-in for the page
chrome="${MYNA_CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
if [ "${SKIP_BROWSER:-}" != 1 ] && [ -f tests/editor/browser.py ] && [ -e drawn/crow_modules/lory ] && [ -x "$chrome" ]; then
    echo "== tests/editor/browser.py"
    (cd drawn && "$crow" build --target web edit.co)
    python3 -I tests/editor/browser.py
else
    echo "== tests/editor/browser.py skipped: SKIP_BROWSER=1, or Lory is not installed in drawn/crow_modules/, or there is no Chrome (\$MYNA_CHROME names another)"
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
# every page held against its design (design/) in a browser, and every
# flow and journey of the design played step by step, on Web, Phone, VR and
# AR: what the unit tests cannot see (layout, sideways scroll, what the
# headset draws, VR against AR, the frame, what a person does and what must
# then be so). No headset is needed; Lory's studio is beside this checkout
# (or at $LORY), its drawn page with it.
#
# Where CONFORM_AT names a running app (CONFORM_AT=http://127.0.0.1:3800)
# they are held there, and a flow that writes the app's own rows (writes:)
# is played only with PLAY_OWN_ROWS=1, which is for a copy of the app
# alone; a flow played as a made-up reader (`reader:`) only where
# PLAY_READERS names its workspace's readers file. Where nothing is named, a
# copy of this checkout is made in a scratch folder (its links pointed
# where these point) and served on a free port (PLAY_PORT names one) with a
# scratch workspace of its own, a made-up experiment, two runs and a model
# logged in it first (tests/play_runs.co): held, then played signed out (the
# model taken back first: the flows begin on a registry with none), as a
# workspace with no users is its one reader's; then tests/play_readers.co adds two
# made-up users to that workspace (an admin and a member, their passwords
# made up there and kept in the scratch folder alone) and a made-up project,
# and the flows that say a reader are played signed in as them, Users and
# Access held as the admin; then the copy is stopped and removed.
# SKIP_PLAY=1 skips the flows, SKIP_BROWSER=1 both.
conform="${LORY:-$PWD/../lory}/studio/conform.py"
play="${LORY:-$PWD/../lory}/studio/play.py"
tools="$(dirname "$play")/../packages/design"
at="${CONFORM_AT:-}"
app="$PWD"
own=""
if [ "${PLAY_OWN_ROWS:-}" = 1 ]; then own="--own-rows"; fi
readers="${PLAY_READERS:-}"
served=""
scratch=""
stop_copy() {
    if [ -n "$served" ]; then
        kill $(pgrep -P "$served") "$served" 2>/dev/null || true
        wait "$served" 2>/dev/null || true
        served=""
    fi
    if [ -n "$scratch" ]; then rm -rf "$scratch"; scratch=""; fi
}
trap stop_copy EXIT
# (the flows that are played as a made-up reader, and those that are not)
as_reader=()
signed_out=()
for f in design/flows/*.yaml; do
    id="$(sed -n 's/^  id: *//p' "$f" | head -1)"
    if grep -q '^  reader:' "$f"; then as_reader+=(--flow "$id"); else signed_out+=(--flow "$id"); fi
done
for f in design/journeys/*.yaml; do
    [ -f "$f" ] && signed_out+=(--journey "$(sed -n 's/^  id: *//p' "$f" | head -1)")
done
if [ "${SKIP_BROWSER:-}" = 1 ] || [ ! -f "$conform" ] || [ ! -f "$play" ]; then
    echo "== the design in a browser skipped: SKIP_BROWSER=1, or Lory's studio is not at ../lory (or \$LORY)"
elif [ -z "$at" ]; then
    echo "== a copy of Myna served on a scratch workspace, to hold and play"
    scratch="$(mktemp -d)"
    app="$scratch/myna"
    rsync -a --exclude .git --exclude test_data --exclude myna_data --exclude .crow --exclude .crow_build --exclude target --exclude .DS_Store ./ "$app/"
    # (each link of the copy pointed, by its whole path, where this checkout's points)
    python3 -I -c '
import os, sys
src, dst = sys.argv[1], sys.argv[2]
for d, dirs, files in os.walk(dst):
    for n in dirs + files:
        p = os.path.join(d, n)
        if os.path.islink(p):
            orig = os.path.join(src, os.path.relpath(p, dst))
            os.unlink(p)
            os.symlink(os.path.realpath(orig), p)' "$PWD" "$app"
    port="${PLAY_PORT:-$(python3 -I -c 'import socket; s = socket.socket(); s.bind(("127.0.0.1", 0)); print(s.getsockname()[1])')}"
    sed "s/\[3800\]/[$port]/; s/serve\[3800,/serve[$port,/" main.co > "$app/main.co"
    mkdir -p "$scratch/data"
    # (an experiment and a run of it, made up, for the pages that show runs)
    # (the drawn page's web folder named from this checkout, before the copy is entered. The program that
    # draws there is a build of Lory's, which a clone has none of: every page would stand black in a headset)
    drawn_web="$(cd "${LORY:-$PWD/../lory}/packages/drawn/web" && pwd -P)"
    if [ ! -f "$drawn_web/build/crow.js" ]; then
        echo "== Lory's drawn page (examples/drawn), built for the web: what a headset is shown of each page"
        (cd "$drawn_web/../../../examples/drawn" && "$crow" build --target web main.co)
    fi
    (cd "$app" && MYNA_DATA="$scratch/data" "$crow" run -i tests/play_runs.co)
    (cd "$app" && MYNA_DATA="$scratch/data" CROW_DRAWN="$drawn_web" exec "$crow" run -i main.co > "$scratch/serve.log" 2>&1) &
    served=$!
    i=0
    until curl -s -o /dev/null -m 5 "http://127.0.0.1:$port/settings"; do
        if ! kill -0 "$served" 2>/dev/null || [ $i -ge 900 ]; then echo "   the copy did not start:"; tail -20 "$scratch/serve.log"; exit 1; fi
        sleep 2; i=$((i+2))
    done
    echo "   served on port $port after ${i}s"
    at="http://127.0.0.1:$port"
    own="--own-rows"
fi
if [ -n "$at" ]; then
    echo "== the design, in a browser at $at"
    python3 -I "$conform" "$app/design" --at "$at"
    if [ "${SKIP_PLAY:-}" != 1 ]; then
        if [ -n "$served" ]; then
            # (the made-up model taken back: the flows begin on a registry with none)
            (cd "$app" && MYNA_DATA="$scratch/data" "$crow" run -i tests/play_runs.co take-back-the-model)
        fi
        echo "== the flows and journeys, played at $at"
        python3 -I "$play" "$app/design" --at "$at" --tools "$tools" --kit "$tools/../kit" --crow "$(command -v "$crow")" --app "$app" $own "${signed_out[@]}"
        if [ -n "$served" ]; then
            echo "== two made-up readers added to the copy's workspace"
            (cd "$app" && MYNA_DATA="$scratch/data" "$crow" run -i tests/play_readers.co "$scratch/readers.json")
            readers="$scratch/readers.json"
        fi
        if [ -n "$readers" ] && [ ${#as_reader[@]} -gt 0 ]; then
            echo "== the flows played as a made-up reader, at $at"
            python3 -I "$play" "$app/design" --at "$at" --tools "$tools" --kit "$tools/../kit" --crow "$(command -v "$crow")" --app "$app" $own --readers "$readers" "${as_reader[@]}"
            echo "== Users and Access, in a browser as the made-up admin"
            python3 -I "$conform" "$app/design" --at "$at" --page users --page access --readers "$readers" --as admin
        elif [ ${#as_reader[@]} -gt 0 ]; then
            echo "== the flows played as a made-up reader skipped: set PLAY_READERS to the readers file of the workspace at $at"
        fi
    else
        echo "== the flows and journeys skipped: SKIP_PLAY=1"
    fi
fi
stop_copy
echo "every test passed"
