import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

import api from '../services/api';
import CampagneCard from '../components/CampagneCard';

export default function CampagneList() {
    // 1. Déclarer le triptyque d'état
    const [campagnes, setCampagnes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Filtre local : 'toutes', 'a-venir' ou 'terminees'
    const [filtre, setFiltre] = useState('toutes');

    const user = useSelector((state) => state.auth.user);

    // 2. Déclencher la requête HTTP GET au montage du composant
    useEffect(() => {
        async function fetchCampagnes() {
            try {
                setLoading(true);
                const res = await api.get('/campagnes');
                setCampagnes(res.data);
            } catch {
                setError('Impossible de contacter le serveur.');
            } finally {
                setLoading(false);
            }
        }

        fetchCampagnes();
    }, []);

    // 3. Gardes d'affichage
    if (loading) {
        return <p>Chargement des campagnes...</p>;
    }

    if (error) {
        return <p className="erreur">Erreur : {error}</p>;
    }

    const maintenant = new Date();
    const campagnesFiltrees = campagnes.filter((c) => {
        if (filtre === 'a-venir') return new Date(c.date) >= maintenant;
        if (filtre === 'terminees') return new Date(c.date) < maintenant;
        return true;
    });

    // 4. Affichage des campagnes
    return (
        <div>
            <div className="entete">
                <h2>Campagnes de collecte ({campagnesFiltrees.length})</h2>

                {user?.role === 'admin' && (
                    <Link to="/campagnes/nouvelle" className="btn-primary">
                        + Nouvelle campagne
                    </Link>
                )}
            </div>

            <div className="filtres">
                <button
                    className={filtre === 'toutes' ? 'filter-btn active' : 'filter-btn'}
                    onClick={() => setFiltre('toutes')}
                >
                    Toutes
                </button>
                <button
                    className={filtre === 'a-venir' ? 'filter-btn active' : 'filter-btn'}
                    onClick={() => setFiltre('a-venir')}
                >
                    À venir
                </button>
                <button
                    className={filtre === 'terminees' ? 'filter-btn active' : 'filter-btn'}
                    onClick={() => setFiltre('terminees')}
                >
                    Terminées
                </button>
            </div>

            {campagnesFiltrees.length === 0 ? (
                <p className="muted">Aucune campagne à afficher.</p>
            ) : (
                <div className="card-grid">
                    {campagnesFiltrees.map((campagne) => (
                        <CampagneCard key={campagne._id} campagne={campagne} />
                    ))}
                </div>
            )}
        </div>
    );
}
