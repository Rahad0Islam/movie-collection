const express = require('express');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');
const YAML = require('yamljs');
const path = require('path');

const app = express();
const port = process.env.PORT || 10010;

// Middlewares
app.use(cors());
app.use(express.json());

// Swagger UI
const swaggerDocument = YAML.load(path.join(__dirname, 'swagger.yaml'));
app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument, { explorer: true }));

// Routes
const carRoutes = require('./routes/carRoutes');
app.use('/', carRoutes);

app.get('/', (req, res) => {
  res.send('Car Controller API ✅ — Open /docs for Swagger UI');
});

app.listen(port, () => {
  console.log(`🚗 Server listening on http://localhost:${port}`);
});

module.exports = app;
