const fs = require("fs");
const path = require("path");

const productos = JSON.parse(
    fs.readFileSync(
        path.join(__dirname, "../data/products.json"),
        "utf-8"
    )
);

module.exports = productos;