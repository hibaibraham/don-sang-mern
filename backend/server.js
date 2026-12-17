const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');

const userRoutes = require('./routes/userRoutes');
const carteRoutes = require('./routes/carteRoutes');
const campagneRoutes = require('./routes/campagneRoutes');
const creneauRoutes = require('./routes/creneauRoutes');
const avisRoutes = require('./routes/avisRoutes');

// Chargement des variables d'environnement (.env)
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Autoriser uniquement le front React (localhost en dev, Vercel en production)
app.use(
  cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173'
  })
);

app.use(express.json());

// Connexion asynchrone à MongoDB Atlas puis démarrage de l'écoute
(async () => {
  try {
    // 1. Établissement de la connexion distante
    await connectDB(process.env.MONGODB_URI);

    // 2. Démarrage de l'écoute du serveur HTTP
    app.listen(PORT, () => {
      console.log(`Serveur MERN en écoute sur http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('Erreur critique de démarrage du serveur :', err.message);
    process.exit(1);
  }
})();

// Route principale
app.get('/', (req, res) => {
  res.json({ message: "Bonjour, je suis l'API de l'association DonSang" });
});

// Montage des routeurs
app.use('/api/users', userRoutes);
app.use('/api/cartes', carteRoutes);
app.use('/api/campagnes', campagneRoutes);
app.use('/api/creneaux', creneauRoutes);
app.use('/api/avis', avisRoutes);
