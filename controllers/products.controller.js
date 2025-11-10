const path = require("path");
const product = require("../models/products.model");
exports.getProducts = (req,res) =>{
  res.sendFile(path.join(__dirname + "/../views/product.html" ));
};

exports.saveProducts = (req,res) =>{
  const name = req.body.name;
  const price = Number(req.body.price);
  const products ={
    name,
    price
  }
  product.push(products)
  res.status(201).json({
    success: true,
    products
  })
};