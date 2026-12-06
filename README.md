# PURE.

Boutique en ligne PURE., développée avec React, Tailwind CSS, TypeScript, Vite, Supabase,
Lucide React, Zod et Drizzle.

## Utilisation

### Fork

Sur GitHub, utilisez **Fork** pour créer une copie du dépôt dans votre compte, puis clonez votre fork:

```sh
git clone https://github.com/nanaelie/pure.git
cd pure
```

### Installation

Prérequis : Node.js et npm.

```sh
npm install
```

### Configuration

#### Variables d'environnement

L'application fonctionne sans Supabase : elle utilise un catalogue local et conserve les reçus dans
le navigateur. Dans ce mode, les informations du client ne sont pas sauvegardées.

Pour connecter un projet Supabase, créez un fichier `.env.local` à la racine du projet :

```dotenv
VITE_SUPABASE_URL=https://<project-ref>.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=<publishable-key>
```

Ces deux variables doivent être définies ensemble. La clé publishable est utilisée dans le
navigateur ; ne mettez jamais de clé secrète ou de données personnelles dans les variables `VITE_*`.

Pour activer le catalogue et les commandes Supabase, appliquez au projet la migration
[`drizzle/migrations/0000_independent_pure_store.sql`](./drizzle/migrations/0000_independent_pure_store.sql).
L'application utilise le produit `pure-bottle` de la table `products` et les fonctions RPC
`submit_order` et `get_receipt`.

#### Apporter ses propres modifications

- Modifiez les variantes, les règles de panier et les validations dans
  [`src/features/store-data.ts`](./src/features/store-data.ts).
- Modifiez les appels de données et le comportement de la boutique dans
  [`src/features/store.api.ts`](./src/features/store.api.ts) et
  [`src/features/store-context.tsx`](./src/features/store-context.tsx).
- Les pages de l'application se trouvent dans [`src/routes/`](./src/routes/), et les styles globaux
  dans [`src/styles.css`](./src/styles.css).
- Les images et autres ressources statiques se trouvent dans [`src/assets/`](./src/assets/) et
  [`public/`](./public/).

### Démarrage local

```sh
npm run dev
```

Vite affiche l'adresse locale à ouvrir dans le navigateur.

### Test

```sh
npm test
npm run lint
npm run typecheck
npm run build
```
