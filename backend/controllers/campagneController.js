const Campagne = require('../models/campagneModel');
const Creneau = require('../models/creneauModel');
const Avis = require('../models/avisModel');

// GET /api/campagnes - Toutes les campagnes
const getAllCampagnes = async (req, res) => {
  try {
    const campagnes = await Campagne.find()
      .populate('participants', 'name')
      .sort({ date: 1 });
    res.status(200).json(campagnes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/campagnes/mes-campagnes - Les campagnes où je suis inscrit
const getMesCampagnes = async (req, res) => {
  try {
    const campagnes = await Campagne.find({ participants: req.user._id })
      .populate('participants', 'name')
      .sort({ date: 1 });
    res.status(200).json(campagnes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/campagnes/:id - Une campagne par ID
const getCampagneById = async (req, res) => {
  try {
    const campagne = await Campagne.findById(req.params.id)
      .populate('participants', 'name email')
      .populate('createdBy', 'name');

    if (!campagne) {
      return res.status(404).json({ message: 'Campagne non trouvée' });
    }
    res.status(200).json(campagne);
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ message: 'ID invalide' });
    }
    res.status(500).json({ message: err.message });
  }
};

// POST /api/campagnes (Admin)
const createCampagne = async (req, res) => {
  try {
    const { titre, lieu, date, description, objectif } = req.body;

    if (!titre || !lieu || !date) {
      return res.status(400).json({ message: 'Titre, lieu et date obligatoires' });
    }

    const campagne = await Campagne.create({
      titre,
      lieu,
      date,
      description,
      objectif,
      createdBy: req.user._id
    });

    res.status(201).json(campagne);
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).json({ message: err.message });
    }
    res.status(500).json({ message: err.message });
  }
};

// PUT /api/campagnes/:id (Admin)
const updateCampagne = async (req, res) => {
  try {
    const campagne = await Campagne.findById(req.params.id);
    if (!campagne) {
      return res.status(404).json({ message: 'Campagne non trouvée' });
    }

    campagne.titre = req.body.titre || campagne.titre;
    campagne.lieu = req.body.lieu || campagne.lieu;
    campagne.date = req.body.date || campagne.date;
    campagne.description = req.body.description || campagne.description;
    campagne.objectif = req.body.objectif || campagne.objectif;

    const updated = await campagne.save();
    res.status(200).json(updated);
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

// DELETE /api/campagnes/:id (Admin)
const deleteCampagne = async (req, res) => {
  try {
    const campagne = await Campagne.findById(req.params.id);
    if (!campagne) {
      return res.status(404).json({ message: 'Campagne non trouvée' });
    }

    // On supprime aussi les créneaux et les avis liés à cette campagne
    await Creneau.deleteMany({ campagne: req.params.id });
    await Avis.deleteMany({ campagne: req.params.id });
    await Campagne.findByIdAndDelete(req.params.id);

    res.status(200).json({ message: 'Campagne supprimée avec succès', id: req.params.id });
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ message: 'Identifiant invalide' });
    }
    res.status(500).json({ message: err.message });
  }
};

// POST /api/campagnes/:id/participer - S'inscrire à une campagne (N:N)
const participer = async (req, res) => {
  try {
    const campagne = await Campagne.findById(req.params.id);
    if (!campagne) {
      return res.status(404).json({ message: 'Campagne non trouvée' });
    }

    if (new Date(campagne.date) < new Date()) {
      return res.status(400).json({ message: 'Cette campagne est déjà terminée' });
    }

    const dejaInscrit = campagne.participants.some(
      (p) => p.toString() === req.user._id.toString()
    );
    if (dejaInscrit) {
      return res.status(409).json({ message: 'Vous êtes déjà inscrit à cette campagne' });
    }

    campagne.participants.push(req.user._id);
    const updated = await campagne.save();
    const populated = await updated.populate('participants', 'name email');
    res.status(200).json(populated);
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ message: 'Identifiant invalide' });
    }
    res.status(500).json({ message: err.message });
  }
};

// DELETE /api/campagnes/:id/participer - Annuler mon inscription
const annulerParticipation = async (req, res) => {
  try {
    const campagne = await Campagne.findById(req.params.id);
    if (!campagne) {
      return res.status(404).json({ message: 'Campagne non trouvée' });
    }

    const dejaInscrit = campagne.participants.some(
      (p) => p.toString() === req.user._id.toString()
    );
    if (!dejaInscrit) {
      return res.status(400).json({ message: "Vous n'êtes pas inscrit à cette campagne" });
    }

    campagne.participants = campagne.participants.filter(
      (p) => p.toString() !== req.user._id.toString()
    );
    const updated = await campagne.save();
    const populated = await updated.populate('participants', 'name email');
    res.status(200).json(populated);
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ message: 'Identifiant invalide' });
    }
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  getAllCampagnes,
  getMesCampagnes,
  getCampagneById,
  createCampagne,
  updateCampagne,
  deleteCampagne,
  participer,
  annulerParticipation
};
