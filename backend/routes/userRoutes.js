const express = require("express");

const users = require(process.env.ROOT_PATH + "/controllers/UserController");
const router = express.Router();

router.post("/create", users.createUser);
router.get("/users", users.userList);
router.post("/users/edit", users.EditUser);
router.put("/users/update/", users.updateUser);
router.delete("/users/delete/:id", users.deleteUser);

module.exports = router;