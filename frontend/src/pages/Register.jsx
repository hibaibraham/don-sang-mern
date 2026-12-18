import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';

import api from '../services/api';
import { showToast } from '../redux/uiSlice';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [age, setAge] = useState('');
  const [password, setPassword] = useState('');
  const [erreur, setErreur] = useState('');

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setErreur('');
      await api.post('/users/register', { name, email, password, age });

      dispatch(showToast('Compte créé, vous pouvez vous connecter'));
      navigate('/login');
    } catch (err) {
      setErreur(err.response?.data?.message || "Erreur lors de l'inscription.");
    }
  };

  return (
    <div className="form-card">
      <h2>Créer un compte donneur</h2>

      {erreur && <p className="erreur">{erreur}</p>}

      <form onSubmit={handleSubmit} className="form">
        <label htmlFor="name">Nom complet</label>
        <input id="name" type="text" required value={name} onChange={(e) => setName(e.target.value)} />

        <label htmlFor="email">Email</label>
        <input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />

        <label htmlFor="age">Âge</label>
        <input id="age" type="number" min="18" max="65" required value={age} onChange={(e) => setAge(e.target.value)} />

        <label htmlFor="password">Mot de passe (6 caractères minimum)</label>
        <input id="password" type="password" minLength="6" required value={password} onChange={(e) => setPassword(e.target.value)} />

        <button type="submit" className="btn-primary">S'inscrire</button>
      </form>

      <p className="petit">
        Déjà inscrit ? <Link to="/login">Se connecter</Link>
      </p>
    </div>
  );
}
