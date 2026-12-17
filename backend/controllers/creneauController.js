const Creneau = require('../models/creneauModel');
const Campagne = require('../models/campagneModel');

// GET /api/creneaux/campagne/:campagneId - Les créneaux d'une campagne
const getCreneauxByCampagne = async (req, res) => {
  try {
    const creneaux = await Creneau.find({ campagne: req.params.campagneId })
      .populate('campagne', 'titre date')
      .sort({ heureDebut: 1 });
    res.status(200).json(creneaux);
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ message: 'ID invalide' });
    }
    res.status(500).json({ message: err.message });
  }
};

// POST /api/creneaux (Admin)
const createCreneau = async (req, res) => {
  try {
    const { campagne, heureDebut, heureFin, capacite } = req.body;

    if (!campagne || !heureDebut || !heureFin) {
      return res.status(400).json({ message: 'Campagne, heure de début et heure de fin obligatoires' });
    }

    if (heureFin <= heureDebut) {
      return res.status(400).json({ message: "L'heure de fin doit être après l'heure de début" });
    }

    const campagneExiste = await Campagne.findById(campagne);
    if (!campagneExiste) {
      return res.status(404).json({ message: 'Campagne non trouvée' });
    }

    const creneau = await Creneau.create({ campagne, heureDebut, heureFin, capacite });
    res.status(201).json(creneau);
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ message: 'Identifiant invalide' });
    }
    if (err.name === 'ValidationError') {
      return res.status(400).json({ message: err.message });
    }
    res.status(500).json({ message: err.message });
  }
};

// PUT /api/creneaux/:id (Admin)
const updateCreneau = async (req, res) => {
  try {
    const creneau = await Creneau.findById(req.params.id);
    if (!creneau) {
      return res.status(404).json({ message: 'Créneau non trouvé' });
    }

    creneau.heureDebut = req.body.heureDebut || creneau.heureDebut;
    creneau.heureFin = req.body.heureFin || creneau.heureFin;
    creneau.capacite = req.body.capacite || creneau.capacite;

    const updated = await creneau.save();
    res.status(200).json(updated);
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ message: 'Identifiant invalide' });
    }
    res.status(500).json({ message: err.message });
  }
};

// DELETE /api/creneaux/:id (Admin)
const deleteCreneau = async (req, res) => {
  try {
    const creneau = await Creneau.findByIdAndDelete(req.params.id);
    if (!creneau) {
      return res.status(404).json({ message: 'Créneau non trouvé' });
    }
    res.status(200).json({ message: 'Créneau supprimé avec succès', id: req.params.id });
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ message: 'Identifiant invalide' });
    }
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getCreneauxByCampagne, createCreneau, updateCreneau, deleteCreneau };
