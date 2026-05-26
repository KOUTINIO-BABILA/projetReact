import { useState, useEffect } from "react";

/**
 * Hook personnalisé : useLocalStorage
 * Encapsule la logique de lecture/écriture dans le localStorage.
 * Remplace useState en synchronisant automatiquement l'état avec le stockage local.
 *
 * @param {string} key   - La clé de stockage dans le localStorage
 * @param {*} initialValue - La valeur initiale si aucune donnée n'est trouvée
 * @returns {[*, Function]} - Tuple [valeur, setter] identique à useState
 */
function useLocalStorage(key, initialValue) {
  // Lecture synchrone au montage : on tente de récupérer la donnée persistée
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      // Si une donnée existe, on la désérialise (JSON.parse) ; sinon valeur initiale
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(`Erreur lecture localStorage [${key}] :`, error);
      return initialValue;
    }
  });

  // Effet de bord : sérialise et sauvegarde à chaque changement de valeur
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch (error) {
      console.error(`Erreur écriture localStorage [${key}] :`, error);
    }
  }, [key, storedValue]);

  return [storedValue, setStoredValue];
}

export default useLocalStorage;
