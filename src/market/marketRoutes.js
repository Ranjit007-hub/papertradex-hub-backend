const express = require("express");
const router = express.Router();
const { getPrice, getOptionChain, getDerivative } = require("./marketController");
router.get("/price/:symbol", getPrice);
router.get("/option-chain/:symbol", getOptionChain);
router.get("/derivative/:symbol", getDerivative);
module.exports = router;
