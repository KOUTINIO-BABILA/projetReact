import { Link } from "react-router-dom";

/**
 * Composant réutilisable TaskCard
 * Reçoit une tâche via ses props et l'affiche sous forme de carte cliquable.
 * Le composant <Link> remplace toute balise <a href> pour la navigation interne
 * afin d'éviter tout rechargement de page (contrainte SPA).
 *
 * @param {{ task: { id, titre, description, statut } }} props
 */
function TaskCard({ task }) {
  // Mapping statut → classe CSS pour la couleur du badge
  const statutClasses = {
    "A faire": "badge badge--todo",
    "En cours": "badge badge--inprogress",
    "Termine": "badge badge--done",
  };

  const statutLabels = {
    "A faire": "À faire",
    "En cours": "En cours",
    "Termine": "Terminé",
  };

  return (
    // Link encapsule la carte entière → clic = navigation vers /task/:id
    // sans rechargement (react-router-dom gère l'historique côté client)
    <Link to={`/task/${task.id}`} className="task-card__link">
      <article className="task-card">
        <header className="task-card__header">
          <h3 className="task-card__title">{task.titre}</h3>
          <span className={statutClasses[task.statut] || "badge"}>
            {statutLabels[task.statut] || task.statut}
          </span>
        </header>
        <p className="task-card__description">{task.description}</p>
        <footer className="task-card__footer">
          <span className="task-card__id">ID #{task.id}</span>
          <span className="task-card__cta">Voir le détail →</span>
        </footer>
      </article>
    </Link>
  );
}

export default TaskCard;
