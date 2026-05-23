const productos = require("../models/productModel");

function agregarProducto(cart, productId) {

    const item = cart.find(
        p => p.productId === productId
    );

    if (item) {
        item.quantity++;
    } else {
        cart.push({
            productId,
            quantity: 1
        });
    }

    return cart;
}

function obtenerCarrito(cart) {

    return cart.map(item => {

        const producto = productos.find(
            p => p.id === item.productId
        );

        return {
            producto,
            quantity: item.quantity
        };
    });
}

function aumentarCantidad(cart, productId) {

    const item = cart.find(
        p => p.productId === productId
    );

    if (item) {
        item.quantity++;
    }
}

function disminuirCantidad(cart, productId) {

    const item = cart.find(
        p => p.productId === productId
    );

    if (item && item.quantity > 1) {
        item.quantity--;
    }
}

    function remove(cart, productId) {

    return cart.filter(
        p => p.productId !== productId
    );
}

module.exports = {
    agregarProducto,
    obtenerCarrito,
    aumentarCantidad,
    disminuirCantidad,
    remove
};
