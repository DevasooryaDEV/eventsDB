const express = require('express');
const { resolve } = require('path');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();
const port = 3010;

app.use(express.static('static'));

mongoose.connect(process.env.MONGO_URL)
.then(() => console.log('Connected to MONGODB'))
.catch(err => console.log('Error connecting to MONGO DB', err));
app.get('/', (req, res) => {
  res.sendFile(resolve(__dirname, 'pages/index.html'));
});

app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});
