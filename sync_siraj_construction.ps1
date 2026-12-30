# Automated Sync Script: siraj-construction -> Build4Big -> Live Deploy
param(
  [string]$SourceDist = "C:\Users\91967\Downloads\dist (3)",
  [string]$TargetDir = "public\client\siraj_construction"
)

Write-Host "==========================================" -ForegroundColor Cyan
Write-Host " Syncing Siraj Construction to Build4Big  " -ForegroundColor Cyan
Write-Host "==========================================" -ForegroundColor Cyan

if (-not (Test-Path $SourceDist)) {
  Write-Error "Source directory not found: $SourceDist"
  exit 1
}

Write-Host "1. Copying files from $SourceDist to $TargetDir..." -ForegroundColor Yellow
if (-not (Test-Path $TargetDir)) {
  New-Item -ItemType Directory -Path $TargetDir -Force | Out-Null
}

Remove-Item -Path "$TargetDir\*" -Recurse -Force -ErrorAction SilentlyContinue
Get-ChildItem -Path $SourceDist -Force | Where-Object { $_.Name -ne "dist" } | ForEach-Object {
  Copy-Item -Path $_.FullName -Destination $TargetDir -Recurse -Force
}

Write-Host "2. Updating base href in HTML files..." -ForegroundColor Yellow
$htmlFiles = Get-ChildItem -Path $TargetDir -Filter "*.html"
foreach ($file in $htmlFiles) {
  $content = [System.IO.File]::ReadAllText($file.FullName)
  $updated = $content -replace '<base href="[^"]*"/?>', '<base href="/client/siraj_construction/">'
  [System.IO.File]::WriteAllText($file.FullName, $updated)
  Write-Host "   Base href set to /client/siraj_construction/ in $($file.Name)" -ForegroundColor Green
}

Write-Host "2.1. Fixing relative asset & video paths in JavaScript and CSS bundles..." -ForegroundColor Yellow
Get-ChildItem -Path "$TargetDir" -Include "*.js", "*.css" -Recurse | ForEach-Object {
  $content = [System.IO.File]::ReadAllText($_.FullName)
  $fixed = $content.Replace('"/assets/', '"assets/').Replace("'/assets/", "'assets/").Replace('(/assets/', '(assets/').Replace('"/videos/', '"videos/').Replace("'/videos/", "'videos/").Replace('(/videos/', '(videos/')
  if ($fixed -ne $content) {
    [System.IO.File]::WriteAllText($_.FullName, $fixed)
    Write-Host "   Fixed asset paths in $($_.Name)" -ForegroundColor Green
  }
}

Write-Host "3. Committing to git..." -ForegroundColor Yellow
Get-ChildItem -Path ".git" -Filter "*.lock" -Recurse -Force | Remove-Item -Force -ErrorAction SilentlyContinue
git add -A
$timestamp = Get-Date -Format "yyyy-MM-dd HH:mm:ss"
git commit -m "feat: auto-sync siraj_construction build ($timestamp)"
git push origin main

Write-Host "4. Deploying to GitHub Pages (build4big.com)..." -ForegroundColor Yellow
npm run deploy

Write-Host "==========================================" -ForegroundColor Green
Write-Host " Successfully deployed to:                " -ForegroundColor Green
Write-Host " https://build4big.com/client/siraj_construction/ " -ForegroundColor Green
Write-Host "==========================================" -ForegroundColor Green
