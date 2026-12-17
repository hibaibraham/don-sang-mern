const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Le nom est obligatoire'],
      trim: true
    },
    email: {
      type: String,
      required: [true, "L'email est obligatoire"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        "Format d'email invalide (ex: sami@polytechnique.tn)"
      ]
    },
    age: {
      type: Number,
      min: [18, "Il faut avoir au moins 18 ans pour donner son sang"],
      max: [65, "L'âge maximum pour donner son sang est de 65 ans"]
    },
    role: {
      type: String,
      enum: {
        values: ['membre', 'admin'],
        message: "{VALUE} n'est pas un rôle autorisé"
      },
      default: 'membre'
    },
    password: {
      type: String,
      required: [true, 'Le mot de passe est obligatoire'],
      minlength: [6, 'Le mot de passe doit comporter au moins 6 caractères']
    }
  },
  { timestamps: true } // Ajoute automatiquement createdAt et updatedAt
);

module.exports = mongoose.model('User', userSchema);
