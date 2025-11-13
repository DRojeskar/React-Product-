
const express = require("express");
const { login, registerAdmin } = require("../controllers/authController");

const router = express.Router();

router.post("/admin/register", registerAdmin); // optional to seed admin
router.post("/admin/login", login);

module.exports = router;
