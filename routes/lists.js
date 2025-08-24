const router = require("express").Router();
const verify = require("../middleware/verifyToken");
const {
  createList,
  getLists,
  updateList,
  deleteList,
} = require("../controllers/listController");

router.route("/").post(verify, createList).get(getLists);
router.route("/:id").put(verify, updateList).delete(verify, deleteList);

module.exports = router;
