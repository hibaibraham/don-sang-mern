# DonSang - Gestion des campagnes de don de sang

Application web MERN (MongoDB, Express, React, Node.js) pour une association qui organise des campagnes de collecte de sang.
Projet du cours MERN Stack - École Polytechnique de Sousse - 2025/2026.

## Liens

- Front-End (Vercel) : https://don-sang-mern.vercel.app
- API (Render) :  https://don-sang-mern.onrender.com

## Fonctionnalités

- Inscription et connexion (mot de passe haché avec bcrypt, authentification JWT)
- Deux rôles : `membre` et `admin`
- Carte donneur (groupe sanguin, ville, téléphone)
- Campagnes de collecte : liste, détail, inscription / désinscription
- Créneaux horaires par campagne
- Avis des participants (note sur 5 et commentaire)
- Espace admin : créer / modifier / supprimer les campagnes et les créneaux, gérer les membres

## Les 5 modèles

| Modèle | Rôle | Relation |
|---|---|---|
| User | Membre de l'association (nom, email, mot de passe, âge, rôle) | - |
| CarteDonneur | Numéro, groupe sanguin, téléphone, ville, date d'adhésion | 1:1 avec User |
| Campagne | Titre, lieu, date, objectif, `participants: [User]` | N:N avec User |
| Creneau | Heure de début, heure de fin, capacité | 1:N avec Campagne |
| Avis | Note, commentaire, auteur | Interaction User / Campagne |

## Structure

```
don-sang-mern/
├── backend/
│   ├── config/db.js
│   ├── models/
│   ├── controllers/
│   ├── middlewares/authMiddleware.js
│   ├── routes/
│   └── server.js
└── frontend/
    └── src/
        ├── components/
        ├── context/
        ├── layouts/
        ├── pages/
        ├── redux/
        └── services/api.js
```

## Lancer le projet en local

Back-end :

```
cd backend
npm install
npm run dev
```

Fichier `backend/.env` :

```
PORT=5000
MONGODB_URI=mongodb+srv://...
JWT_SECRET=...
CLIENT_URL=http://localhost:5173
```

Front-end :

```
cd frontend
npm install
npm run dev
```

Fichier `frontend/.env` :

```
VITE_API_URL=http://localhost:5000/api
```

## Routes de l'API

| Méthode | Route | Accès |
|---|---|---|
| POST | /api/users/register | Public |
| POST | /api/users/login | Public |
| GET | /api/users/profile | Connecté |
| GET | /api/users | Admin |
| PUT | /api/users/:id/role | Admin |
| DELETE | /api/users/:id | Admin |
| GET | /api/cartes | Admin |
| GET / PUT / DELETE | /api/cartes/me | Connecté |
| POST | /api/cartes | Connecté |
| GET | /api/campagnes | Public |
| GET | /api/campagnes/mes-campagnes | Connecté |
| GET | /api/campagnes/:id | Public |
| POST | /api/campagnes | Admin |
| PUT / DELETE | /api/campagnes/:id | Admin |
| POST / DELETE | /api/campagnes/:id/participer | Connecté |
| GET | /api/creneaux/campagne/:campagneId | Public |
| POST | /api/creneaux | Admin |
| PUT / DELETE | /api/creneaux/:id | Admin |
| GET | /api/avis/campagne/:campagneId | Public |
| POST | /api/avis | Connecté (participant) |
| PUT / DELETE | /api/avis/:id | Auteur (ou admin pour DELETE) |
