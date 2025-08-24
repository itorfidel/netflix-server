const router = require("express").Router();
const verify = require("../middleware/verifyToken");
const {
  createMovie,
  getOneMovie,
  getAllMovies,
  getRandomMovie,
  updateMovie,
  deleteMovie,
} = require("../controllers/movieController");

router.route("/").post(verify, createMovie).get(getAllMovies);
router.get("/random", getRandomMovie);
router
  .route("/:id")
  .get(verify, getOneMovie)
  .put(verify, updateMovie)
  .delete(verify, deleteMovie);

module.exports = router;
