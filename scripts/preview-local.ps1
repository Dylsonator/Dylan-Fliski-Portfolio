# Runs the current Git branch locally on this Windows PC.
# Defaults to a production-like Vite preview bound to localhost only.
param(
  [ValidateSet('preview', 'dev')]
  [string]$Mode = 'preview',
  [int]$Port = 4173,
  [switch]$SkipInstall
)
$ErrorActionPreference = 'Stop'
Set-Location (Resolve-Path (Join-Path $PSScriptRoot '..')).Path

if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
  throw 'Node.js 22+ is required. Install the LTS release from https://nodejs.org/ and reopen PowerShell.'
}
if (-not (Get-Command npm.cmd -ErrorAction SilentlyContinue)) {
  throw 'npm.cmd was not found. Reinstall Node.js with npm and reopen PowerShell.'
}
$nodeMajor = [int]((& node --version).Trim().TrimStart('v').Split('.')[0])
if ($nodeMajor -lt 22) { throw "Node.js 22+ required; installed: $(& node --version)" }
if ($Port -lt 1024 -or $Port -gt 65535) { throw 'Use a port between 1024 and 65535.' }

if (-not $SkipInstall) {
  Write-Host 'Installing exact locked project dependencies (npm ci)...'
  & npm.cmd ci
  if ($LASTEXITCODE -ne 0) { throw 'npm ci failed. Fix the error shown above.' }
}
if ($Mode -eq 'preview') {
  Write-Host 'Checking routes and portfolio invariants...'
  & npm.cmd run test:routes
  if ($LASTEXITCODE -ne 0) { throw 'Route checks failed. Local preview not started.' }
  Write-Host 'Building the production-version preview...'
  & npm.cmd run build
  if ($LASTEXITCODE -ne 0) { throw 'Production build failed. Local preview not started.' }
}
Write-Host ''
Write-Host "Local preview only (not published to the internet): http://127.0.0.1:$Port/"
Write-Host "Web development: http://127.0.0.1:$Port/web"
Write-Host "Demo gallery:    http://127.0.0.1:$Port/web/demos"
Write-Host 'Press Ctrl+C to stop the server.'
Write-Host ''
if ($Mode -eq 'preview') {
  & npm.cmd run preview -- --host 127.0.0.1 --port $Port --strictPort
} else {
  & npm.cmd run dev -- --host 127.0.0.1 --port $Port --strictPort
}
if ($LASTEXITCODE -ne 0) { throw "Local site process stopped with exit code $LASTEXITCODE" }
