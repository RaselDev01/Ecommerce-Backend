const express = require("express");
const router = express.Router();

router.get("/product", (req, res) => {
  res.send({
    id: 1,
    name: "Sample Product",
    price: 99.99,   
    description: "This is a sample product description.",
  });
});



module.exports = router;



