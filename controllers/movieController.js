const Movies = [
    {
        id: 1,
        movieName: "KGF Chapter 1",
        rating: 8.2,
        description: "A young man rises from poverty to become the most powerful gangster in the Kolar Gold Fields."
    },
    {
        id: 2,
        movieName: "Dangal",
        rating: 8.3,
        description: "A former wrestler trains his daughters to become world-class wrestling champions."
    },
    {
        id: 3,
        movieName: "Zindagi Na Milegi Dobara",
        rating: 8.2,
        description: "Three friends go on a life-changing road trip across Spain."
    },
    {
        id: 4,
        movieName: "Bahubali: The Beginning",
        rating: 8.0,
        description: "A young man discovers his royal heritage and fights for his kingdom."
    },
    {
        id: 5,
        movieName: "Pathaan",
        rating: 6.8,
        description: "An Indian spy returns from exile to stop a dangerous terrorist attack."
    },
    {
        id: 6,
        movieName: "Taare Zameen Par",
        rating: 8.4,
        description: "A teacher helps a dyslexic child discover his hidden talent."
    },
    {
        id: 7,
        movieName: "MS Dhoni: The Untold Story",
        rating: 7.9,
        description: "The inspiring journey of India's legendary cricket captain M. S. Dhoni."
    }
];

function sendMovies(req, res) {
    try {
        res.status(200).json({
            success: true,
            data: Movies
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error fetching movies",
            error: error.message
        });
    }
}

function sendMovieById(req, res) {
    try {
        const movieId = req.params.id;

        const movie = Movies.find(movie => movie.id == movieId);

        if (!movie) {
            return res.status(404).json({
                success: false,
                message: `Movie with ID ${movieId} not found`
            });
        }

        res.status(200).json({
            success: true,
            data: movie
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: "Error fetching movie",
            error: error.message
        });
    }
}

function createMovie(req, res) {

    try {

        const { movieName, rating, description } = req.body;

        if (!movieName || !rating || !description) {
            return res.status(400).json({
                success: false,
                message: "Movie Name, Rating and Description are required"
            });
        }

        const newMovie = {
            id: Date.now(),
            movieName,
            rating,
            description,
            createdAt: Date.now(),
            updatedAt: null
        };

        Movies.unshift(newMovie);

        res.status(201).json({
            success: true,
            data: newMovie,
            message: `Movie with ID ${newMovie.id} created successfully`
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: "Error while creating movie",
            error: error.message
        });
    }
}

function updateMovie(req, res) {

    try {

        const movieId = req.params.id;

        const movieIndex = Movies.findIndex(movie => movie.id == movieId);

        if (movieIndex === -1) {
            return res.status(404).json({
                success: false,
                message: `Movie with ID ${movieId} not found`
            });
        }

        const { movieName, rating, description } = req.body;

        if (!movieName || !rating || !description) {
            return res.status(400).json({
                success: false,
                message: "Movie Name, Rating and Description are required"
            });
        }

        const updatedMovie = {
            ...Movies[movieIndex],
            movieName,
            rating,
            description,
            updatedAt: Date.now()
        };

        Movies[movieIndex] = updatedMovie;

        res.status(200).json({
            success: true,
            data: updatedMovie,
            message: `Movie with ID ${movieId} updated successfully`
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: "Error while updating movie",
            error: error.message
        });
    }
}

function removeMovie(req, res) {

    try {

        const movieId = Number(req.params.id);

        const movieIndex = Movies.findIndex(movie => movie.id === movieId);

        if (movieIndex === -1) {
            return res.status(404).json({
                success: false,
                message: `Movie with ID ${movieId} not found`
            });
        }

        const removedMovie = Movies.splice(movieIndex, 1)[0];

        res.status(200).json({
            success: true,
            data: removedMovie,
            message: `Movie with ID ${movieId} deleted successfully`
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: "Error while deleting movie",
            error: error.message
        });
    }
}

module.exports = {
    sendMovies,
    sendMovieById,
    createMovie,
    updateMovie,
    removeMovie
};