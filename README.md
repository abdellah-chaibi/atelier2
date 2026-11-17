# Atelier 2 — API de gestion de livres

API REST Express.js avec MongoDB et Mongoose. Les livres sont stockés dans la base `DB_CATALOGUE`, collection `books`.

## Démarrage

1. Installer Node.js et démarrer le service MongoDB local (adresse par défaut : `mongodb://127.0.0.1:27017`).
2. Dans ce dossier, installer les dépendances avec `npm install`.
3. Lancer l'API avec `npm start` (ou `npm run dev` en développement).
4. L'API écoute sur `http://localhost:3000`. Le serveur démarre seulement après la connexion à MongoDB.

Variables optionnelles : `MONGODB_URI` pour changer l'URI MongoDB, `PORT` pour changer le port HTTP.

## Routes

Toutes les routes de livres sont préfixées par `/api/books`.

| Méthode | URL | Action |
| --- | --- | --- |
| GET | `/api/books` | Lister les livres |
| GET | `/api/books/:id` | Lire un livre |
| POST | `/api/books` | Ajouter un livre |
| PUT ou PATCH | `/api/books/:id` | Modifier les champs envoyés |
| DELETE | `/api/books/:id` | Supprimer un livre |

Exemple de corps JSON pour POST :

```json
{
  "title": "JavaScript Programming",
  "author": "Ahmed",
  "price": 120
}
```

`published_date` est facultatif et vaut la date courante par défaut. Le titre et l'auteur sont obligatoires; le prix doit être supérieur ou égal à zéro. Les réponses d'erreur utilisent les codes HTTP 400 (requête invalide/validation), 404 (livre absent) et 500 (erreur serveur).

## Scénario Postman

1. `POST http://localhost:3000/api/books` avec l'exemple JSON ci-dessus. La réponse 201 contient le livre créé et son `_id`.
2. `GET http://localhost:3000/api/books` et vérifier le document.
3. Dans MongoDB Compass, se connecter à `mongodb://localhost:27017`, puis ouvrir `DB_CATALOGUE` → `books`.
4. Copier le `_id`, puis essayer `GET`, `PUT` (par exemple `{"price":250}`), et `DELETE` sur `http://localhost:3000/api/books/:id`.
5. Actualiser Compass et relancer l'API : les documents non supprimés restent en base.
6. Pour vérifier la validation, envoyer un livre sans titre ou avec un prix négatif; l'API répond avec 400.
