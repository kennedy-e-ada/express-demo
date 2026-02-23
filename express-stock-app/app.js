const express = require('express'); //importing express library
const app = express(); //creating an instance of express
const port = 3000; //defining the port number for the server to listen on
const siteRoutes = require('./routes/siteRoutes'); //importing the routes defined in the routes.js file
const authRoutes = require('./routes/authRoutes'); //importing the routes defined in the authRoutes.js file

app.set('view engine', 'pug'); //setting the view engine to pug, which allows us to render pug templates in our routes
app.set('views', './views'); //setting the directory for the views, which is where our pug templates will be located
app.use('/', siteRoutes); //using the imported routes for the root URL, this means that any requests to the root URL will be handled by the routes defined in the routes.js file
app.use('/auth', authRoutes); //using the imported auth routes for URLs starting with /auth, this means that any requests to URLs starting with /auth will be handled by the routes defined in the authRoutes.js file
app.use(express.static('public')); //serving static files from the public directory, this allows us to serve CSS, JavaScript, and image files that are located in the public directory

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
}); //starting the server and listening on a specified port, and a callback function logs a message to the console when the server is running