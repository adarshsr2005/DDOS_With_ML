const express    = require('express');
const router     = express.Router();
const controller = require('../controllers/trafficController');

router.post('/analyze', controller.analyze);
router.get('/logs',     controller.getLogs);
router.get('/stats',    controller.getStats);

module.exports = router;