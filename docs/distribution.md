# Distribution signée — Des étoiles à l'assiette

Objectif : très peu de séquences. Deux séances manuelles une seule fois,
ensuite une commande par release. Aucun secret dans le repo ni dans un chat.

## Séance 1 — le keystore (une fois, ~10 min, guidée)

1. Sur le PC, dans le clone du repo : `.\scripts\Creer-Keystore-DesEtoiles.ps1`
2. Taper les mots de passe uniquement dans le terminal et dans 1Password.
3. Points de contrôle sans secret : fichier présent, taille, alias
   `des-etoiles`, empreinte SHA-256 du certificat.
4. Sauvegarde double vérifiée : 1Password + une copie hors PC.
   **Perdre ce keystore = impossible de mettre à jour l'app installée.**

## Séance 2 — secrets GitHub + workflow (une fois, ~10 min, guidée)

Encoder le keystore en base64 dans le presse-papier (jamais dans un fichier
du repo), puis créer quatre secrets dans GitHub
(Settings → Secrets and variables → Actions) :

- `ANDROID_KEYSTORE_BASE64`
- `ANDROID_KEYSTORE_PASSWORD`
- `ANDROID_KEY_ALIAS` (valeur : `des-etoiles`)
- `ANDROID_KEY_PASSWORD`

Puis coller une seule fois le workflow ci-dessous dans
`.github/workflows/release.yml` via l'interface GitHub (le connecteur ne
peut pas pousser les fichiers workflow). Il remplace l'ancien
`build-apk.yml` debug, à supprimer dans la même séance.

```yaml
name: Release signée
on:
  push:
    tags: ["v*"]
permissions:
  contents: write
jobs:
  release:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - uses: actions/setup-java@v4
        with:
          distribution: temurin
          java-version: 21
      - run: npm ci
      - run: npm test
      - run: npm run build
      - run: npx cap sync android
      - name: Décoder le keystore (secret, jamais commité)
        env:
          ANDROID_KEYSTORE_BASE64: ${{ secrets.ANDROID_KEYSTORE_BASE64 }}
        run: echo "$ANDROID_KEYSTORE_BASE64" | base64 -d > "$RUNNER_TEMP/release.jks"
      - name: Construire APK + AAB signés
        working-directory: android
        env:
          ANDROID_KEYSTORE_PATH: ${{ runner.temp }}/release.jks
          ANDROID_KEYSTORE_PASSWORD: ${{ secrets.ANDROID_KEYSTORE_PASSWORD }}
          ANDROID_KEY_ALIAS: ${{ secrets.ANDROID_KEY_ALIAS }}
          ANDROID_KEY_PASSWORD: ${{ secrets.ANDROID_KEY_PASSWORD }}
        run: |
          chmod +x ./gradlew
          ./gradlew assembleRelease bundleRelease
      - name: Publier la Release
        uses: softprops/action-gh-release@v2
        with:
          files: |
            android/app/build/outputs/apk/release/*.apk
            android/app/build/outputs/bundle/release/*.aab
```

## Ensuite — une commande par release

Après le merge de la PR sur `main`, dans le clone :

```powershell
.\scripts\Publier-DesEtoiles.ps1
```

Elle pose le tag `vX.Y.Z`, la CI teste, signe APK + AAB, crée la Release,
et les fichiers arrivent dans `Bureau\Des étoiles à l'assiette\Releases`.

## Notes franches

- Le bouton « Télécharger / APK » de l'app pointe vers la dernière Release.
  Les anciens artefacts `public/downloads/` (~19,7 Mio, ère Atlas) sont
  retirés en 1.9.0.
- Première CI signée : un aller-retour de correction est possible, on ne
  promet pas le vert du premier coup.
- `android/gradlew` est versionné sans bit exécutable (mode 100644, venu
  de Windows) : sans le `chmod +x ./gradlew` ci-dessus, l'étape Gradle
  échoue instantanément en exit code 126 (permission denied, run
  51098612028 du 22/12/2026, v1.9.3). Le chmod est dans le workflow,
  pas à refaire à la main.
- Si un APK debug avait été installé avant, le désinstaller avant
  d'installer l'APK signé (signature différente).
- Google Play hors périmètre : distribution directe. L'AAB signé est
  produit quand même, prêt si besoin un jour.
