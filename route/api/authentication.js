const express = require("express");
const signUpController = require("../../controllers/signUpController");
const router = express.Router();

// router.get("/signup", (req, res) => {
//   res.send({
//     name : "Rasel",
//     age  : 24,  
//     email:"rasel@example.com",
//     password:"rasel1234",
//   });
// })
router.post("/signup", signUpController);



module.exports = router;



