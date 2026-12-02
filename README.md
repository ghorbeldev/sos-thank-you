# Merci SOS — شكرًا SOS

Prototype de hackathon : remercier les donateurs de l'opération **1 DT** de SOS Villages d'Enfants Tunisie et visualiser l'impact collectif. Le site ne collecte **aucun paiement** et n'est **pas** le site officiel de l'association.

- Arabe par défaut (RTL), français disponible partout, choix persisté.
- Lecture des tickets **100 % côté navigateur** : aucune photo n'est téléversée.
- Seul un **montant** et une **empreinte SHA-256 anonyme** du ticket sont envoyés au compteur partagé.
- Un ticket donné ne peut être compté **qu'une seule fois**, pour tous les utilisateurs.

## Stack

- React 19 + Vite 8
- Tesseract.js (OCR local)
- Fonctions serverless Vercel (`/api`) + Upstash Redis (REST)

## Développement

```bash
npm install
npm run dev
```

`npm run dev` sert aussi `/api/impact` et `/api/scan` via un middleware local (stockage mémoire). Le serveur écoute sur le réseau (`host: true`) : ouvrez l'URL LAN affichée sur votre téléphone pour tester en direct.

> En HTTP LAN, `crypto.subtle` peut être indisponible : le client bascule alors sur une empreinte FNV déterministe. En production (HTTPS Vercel), SHA-256 est utilisé.

Build de production :

```bash
npm run build
npm run preview
```

## Compteur partagé et anti-spam

| Règle | Détail |
| --- | --- |
| Doublon de ticket | `SET NX` sur `receipt:<sha256>` (180 jours). Même ticket, autre téléphone → refusé. |
| Limites photo | 30/h par appareil, 60/h par IP |
| Limites saisie manuelle | 6/h par appareil, 12/h par IP |
| Limites démo | 20/h par appareil, 60/h par IP |
| Validation | montant 1–100 000 DT, empreinte 32–64 hex, source connue |
| Confidentialité | aucune image, aucun montant nominatif : empreinte + montant + identifiant anonyme d'appareil |

Sans Redis configuré, l'API fonctionne en mémoire (pratique en local) mais **la déduplication n'est pas fiable entre instances Vercel**. Configurez Upstash avant la démo publique.

## Déploiement Vercel

1. Pousser ce dossier sur GitHub.
2. Sur [vercel.com](https://vercel.com) → **Add New → Project** → importer le dépôt.
   - Framework : Vite (détecté)
   - Build : `npm run build` · Output : `dist`
3. **Storage → Upstash Redis** (Marketplace, plan gratuit) → connecter au projet.
   Les variables `KV_REST_API_URL` / `KV_REST_API_TOKEN` (ou `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN`) sont injectées automatiquement.
4. **Deploy**. Chaque `git push` redéploie automatiquement.

Alternative CLI :

```bash
npx vercel
npx vercel --prod
```

Variables d'environnement (voir `.env.example`) : l'intégration Vercel Upstash injecte
`KV_REST_API_URL` et `KV_REST_API_TOKEN`, les deux seules variables utilisées.
`KV_URL`, `REDIS_URL` et `KV_REST_API_READ_ONLY_TOKEN` ne sont pas nécessaires.

```
KV_REST_API_URL=
KV_REST_API_TOKEN=
```

Les noms `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN` restent acceptés.

## Accessibilité et navigation

- **Espace** avance vers la section suivante et déclenche son animation ; **Maj+Espace** revient à la scène précédente. La touche est ignorée dans les champs de saisie, les boutons, les liens et les panneaux ouverts.
- `prefers-reduced-motion` désactive les animations et rend les révélations immédiates.

## API

`GET /api/impact` → `{ added, scans, persistent }` (montants ajoutés au-delà du socle démo).

`POST /api/scan`

```json
{
  "amount": 5,
  "source": "photo | manual | demo",
  "hash": "sha256 hex (obligatoire pour photo)",
  "clientId": "identifiant anonyme local"
}
```

Réponses : `200 { added, scans, persistent }`, `409 duplicateReceipt`, `429 rateLimited`, `400 invalid*`, `503 storeUnavailable`.

## Données de démo

Le socle affiché (`1 180 DT`, `872` participants) est simulé et signalé « données démo » ; l'API n'ajoute que les nouvelles contributions. Les paliers, l'objectif et les montants restent des données de démonstration.

## Licence / rappel

Prototype de hackathon — Ceci n'est pas le site officiel de SOS Villages d'Enfants Tunisie.
