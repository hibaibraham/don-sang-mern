const Avis = require('../models/avisModel');
const Campagne = require('../models/campagneModel');

// GET /api/avis/campagne/:campagneId - Les avis d'une campagne
const getAvisByCampagne = async (req, res) => {
  try {
    const avis = await Avis.find({ campagne: req.params.campagneId })
      .populate('auteur', 'name')
      .sort({ createdAt: -1 });
    res.status(200).json(avis);
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ message: 'ID invalide' });
    }
    res.status(500).json({ message: err.message });
  }
};

// POST /api/avis - Laisser un avis (seulement si j'ai participé)
const createAvis = async (req, res) => {
  try {
    const { campagne, note, commentaire } = req.body;

    if (!campagne || !note) {
      return res.status(400).json({ message: 'Campagne et note obligatoires' });
    }

    const campagneTrouvee = await Campagne.findById(campagne);
    if (!campagneTrouvee) {
      return res.status(404).json({ message: 'Campagne non trouvée' });
    }

    const aParticipe = campagneTrouvee.participants.some(
      (p) => p.toString() === req.user._id.toString()
    );
    if (!aParticipe) {
      return res.status(403).json({ message: 'Seuls les participants peuvent laisser un avis' });
    }

    const dejaDonne = await Avis.findOne({ campagne, auteur: req.user._id });
    if (dejaDonne) {
      return res.status(409).json({ message: 'Vous avez déjà donné votre avis sur cette campagne' });
    }

    // L'auteur est extrait du token vérifié : usurpation impossible !
    const avis = await Avis.create({
      campagne,
      auteur: req.user._id,
      note,
      commentaire
    });

    const populated = await avis.populate('auteur', 'name');
    res.status(201).json(populated);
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

// PUT /api/avis/:id - Modifier mon avis
const updateAvis = async (req, res) => {
  try {
    const avis = await Avis.findById(req.params.id);
    if (!avis) {
      return res.status(404).json({ message: 'Avis non trouvé' });
    }

    if (avis.auteur.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Action interdite : vous n'êtes pas l'auteur de cet avis" });
    }

    avis.note = req.body.note || avis.note;
    avis.commentaire = req.body.commentaire || avis.commentaire;

    const updated = await avis.save();
    const populated = await updated.populate('auteur', 'name');
    res.status(200).json(populated);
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

// DELETE /api/avis/:id - Supprimer un avis (auteur ou admin)
const deleteAvis = async (req, res) => {
  try {
    const avis = await Avis.findById(req.params.id);
    if (!avis) {
      return res.status(404).json({ message: 'Avis non trouvé' });
    }

    if (
      avis.auteur.toString() !== req.user._id.toString() &&
      req.user.role !== 'admin'
    ) {
      return res.status(403).json({ message: "Action interdite : vous n'êtes pas l'auteur de cet avis" });
    }

    await Avis.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'Avis supprimé avec succès', id: req.params.id });
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ message: 'Identifiant invalide' });
    }
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getAvisByCampagne, createAvis, updateAvis, deleteAvis };
