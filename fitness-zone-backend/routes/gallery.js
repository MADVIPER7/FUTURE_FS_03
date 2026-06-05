const router = require('express').Router();
const ctrl = require('../controllers/galleryController');
const { authenticate, isAdmin } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.get('/', ctrl.getAll);
router.post('/', authenticate, isAdmin, upload.single('image'), ctrl.create);
router.delete('/:id', authenticate, isAdmin, ctrl.remove);

module.exports = router;
