const express = require('express');
const router = express.Router();

const {
  getAvisByCampagne,
  createAvis,
  updateAvis,
  deleteAvis
} = require('../controllers/avisController');

const { protect } = require('../middlewares/authMiddleware');

// Consultation publique des avis d'une campagne
router.get('/campagne/:campagneId', getAvisByCampagne);

// Écriture protégée par JWT
router.post('/', protect, createAvis);
router.put('/:id', protect, updateAvis);
router.delete('/:id', protect, deleteAvis);

module.exports = router;
