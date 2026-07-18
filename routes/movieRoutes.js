const express = require('express');

const {
    sendMovies,
    sendMovieById,
    createMovie,
    updateMovie,
    removeMovie
} = require('../controllers/movieController');

const router = express.Router();

// MOVIE ROUTES CRUD

router.post("", createMovie);
router.get("", sendMovies);
router.get("/:id", sendMovieById);
router.patch("/:id", updateMovie);
router.delete("/:id", removeMovie);

module.exports = router;