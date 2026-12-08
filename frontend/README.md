# Atelier React — Book Store

L’atelier construit une application monopage qui permet de consulter, rechercher, ajouter et supprimer des livres. Le catalogue démarre avec quatre livres et les modifications sont conservées en mémoire pendant la navigation. Un rechargement rétablit le catalogue initial.

## Démarrer

Depuis le dossier `frontend` :

```sh
npm install
npm run dev
```

Ouvrir l’adresse affichée par Vite. `npm run lint` vérifie le code et `npm run build` génère la version de production.

## Corrigé des exercices

| Tâches | Ce que fait la solution |
| --- | --- |
| 1 à 5 | `main.jsx` installe un seul `BrowserRouter`. `App` associe chaque URL à sa page. `NavLink` indique le lien actif et la route `*` affiche une page 404. |
| 6 à 8 | `BookCard` réutilise le même JSX pour plusieurs livres. Chaque carte reçoit ses données par les props, accessibles en lecture seule. Le quatrième livre choisi est *Refactoring*. |
| 9 | Le compteur expérimental conserve sa valeur avec `useState`. Les boutons appellent le setter pour incrémenter, décrémenter ou réinitialiser. Voir l’extrait ci-dessous. |
| 10 à 12 | `App` centralise le tableau `books`. `BooksPage` transforme ses éléments en cartes avec `map()`, utilise `book.id` comme clé et transmet chaque objet avec `book={book}`. |
| 13 à 16 | Le champ de recherche utilise `value` et `onChange`. `filter()` compare le titre ou l’auteur sans tenir compte de la casse. Le nombre de résultats est affiché même lorsque la liste est vide. |
| 17 à 19 | `BookForm` pilote ses trois champs avec `useState`. À la soumission, il valide les données, appelle `onAdd`, puis vide les champs. `App` crée un nouveau tableau contenant les livres existants et le nouveau livre. |
| 20 à 22 | La carte affiche une confirmation avant d’appeler `onDelete(book.id)`. `App` utilise `filter()` pour conserver les livres dont l’identifiant est différent. |
| 23 à 25 | `Link` ouvre `/books/:id`. `useParams()` récupère l’identifiant sous forme de chaîne, `find()` retrouve le livre et `useNavigate()` permet de revenir au catalogue. |
| 26 à 27 | `App` fournit `books.length` à l’accueil. Le nombre affiché reflète les ajouts et suppressions effectués dans le catalogue. |

### Compteur temporaire de la tâche 9

Ce composant peut servir de page d’accueil pendant l’exercice. La version finale affiche le total du catalogue.

```jsx
import { useState } from 'react'

export default function HomePage() {
  const [count, setCount] = useState(0)

  return (
    <section>
      <h1>Compteur : {count}</h1>
      <button onClick={() => setCount(previous => previous + 1)}>Incrémenter</button>
      <button onClick={() => setCount(previous => Math.max(0, previous - 1))}>Décrémenter</button>
      <button onClick={() => setCount(0)}>Réinitialiser</button>
    </section>
  )
}
```

## Pages

| URL | Contenu |
| --- | --- |
| `/` | Accueil et total des livres |
| `/books` | Catalogue, formulaire et recherche |
| `/books/1` | Détails du livre *Clean Code* |
| `/books/999` | Message « Livre introuvable » |
| `/contact` | Page Contact |
| `/login` | Page Connexion |
| `/test` | Page 404 personnalisée |
