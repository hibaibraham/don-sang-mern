import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

export default function Accueil() {
  const user = useSelector((state) => state.auth.user);

  return (
    <div className="accueil">
      <h1>Un don de sang peut sauver trois vies</h1>

      <p className="muted">
        L'association DonSang organise des campagnes de collecte dans les facultés,
        les entreprises et les quartiers. Inscrivez-vous à une campagne, choisissez
        votre créneau et laissez votre avis après votre don.
      </p>

      <div className="actions">
        <Link to="/campagnes" className="btn-primary">
          Voir les campagnes
        </Link>

        {/* Affichage conditionnel selon la session */}
        {user ? (
          <Link to="/ma-carte" className="btn-secondaire">
            Ma carte donneur
          </Link>
        ) : (
          <Link to="/register" className="btn-secondaire">
            Devenir donneur
          </Link>
        )}
      </div>
    </div>
  );
}
