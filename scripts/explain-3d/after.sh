#!/bin/bash
# after.sh <待つログ> <自分のログ> <ジョブファイル> : 前の割り込みが終わったら、続けて割り込む
cd "$(dirname "$0")"; until grep -q ALLDONE log/$1.log; do sleep 4; done; mapfile -t J < $3; ./first.sh $2 "${J[@]}"
