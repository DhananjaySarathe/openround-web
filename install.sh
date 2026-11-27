#!/usr/bin/env bash
set -euo pipefail

printf "\n\033[1;34m● OpenRound\033[0m — 100%% Free Local AI Coding & Code-Defense Simulator\n"
printf "  Checking your macOS / Linux setup...\n\n"

# 1. Verify Node.js >= 18
if ! command -v node >/dev/null 2>&1; then
  printf "\033[1;31m[!] Node.js is not installed yet.\033[0m\n"
  if [[ "$(uname -s)" == "Darwin" ]]; then
    printf "    Install Node.js LTS from https://nodejs.org (or run: brew install node)\n"
  else
    printf "    Install Node.js LTS from https://nodejs.org\n"
  fi
  printf "    Then re-run this exact command!\n\n"
  exit 1
fi

NODE_MAJOR=$(node -p "process.versions.node.split('.')[0]")
if [[ "$NODE_MAJOR" -lt 18 ]]; then
  printf "\033[1;31m[!] Node.js v18+ is required (found $(node -v)).\033[0m\n"
  printf "    Download the latest LTS installer at https://nodejs.org and re-run.\n\n"
  exit 1
fi
printf "  \033[0;32m✓\033[0m Node.js $(node -v) detected\n"

# 2. Ensure Git is present so npx can fetch github:DhananjaySarathe/openround
if ! command -v git >/dev/null 2>&1; then
  printf "\033[1;31m[!] Git is required to fetch OpenRound.\033[0m\n"
  printf "    Install Git (xcode-select --install on Mac) and re-run.\n\n"
  exit 1
fi

# 3. Check for any supported Free / Subscription AI CLI; auto-install OpenCode ($0 free models) if none found
export PATH="$HOME/.opencode/bin:$HOME/.local/bin:/opt/homebrew/bin:/usr/local/bin:$PATH"
HAS_AI=0
for cli in claude codex gemini opencode ollama; do
  if command -v "$cli" >/dev/null 2>&1; then
    printf "  \033[0;32m✓\033[0m AI CLI detected: %s\n" "$cli"
    HAS_AI=1
    break
  fi
done

if [[ "$HAS_AI" -eq 0 ]]; then
  printf "  \033[0;33m➜\033[0m No AI CLI detected yet — installing OpenCode CLI (\$0 built-in free models)...\n"
  curl -fsSL https://opencode.ai/install | bash
  export PATH="$HOME/.opencode/bin:$PATH"
  printf "  \033[0;32m✓\033[0m OpenCode CLI installed!\n"
fi

printf "\n  \033[1;34m➜\033[0m Launching OpenRound in your browser (http://127.0.0.1:4321)...\n\n"
exec npx --yes github:DhananjaySarathe/openround
