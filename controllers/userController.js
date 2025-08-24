const User = require("../models/User");
const CryptoJS = require("crypto-js");

const getOneUser = async (req, res) => {
  const paramsId = req.params?.id;
  const reqUserId = req.user?.id;

  if (paramsId === reqUserId) {
    try {
      const user = await User.findById(paramsId);
      const { password, ...data } = user._doc;
      res.status(200).json(data);
    } catch (error) {
      res.status(500).json(error);
    }
  } else {
    rea.status(401).json("You are not authorized to access this user");
  }
};

const getAllUsers = async (req, res) => {
  const newUsers = req.query?.new;

  if (req.user?.isAdmin) {
    try {
      const users = newUsers
        ? await User.find().sort({ _id: -1 }).limit(5)
        : await User.find();
      res.status(200).json(users);
    } catch (error) {
      res.status(500).json(error);
    }
  } else {
    res.status(401).json("You are not authorized to search all users.");
  }
};

const getUserStats = async (req, res) => {
  const today = new Date();
  const lastYear = today.setFullYear(today.setFullYear() - 1);

  if (req.user?.isAdmin) {
    try {
      const data = await User.aggregate([
        {
          $project: {
            month: { $month: "$createdAt" },
          },
        },
        {
          $group: {
            _id: "$month",
            total: { $sum: 1 },
          },
        },
      ]);

      res.status(200).json(data);
    } catch (error) {
      res.status(500).json(error);
    }
  }
};

const updateUser = async (req, res) => {
  if (req.user?.isAdmin || req.user?.id === req.params.id) {
    let body = req.body;

    if (body.password) {
      body = {
        ...body,
        password: CryptoJS.AES.encrypt(
          body.password,
          process.env.SECRET_KEY
        ).toString(),
      };
    }

    try {
      const updatedUser = await User.findByIdAndUpdate(
        req.params.id,
        { $set: body },
        { new: true }
      );

      const { password, ...data } = updatedUser._doc;

      res.status(200).json(data);
    } catch (error) {
      res.status(500).json(error);
    }
  } else {
    res.status(403).json("You are not authorized to update users.");
  }
};

const deleteUser = async (req, res) => {
  if (req.user?.isAdmin || req.user?.id === req.params.id) {
    try {
      await User.findByIdAndDelete(req.params.id);
      res.status(200).json("User deleted successfully.");
    } catch (error) {
      res.status(500).json(error);
    }
  } else {
    res.status(403).json("You are not authorized to delete users.");
  }
};

module.exports = {
  updateUser,
  deleteUser,
  getOneUser,
  getAllUsers,
  getUserStats,
};
