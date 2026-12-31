#!/bin/bash
# Makes the web copies of every ad. Reads ONLY the watermarked folder; never changes the originals.
# Usage: ./encode.sh          (all ads)
#        ./encode.sh <slug>   (just one)
set -euo pipefail
cd "$(dirname "$0")"
SRC="../ads/ready-to-upload-watermarked"
OUT="public/media"
mkdir -p "$OUT"

# slug | source file | cover frame (seconds) | silent preview start (seconds)
ADS='raspberry-vs-lemon|healthy-metal-raspberry-vs-lemon-v2-WATERMARKED.mp4|10.3|9.6
supplement-graveyard|healthy-metal-supplement-graveyard-v2-WATERMARKED.mp4|8.4|3.6
914pm|healthy-metal-914pm-fridge-20s-v1-WATERMARKED.mp4|3.6|1.9
20-second-challenge|healthy-metal-20-second-challenge-v3-WATERMARKED.mp4|3.4|2.2
apology-from-your-tablets|healthy-metal-character-ugc-v2-WATERMARKED.mp4|1.6|0.2
drink-it-instead|healthy-metal-drink-it-instead-20s-v1-WATERMARKED.mp4|4.0|1.8
made-to-drink|healthy-metal-cinematic-broll-v1-WATERMARKED.mp4|6.2|8.2'

encode() {
  set -euo pipefail
  IFS='|' read -r slug file cover preview <<< "$1"
  local in="$SRC/$file" ff="ffmpeg -nostdin -v error -y -threads 4"
  $ff -ss "$cover" -i "$in" -frames:v 1 -vf scale=720:-2:flags=lanczos -q:v 5 "$OUT/$slug.jpg"
  $ff -ss "$preview" -t 5 -i "$in" -an -vf "scale=480:-2:flags=lanczos,fps=24" -c:v libx264 -preset slow -crf 31 -pix_fmt yuv420p -movflags +faststart "$OUT/$slug-preview.mp4"
  # Plays everywhere: phones, and any browser without AV1
  $ff -i "$in" -vf scale=720:-2:flags=lanczos -c:v libx264 -preset slow -crf 28 -pix_fmt yuv420p -c:a aac -b:a 128k -ac 2 -movflags +faststart "$OUT/$slug-720.mp4"
  # Sharper copy for large screens
  $ff -i "$in" -c:v libsvtav1 -preset 6 -crf 47 -svtav1-params lp=4 -pix_fmt yuv420p -c:a aac -b:a 128k -ac 2 -movflags +faststart "$OUT/$slug-1080.mp4"
  echo "done $slug"
}
export -f encode; export SRC OUT SVT_LOG=1
echo "$ADS" | grep -E "^${1:-.*}\|" | tr '\n' '\0' | xargs -0 -n1 -P3 bash -c 'encode "$0"'
du -ch "$OUT"/* | tail -1
