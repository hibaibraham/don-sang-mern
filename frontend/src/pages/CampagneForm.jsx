import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';

import api from '../services/api';
import { showToast } from '../redux/uiSlice';

// Même formulaire pour créer (/campagnes/nouvelle) et modifier (/campagnes/:id/modifier)
export default function CampagneForm() {
    const { id } = useParams();
    const modeEdition = Boolean(id);

    const [titre, setTitre] = useState('');
    const [lieu, setLieu] = useState('');
    const [date, setDate] = useState('');
    const [objectif, setObjectif] = useState(50);
    const [description, setDescription] = useState('');
    const [erreur, setErreur] = useState('');

    const navigate = useNavigate();
    const dispatch = useDispatch();

    // En mode édition : on pré-remplit le formulaire avec la campagne existante
    useEffect(() => {
        if (!modeEdition) return;

        async function fetchCampagne() {
            try {
                const res = await api.get(`/campagnes/${id}`);
                setTitre(res.data.titre);
                setLieu(res.data.lieu);
                setDate(res.data.date.slice(0, 10)); // format attendu par <input type="date">
                setObjectif(res.data.objectif);
                setDescription(res.data.description || '');
            } catch {
                setErreur('Campagne introuvable.');
            }
        }

        fetchCampagne();
    }, [id, modeEdition]);

    const handleSubmit = async (e) => {
        e.preventDefault(); // Empêche le rechargement de la page

        if (!titre.trim() || !lieu.trim() || !date) {
            setErreur('Veuillez remplir le titre, le lieu et la date.');
            return;
        }

        try {
            const donnees = { titre, lieu, date, objectif, description };

            if (modeEdition) {
                await api.put(`/campagnes/${id}`, donnees);
                dispatch(showToast('Campagne modifiée'));
                navigate(`/campagnes/${id}`);
            } else {
                const res = await api.post('/campagnes', donnees);
                dispatch(showToast('Campagne créée'));
                navigate(`/campagnes/${res.data._id}`);
            }
        } catch (err) {
            setErreur(err.response?.data?.message || "Erreur lors de l'enregistrement.");
        }
    };

    return (
        <div className="form-card large">
            <h2>{modeEdition ? 'Modifier la campagne' : 'Nouvelle campagne'}</h2>

            {erreur && <p className="erreur">{erreur}</p>}

            <form onSubmit={handleSubmit} className="form">
                <label htmlFor="titre">Titre</label>
                <input id="titre" type="text" value={titre} onChange={(e) => setTitre(e.target.value)} />

                <label htmlFor="lieu">Lieu</label>
                <input id="lieu" type="text" value={lieu} onChange={(e) => setLieu(e.target.value)} />

                <label htmlFor="date">Date</label>
                <input id="date" type="date" value={date} onChange={(e) => setDate(e.target.value)} />

                <label htmlFor="objectif">Objectif (nombre de donneurs)</label>
                <input id="objectif" type="number" min="1" value={objectif} onChange={(e) => setObjectif(e.target.value)} />

                <label htmlFor="description">Description</label>
                <textarea id="description" rows="4" value={description} onChange={(e) => setDescription(e.target.value)} />

                <button type="submit" className="btn-primary">
                    {modeEdition ? 'Enregistrer' : 'Créer la campagne'}
                </button>
            </form>
        </div>
    );
}
