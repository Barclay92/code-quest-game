# 🎮 CODE QUEST v2 - Guide d'Installation iPhone

## 🚀 MÉTHODE RAPIDE (5 minutes)

### Étape 1 : Créer un compte GitHub (gratuit)
1. Va sur **github.com**
2. Clique **Sign up**
3. Crée ton compte

### Étape 2 : Créer le repository
1. Connecte-toi à GitHub
2. Clique le **+** en haut à droite → **New repository**
3. Nom : `code-quest-game`
4. Coche **Add a README file**
5. Clique **Create repository**

### Étape 3 : Uploader les fichiers
1. Dans ton nouveau repo, clique **Add file** → **Upload files**
2. Glisse TOUS les fichiers du dossier `code-quest-v2` :
   - `package.json`
   - `vite.config.js`
   - `tailwind.config.js`
   - `postcss.config.js`
   - `index.html`
   - Le dossier `src/` (avec App.jsx, main.jsx, index.css)
   - Le dossier `public/` (avec manifest.json, sw.js, icon.svg)
3. Clique **Commit changes**

### Étape 4 : Déployer sur Vercel (gratuit)
1. Va sur **vercel.com**
2. Clique **Sign up** → **Continue with GitHub**
3. Autorise Vercel
4. Clique **Add New...** → **Project**
5. Sélectionne ton repo `code-quest-game`
6. Clique **Import**
7. **IMPORTANT** - Vérifie ces paramètres :
   - Framework Preset : **Vite**
   - Build Command : `npm run build`
   - Output Directory : `dist`
8. Clique **Deploy**
9. Attends 2-3 minutes... ✅

Tu obtiens une URL genre : `code-quest-game.vercel.app`

### Étape 5 : Installer sur iPhone 📱
1. Ouvre **Safari** sur ton iPhone (PAS Chrome!)
2. Va sur ton lien Vercel
3. Appuie sur le bouton **Partager** (carré avec flèche)
4. Descends et choisis **Sur l'écran d'accueil**
5. Tape **Code Quest** comme nom
6. Appuie **Ajouter**

## 🎉 C'EST FAIT !

Tu as maintenant Code Quest sur ton écran d'accueil comme une vraie app !

---

## 🖼️ Ajouter une belle icône

Pour avoir une icône personnalisée :

1. Va sur **favicon.io/favicon-generator/**
2. Tape "CQ" ou ton texte
3. Choisis un style qui te plaît
4. Télécharge le ZIP
5. Prends `android-chrome-192x192.png` et `android-chrome-512x512.png`
6. Renomme-les en `icon-192.png` et `icon-512.png`
7. Upload-les dans le dossier `public/` sur GitHub
8. Vercel redéploie automatiquement !

---

## ❓ Problèmes courants

**Le jeu ne s'affiche pas ?**
- Vérifie que tous les fichiers sont bien uploadés
- Attends que Vercel finisse le déploiement

**L'icône n'apparaît pas sur iPhone ?**
- Supprime l'app de l'écran d'accueil
- Ré-ajoute-la depuis Safari

**Erreur de build sur Vercel ?**
- Vérifie que le Framework est bien "Vite"
- Vérifie que package.json est à la racine

---

## 📁 Structure des fichiers

```
code-quest-v2/
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── index.html
├── src/
│   ├── App.jsx          ← Le jeu
│   ├── main.jsx
│   └── index.css
└── public/
    ├── manifest.json    ← Config PWA
    ├── sw.js            ← Service Worker
    ├── icon.svg
    ├── icon-192.png     ← À créer
    └── icon-512.png     ← À créer
```

---

Amuse-toi bien avec Code Quest ! 🎮🐍⚡🗄️
