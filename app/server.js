const express = require('express');
const app = express();

const PORT = process.env.PORT || 3000;
const APP_ENV = process.env.APP_ENV || 'dev';

app.get('/', (req, res) => {
  res.json({
    service: 'srinutechguru-p05-node-cicd',
    author: 'Srinivasulu Kothapeta (SrinuTechGuru)',
    environment: APP_ENV,
    version: '1.0.0',
    message: 'Automated Jenkins CI/CD Pipeline is LIVE!'
  });
});

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'UP', environment: APP_ENV });
});

if (require.main === module) {
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`SrinuTechGuru P05 Node.js app running on port ${PORT} (${APP_ENV})`);
  });
}

module.exports = app;


