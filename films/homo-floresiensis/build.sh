#!/bin/sh
set -eu
HERE=$(cd "$(dirname "$0")" && pwd)
LIB=${LIB:-$(cd "$HERE/../../.lemo-opuscar" && pwd)}
export LIB
[ -f "$LIB/core/render/video.mjs" ] || { echo "Lemo Opuscar core renderer not found: $LIB"; exit 1; }
cd "$HERE"
mkdir -p assets output
curl -fL --retry 3 -o assets/lb1-cast.jpg "https://upload.wikimedia.org/wikipedia/commons/5/56/Homo_floresiensis_IMG_2938.JPG"
curl -fL --retry 3 -o assets/liang-bua-cave.jpg "https://upload.wikimedia.org/wikipedia/commons/d/d3/Homo_floresiensis_cave.jpg"
"$LIB/.venv/bin/python" - <<'PY'
from PIL import Image
for p in ["assets/lb1-cast.jpg","assets/liang-bua-cave.jpg"]:
 im=Image.open(p); im.verify()
 print("verified image",p)
PY
[ -s assets/lb1-cast.jpg ] && [ -s assets/liang-bua-cave.jpg ] || { echo "Archive asset missing"; exit 1; }
node "$LIB/core/render/still.mjs" "$HERE" 6 32 62 94 --size 1080x1920 --out "$HERE/output" --prefix frame_ 
node "$LIB/core/render/video.mjs" "$HERE" --fps 24 --workers 3 --size 1080x1920 --out "$HERE/output/homo-floresiensis-silent.mp4"
: "${VOICEOVER_URL:?VOICEOVER_URL is required}"
curl -fL --retry 3 "$VOICEOVER_URL" -o "$HERE/output/narration.mp3"
ffmpeg -y -i "$HERE/output/homo-floresiensis-silent.mp4" -i "$HERE/output/narration.mp3" -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 192k -t 120 -movflags +faststart "$HERE/output/homo-floresiensis-archive-light-table.mp4"
cp "$HERE/subtitles.srt" "$HERE/output/homo-floresiensis-archive-light-table.srt"
ffmpeg -y -i "$HERE/output/homo-floresiensis-archive-light-table.mp4" -vf "select='eq(n,0)+eq(n,576)+eq(n,1488)+eq(n,2256)',scale=270:480,tile=2x2" -frames:v 1 "$HERE/output/contact-sheet.jpg"
cp "$HERE/output/frame_6.jpg" "$HERE/output/poster.jpg"
