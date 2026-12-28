#!/bin/bash
# first.sh <log> "<python引数>" ... : 本番の描画を止めて、こちらを先に仕上げる
cd "$(dirname "$0")"; L=log/$1.log; shift; : > $L; P=$(pgrep -f "venv/bin/python scenes/" | head -1); [ -n "$P" ] && kill -STOP $P
for j in "$@"; do echo "START $j" >> $L; ./venv/bin/python $j 2>&1 | grep -E "RENDERED|rror:|line [0-9]+" | grep -v CUEW >> $L; done
[ -n "$P" ] && kill -CONT $P; echo ALLDONE >> $L
