const express = require("express");
const router = express.Router();
const productos = require("../models/productModel");
const controller = require("../controllers/productController");


// HOME
router.get("/", controller.home);

// CART
router.get("/cart", controller.cart);
router.get("/checkout", controller.checkout);

// AUTH
router.get("/login", controller.login);
router.get("/register", controller.register);
router.post("/register", controller.processRegister);

// PRODUCTS
router.get("/search", controller.search);
router.get("/products", controller.products);
router.get("/products/:id", controller.detail);

// CART ACTIONS
router.post("/cart/add/:id", controller.addCart);
router.post("/cart/increase", controller.increase);
router.post("/cart/decrease", controller.decrease);
router.post("/cart/remove", controller.remove);

// ERROR TEST
router.get("/error", controller.error);

// 500 TEST (FORZADO)
/*router.get("/error-test", (req, res) => {
  throw new Error("Error de prueba");
});
*/
module.exports = router;