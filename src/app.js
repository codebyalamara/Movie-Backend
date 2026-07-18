const express = require('express');
const movieRoutes = require('../routes/movieRoutes');
const cors = require('cors');

const app = express();

app.use(express.json());
app.use(cors());

app.use('/api/movies', movieRoutes);

// 404 Handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route Not Found !!!'
    });
});

module.exports = app;