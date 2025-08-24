const Movie = require("../models/Movie");

const createMovie = async (req, res) => {
  if (req.user?.isAdmin) {
    try {
      const movieExists = await Movie.find({ title: req.body.title });
      movieExists && res.status(403).json("Movie already exists!");
      const newMovie = await new Movie(req.body).save();
      res.status(201).json(newMovie);
    } catch (error) {
      res.status(500).json(error);
    }
  } else {
    res.status(401).json("You are not authorized to create movies.");
  }
};

const getOneMovie = async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);
    res.status(200).json(movie);
  } catch (error) {
    res.status(500).json(error);
  }
};

const getAllMovies = async (req, res) => {
  const typeQuery = req.query?.type;
  const genreIdQuery = parseInt(req.query?.genreId);
  let movies;

  try {
    if (typeQuery === "tvShow") {
      if (genreIdQuery) {
        movies = await Movie.aggregate([
          {
            $match: {
              isSeries: true,
              genreIds: { $eq: genreIdQuery },
            },
          },
          { $sample: { size: 20 } },
        ]);
      } else {
        movies = await Movie.aggregate([
          { $match: { isSeries: true } },
          { $sample: { size: 20 } },
        ]);
      }
    } else if (typeQuery === "movie") {
      if (genreIdQuery) {
        movies = await Movie.aggregate([
          {
            $match: {
              isSeries: false,
              genreIds: { $eq: genreIdQuery },
            },
          },
          { $sample: { size: 20 } },
        ]);
      } else {
        movies = await Movie.aggregate([
          { $match: { isSeries: false } },
          { $sample: { size: 20 } },
        ]);
      }
    } else {
      movies = await Movie.find();
    }
    res.status(200).json(movies.reverse());
  } catch (error) {
    res.status(500).json(error);
  }
};

const getRandomMovie = async (req, res) => {
  const type = req.query.type;
  const genreId = parseInt(req.query.genreId);
  let movie;

  try {
    if (type === "tvShow") {
      if (genreId) {
        movie = await Movie.aggregate([
          { $match: { isSeries: true, genreIds: { $eq: genreId } } },
          { $sample: { size: 1 } },
        ]);
      } else {
        movie = await Movie.aggregate([
          { $match: { isSeries: true } },
          { $sample: { size: 1 } },
        ]);
      }
    } else if (type === "movie") {
      if (genreId) {
        movie = await Movie.aggregate([
          { $match: { isSeries: false, genreIds: { $eq: genreId } } },
          { $sample: { size: 1 } },
        ]);
      } else {
        movie = await Movie.aggregate([
          { $match: { isSeries: false } },
          { $sample: { size: 1 } },
        ]);
      }
    } else {
      movie = await Movie.aggregate([{ $sample: { size: 1 } }]);
    }
    res.status(200).json(movie);
  } catch (error) {
    res.status(500).json(error);
  }
};

const updateMovie = async (req, res) => {
  if (req.user.isAdmin) {
    try {
      const updatedMovie = await Movie.findByIdAndUpdate(
        req.params.id,
        { $set: req.body },
        { new: true }
      );
      res.status(200).json(updatedMovie);
    } catch (error) {
      res.status(500).json(error);
    }
  } else {
    res.status(403).json("You are not authorized to update movies.");
  }
};

const deleteMovie = async (req, res) => {
  if (req.user.isAdmin) {
    try {
      await Movie.findByIdAndDelete(req.params.id);
      res.status(200).json("Movie deleted successfully.");
    } catch (error) {
      res.status(500).json(error);
    }
  } else {
    res.status(403).json("You are not authorized to delete movies.");
  }
};

module.exports = {
  createMovie,
  getOneMovie,
  getAllMovies,
  getRandomMovie,
  updateMovie,
  deleteMovie,
};
