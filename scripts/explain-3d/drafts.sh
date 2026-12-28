#!/bin/bash
# drafts.sh "<python args>" ... : 動いている本番の描画をすべて一時停止して、下描きだけ先に回す
cd "$(dirname "$0")"; P=""; for p in $(pgrep -f "venv/bin/python scenes/"); do s=$(ps -o stat= -p $p); case "$s" in T*) ;; *) P="$P $p";; esac; done
[ -n "$P" ] && kill -STOP $P
for j in "$@"; do ./venv/bin/python $j 2>&1 | grep -E "RENDERED|rror:|line [0-9]+" | grep -v CUEW; done
[ -n "$P" ] && kill -CONT $P
exit 0
