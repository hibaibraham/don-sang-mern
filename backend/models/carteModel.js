const mongoose = require('mongoose');

// Relation 1:1 -> une seule carte donneur par membre (unique: true sur user)
const carteSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Le membre est obligatoire'],
      unique: true
    },
    numero: {
      type: String,
      required: [true, 'Le numéro de carte est obligatoire'],
      unique: true
    },
    groupeSanguin: {
      type: String,
      enum: {
        values: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'],
        message: "{VALUE} n'est pas un groupe sanguin valide"
      },
      required: [true, 'Le groupe sanguin est obligatoire']
    },
    telephone: {
      type: String,
      trim: true
    },
    ville: {
      type: String,
      trim: true
    },
    dateAdhesion: {
      type: Date,
      default: Date.now
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('CarteDonneur', carteSchema);
