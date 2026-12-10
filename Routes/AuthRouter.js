const router = require("express").Router();

const { signup } = require("../Controller/AuthController");

const {
    signupValidation,
    loginValidation
} = require("../Middlewares/AuthValidation");

// Signup
router.post("/signup", signupValidation, signup);

// Temporary Login
router.post("/login", loginValidation, (req, res) => {
    res.json({
        success: true,
        message: "Login route is under development"
    });
});

module.exports = router;