const express = require('express');
const router = express.Router();

const {
  getCreneauxByCampagne,
  createCreneau,
  updateCreneau,
  deleteCreneau
} = require('../controllers/creneauController');

const { protect, adminOnly } = require('../middlewares/authMiddleware');

// Consultation publique des créneaux d'une campagne
router.get('/campagne/:campagneId', getCreneauxByCampagne);

// Gestion des créneaux : admin uniquement
router.post('/', protect, adminOnly, createCreneau);
router.put('/:id', protect, adminOnly, updateCreneau);
router.delete('/:id', protect, adminOnly, deleteCreneau);

module.exports = router;
