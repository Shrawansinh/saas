const express = require('express');
const router = express.Router();
const { getAnalytics } = require('../controllers/analyticsController');
const auth = require('../middlewares/auth');

router.use(auth); // All analytics routes require authentication

router.get('/', getAnalytics);

module.exports = router;