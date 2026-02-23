const express = require('express'); //importing express library
const router = express.Router(); //creating a new router object using the Router() method of the express library

router.get('/', (req, res) => {
  res.render('index'); //rendering the index.pug template when the root URL is accessed, req is the request object and res is the response object
}); //defining a route for the root URL that sends "Hello World!" as a response, req is the request object and res is the response object

router.get('/aboutus', (req, res) => {
  res.render('aboutus', { title: 'About Us' }); //rendering the aboutus.pug template when the /aboutus URL is accessed, req is the request object and res is the response object
}); //defining a route for the /aboutus URL that sends "About us!" as a response

router.get('/contactus', (req, res) => {
  res.render('contactus', { title: 'Contact Us' }); //rendering the contactus.pug template when the /contact URL is accessed, req is the request object and res is the response object
}); //defining a route for the /contact URL that sends "Contact us!" as a response

module.exports = router; //exporting the router object so that it can be used in other files, such as app.js where it will be imported and used to define the routes for the application