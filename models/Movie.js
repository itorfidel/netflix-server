const mongoose = require("mongoose");

const MovieSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String },
    image: { type: String },
    trailer: { type: String },
    video: { type: String },
    releaseDate: { type: String },
    originalLanguage: { type: String },
    voteAverage: { type: Number },
    genreIds: { type: Array },
    isSeries: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Movie", MovieSchema);
