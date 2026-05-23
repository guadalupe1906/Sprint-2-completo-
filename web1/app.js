const express = require('express');
const expressLayouts = require('express-ejs-layouts');
const path = require('path');
const session = require('express-session');


const app = express();

const productRoutes = require('./src/routes/productRoute');

// 1. VIEW ENGINE (PRIMERO SIEMPRE)
app.set('views', path.join(__dirname, 'src/views'));
app.set('view engine', 'ejs');
app.set('layout', 'layouts/main');
// 2. MIDDLEWARES BASE
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));

app.use(session({
  secret: 'mysecretkey',
  resave: false,
  saveUninitialized: true
}));

// 3. CART MIDDLEWARE
app.use((req, res, next) => {
  if (!req.session.cart) {
    req.session.cart = [];
  }

  const cart = req.session.cart;

  res.locals.cart = cart;

  res.locals.totalCart = cart.reduce((sum, item) => {
    return sum + (item.quantity || 0);
  }, 0);

  next();
});

// 4. RUTAS
app.use("/", productRoutes);

/*

// 5. ERROR HANDLER (SIEMPRE AL FINAL)
app.use((err, req, res, next) => {
  console.error(err.stack);

  res.status(500).render('pages/500', {
  message: 'Algo salió mal en nuestros servidores.'
});
});

*/




// 6. SERVER
app.listen(3000, () => {
  console.log("Server is Ready! 🫡");
});