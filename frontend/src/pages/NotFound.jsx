import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="accueil">
      <h1 className="titre-404">404</h1>
      <h2>Page non trouvée</h2>
      <p className="muted">L'adresse demandée n'existe pas.</p>

      <div className="actions">
        <button onClick={() => navigate(-1)} className="btn-secondaire">
          &larr; Page précédente
        </button>
        <Link to="/" className="btn-primary">
          Retour à l'accueil
        </Link>
      </div>
    </div>
  );
}
