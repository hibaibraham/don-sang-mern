import React from 'react';

// Composant réutilisable : affiche les avis d'une campagne
export default function AvisList({ avis, user, onDelete }) {
    if (avis.length === 0) {
        return <p className="muted">Aucun avis pour le moment.</p>;
    }

    return (
        <ul className="liste">
            {avis.map((a) => (
                <li key={a._id} className="liste-item">
                    <div>
                        <strong>{a.auteur?.name}</strong> - {a.note}/5
                        {a.commentaire && <p className="muted">{a.commentaire}</p>}
                    </div>

                    {/* Affichage conditionnel : l'auteur ou l'admin peut supprimer */}
                    {user && (user._id === a.auteur?._id || user.role === 'admin') && (
                        <button className="btn-lien-danger" onClick={() => onDelete(a._id)}>
                            Supprimer
                        </button>
                    )}
                </li>
            ))}
        </ul>
    );
}
