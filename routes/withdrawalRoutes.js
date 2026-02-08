const express = require("express");
const router = express.Router();
const controller = require("../controllers/withdrawalController");

router.post("/withdrawals", controller.createWithdrawal);
router.get("/authors/:id/withdrawals", controller.getAuthorWithdrawals);

module.exports = router;
