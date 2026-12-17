const express = require('express');
const router = express.Router();

const {
  getAllCartes,
  getMaCarte,
  createCarte,
  updateCarte,
  deleteCarte
} = require('../controllers/carteController');

const { protect, adminOnly } = require('../middlewares/authMiddleware');

// Toutes les cartes : réservé à l'admin
router.get('/', protect, adminOnly, getAllCartes);

// Ma carte donneur (membre connecté)
router.get('/me', protect, getMaCarte);
router.post('/', protect, createCarte);
router.put('/me', protect, updateCarte);
router.delete('/me', protect, deleteCarte);

module.exports = router;
