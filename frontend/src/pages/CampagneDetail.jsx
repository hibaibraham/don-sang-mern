import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';

import api from '../services/api';
import { showToast } from '../redux/uiSlice';
import CreneauList from '../components/CreneauList';
import AvisList from '../components/AvisList';

export default function CampagneDetail() {
    // 1. Lire le segment :id dans l'URL
    const { id } = useParams();

    const navigate = useNavigate();
    const dispatch = useDispatch();
    const user = useSelector((state) => state.auth.user);

    const [campagne, setCampagne] = useState(null);
    const [creneaux, setCreneaux] = useState([]);
    const [avis, setAvis] = useState([]);
    const [loading, setLoading] = useState(true);
    const [erreur, setErreur] = useState('');

    // Formulaire contrôlé : nouveau créneau (admin)
    const [heureDebut, setHeureDebut] = useState('');
    const [heureFin, setHeureFin] = useState('');
    const [capacite, setCapacite] = useState(10);

    // Formulaire contrôlé : nouvel avis (participant)
    const [note, setNote] = useState(5);
    const [commentaire, setCommentaire] = useState('');

    // 2. Chargement de la campagne, de ses créneaux et de ses avis
    useEffect(() => {
        async function fetchTout() {
            try {
                const [resCampagne, resCreneaux, resAvis] = await Promise.all([
                    api.get(`/campagnes/${id}`),
                    api.get(`/creneaux/campagne/${id}`),
                    api.get(`/avis/campagne/${id}`)
                ]);

                setCampagne(resCampagne.data);
                setCreneaux(resCreneaux.data);
                setAvis(resAvis.data);
            } catch {
                setCampagne(null);
            } finally {
                setLoading(false);
            }
        }

        fetchTout();
    }, [id]);

    // 3. Gardes d'affichage
    if (loading) {
        return <p>Chargement...</p>;
    }

    if (!campagne) {
        return <p>Campagne introuvable.</p>;
    }

    const isAdmin = user?.role === 'admin';
    const terminee = new Date(campagne.date) < new Date();
    const estInscrit = campagne.participants.some((p) => p._id === user?._id);
    const aDejaDonneAvis = avis.some((a) => a.auteur?._id === user?._id);

    // 4. Actions
    const handleParticiper = async () => {
        try {
            setErreur('');
            const res = estInscrit
                ? await api.delete(`/campagnes/${id}/participer`)
                : await api.post(`/campagnes/${id}/participer`);

            setCampagne(res.data);
            dispatch(showToast(estInscrit ? 'Inscription annulée' : 'Vous êtes inscrit à la campagne'));
        } catch (err) {
            setErreur(err.response?.data?.message || "Erreur lors de l'inscription.");
        }
    };

    const handleSupprimerCampagne = async () => {
        if (!window.confirm('Supprimer cette campagne ?')) return;

        try {
            await api.delete(`/campagnes/${id}`);
            dispatch(showToast('Campagne supprimée'));
            navigate('/campagnes');
        } catch (err) {
            setErreur(err.response?.data?.message || 'Erreur lors de la suppression.');
        }
    };

    const handleAjouterCreneau = async (e) => {
        e.preventDefault();

        try {
            setErreur('');
            const res = await api.post('/creneaux', {
                campagne: id,
                heureDebut,
                heureFin,
                capacite
            });

            setCreneaux([...creneaux, res.data]);
            setHeureDebut('');
            setHeureFin('');
            setCapacite(10);
        } catch (err) {
            setErreur(err.response?.data?.message || "Erreur lors de l'ajout du créneau.");
        }
    };

    const handleSupprimerCreneau = async (creneauId) => {
        try {
            await api.delete(`/creneaux/${creneauId}`);
            setCreneaux(creneaux.filter((c) => c._id !== creneauId));
        } catch (err) {
            setErreur(err.response?.data?.message || 'Erreur lors de la suppression.');
        }
    };

    const handleAjouterAvis = async (e) => {
        e.preventDefault();

        try {
            setErreur('');
            const res = await api.post('/avis', {
                campagne: id,
                note,
                commentaire
            });

            setAvis([res.data, ...avis]);
            setNote(5);
            setCommentaire('');
            dispatch(showToast('Merci pour votre avis'));
        } catch (err) {
            setErreur(err.response?.data?.message || "Erreur lors de l'envoi de l'avis.");
        }
    };

    const handleSupprimerAvis = async (avisId) => {
        try {
            await api.delete(`/avis/${avisId}`);
            setAvis(avis.filter((a) => a._id !== avisId));
        } catch (err) {
            setErreur(err.response?.data?.message || 'Erreur lors de la suppression.');
        }
    };

    // 5. Affichage
    return (
        <div className="detail">
            <Link to="/campagnes" className="lien">&larr; Retour aux campagnes</Link>

            <section className="bloc">
                <span className={terminee ? 'badge badge-gris' : 'badge'}>
                    {terminee ? 'Terminée' : 'À venir'}
                </span>

                <h1>{campagne.titre}</h1>

                <p className="muted">
                    {new Date(campagne.date).toLocaleDateString('fr-FR')} - {campagne.lieu}
                </p>

                {campagne.description && <p>{campagne.description}</p>}

                <p>
                    <strong>{campagne.participants.length}</strong> / {campagne.objectif} donneurs inscrits
                </p>

                {erreur && <p className="erreur">{erreur}</p>}

                <div className="actions">
                    {user && !terminee && (
                        <button onClick={handleParticiper} className={estInscrit ? 'btn-secondaire' : 'btn-primary'}>
                            {estInscrit ? 'Annuler mon inscription' : 'Je participe'}
                        </button>
                    )}

                    {!user && (
                        <p className="muted">
                            <Link to="/login">Connectez-vous</Link> pour participer.
                        </p>
                    )}

                    {isAdmin && (
                        <>
                            <Link to={`/campagnes/${id}/modifier`} className="btn-secondaire">
                                Modifier
                            </Link>
                            <button onClick={handleSupprimerCampagne} className="btn-danger">
                                Supprimer
                            </button>
                        </>
                    )}
                </div>
            </section>

            <section className="bloc">
                <h3>Créneaux horaires</h3>

                <CreneauList creneaux={creneaux} isAdmin={isAdmin} onDelete={handleSupprimerCreneau} />

                {isAdmin && (
                    <form onSubmit={handleAjouterCreneau} className="form-ligne">
                        <input type="time" required value={heureDebut} onChange={(e) => setHeureDebut(e.target.value)} />
                        <input type="time" required value={heureFin} onChange={(e) => setHeureFin(e.target.value)} />
                        <input type="number" min="1" required value={capacite} onChange={(e) => setCapacite(e.target.value)} />
                        <button type="submit" className="btn-primary">Ajouter</button>
                    </form>
                )}
            </section>

            {isAdmin && (
                <section className="bloc">
                    <h3>Donneurs inscrits</h3>

                    {campagne.participants.length === 0 ? (
                        <p className="muted">Aucun donneur inscrit.</p>
                    ) : (
                        <ul className="liste">
                            {campagne.participants.map((p) => (
                                <li key={p._id} className="liste-item">
                                    <span>{p.name}</span>
                                    <span className="muted">{p.email}</span>
                                </li>
                            ))}
                        </ul>
                    )}
                </section>
            )}

            <section className="bloc">
                <h3>Avis des donneurs</h3>

                <AvisList avis={avis} user={user} onDelete={handleSupprimerAvis} />

                {estInscrit && !aDejaDonneAvis && (
                    <form onSubmit={handleAjouterAvis} className="form">
                        <label htmlFor="note">Votre note</label>
                        <select id="note" value={note} onChange={(e) => setNote(e.target.value)}>
                            <option value="5">5 - Excellent</option>
                            <option value="4">4 - Très bien</option>
                            <option value="3">3 - Bien</option>
                            <option value="2">2 - Moyen</option>
                            <option value="1">1 - Mauvais</option>
                        </select>

                        <label htmlFor="commentaire">Commentaire</label>
                        <textarea
                            id="commentaire"
                            rows="3"
                            value={commentaire}
                            onChange={(e) => setCommentaire(e.target.value)}
                        />

                        <button type="submit" className="btn-primary">Envoyer mon avis</button>
                    </form>
                )}
            </section>
        </div>
    );
}
