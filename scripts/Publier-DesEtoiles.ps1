# Publication en UNE commande, apres le merge de la PR sur main.
# Pose le tag vX.Y.Z, attend le run CI du tag, puis la Release et ses assets.
# Script 100 pour cent ASCII (PowerShell 5.1 sans BOM).
# Prerequis : git + GitHub CLI (gh) connectes, clone a jour sur main.
$ErrorActionPreference = 'Stop'
$Repo = 'blessipo-crypto/cuisine-gastro'
$Racine = Split-Path -Parent $PSScriptRoot
if (-not (Test-Path (Join-Path $Racine 'package.json'))) { throw "package.json introuvable a la racine du repo." }
$Bureau = Join-Path $env:USERPROFILE 'Desktop'
$DossierApp = Get-ChildItem $Bureau -Directory |
  Where-Object { $_.Name -like 'Des*toiles*assiette*' } |
  Select-Object -First 1
if (-not $DossierApp) { throw "Dossier de l'app introuvable sur le Bureau (motif Des*toiles*assiette*)." }
$Dest = Join-Path $DossierApp.FullName 'Releases'
New-Item -ItemType Directory -Force $Dest | Out-Null
Push-Location $Racine
try {
  git checkout main
  if ($LASTEXITCODE -ne 0) { throw "git checkout main a echoue." }
  git pull --ff-only
  if ($LASTEXITCODE -ne 0) { throw "git pull a echoue." }
  $Version = (Get-Content package.json -Raw | ConvertFrom-Json).version
  $Tag = "v$Version"
  Write-Host "Publication $Tag"
  $TagLocal = git tag -l $Tag
  if (-not $TagLocal) {
    git tag $Tag
    if ($LASTEXITCODE -ne 0) { throw "Creation du tag $Tag impossible." }
  }
  git push origin $Tag
  if ($LASTEXITCODE -ne 0) { throw "Push du tag $Tag impossible." }
  Write-Host "Tag $Tag pousse. Attente du run CI..."
  $RunId = $null
  $LimiteRun = (Get-Date).AddMinutes(10)
  while (-not $RunId -and (Get-Date) -lt $LimiteRun) {
    $Json = gh run list --repo $Repo --workflow release.yml --limit 20 --json databaseId,headBranch,status,conclusion
    if ($LASTEXITCODE -eq 0 -and $Json) {
      $Runs = $Json | ConvertFrom-Json
      $Run = $Runs | Where-Object { $_.headBranch -eq $Tag } | Select-Object -First 1
      if ($Run) { $RunId = $Run.databaseId }
    }
    if (-not $RunId) { Start-Sleep -Seconds 10 }
  }
  if (-not $RunId) { throw "Aucun run CI trouve pour $Tag apres 10 minutes. Verifie l'onglet Actions." }
  Write-Host "Run CI $RunId trouve, attente de la fin..."
  gh run watch $RunId --repo $Repo --exit-status
  if ($LASTEXITCODE -ne 0) { throw "La CI du run $RunId a echoue. Voir l'onglet Actions." }
  Write-Host "CI verte. Attente de la Release $Tag et de ses assets..."
  $Prete = $false
  $LimiteRelease = (Get-Date).AddMinutes(5)
  while (-not $Prete -and (Get-Date) -lt $LimiteRelease) {
    $JsonRelease = gh release view $Tag --repo $Repo --json assets 2>$null
    if ($LASTEXITCODE -eq 0 -and $JsonRelease) {
      $Release = $JsonRelease | ConvertFrom-Json
      $Noms = @($Release.assets | ForEach-Object { $_.name })
      $Apk = $Noms | Where-Object { $_ -like '*.apk' }
      $Aab = $Noms | Where-Object { $_ -like '*.aab' }
      if ($Apk -and $Aab) { $Prete = $true }
    }
    if (-not $Prete) { Start-Sleep -Seconds 10 }
  }
  if (-not $Prete) { throw "Release $Tag ou assets APK/AAB introuvables apres 5 minutes." }
  gh release download $Tag --repo $Repo --dir $Dest --clobber
  if ($LASTEXITCODE -ne 0) { throw "Telechargement de la Release $Tag impossible." }
  $Fichiers = Get-ChildItem $Dest | Where-Object { $_.Name -like '*.apk' -or $_.Name -like '*.aab' }
  if (@($Fichiers).Count -lt 2) { throw "APK/AAB absents du dossier de destination apres telechargement." }
  Write-Host "Release $Tag telechargee dans $Dest :"
  Get-ChildItem $Dest
}
finally {
  Pop-Location
}
