const express = require ("express");
const { getOneProduct, getProducts } = require("../repositories/productRepositorie");
const router = express.Router();

router.route("/v1/product/:limit/:page").get( getProducts);
router.route("/v1/product/:id").get( getOneProduct);


module.exports = {
    router
}