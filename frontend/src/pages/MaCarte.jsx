import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';

import api from '../services/api';
import { showToast } from '../redux/uiSlice';

const GROUPES = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

export default function MaCarte() {
    const [carte, setCarte] = useState(null);
    const [loading, setLoading] = useState(true);
    const [erreur, setErreur] = useState('');
    const [enEdition, setEnEdition] = useState(false);

    // Formulaire contrôlé
    const [groupeSanguin, setGroupeSanguin] = useState('O+');
    const [telephone, setTelephone] = useState('');
    const [ville, setVille] = useState('');

    const dispatch = useDispatch();

    useEffect(() => {
        async function fetchCarte() {
            try {
                const res = await api.get('/cartes/me');
                setCarte(res.data);
            } catch {
                // 404 = pas encore de carte : on affiche le formulaire de création
                setCarte(null);
            } finally {
                setLoading(false);
            }
        }

        fetchCarte();
    }, []);

    const ouvrirEdition = () => {
        setGroupeSanguin(carte.groupeSanguin);
        setTelephone(carte.telephone || '');
        setVille(carte.ville || '');
        setEnEdition(true);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setErreur('');
            const donnees = { groupeSanguin, telephone, ville };

            const res = carte
                ? await api.put('/cartes/me', donnees)
                : await api.post('/cartes', donnees);

            setCarte(res.data);
            setEnEdition(false);
            dispatch(showToast(carte ? 'Carte mise à jour' : 'Carte donneur créée'));
        } catch (err) {
            setErreur(err.response?.data?.message || "Erreur lors de l'enregistrement.");
        }
    };

    const handleSupprimer = async () => {
        if (!window.confirm('Supprimer votre carte donneur ?')) return;

        try {
            await api.delete('/cartes/me');
            setCarte(null);
            dispatch(showToast('Carte supprimée'));
        } catch (err) {
            setErreur(err.response?.data?.message || 'Erreur lors de la suppression.');
        }
    };

    if (loading) {
        return <p>Chargement...</p>;
    }

    // Affichage de la carte si elle existe et qu'on n'est pas en train de la modifier
    if (carte && !enEdition) {
        return (
            <div className="form-card">
                <h2>Ma carte donneur</h2>

                <div className="carte">
                    <p className="carte-numero">{carte.numero}</p>
                    <p className="carte-groupe">{carte.groupeSanguin}</p>
                    <p>{carte.user?.name}</p>
                    <p className="muted">{carte.ville} {carte.telephone && `- ${carte.telephone}`}</p>
                    <p className="muted">
                        Membre depuis le {new Date(carte.dateAdhesion).toLocaleDateString('fr-FR')}
                    </p>
                </div>

                {erreur && <p className="erreur">{erreur}</p>}

                <div className="actions">
                    <button onClick={ouvrirEdition} className="btn-primary">Modifier</button>
                    <button onClick={handleSupprimer} className="btn-danger">Supprimer</button>
                </div>
            </div>
        );
    }

    // Sinon : formulaire de création ou de modification
    return (
        <div className="form-card">
            <h2>{carte ? 'Modifier ma carte' : 'Créer ma carte donneur'}</h2>

            {erreur && <p className="erreur">{erreur}</p>}

            <form onSubmit={handleSubmit} className="form">
                <label htmlFor="groupe">Groupe sanguin</label>
                <select id="groupe" value={groupeSanguin} onChange={(e) => setGroupeSanguin(e.target.value)}>
                    {GROUPES.map((g) => (
                        <option key={g} value={g}>{g}</option>
                    ))}
                </select>

                <label htmlFor="telephone">Téléphone</label>
                <input id="telephone" type="tel" value={telephone} onChange={(e) => setTelephone(e.target.value)} />

                <label htmlFor="ville">Ville</label>
                <input id="ville" type="text" value={ville} onChange={(e) => setVille(e.target.value)} />

                <button type="submit" className="btn-primary">Enregistrer</button>

                {carte && (
                    <button type="button" onClick={() => setEnEdition(false)} className="btn-secondaire">
                        Annuler
                    </button>
                )}
            </form>
        </div>
    );
}
