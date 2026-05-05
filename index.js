const express = require('express');
require('dotenv').config();

const app = express();
app.use(express.json());

// load scheduler
require('./scheduler');

app.get('/', (req, res) => {
    res.send('Auto Poster Running 🚀');
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});