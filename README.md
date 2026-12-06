# PURE.

Boutique en ligne PURE., développée avec React, TypeScript, Vite et Supabase.

## Démarrage local

Prérequis : Node.js et npm.

```sh
npm install
```

L’application fonctionne sans base de données : le catalogue est fourni localement et les reçus
sont conservés dans le navigateur. Les informations client ne sont pas sauvegardées dans ce mode.

Pour connecter un projet Supabase à la place du mode local, créer un fichier `.env.local` à la
racine avec les deux variables :

```dotenv
VITE_SUPABASE_URL=https://<project-ref>.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=<publishable-key>
```

Puis démarrer l'application :

```sh
npm run dev
```

Lorsque Supabase est configuré, le site utilise le produit `pure-bottle` de la table `products` et
les fonctions RPC `submit_order` et `get_receipt`. Le script de schéma se trouve dans
`drizzle/migrations/0000_independent_pure_store.sql`.

La clé publishable Supabase est destinée à être utilisée côté navigateur, mais elle ne remplace pas
les règles d'accès du backend. Ne publiez jamais de clé secrète ou de données personnelles.

## Scripts

```sh
npm run dev       # serveur de développement
npm run build     # build de production
npm test          # tests
npm run lint      # ESLint
```
