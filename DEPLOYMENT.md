# Vérification avant déploiement

## Résultat

**Aucune erreur n'a été détectée par les contrôles du projet.** Vérification effectuée le
6 décembre 2026 sur la branche `beta`.

## Contrôles effectués

| Contrôle | Résultat |
| --- | --- |
| `npm run build` | Réussi ; aucun avertissement de build. |
| `npm test` | Réussi ; 2 fichiers de test et 12 tests. |
| `npx tsc --noEmit` | Réussi. |
| `npm run lint` | Réussi ; aucune erreur ni avertissement. |

## Configuration du déploiement

- Les fichiers du projet sont suivis dans Git et les contrôles locaux passent.
- Le déploiement réel dépend encore de la configuration de l'hébergeur, notamment du fallback SPA
  vers `index.html` pour les routes côté client.
- Pour utiliser Supabase, définir `VITE_SUPABASE_URL` et `VITE_SUPABASE_PUBLISHABLE_KEY` dans
  l'environnement de build et appliquer la migration
  `drizzle/migrations/0000_independent_pure_store.sql` au projet cible.

Ces éléments sont des prérequis propres à l'environnement cible, pas des erreurs détectées dans le
code lors des contrôles ci-dessus.
