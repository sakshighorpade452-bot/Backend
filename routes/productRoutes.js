const express = require("express");
const router = express.Router();
const { getAll, addProduct, deleteProduct } = require("../controllers/productController");

router.get("/", getAll);
router.post("/add", addProduct);
router.delete("/:id", deleteProduct);
module.exports = router;