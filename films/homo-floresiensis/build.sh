#!/bin/sh
set -eu
HERE=$(cd "$(dirname "$0")" && pwd)
LIB=${LIB:-$(cd "$HERE/../../.lemo-opuscar" && pwd)}
export LIB
[ -f "$LIB/core/render/video.mjs" ] || { echo "Lemo Opuscar core renderer not found: $LIB"; exit 1; }
cd "$HERE"
mkdir -p assets output
# Original, rights-checked documentation photographs. No generated fossil images or placeholders.
curl -fL --retry 3 -o assets/lb1-cast.jpg "https://upload.wikimedia.org/wikipedia/commons/5/56/Homo_floresiensis_IMG_2938.JPG"
curl -fL --retry 3 -o assets/liang-bua-cave.jpg "https://upload.wikimedia.org/wikipedia/commons/d/d3/Homo_floresiensis_cave.jpg"
curl -fL --retry 3 -o assets/liang-bua-interior.jpg "https://upload.wikimedia.org/wikipedia/commons/b/b6/20160328122708_-_The_inside_of_the_Liang_Bua_hobbit_cave_%28homo_floresiensis%29_%2826066080056%29.jpg"
"$LIB/.venv/bin/python" - <<'PY'
from PIL import Image
for p in ["assets/lb1-cast.jpg","assets/liang-bua-cave.jpg","assets/liang-bua-interior.jpg"]:
 im=Image.open(p); im.verify()
 print("verified archive image",p)
PY
for f in assets/lb1-cast.jpg assets/liang-bua-cave.jpg assets/liang-bua-interior.jpg; do [ -s "$f" ] || { echo "Missing archive asset: $f"; exit 1; }; done
node "$LIB/core/render/still.mjs" "$HERE" 5 29 46 61 76 90 104 --size 1080x1920 --out "$HERE/output" --prefix frame_
node "$LIB/core/render/video.mjs" "$HERE" --fps 24 --workers 3 --size 1080x1920 --out "$HERE/output/homo-floresiensis-silent.mp4"
: "${VOICEOVER_URL:?VOICEOVER_URL is required}"
curl -fL --retry 3 "$VOICEOVER_URL" -o "$HERE/output/narration.mp3"
ffmpeg -y -i "$HERE/output/homo-floresiensis-silent.mp4" -i "$HERE/output/narration.mp3" -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 192k -t 120 -movflags +faststart "$HERE/output/homo-floresiensis-archive-light-table.mp4"
cp "$HERE/subtitles.srt" "$HERE/output/homo-floresiensis-archive-light-table.srt"
ffmpeg -y -i "$HERE/output/homo-floresiensis-archive-light-table.mp4" -vf "select='eq(n,0)+eq(n,696)+eq(n,1320)+eq(n,2160)+eq(n,2496)',scale=216:384,tile=5x1" -frames:v 1 "$HERE/output/contact-sheet.jpg"
cp "$HERE/output/frame_5.jpg" "$HERE/output/poster.jpg"
