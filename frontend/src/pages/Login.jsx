import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';

import api from '../services/api';
import { loginSuccess } from '../redux/authSlice';
import { showToast } from '../redux/uiSlice';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [erreur, setErreur] = useState('');

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setErreur('');

            const res = await api.post('/users/login', {
                email,
                password
            });

            // Enregistrer le token et les informations utilisateur dans Redux
            dispatch(
                loginSuccess({
                    token: res.data.token,
                    user: {
                        _id: res.data._id,
                        name: res.data.name,
                        email: res.data.email,
                        role: res.data.role
                    }
                })
            );

            dispatch(showToast(`Bienvenue ${res.data.name}`));

            // Rediriger vers la page des campagnes
            navigate('/campagnes');
        } catch (err) {
            setErreur(
                err.response?.data?.message || 'Identifiants invalides.'
            );
        }
    };

    return (
        <div className="form-card">
            <h2>Connexion</h2>

            {erreur && <p className="erreur">{erreur}</p>}

            <form onSubmit={handleSubmit} className="form">
                <label htmlFor="email">Email</label>
                <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <label htmlFor="password">Mot de passe</label>
                <input
                    type="password"
                    id="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                <button type="submit" className="btn-primary">
                    Se connecter
                </button>
            </form>

            <p className="petit">
                Pas encore de compte ? <Link to="/register">S'inscrire</Link>
            </p>
        </div>
    );
}
