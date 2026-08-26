#!/bin/bash
set -euo pipefail

# Only needed in Claude Code on the web / cloud sessions — ~/.claude is a
# throwaway per-container directory there, so it has to be reinstalled on
# every session start. On a local machine ~/.claude already persists.
if [ "${CLAUDE_CODE_REMOTE:-}" != "true" ]; then
  exit 0
fi

mkdir -p "$HOME/.claude"

# --- statusline.sh: context window usage as a bar + percentage + token counts ---
cat > "$HOME/.claude/statusline.sh" << 'STATUSLINE_EOF'
#!/usr/bin/env bash
# Claude Code statusline: shows context window usage as a bar + percentage + token counts.
input="$(cat)"

used=$(jq -r '.context_window.total_input_tokens // empty' <<<"$input")
size=$(jq -r '.context_window.context_window_size // empty' <<<"$input")
pct=$(jq -r '.context_window.used_percentage // empty' <<<"$input")

if [ -z "$used" ] || [ -z "$size" ] || [ "$size" = "0" ]; then
  echo "context: n/a"
  exit 0
fi

# Round percentage to nearest integer for the bar/label.
pct_int=$(awk -v p="$pct" 'BEGIN { printf "%d", (p + 0.5) }')

# Format token counts with thousands separators (e.g. 84000 -> 84,000).
fmt_num() {
  awk -v n="$1" 'BEGIN {
    n = sprintf("%d", n);
    len = length(n);
    out = "";
    for (i = 1; i <= len; i++) {
      out = out substr(n, i, 1);
      remaining = len - i;
      if (remaining > 0 && remaining % 3 == 0) out = out ",";
    }
    print out;
  }'
}
used_fmt=$(fmt_num "$used")
size_fmt=$(fmt_num "$size")

# 20-segment bar.
bar_width=20
filled=$(( pct_int * bar_width / 100 ))
[ "$filled" -gt "$bar_width" ] && filled=$bar_width
[ "$filled" -lt 0 ] && filled=0
empty=$(( bar_width - filled ))

bar=""
for ((i = 0; i < filled; i++)); do bar+="█"; done
for ((i = 0; i < empty; i++)); do bar+="░"; done

# Color thresholds: green < 60%, yellow < 85%, red >= 85%.
color="\033[32m"
if [ "$pct_int" -ge 85 ]; then
  color="\033[31m"
elif [ "$pct_int" -ge 60 ]; then
  color="\033[33m"
fi
reset="\033[0m"

printf "${color}[%s] %d%%${reset} (%s/%s tokens)" "$bar" "$pct_int" "$used_fmt" "$size_fmt"
STATUSLINE_EOF

chmod +x "$HOME/.claude/statusline.sh"

# --- Wire it into ~/.claude/settings.json without clobbering other keys ---
SETTINGS="$HOME/.claude/settings.json"
if [ ! -f "$SETTINGS" ]; then
  echo '{}' > "$SETTINGS"
fi

TMP=$(mktemp)
jq '.statusLine = {"type": "command", "command": "$HOME/.claude/statusline.sh"}' "$SETTINGS" > "$TMP"
mv "$TMP" "$SETTINGS"

echo "statusline installed" >&2
