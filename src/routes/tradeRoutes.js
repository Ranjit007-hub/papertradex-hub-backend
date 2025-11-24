const express = require('express');
const router = express.Router();
const { placeBuy, placeSell, getPortfolio } = require('../controllers/tradeController');
router.post('/buy', placeBuy);
router.post('/sell', placeSell);
router.get('/portfolio/:userId', getPortfolio);
module.exports = router;
