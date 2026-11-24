# Atelier 2 — API de gestion de livres

API REST Express.js avec MongoDB et Mongoose. Les livres sont stockés dans la base `DB_CATALOGUE`, collection `books`.

## Démarrage

1. Installer Node.js et démarrer le service MongoDB local (adresse par défaut : `mongodb://127.0.0.1:27017`).
2. Dans ce dossier, installer les dépendances avec `npm.cmd install` sous Windows (ou `npm install`).
3. Lancer l'API avec `npm.cmd start` sous Windows (ou `npm start`).
4. L'API écoute sur `http://localhost:3000`. Le serveur démarre seulement après la connexion à MongoDB.

Variables optionnelles : `MONGODB_URI` pour changer l'URI MongoDB, `PORT` pour changer le port HTTP.

Pour activer la connexion utilisateur, générer un secret avec cette commande, puis placer la valeur affichée dans le fichier local `.env` sous la forme `JWT_SECRET=valeur` et redémarrer le serveur.

```sh
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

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

## Catégories et utilisateurs

| Méthode | URL | Action |
| --- | --- | --- |
| GET | `/api/categories` | Lister les catégories |
| GET | `/api/categories/:id` | Lire une catégorie |
| POST | `/api/categories` | Ajouter une catégorie |
| PUT ou PATCH | `/api/categories/:id` | Modifier son nom |
| DELETE | `/api/categories/:id` | Supprimer une catégorie |
| POST | `/api/users/register` | Créer un compte |
| POST | `/api/users/login` | Obtenir un JWT valable une heure |

Pour créer ou renommer une catégorie, envoyer `{"nom":"Roman"}`. Le champ facultatif `category` d'un livre accepte l'identifiant MongoDB d'une catégorie. La liste des livres inclut le document de catégorie quand il existe. Supprimer une catégorie conserve les livres associés.

Pour l'inscription puis la connexion, envoyer `{"userName":"amina","password":"MonMotDePasse123"}` à chacune des deux routes. L'inscription répond avec 201 et crée un compte de rôle `user`. Les routes de catalogue sont publiques.

## Scénario Postman

Pour les requêtes avec un corps, choisir **Body → raw → JSON**.

1. `POST http://localhost:3000/api/books` avec l'exemple JSON ci-dessus. La réponse 201 contient le livre créé et son `_id`.
2. `GET http://localhost:3000/api/books` et vérifier le document.
3. Dans MongoDB Compass, se connecter à `mongodb://localhost:27017`, puis ouvrir `DB_CATALOGUE` → `books`.
4. Copier le `_id`, puis essayer `GET`, `PUT` (par exemple `{"price":250}`), et `DELETE` sur `http://localhost:3000/api/books/:id`.
5. Actualiser Compass et relancer l'API : les documents non supprimés restent en base.
6. Pour vérifier la validation, envoyer un livre sans titre ou avec un prix négatif; l'API répond avec 400.
