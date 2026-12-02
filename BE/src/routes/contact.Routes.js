const express = require("express");
const router = express.Router();
const { submitContact } = require("../controllers/contact.Controller");

router.post("/", submitContact);

module.exports = router;
