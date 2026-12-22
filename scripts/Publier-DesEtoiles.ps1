# Publication en UNE commande, après le merge de la PR sur main.
# Pose le tag vX.Y.Z (version lue dans package.json), attend la CI signée,
# puis télécharge APK + AAB de la Release dans le dossier du Bureau.
# Prérequis : git + GitHub CLI (gh) connectés, clone à jour sur main.
$ErrorActionPreference = 'Stop'
$Repo = 'blessipo-crypto/cuisine-gastro'
$Dest = Join-Path $env:USERPROFILE "Desktop\Des étoiles à l'assiette\Releases"
New-Item -ItemType Directory -Force $Dest | Out-Null
git checkout main; git pull --ff-only
$Version = (Get-Content package.json -Raw | ConvertFrom-Json).version
$Tag = "v$Version"
if (git tag -l $Tag) { Write-Host "Tag $Tag déjà présent, on continue sans le recréer." }
else { git tag $Tag; git push origin $Tag }
Write-Host "Tag $Tag poussé. La CI construit, teste et signe…"
gh run watch --repo $Repo --exit-status
gh release download $Tag --repo $Repo --dir $Dest --clobber
Write-Host "Release $Tag téléchargée dans $Dest :"
Get-ChildItem $Dest
