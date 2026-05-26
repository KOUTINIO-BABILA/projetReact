import { useState } from "react";

/**
 * Composant TaskForm — Formulaire contrôlé (Controlled Component pattern)
 *
 * Chaque champ du formulaire est lié à un état React local via la prop `value`
 * et mis à jour via l'événement synthétique `onChange` → c'est le pattern
 * "Composant Contrôlé" : React est la source de vérité, pas le DOM.
 *
 * Le pattern "Lifting State Up" est appliqué via la prop `onAddTask` :
 * le Dashboard transmet cette fonction callback vers le bas (props),
 * et TaskForm la remonte vers le haut lors de la soumission.
 *
 * @param {{ onAddTask: Function }} props
 */
function TaskForm({ onAddTask }) {
  // État local du formulaire — 3 champs contrôlés
  const [titre, setTitre] = useState("");
  const [description, setDescription] = useState("");
  const [statut, setStatut] = useState("A faire");

  /**
   * Gestionnaire de soumission
   * 1. Bloque le comportement natif du navigateur (rechargement de page)
   * 2. Valide les champs obligatoires
   * 3. Construit l'objet tâche avec un id unique (Date.now())
   * 4. Remonte l'objet via le callback onAddTask (Lifting State Up)
   * 5. Réinitialise le formulaire
   */
  function handleSubmit(e) {
    e.preventDefault(); // ← Bloque le rechargement natif du formulaire HTML

    // Validation minimale
    if (!titre.trim() || !description.trim()) {
      alert("Le titre et la description sont obligatoires.");
      return;
    }

    // Construction de la nouvelle tâche
    const nouvelleTache = {
      id: Date.now(), // Identifiant unique basé sur le timestamp
      titre: titre.trim(),
      description: description.trim(),
      statut,
    };

    // Remontée d'état : on passe la tâche au Dashboard via le callback
    onAddTask(nouvelleTache);

    // Réinitialisation du formulaire contrôlé
    setTitre("");
    setDescription("");
    setStatut("A faire");
  }

  return (
    <section className="task-form__wrapper">
      <h2 className="task-form__heading">Nouvelle tâche</h2>

      {/* onSubmit sur le <form> (et non onClick sur le bouton) = bonne pratique */}
      <form className="task-form" onSubmit={handleSubmit}>

        {/* Champ Titre — Composant contrôlé */}
        <div className="form-group">
          <label htmlFor="titre" className="form-label">Titre</label>
          <input
            id="titre"
            type="text"
            className="form-input"
            placeholder="Ex : Conception de l'ontologie"
            value={titre}                          // ← lié à l'état
            onChange={(e) => setTitre(e.target.value)} // ← mise à jour via onChange
          />
        </div>

        {/* Champ Description — Composant contrôlé */}
        <div className="form-group">
          <label htmlFor="description" className="form-label">Description</label>
          <textarea
            id="description"
            className="form-input form-textarea"
            placeholder="Décrivez la tâche en détail..."
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        {/* Sélecteur de Statut — Composant contrôlé */}
        <div className="form-group">
          <label htmlFor="statut" className="form-label">Statut initial</label>
          <select
            id="statut"
            className="form-input form-select"
            value={statut}
            onChange={(e) => setStatut(e.target.value)}
          >
            <option value="A faire">À faire</option>
            <option value="En cours">En cours</option>
            <option value="Termine">Terminé</option>
          </select>
        </div>

        <button type="submit" className="btn-submit">
          + Ajouter la tâche
        </button>
      </form>
    </section>
  );
}

export default TaskForm;
