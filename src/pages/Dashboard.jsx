import TaskCard from "../components/TaskCard";
import TaskForm from "../components/TaskForm";
import useLocalStorage from "../hooks/useLocalStorage";

/**
 * Page Dashboard — Écran principal de TaskFlow
 *
 * Responsabilités :
 * 1. Détient l'état de la liste des tâches (source de vérité unique)
 * 2. Persiste cet état via le hook useLocalStorage (Bonus)
 * 3. Expose une fonction addTask transmise au TaskForm via props (Lifting State Up)
 * 4. Itère sur les tâches avec .map() pour rendre les <TaskCard>
 */
function Dashboard() {
  /**
   * JALON 4 + BONUS : useLocalStorage remplace useState
   * → Au montage, lecture synchrone dans le localStorage (clé "taskflow_data")
   * → À chaque mise à jour, écriture automatique dans le localStorage
   *
   * Données initiales : 3 tâches de démonstration si le localStorage est vide
   */
  const [tasks, setTasks] = useLocalStorage("taskflow_data", [
    {
      id: 1,
      titre: "Conception de l'ontologie",
      description: "Rédiger les axiomes de base du domaine.",
      statut: "A faire",
    },
    {
      id: 2,
      titre: "Intégration de l'API REST",
      description: "Connecter le service d'authentification OAuth2.",
      statut: "En cours",
    },
    {
      id: 3,
      titre: "Rédaction des tests unitaires",
      description: "Couvrir les cas nominaux et les cas limites du module de parsing.",
      statut: "Termine",
    },
  ]);

  /**
   * JALON 3 — Fonction de rappel (callback) transmise au TaskForm via props.
   * Respecte l'immuabilité : JAMAIS de tasks.push().
   * On crée une nouvelle référence mémoire via le Spread Operator.
   *
   * @param {Object} nouvelleTache - L'objet tâche construit par TaskForm
   */
  function addTask(nouvelleTache) {
    // Spread Operator : crée un NOUVEAU tableau → React détecte le changement d'état
    setTasks([...tasks, nouvelleTache]);
  }

  // Statistiques dynamiques pour l'en-tête
  const stats = {
    total: tasks.length,
    aFaire: tasks.filter((t) => t.statut === "A faire").length,
    enCours: tasks.filter((t) => t.statut === "En cours").length,
    termine: tasks.filter((t) => t.statut === "Termine").length,
  };

  return (
    <main className="dashboard">
      {/* En-tête avec statistiques */}
      <header className="dashboard__header">
        <div className="dashboard__title-block">
          <h1 className="dashboard__title">Dashboard</h1>
          <p className="dashboard__subtitle">Suivi des livrables de l'équipe</p>
        </div>
        <div className="dashboard__stats">
          <div className="stat-chip stat-chip--total">
            <span className="stat-chip__number">{stats.total}</span>
            <span className="stat-chip__label">Total</span>
          </div>
          <div className="stat-chip stat-chip--todo">
            <span className="stat-chip__number">{stats.aFaire}</span>
            <span className="stat-chip__label">À faire</span>
          </div>
          <div className="stat-chip stat-chip--inprogress">
            <span className="stat-chip__number">{stats.enCours}</span>
            <span className="stat-chip__label">En cours</span>
          </div>
          <div className="stat-chip stat-chip--done">
            <span className="stat-chip__number">{stats.termine}</span>
            <span className="stat-chip__label">Terminé</span>
          </div>
        </div>
      </header>

      <div className="dashboard__body">
        {/* Colonne gauche : formulaire d'ajout */}
        <aside className="dashboard__sidebar">
          {/*
            JALON 3 — Lifting State Up :
            On transmet `addTask` au TaskForm via la prop `onAddTask`.
            TaskForm ne connaît PAS l'état `tasks` directement ;
            il remonte les nouvelles données au Dashboard via ce callback.
          */}
          <TaskForm onAddTask={addTask} />
        </aside>

        {/* Colonne droite : liste des tâches */}
        <section className="dashboard__tasks">
          <h2 className="dashboard__tasks-heading">
            Tâches en cours
            <span className="dashboard__tasks-count">{tasks.length}</span>
          </h2>

          {tasks.length === 0 ? (
            <div className="dashboard__empty">
              <p>Aucune tâche pour l'instant. Commencez par en créer une !</p>
            </div>
          ) : (
            <div className="task-grid">
              {/*
                JALON 2 — Itération structurelle avec .map()
                Contrainte respectée : key={task.id} (identifiant unique de la donnée)
                et NON key={index} (index du tableau, proscrit).
              */}
              {tasks.map((task) => (
                <TaskCard key={task.id} task={task} />
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

export default Dashboard;
