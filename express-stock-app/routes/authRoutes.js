const express = require('express');
const authRouter = express.Router();

authRouter.get('/', (req, res) => {
  res.render('index', { title: 'Hello World' });
});

authRouter.get('/login', (req, res) => {
  res.render('login', { title: 'Login Page' });
});

authRouter.get('/contactus', (req, res) => {
  res.render('contactus', { title: 'Contact Us' });
});


module.exports = authRouter;