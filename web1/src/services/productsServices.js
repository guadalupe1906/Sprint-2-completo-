const productos = require("../models/productModel");

function obtenerTodos() {
    return productos;
}

function buscar(productos, query) {

    return productos.filter(p =>
        p.nombre.toLowerCase().includes(query)
    );
}

function obtenerPorId(productos, id) {
    return productos.find(
        p => p.id == id
    );
};

function sugeridos (productos) {
    return productos
        .sort(() => 0.5 - Math.random())
        .slice(0, 4);
};



function obtenerRelacionados(producto) {

    return productos
        .filter(p =>
            p.categoria === producto.categoria &&
            p.id != producto.id
        )
        .slice(0, 3);
};


function ordenarPorPrecio(productos, orden) {

    const copia = [...productos];

    if (orden === "asc") {

        return copia.sort(
            (a, b) => a.precio - b.precio
        );
    }

    if (orden === "desc") {

        return copia.sort(
            (a, b) => b.precio - a.precio
        );
    }

    return copia;
}


module.exports = {
    obtenerRelacionados,
    obtenerPorId,
    sugeridos,
    obtenerTodos,
    buscar,
    ordenarPorPrecio
};