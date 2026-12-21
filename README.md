<<<<<<< HEAD
# NovaLabsClan — Site web

Site officiel de **NovaLabsClan** (collectif tech : développement, cybersécurité, réseaux).

## Lancer en local

```bash
npm install
npm start
```

Puis ouvrir http://localhost:3000

## Structure du projet

- `server.js` — serveur Express (API + fichiers statiques)
- `public/index.html` — page principale
- `public/styles.css` — styles
- `public/app.js` — interactions (menu, langue FR/EN, formulaire)
- `public/logo.webp` — logo du clan

## Personnalisation rapide

- **Liens sociaux (GitHub / WhatsApp / Discord)** : à ajouter dans la section `<footer>` de `public/index.html` (remplacer le placeholder "Liens sociaux à venir").
- **Projets** : modifier les cartes dans la section `#projects` de `public/index.html`.
- **Formulaire de contact** : l'API `POST /api/contact` (dans `server.js`) enregistre les messages dans `data/messages.json` et les affiche dans la console. Pour recevoir les messages en temps réel, tu peux aussi brancher un webhook (Discord/Telegram) ou un service mail.

## Contribuer (entre amis)

1. Créer une branche : `git checkout -b feat/ma-modif`
2. Faire vos changements
3. Tester en local (`npm start`)
4. Commit + push puis ouvrir une Pull Request

## Stack

- Node.js + Express
- HTML / CSS / JS (sans framework)
=======
# novalabsclan-site
Site web officiel de NovaLabsClan — Code • Build • Innovate • Together
>>>>>>> 1ea334a98c9c32ad71b1cec610037416b48222bb
