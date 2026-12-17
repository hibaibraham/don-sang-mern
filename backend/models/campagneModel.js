const mongoose = require('mongoose');

// Relation N:N -> une campagne a plusieurs donneurs,
// et un donneur peut participer à plusieurs campagnes
const campagneSchema = new mongoose.Schema(
  {
    titre: {
      type: String,
      required: [true, 'Le titre est obligatoire'],
      trim: true
    },
    lieu: {
      type: String,
      required: [true, 'Le lieu est obligatoire'],
      trim: true
    },
    date: {
      type: Date,
      required: [true, 'La date est obligatoire']
    },
    description: {
      type: String,
      trim: true
    },
    objectif: {
      type: Number,
      min: [1, "L'objectif doit être d'au moins 1 donneur"],
      default: 50
    },
    participants: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
      }
    ],
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Campagne', campagneSchema);
