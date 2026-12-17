const CarteDonneur = require('../models/carteModel');

// GET /api/cartes (Admin : toutes les cartes donneur)
const getAllCartes = async (req, res) => {
  try {
    const cartes = await CarteDonneur.find().populate('user', 'name email role');
    res.status(200).json(cartes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/cartes/me (Ma carte donneur)
const getMaCarte = async (req, res) => {
  try {
    const carte = await CarteDonneur.findOne({ user: req.user._id })
      .populate('user', 'name email');

    if (!carte) {
      return res.status(404).json({ message: 'Aucune carte donneur pour ce compte' });
    }
    res.status(200).json(carte);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST /api/cartes (Créer ma carte donneur)
const createCarte = async (req, res) => {
  try {
    const { groupeSanguin, telephone, ville } = req.body;

    if (!groupeSanguin) {
      return res.status(400).json({ message: 'Le groupe sanguin est obligatoire' });
    }

    const carteExiste = await CarteDonneur.findOne({ user: req.user._id });
    if (carteExiste) {
      return res.status(409).json({ message: 'Vous avez déjà une carte donneur' });
    }

    // Numéro de carte généré à partir de la date (ex: DS-482913)
    const numero = 'DS-' + Date.now().toString().slice(-6);

    const carte = await CarteDonneur.create({
      user: req.user._id,
      numero,
      groupeSanguin,
      telephone,
      ville
    });

    const populated = await carte.populate('user', 'name email');
    res.status(201).json(populated);
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).json({ message: err.message });
    }
    res.status(500).json({ message: err.message });
  }
};

// PUT /api/cartes/me (Modifier ma carte donneur)
const updateCarte = async (req, res) => {
  try {
    const carte = await CarteDonneur.findOne({ user: req.user._id });
    if (!carte) {
      return res.status(404).json({ message: 'Aucune carte donneur pour ce compte' });
    }

    carte.groupeSanguin = req.body.groupeSanguin || carte.groupeSanguin;
    carte.telephone = req.body.telephone || carte.telephone;
    carte.ville = req.body.ville || carte.ville;

    const updated = await carte.save();
    const populated = await updated.populate('user', 'name email');
    res.status(200).json(populated);
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).json({ message: err.message });
    }
    res.status(500).json({ message: err.message });
  }
};

// DELETE /api/cartes/me (Supprimer ma carte donneur)
const deleteCarte = async (req, res) => {
  try {
    const carte = await CarteDonneur.findOneAndDelete({ user: req.user._id });
    if (!carte) {
      return res.status(404).json({ message: 'Aucune carte donneur pour ce compte' });
    }
    res.status(200).json({ message: 'Carte donneur supprimée avec succès' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getAllCartes, getMaCarte, createCarte, updateCarte, deleteCarte };
