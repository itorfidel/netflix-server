const User = require("../models/User");
const CryptoJS = require("crypto-js");
const jwt = require("jsonwebtoken");

const registerUser = async (req, res) => {
  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    res.status(400).json("Please enter all fields.");
  }
  const userExists = await User.findOne({ email });
  userExists && res.status(400).json("Email is already in use.");

  const encryptedPassword = CryptoJS.AES.encrypt(
    password,
    process.env.SECRET_KEY
  ).toString();

  try {
    await new User({ ...req.body, password: encryptedPassword }).save();
    res.status(201).json("User created successfully");
  } catch (error) {
    res.status(500).json(error);
  }
};

const loginUser = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    res.status(400).json("Please enter your email address and password.");
  }

  const validUser = await User.findOne({ email: email });
  !validUser &&
    res.status(400).json("Incorrect email address. Please try again.");

  const validUserPassword = CryptoJS.AES.decrypt(
    validUser.password,
    process.env.SECRET_KEY
  ).toString(CryptoJS.enc.Utf8);

  if (password !== validUserPassword) {
    res.status(400).json("Incorrect password. Please try again.");
  }

  try {
    const { password, ...data } = validUser._doc;

    const token = jwt.sign({ ...data }, process.env.SECRET_KEY, {
      expiresIn: "10h",
    });

    res
      .status(200)
      .cookie("auth", token, {
        sameSite: "strict",
        path: "/",
        secure: true,
        httpOnly: true,
        expires: new Date(new Date().getTime() + 36000 * 1000),
      })
      .json(data);
  } catch (error) {
    res.status(500).json(error);
  }
};

const logoutUser = async (req, res) => {
  try {
    res.status(200).clearCookie("auth").json("user logged out successfully.");
  } catch (error) {
    res.status(500).json(error);
  }
};

module.exports = { registerUser, loginUser, logoutUser };
