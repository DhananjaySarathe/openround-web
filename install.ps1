$ErrorActionPreference = "Stop"

Write-Host ""
Write-Host "● OpenRound — 100% Free Local AI Coding & Code-Defense Simulator" -ForegroundColor Blue
Write-Host "  Checking your Windows setup..."
Write-Host ""

# 1. Verify Node.js >= 18
if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
    Write-Host "[!] Node.js is not installed yet." -ForegroundColor Red
    Write-Host "    Install Node.js LTS from https://nodejs.org (or run: winget install OpenJS.NodeJS.LTS)"
    Write-Host "    Restart PowerShell afterward and re-run this command!"
    exit 1
}

$nodeVer = (node -v).TrimStart('v')
$nodeMajor = [int]($nodeVer.Split('.')[0])
if ($nodeMajor -lt 18) {
    Write-Host "[!] Node.js v18+ is required (found v$nodeVer). Update from https://nodejs.org" -ForegroundColor Red
    exit 1
}
Write-Host "  ✓ Node.js v$nodeVer detected" -ForegroundColor Green

# 2. Verify Git
if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
    Write-Host "[!] Git is required to download OpenRound." -ForegroundColor Red
    Write-Host "    Install Git from https://git-scm.com (or run: winget install Git.Git), restart PowerShell, and re-run."
    exit 1
}

# 3. Check for any supported Free / Subscription AI CLI; install OpenCode ($0 free models) if none found
$aiClis = @("claude", "codex", "gemini", "opencode", "ollama")
$foundCli = $null
foreach ($c in $aiClis) {
    if (Get-Command $c -ErrorAction SilentlyContinue) {
        $foundCli = $c
        break
    }
}

if ($foundCli) {
    Write-Host "  ✓ AI CLI detected: $foundCli" -ForegroundColor Green
} else {
    Write-Host "  ➜ No AI CLI detected yet — installing OpenCode CLI (`$0 built-in free models)..." -ForegroundColor Yellow
    npm.cmd install -g opencode-ai
    Write-Host "  ✓ OpenCode CLI installed!" -ForegroundColor Green
}

Write-Host ""
Write-Host "  ➜ Launching OpenRound in your browser (http://127.0.0.1:4321)..." -ForegroundColor Cyan
Write-Host ""
npx.cmd --yes github:DhananjaySarathe/openround
