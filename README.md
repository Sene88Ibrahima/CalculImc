# Calcul IMC

Application mobile Android développée avec **Apache Cordova** pour calculer l'Indice de Masse Corporelle (IMC) à partir de la taille et du poids.

## Fonctionnalités

- Saisie de la taille (cm) et du poids (kg)
- Calcul instantané de l'IMC
- Affichage de la catégorie correspondante avec code couleur :
  - **Maigreur** (IMC < 18.5)
  - **Poids normal** (18.5 - 24.9)
  - **Surpoids** (25 - 29.9)
  - **Obésité** (≥ 30)
- Interface en français avec thème vert premium

## Technologies

- HTML / CSS / JavaScript (vanilla)
- Apache Cordova (cordova-android 15)

## Structure

```
.
├── config.xml          # Configuration Cordova
├── package.json
└── www/
    ├── index.html      # Formulaire et zone résultat
    ├── css/index.css   # Thème vert premium
    └── js/index.js     # Logique de calcul de l'IMC
```

## Build de l'APK

```bash
npm install
cordova platform add android
cordova build android
```

L'APK est généré dans :
```
platforms/android/app/build/outputs/apk/debug/app-debug.apk
```

## Installation sur un téléphone

```bash
adb install platforms/android/app/build/outputs/apk/debug/app-debug.apk
```

## Auteur

Sene Ibrahima
