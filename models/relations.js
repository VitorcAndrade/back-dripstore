const User = require("./userModel");
const Category = require("./categoryModel");
const Images = require("./imagesModel");
const Product = require("./productModel");
const ProductOption = require("./productOptionModel");

Product.hasMany(Images, {foreignKey: "id_product"});
Product.hasMany(ProductOption, {foreignKey: "id_product_options"});

Product.belongsToMany(Category, { through: 'Product_category' });
Category.belongsToMany(Product, { through: 'Product_category' });

module.exports = {
    User,
    Category,
    Images,
    Product,
    ProductOption
}