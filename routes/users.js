const router = require("express").Router();
const verify = require("../middleware/verifyToken");
const {
  updateUser,
  deleteUser,
  getOneUser,
  getAllUsers,
  getUserStats,
} = require("../controllers/userController");

router.get("/", verify, getAllUsers);
router.get("/find/:id", verify, getOneUser);
router.get("/stats", verify, getUserStats);
router.route("/:id").put(verify, updateUser).delete(verify, deleteUser);

module.exports = router;
