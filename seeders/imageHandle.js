const Images = require("../models/imagesModel");
const Product = require("../models/productModel");
const fs = require("fs/promises");

async function insertImage(idProduct, image) {
    try {
       const product = await Product.findByPk(idProduct);
       if(!product){
        console.log("Produto não encontrado")
       } else {
        const imageDB = await Images.create({id_product: idProduct, ...image})
        console.log("imageDB")
       }
    } catch (e) {
        console.log(e.message);
    }
}

async function insertImages() {
    try {
        const ImagesJson = await fs.readFile('./seeders/imageSeeder.json');
        const images = JSON.parse(ImagesJson);
        const imagesDB = await Images.bulkCreate(images);

        console.log(imagesDB)
    } catch (e) {
        console.log(e.message);
        
    }
    
}

module.exports = {
    insertImage,
}