const router = require('express').Router();
const ctrl = require('../controllers/contactController');
const { authenticate, isAdmin } = require('../middleware/auth');

router.get('/', authenticate, isAdmin, ctrl.getAll);
router.post('/', ctrl.create);
router.delete('/:id', authenticate, isAdmin, ctrl.remove);

module.exports = router;
