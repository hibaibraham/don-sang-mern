import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

import api from '../services/api';
import CampagneCard from '../components/CampagneCard';

export default function MesCampagnes() {
    const [campagnes, setCampagnes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function fetchMesCampagnes() {
            try {
                // Route protégée : le token est ajouté par l'intercepteur Axios
                const res = await api.get('/campagnes/mes-campagnes');
                setCampagnes(res.data);
            } catch (err) {
                setError(err.response?.data?.message || 'Erreur de chargement.');
            } finally {
                setLoading(false);
            }
        }

        fetchMesCampagnes();
    }, []);

    if (loading) {
        return <p>Chargement...</p>;
    }

    if (error) {
        return <p className="erreur">Erreur : {error}</p>;
    }

    return (
        <div>
            <h2>Mes campagnes ({campagnes.length})</h2>

            {campagnes.length === 0 ? (
                <p className="muted">
                    Vous n'êtes inscrit à aucune campagne. <Link to="/campagnes">Voir les campagnes</Link>
                </p>
            ) : (
                <div className="card-grid">
                    {campagnes.map((campagne) => (
                        <CampagneCard key={campagne._id} campagne={campagne} />
                    ))}
                </div>
            )}
        </div>
    );
}
