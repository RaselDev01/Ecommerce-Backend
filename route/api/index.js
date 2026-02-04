const express = require("express");
const router = express.Router();
const auth = require("./authentication.js");
const product = require("./product.js");
router.use(express.json());

router.use("/authentication",auth)
router.use("/product",product)


module.exports = router;




