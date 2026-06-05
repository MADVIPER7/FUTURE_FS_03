const router = require('express').Router();
const ctrl = require('../controllers/trainerController');
const { authenticate, isAdmin } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.get('/', ctrl.getAll);
router.get('/:id', ctrl.getOne);
router.post('/', authenticate, isAdmin, upload.single('image'), ctrl.create);
router.put('/:id', authenticate, isAdmin, upload.single('image'), ctrl.update);
router.delete('/:id', authenticate, isAdmin, ctrl.remove);

module.exports = router;
