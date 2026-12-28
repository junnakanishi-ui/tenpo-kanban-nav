#!/bin/bash
# drafts.sh "<python args>" ... : 本番の描画を一時停止して下描きだけ先に回す
cd "$(dirname "$0")"; P=$(pgrep -f "venv/bin/python scenes/" | head -1); [ -n "$P" ] && kill -STOP $P
for j in "$@"; do ./venv/bin/python $j 2>&1 | grep -E "RENDERED|rror:|line [0-9]+" | grep -v CUEW; done
[ -n "$P" ] && kill -CONT $P
