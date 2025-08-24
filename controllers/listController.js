const List = require("../models/List");

const createList = async (req, res) => {
  if (req.user.isAdmin) {
    try {
      const listExists = await List.find({ title: req.body.title });
      listExists && res.status(400).json("List already exists!");
      const newList = await new List(req.body).save();
      res.status(201).json(newList);
    } catch (error) {
      res.status(500).json(error);
    }
  } else {
    res.status(403).json("You are not authorized to create lists.");
  }
};

const getLists = async (req, res) => {
  const typeQuery = req.query.type;
  const genreIdQuery = parseInt(req.query.genreId);
  const pageQuery = req.query.page;
  let list = [];

  try {
    if (typeQuery) {
      if (genreIdQuery) {
        list = await List.aggregate([
          { $match: { type: typeQuery, listGenreId: genreIdQuery } },
          { $sample: { size: 16 } },
        ]);
      } else if (pageQuery) {
        list = await List.aggregate([
          { $match: { type: typeQuery, page: pageQuery } },
          { $sample: { size: 16 } },
        ]);
      } else {
        list = await List.aggregate([
          { $match: { type: typeQuery } },
          { $sample: { size: 16 } },
        ]);
      }
    } else {
      list = await List.find().limit(16);
    }

    res.status(200).json(list);
  } catch (error) {
    res.status(500).json(error);
  }
};

const updateList = async (req, res) => {
  if (req.user.isAdmin) {
    try {
      const updatedList = await List.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
      );
      res.status(200).json(updatedList);
    } catch (error) {
      res.status(500).json(error);
    }
  } else {
    res.status(403).json("You are not authorized to update lists.");
  }
};

const deleteList = async (req, res) => {
  if (req.user.isAdmin) {
    try {
      await List.findByIdAndDelete(req.params.id);
      res.status(200).json("List deleted successfully.");
    } catch (error) {
      res.status(500).json(error);
    }
  } else {
    res.status(403).json("You are not authorized to delete lists.");
  }
};

module.exports = {
  createList,
  getLists,
  updateList,
  deleteList,
};
