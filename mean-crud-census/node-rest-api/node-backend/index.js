const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const config = require('./database/db');
const censusRoute = require('./routes/census.routes');
const app = express();
app.use(cors());
app.use(express.json());
app.use('/api', censusRoute);
const port = process.env.PORT || 8000;
mongoose.connect(config.db).then(() => {
  console.log('Census database successfully connected.');
  app.listen(port, () => console.log('Listening on port ' + port));
}).catch(error => {
  console.error('Database error:', error);
  process.exit(1);
});
