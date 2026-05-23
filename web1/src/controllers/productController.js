const { parse } = require("uuid");
const productsService = require("../services/productsServices");
const normalizeId = require("../utils/normalizeId");




const home = (req, res) => {

    const productos = productsService.obtenerTodos();

    console.log(productos); // 👈 importante

    res.render("layouts/main", {
        body: "../pages/index",
        productos
    });
};


// BUSCADOR
const search = (req, res) => {

    const todos = productsService.obtenerTodos();

    const resultados =
        productsService.buscar(
            todos,
            req.query.q
        );

    res.render("layouts/main", {
        body: "../pages/index",
        productos: resultados,
    });
};

// LISTADO
const products = (req, res) => {

    const todos = productsService.obtenerTodos();
    const orden = req.query.sort;

    const productosOrdenados =
        productsService.ordenarPorPrecio(
            todos,
            orden
        );

    res.render("layouts/main", {
        body: "../pages/index",
        productos: productosOrdenados,
    });
};    

const detail = (req, res) => {

    const todos = productsService.obtenerTodos();
    const id =
        normalizeId(req.params.id);

    // ID inválido
if (id === null) {

    return res.status(400).render(
        "layouts/main",
        {
            body: "../pages/error",
            mensaje: "ID inválido",
            sugeridos: productsService.sugeridos(todos)
        }
    );
}

    // Buscar producto
    const producto =
        productsService.obtenerPorId(
            todos,
            id
        );

    // No existe
    if (!producto) {

    return res.status(404).render(
        "layouts/main",
        {
            body: "../pages/error",
            mensaje: "Producto no encontrado",
            sugeridos: productsService.sugeridos(todos)
        }
    );
}

    const relacionados =
        productsService.obtenerRelacionados(
            producto
        );

    res.render("layouts/main", {
        body: "../pages/products",
        producto,
        relacionados
    });
};

// AGREGAR AL CARRITO
const cartService = require("../services/cartService");

const addCart = (req, res) => {

    const id = parseInt(req.params.id);

    cartService.agregarProducto(
        req.session.cart,
        id
    );

    res.redirect("/cart");
};

// VISTA DEL CARRITO
const cart = (req, res) => {

    const cartProducts =
        cartService.obtenerCarrito(req.session.cart);

    res.render("layouts/main", {
        body: "../pages/cart",
        cart: cartProducts
    });
};

const increase = (req, res) => {

    const id = parseInt(req.body.id);

    cartService.aumentarCantidad(
        req.session.cart,
        id
    );

    res.redirect("/cart");
};

const decrease = (req, res) => {

    const id = parseInt(req.body.id);

    cartService.disminuirCantidad(
        req.session.cart,
        id
    );

    res.redirect("/cart");
};

const remove = (req, res) => {

    const id = parseInt(req.body.id);

    req.session.cart =
        cartService.remove(req.session.cart, id);

    res.redirect("/cart");
};

// CHECKOUT
const checkout = (req, res) => {
    res.render("layouts/main", {
        body: "../pages/checkout" // Tu vista checkout.ejs
    });
};

/* ==========================================================
   EXCLUSIONES: LOGIN Y REGISTRO (CONSERVAN SU RENDER DIRECTO)
   ========================================================== */

const login = (req, res) => {
    res.render("pages/login"); // 👈 SIN LAYOUT como pide el requerimiento
};

const register = (req, res) => {
    res.render("pages/register"); // 👈 SIN LAYOUT como pide el requerimiento
};

const processRegister = (req, res) => {
    console.log(req.body);
    res.redirect("/login");
};

// OTROS MANEJOS DE ERROR 404
const error = (req, res) => {
    const todos = productsService.obtenerTodos();
    const producto =
    productsService.obtenerPorId(
        todos,
        req.params.id
    );
    if (!producto) {
        return res.render("layouts/main", {
            body: "../pages/error",
            mensaje: "Este producto no está disponible",
            sugeridos: todos.slice(0, 2)
        });
    }

    res.render("layouts/main", { 
        body: "../pages/detalle", // Si tenés una vista detalle.ejs
        producto,
    });
};

const sugeridos = (req, res) => {
  const todos = productsService.obtenerTodos();
  const sugeridos = productsService.sugeridos(todos);

  res.status(404).render("layouts/main", {
    body: "../pages/error",
    mensaje: "La página no existe",
    sugeridos
  });
};

module.exports = {
    home,
    cart,
    checkout,
    login,
    register,
    search,
    products,
    detail,
    addCart,
    increase,
    decrease,
    remove,
    error,
    sugeridos,
    processRegister,
};
