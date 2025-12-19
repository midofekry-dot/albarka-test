const express = require('express');
const path = require('path');

const app = express();
const port = 3000;

// Serve static files (your index.html, images, etc.)
app.use(express.static(__dirname));

// Catch-all route for single-page app (works in Express 5)
app.get('/{*splat}', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// Start server
app.listen(port, () => {
  console.log('=====================================');
  console.log('AL BARAKA BROASTED CHICKEN WEBSITE IS LIVE!');
  console.log('Open your browser and go to http://localhost:3000');
  console.log('=====================================');
});