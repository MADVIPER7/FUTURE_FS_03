const router = require('express').Router();
const ctrl = require('../controllers/testimonialController');
const { authenticate, isAdmin } = require('../middleware/auth');

router.get('/', ctrl.getAll);
router.post('/', authenticate, isAdmin, ctrl.create);
router.delete('/:id', authenticate, isAdmin, ctrl.remove);

module.exports = router;
