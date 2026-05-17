const express = require("express");
const router = express.Router();
const productsController = require("../controllers/productsController");

router.get("/fakeStore/products", (req, res) => {
  productsController.getProducts().then((products) => {
    res.json(products);
  });
});

router.get("/fakeStore/categories", (req, res) => {
  productsController.getCategories().then((categories) => {
    res.json(categories);
  });
});

router.get("/fakeStore/products/category/:category", (req, res) => {
  const category = req.params.category;
  productsController.filterByCategory(category).then((products) => {
    res.json(products);
  });
});

module.exports = router;
