# Landing page VTC Control

Intégration React et Vite de la maquette V5. La page adapte le même contenu à la largeur de l’écran et propose les versions française et anglaise.

```sh
npm ci
npm run dev
```

`npm run build` génère la version statique dans `dist/`. `npm run preview` sert cette version sur la machine locale. Sur Vercel, sélectionner le préréglage Vite et conserver `dist` comme dossier de sortie.

## Paramètres facultatifs

| Variable | Usage |
| --- | --- |
| `VITE_HERO_VIDEO_URL` | Vidéo du hero. Le carrousel des visuels V5 s’affiche en l’absence de vidéo. |
| `VITE_DEMO_URL` | Lien du parcours de démonstration. Le lien par défaut ouvre un e-mail prérempli au support VTC Control. |
| `VITE_WHATSAPP_URL` | Lien WhatsApp de l’équipe support. Le lien par défaut reprend le numéro publié par VTC Control. |
| `VITE_FACEBOOK_URL`, `VITE_YOUTUBE_URL` | Liens des comptes officiels à afficher dans le pied de page. |

Les montants affichés reprennent les valeurs de la maquette. La page redirige vers le service VTC Control pour la création de compte et la connexion.
