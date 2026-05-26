import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./layouts/Navbar";
import Dashboard from "./pages/Dashboard";
import TaskDetail from "./pages/TaskDetail";

/**
 * App.jsx — Composant racine de l'application TaskFlow
 *
 * JALON 5 — Configuration du routeur SPA :
 *
 * <BrowserRouter> : Active le mode History API du navigateur.
 *   → Les URLs sont "propres" (ex: /task/123) sans le symbole #.
 *   → Le rechargement manuel nécessite une config serveur (hors scope du TP).
 *
 * <Routes> : Conteneur des routes. Rend UNIQUEMENT la route qui correspond.
 *
 * <Route path="/" element={<Dashboard />}> :
 *   → Chemin racine → instancie la page Dashboard
 *
 * <Route path="/task/:id" element={<TaskDetail />}> :
 *   → Chemin dynamique → ":id" est un paramètre variable extrait par useParams()
 *   → Instancie la page TaskDetail avec l'identifiant de la tâche dans l'URL
 */
function App() {
  return (
    <BrowserRouter>
      {/* Navbar est hors de <Routes> : elle s'affiche sur toutes les pages */}
      <Navbar />

      <Routes>
        {/* Route 1 : Tableau de bord principal */}
        <Route path="/" element={<Dashboard />} />

        {/* Route 2 : Fiche détaillée d'une tâche — :id est le segment dynamique */}
        <Route path="/task/:id" element={<TaskDetail />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
