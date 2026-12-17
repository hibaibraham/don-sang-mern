const mongoose = require('mongoose');

// Relation 1:N -> une campagne possède plusieurs créneaux horaires
const creneauSchema = new mongoose.Schema(
  {
    campagne: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Campagne',
      required: [true, 'La campagne est obligatoire']
    },
    heureDebut: {
      type: String,
      required: [true, "L'heure de début est obligatoire"]
    },
    heureFin: {
      type: String,
      required: [true, "L'heure de fin est obligatoire"]
    },
    capacite: {
      type: Number,
      min: [1, 'La capacité doit être au moins de 1'],
      default: 10
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Creneau', creneauSchema);
