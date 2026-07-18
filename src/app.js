const express = require("express");
const cors = require("cors");
const movieRoutes = require("../routes/movieRoutes");

const app = express();

app.use(express.json());
app.use(cors());

app.use("/api/movies", movieRoutes);

app.get("/", (req, res) => {
    res.send("Backend Running");
});

app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route Not Found !!!"
    });
});

module.exports = app;