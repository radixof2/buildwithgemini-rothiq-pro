#!/usr/bin/env bash
set -e

INPUT_FILE="${1:-demo.webm}"
OUTPUT_GIF="${2:-assets/demo.gif}"

mkdir -p assets simple-agent/assets

if [ -f "$INPUT_FILE" ]; then
  echo "Converting $INPUT_FILE to optimized looping GIF: $OUTPUT_GIF..."
  ffmpeg -y -i "$INPUT_FILE" -vf "fps=12,scale=800:-1:flags=lanczos,split[s0][s1];[s0]palettegen[p];[s1][p]paletteuse" -loop 0 "$OUTPUT_GIF"
  cp "$OUTPUT_GIF" simple-agent/assets/demo.gif
  echo "Successfully created $OUTPUT_GIF and simple-agent/assets/demo.gif!"
else
  echo "Input file $INPUT_FILE does not exist yet."
fi
