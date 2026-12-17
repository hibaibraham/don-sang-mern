const mongoose = require('mongoose');

// Interaction -> un donneur laisse une note et un retour sur une campagne
const avisSchema = new mongoose.Schema(
  {
    campagne: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Campagne',
      required: [true, 'La campagne est obligatoire']
    },
    auteur: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, "L'auteur est obligatoire"]
    },
    note: {
      type: Number,
      required: [true, 'La note est obligatoire'],
      min: [1, 'La note minimale est 1'],
      max: [5, 'La note maximale est 5']
    },
    commentaire: {
      type: String,
      trim: true,
      maxlength: [500, 'Le commentaire ne doit pas dépasser 500 caractères']
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Avis', avisSchema);
