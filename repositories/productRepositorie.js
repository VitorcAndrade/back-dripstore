const Product = require("../models/productModel");

const getOneProduct = async (req, res) => {
    const { id } = req.params;
    try {
        const productDB = await Product.findByPk(id);

        if (!productDB) return res.json({ success: false, message: "produto inexistente" });

        res.json({ success: true, message: productDB });
    } catch (e) {
        res.json({ success: false, message: e.message })

    }
    res.send(id)

}

const getProducts = async (req, res) => {
    const {limit, page} = req.params;

    const newLimit = (limit < 1 || limit > 20) ? 20 : limit;
    const offset = newLimit * (page - 1);

    try{
        const productDB = await Product.findAll();

        if (!productDB) return res.json({ success: false, message: "produto inexistente" });

        res.json({ success: true, message: productDB });

    } catch (e) {
        res.json({ success: false, message: e.message })

    }

    console.log(allProducts);

    res.send("deu certo")

}


module.exports = {
    getOneProduct,
    getProducts
}