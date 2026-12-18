import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';

import api from '../services/api';
import { showToast } from '../redux/uiSlice';

export default function AdminMembres() {
    const [membres, setMembres] = useState([]);
    const [cartes, setCartes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [erreur, setErreur] = useState('');

    const user = useSelector((state) => state.auth.user);
    const dispatch = useDispatch();

    useEffect(() => {
        async function fetchMembres() {
            try {
                // Deux routes réservées à l'admin, appelées en parallèle
                const [resUsers, resCartes] = await Promise.all([
                    api.get('/users'),
                    api.get('/cartes')
                ]);
                setMembres(resUsers.data);
                setCartes(resCartes.data);
            } catch (err) {
                setErreur(err.response?.data?.message || 'Erreur de chargement.');
            } finally {
                setLoading(false);
            }
        }

        fetchMembres();
    }, []);

    // Retrouver le groupe sanguin d'un membre grâce à sa carte (populate de user)
    const groupeDe = (membreId) => {
        const carte = cartes.find((c) => c.user?._id === membreId);
        return carte ? carte.groupeSanguin : '-';
    };

    const handleChangerRole = async (membre) => {
        const nouveauRole = membre.role === 'admin' ? 'membre' : 'admin';

        try {
            const res = await api.put(`/users/${membre._id}/role`, { role: nouveauRole });
            setMembres(membres.map((m) => (m._id === membre._id ? res.data : m)));
            dispatch(showToast(`${membre.name} est maintenant ${nouveauRole}`));
        } catch (err) {
            setErreur(err.response?.data?.message || 'Erreur lors du changement de rôle.');
        }
    };

    const handleSupprimer = async (membre) => {
        if (!window.confirm(`Supprimer le compte de ${membre.name} ?`)) return;

        try {
            await api.delete(`/users/${membre._id}`);
            setMembres(membres.filter((m) => m._id !== membre._id));
            dispatch(showToast('Membre supprimé'));
        } catch (err) {
            setErreur(err.response?.data?.message || 'Erreur lors de la suppression.');
        }
    };

    if (loading) {
        return <p>Chargement des membres...</p>;
    }

    return (
        <div>
            <h2>Membres de l'association ({membres.length})</h2>

            {erreur && <p className="erreur">{erreur}</p>}

            <div className="table-wrap">
                <table className="table">
                    <thead>
                        <tr>
                            <th>Nom</th>
                            <th>Email</th>
                            <th>Groupe</th>
                            <th>Rôle</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        {membres.map((membre) => (
                            <tr key={membre._id}>
                                <td>{membre.name}</td>
                                <td>{membre.email}</td>
                                <td>{groupeDe(membre._id)}</td>
                                <td>
                                    <span className={membre.role === 'admin' ? 'badge' : 'badge badge-gris'}>
                                        {membre.role}
                                    </span>
                                </td>
                                <td className="cellule-actions">
                                    {/* L'admin ne peut pas modifier son propre compte */}
                                    {membre._id !== user._id && (
                                        <>
                                            <button onClick={() => handleChangerRole(membre)} className="btn-lien">
                                                {membre.role === 'admin' ? 'Retirer admin' : 'Rendre admin'}
                                            </button>
                                            <button onClick={() => handleSupprimer(membre)} className="btn-lien-danger">
                                                Supprimer
                                            </button>
                                        </>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
