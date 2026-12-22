# Publication en UNE commande, apres le merge de la PR sur main.
# Pose le tag vX.Y.Z (version lue dans package.json), attend la CI signee,
# puis telecharge APK + AAB de la Release dans le dossier du Bureau.
# Script 100 pour cent ASCII (PowerShell 5.1 sans BOM) : le dossier du
# Bureau, dont le nom contient des accents, est retrouve par motif.
# Prerequis : git + GitHub CLI (gh) connectes, clone a jour sur main.
$ErrorActionPreference = 'Stop'
$Repo = 'blessipo-crypto/cuisine-gastro'
$Bureau = Join-Path $env:USERPROFILE 'Desktop'
$DossierApp = Get-ChildItem $Bureau -Directory |
  Where-Object { $_.Name -like 'Des*toiles*assiette*' } |
  Select-Object -First 1
if (-not $DossierApp) { throw "Dossier de l'app introuvable sur le Bureau (motif Des*toiles*assiette*)." }
$Dest = Join-Path $DossierApp.FullName 'Releases'
New-Item -ItemType Directory -Force $Dest | Out-Null
git checkout main; git pull --ff-only
$Version = (Get-Content package.json -Raw | ConvertFrom-Json).version
$Tag = "v$Version"
if (git tag -l $Tag) { Write-Host "Tag $Tag deja present, on continue sans le recreer." }
else { git tag $Tag; git push origin $Tag }
Write-Host "Tag $Tag pousse. La CI construit, teste et signe..."
gh run watch --repo $Repo --exit-status
gh release download $Tag --repo $Repo --dir $Dest --clobber
Write-Host "Release $Tag telechargee dans $Dest :"
Get-ChildItem $Dest
