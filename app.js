const express = require('express');
const app = express();
const ships = require('./data/products');

app.set('view engine', 'ejs');
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));

// Mock cart stored in memory
let cart = [];

// Home page
app.get('/', (req, res) => {
  res.render('index', { title: 'Buy Fighter Supply Co.' });
});

// Catalog page
app.get('/catalog', (req, res) => {
  res.render('catalog', { title: 'Buy Fighter Supply Co. Catalog', ships });
});

// Product detail page
app.get('/product/:id', (req, res) => {
  const ship = ships.find(s => s.id === req.params.id);

  if (!ship) {
    return res.status(404).send('Ship not found in this sector.');
  }

  res.render('product', { title: ship.name, ship });
});

// Add to cart
app.post('/cart/add', (req, res) => {
  const shipId = req.body.shipId;
  const ship = ships.find(s => s.id === shipId);

  if (ship && !ship.soldOut) {
    cart.push(ship);
  }

  res.redirect('/cart');
});

// Remove one item from cart
app.post('/cart/remove', (req, res) => {
  const index = Number(req.body.index);

  if (!Number.isNaN(index) && index >= 0 && index < cart.length) {
    cart.splice(index, 1);
  }

  res.redirect('/cart');
});

// Cart page
app.get('/cart', (req, res) => {
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  res.render('cart', { title: 'Your Hangar', cart, total });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Buy Fighter Supply Co. running at http://localhost:${PORT}`);
});
