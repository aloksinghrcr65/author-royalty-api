const express = require("express");
const router = express.Router();
const controller = require("../controllers/authorController");

router.get("/authors", controller.getAllAuthors);
router.get("/authors/:id", controller.getAuthorById);
router.get("/authors/:id/sales", controller.getAuthorSales);

module.exports = router;
