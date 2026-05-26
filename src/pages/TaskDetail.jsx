import { useParams, Link } from "react-router-dom";
import useLocalStorage from "../hooks/useLocalStorage";

/**
 * Page TaskDetail — Fiche descriptive complète d'une tâche
 *
 * JALON 5 — Exploitation du Hook useParams() :
 * React Router injecte les paramètres dynamiques de l'URL dans ce hook.
 * Pour la route "/task/:id", useParams() retourne { id: "valeur" }.
 *
 * IMPORTANT : Les paramètres extraits par useParams() sont des STRINGS.
 * L'id stocké dans l'état est un NUMBER (Date.now() ou entier).
 * On doit donc convertir avec Number() ou parseInt() avant la comparaison.
 */
function TaskDetail() {
  // Extraction de l'identifiant depuis l'URL : /task/1234567890 → { id: "1234567890" }
  const { id } = useParams();

  // Lecture des tâches depuis le localStorage (même clé que le Dashboard)
  const [tasks] = useLocalStorage("taskflow_data", []);

  // Recherche de la tâche correspondante — conversion String → Number indispensable
  const task = tasks.find((t) => t.id === Number(id));

  // Mapping statut → styles visuels
  const statutConfig = {
    "A faire":  { label: "À faire",  className: "badge badge--todo",       icon: "○" },
    "En cours": { label: "En cours", className: "badge badge--inprogress", icon: "◑" },
    "Termine":  { label: "Terminé",  className: "badge badge--done",       icon: "●" },
  };

  // Cas : tâche introuvable (id invalide ou données supprimées)
  if (!task) {
    return (
      <main className="detail-page">
        <div className="detail-notfound">
          <span className="detail-notfound__icon">⚠</span>
          <h2>Tâche introuvable</h2>
          <p>L'identifiant <code>#{id}</code> ne correspond à aucune tâche existante.</p>
          <Link to="/" className="btn-back">← Retour au Dashboard</Link>
        </div>
      </main>
    );
  }

  const config = statutConfig[task.statut] || { label: task.statut, className: "badge", icon: "?" };

  return (
    <main className="detail-page">
      <div className="detail-card">
        {/* Bouton retour — utilise <Link> (jamais <a href>) */}
        <Link to="/" className="btn-back">← Retour au Dashboard</Link>

        <header className="detail-card__header">
          <div className="detail-card__meta">
            <span className="detail-card__id">Tâche #{task.id}</span>
            <span className={config.className}>
              {config.icon} {config.label}
            </span>
          </div>
          <h1 className="detail-card__title">{task.titre}</h1>
        </header>

        <section className="detail-card__body">
          <h3 className="detail-card__section-label">Description</h3>
          <p className="detail-card__description">{task.description}</p>
        </section>

        <footer className="detail-card__footer">
          <div className="detail-property">
            <span className="detail-property__key">Identifiant</span>
            <span className="detail-property__value">{task.id}</span>
          </div>
          <div className="detail-property">
            <span className="detail-property__key">Statut</span>
            <span className="detail-property__value">{config.label}</span>
          </div>
        </footer>
      </div>
    </main>
  );
}

export default TaskDetail;
