import React from 'react';
import { Link } from 'react-router-dom';

// Composant réutilisable : utilisé dans CampagneList et MesCampagnes
export default function CampagneCard({ campagne }) {
    const terminee = new Date(campagne.date) < new Date();

    return (
        <div className="card">
            <div>
                <span className={terminee ? 'badge badge-gris' : 'badge'}>
                    {terminee ? 'Terminée' : 'À venir'}
                </span>

                <h3>{campagne.titre}</h3>

                <p className="muted">
                    {new Date(campagne.date).toLocaleDateString('fr-FR')} - {campagne.lieu}
                </p>

                <p>
                    {campagne.participants.length} / {campagne.objectif} donneurs inscrits
                </p>
            </div>

            <Link to={`/campagnes/${campagne._id}`} className="lien">
                Voir le détail &rarr;
            </Link>
        </div>
    );
}
