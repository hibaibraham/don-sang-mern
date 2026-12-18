import React from 'react';

// Composant réutilisable : affiche les créneaux d'une campagne
export default function CreneauList({ creneaux, isAdmin, onDelete }) {
    if (creneaux.length === 0) {
        return <p className="muted">Aucun créneau pour le moment.</p>;
    }

    return (
        <ul className="liste">
            {creneaux.map((creneau) => (
                <li key={creneau._id} className="liste-item">
                    <span>
                        {creneau.heureDebut} - {creneau.heureFin} ({creneau.capacite} places)
                    </span>

                    {isAdmin && (
                        <button className="btn-lien-danger" onClick={() => onDelete(creneau._id)}>
                            Supprimer
                        </button>
                    )}
                </li>
            ))}
        </ul>
    );
}
