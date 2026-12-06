# Vérification avant déploiement

## Résultat

**Le projet n'est pas prêt à être déployé depuis cette branche.** Le contrôle a été effectué le
6 décembre 2026 dans l'arbre de travail local.

## Contrôles effectués

| Contrôle | Résultat |
| --- | --- |
| `npm run build` | Réussi ; avertissement sur le bundle JavaScript de 752 Ko (224,91 Ko gzip), au-dessus du seuil Vite de 500 Ko. |
| `npm test` | Réussi ; 2 fichiers de test et 12 tests. |
| `npx tsc --noEmit` | Réussi. |
| `npm run lint` | Échec ; 30 erreurs Prettier dans `eslint.config.js` et 9 avertissements React Fast Refresh. |

## Points bloquants et prérequis

- Au moment du contrôle, Git ne suit que `README.md` et `LICENSE`. Les sources, les fichiers de
  configuration, les migrations et les dépendances du projet sont présents dans l'arbre de travail,
  mais non suivis. Le commit de cette branche ajoute uniquement ce fichier ; il ne contient donc pas
  l'application et ne peut pas être utilisé pour construire ou déployer le site.
- Corriger le formatage de `eslint.config.js`, puis relancer `npm run lint`.
- Examiner le découpage du bundle JavaScript et valider sa taille pour la cible de déploiement.
- Choisir un hébergeur et configurer le fallback SPA vers `index.html` pour les routes côté client.
- Pour le mode Supabase, configurer `VITE_SUPABASE_URL` et `VITE_SUPABASE_PUBLISHABLE_KEY` dans
  l'environnement de build et appliquer la migration
  `drizzle/migrations/0000_independent_pure_store.sql` au projet cible.

Ne pas considérer un build réussi comme une validation de déploiement tant que ces points ne sont
pas résolus.
