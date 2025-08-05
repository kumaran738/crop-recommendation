// server.js
const express = require('express');
const app = express();
const path = require('path');

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.post('/predict', (req, res) => {
  console.log('Received data:', req.body);

  // Simulated response (you can later call Python model here)
  const predictedCrop = "Wheat"; // Static response
  res.send(predictedCrop);
});

app.listen(3000, () => {
  console.log('✅ Server running at http://localhost:3000');
});
