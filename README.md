# TaskFlow — Gestionnaire de tâches d'équipe

> TP Évalué – Architecture Front-End | Niveau 3 – ENSP Maroua  
> Unité : IDE & Frameworks | Année 2025-2026

## Présentation

**TaskFlow** est une Single Page Application (SPA) développée avec **React 18** et **Vite**,
permettant la gestion et le suivi de tâches au sein d'une équipe technique.

### Fonctionnalités implémentées

| Jalon | Description | Points |
|-------|-------------|--------|
| 1 | Configuration Vite + architecture des dossiers | 3 pts |
| 2 | Composants `TaskCard` + itération `.map()` | 4 pts |
| 3 | Formulaire contrôlé `TaskForm` + Lifting State Up | 5 pts |
| 4 | Persistance `localStorage` via `useEffect` | 4 pts |
| 5 | Routage SPA avec `react-router-dom` | 4 pts |
| ✨ Bonus | Hook personnalisé `useLocalStorage.js` | +2 pts |

---

## Installation et lancement

### Prérequis

- **Node.js** ≥ 18.x  
- **npm** ≥ 9.x  

### 1. Installer les dépendances

```bash
npm install
```

### 2. Lancer le serveur de développement

```bash
npm run dev
```

L'application est accessible sur **http://localhost:5173**

### 3. Build de production (optionnel)

```bash
npm run build
npm run preview
```

---

## Architecture du projet

```
taskflow/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx              # Point d'entrée React
    ├── App.jsx               # BrowserRouter + arbre de routes
    ├── styles.css            # Styles globaux
    ├── hooks/
    │   └── useLocalStorage.js    # ✨ Hook personnalisé (Bonus)
    ├── layouts/
    │   └── Navbar.jsx            # Barre de navigation globale
    ├── components/
    │   ├── TaskCard.jsx          # Carte de tâche réutilisable
    │   └── TaskForm.jsx          # Formulaire contrôlé
    └── pages/
        ├── Dashboard.jsx         # Écran principal
        └── TaskDetail.jsx        # Fiche détaillée d'une tâche
```

---

## Concepts clés implémentés

### Composants Contrôlés (Jalon 3)
Chaque champ du formulaire est lié à un état React via `value` + `onChange`.
React est la source de vérité, non le DOM.

### Lifting State Up (Jalon 3)
La fonction `addTask` est définie dans `Dashboard` et transmise à `TaskForm`
via la prop `onAddTask`. Les données remontent du formulaire vers le parent.

### Immuabilité (Jalon 3)
Toute mise à jour de l'état utilise le Spread Operator :
```js
setTasks([...tasks, nouvelleTache]);
```
L'appel à `push()` est **interdit**.

### Persistance locale (Jalon 4 + Bonus)
Le hook `useLocalStorage` encapsule la logique de lecture/écriture :
- Lecture synchrone au montage (initialisation de `useState`)
- Écriture automatique via `useEffect` à chaque changement d'état

### Routage SPA (Jalon 5)
- `<BrowserRouter>` active le mode History API
- `<Link>` remplace toute balise `<a href>` pour la navigation interne
- `useParams()` extrait le paramètre `:id` depuis l'URL

---

## Auteur

Travail pratique réalisé dans le cadre du cours **IDE & Frameworks**  
École Nationale Supérieure Polytechnique de Maroua – 2025-2026
