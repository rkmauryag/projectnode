const express = require("express");

const auth = require(process.env.ROOT_PATH + "/controllers/AuthController");
const router = express.Router();

router.post("/login", auth.loginUser);

module.exports = router;





