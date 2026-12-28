#!/bin/bash
# usage: queue.sh <logname> <jobfile>  — 1行=1コマンド(python引数)を順番に実行
cd "$(dirname "$0")"; L=log/$1.log; : > $L
while IFS= read -r j; do [ -z "$j" ] && continue; echo "START $j" >>$L; ./venv/bin/python $j 2>&1 | grep -E 'RENDERED|Error|line [0-9]+|rror:' | grep -v CUEW >>$L; done < $2
echo ALLDONE >>$L
