import { Link, useLocation } from "react-router-dom";

/**
 * Composant Navbar — Layout global de l'application
 * Placé dans /src/layouts, il structure l'en-tête de toutes les pages.
 * Utilise <Link> (jamais <a href>) pour la navigation interne sans rechargement.
 */
function Navbar() {
  const location = useLocation();

  return (
    <nav className="navbar">
      <div className="navbar__brand">
        <span className="navbar__logo">⬡</span>
        <Link to="/" className="navbar__title">TaskFlow</Link>
      </div>
      <div className="navbar__links">
        <Link
          to="/"
          className={`navbar__link ${location.pathname === "/" ? "navbar__link--active" : ""}`}
        >
          Dashboard
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
