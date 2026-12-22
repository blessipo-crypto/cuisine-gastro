# Création du keystore de signature — UNE seule fois, sur le PC de Phil.
# Les mots de passe sont tapés uniquement dans ce terminal et dans 1Password.
# Ne jamais les coller dans un chat, un fichier du repo ou un e-mail.
# Perdre ce keystore = impossible de mettre à jour l'app déjà installée.
$ErrorActionPreference = 'Stop'
$Dossier = Join-Path $env:USERPROFILE 'Documents\DesEtoilesAndroid'
$Keystore = Join-Path $Dossier 'des-etoiles-release.jks'
$Alias = 'des-etoiles'
New-Item -ItemType Directory -Force $Dossier | Out-Null
if (Test-Path $Keystore) { Write-Host "Keystore déjà présent : $Keystore — on ne l'écrase pas."; exit 0 }
$keytool = (Get-Command keytool -ErrorAction SilentlyContinue).Source
if (-not $keytool) { throw "keytool introuvable : installe un JDK 21, puis relance ce script." }
Write-Host "Création du keystore. Choisis des mots de passe forts, note-les dans 1Password au fur et à mesure."
& $keytool -genkeypair -v -keystore $Keystore -alias $Alias -keyalg RSA -keysize 2048 -validity 10000
Write-Host ""
Write-Host "Points de contrôle (sans secret) :"
Get-Item $Keystore | Select-Object FullName, Length
& $keytool -list -v -keystore $Keystore -alias $Alias | Select-String 'SHA256|Alias'
Write-Host "Sauvegarde maintenant : 1Password + une deuxième copie hors PC."
