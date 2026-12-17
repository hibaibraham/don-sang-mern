const express = require('express');
const router = express.Router();

const {
  getAllCampagnes,
  getMesCampagnes,
  getCampagneById,
  createCampagne,
  updateCampagne,
  deleteCampagne,
  participer,
  annulerParticipation
} = require('../controllers/campagneController');

const { protect, adminOnly } = require('../middlewares/authMiddleware');

// Consultation publique
router.get('/', getAllCampagnes);

// Mes campagnes (AVANT /:id pour éviter le conflit)
router.get('/mes-campagnes', protect, getMesCampagnes);

router.get('/:id', getCampagneById);

// Gestion des campagnes : admin uniquement
router.post('/', protect, adminOnly, createCampagne);
router.put('/:id', protect, adminOnly, updateCampagne);
router.delete('/:id', protect, adminOnly, deleteCampagne);

// Inscription / désinscription d'un donneur (relation N:N)
router.post('/:id/participer', protect, participer);
router.delete('/:id/participer', protect, annulerParticipation);

module.exports = router;
