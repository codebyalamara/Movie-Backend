const express = require("express");

const {
    sendMovies,
    sendMovieById,
    createMovie,
    updateMovie,
    removeMovie
} = require("../controllers/movieController");

const router = express.Router();

router.get("/", sendMovies);
router.get("/:id", sendMovieById);
router.post("/", createMovie);
router.patch("/:id", updateMovie);
router.delete("/:id", removeMovie);

module.exports = router;