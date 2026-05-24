const express = require("express");
const authRouter = express.Router();
const { validateSignupData } = require("../utils/validation");
const bcrypt = require("bcrypt");
const User = require("../models/user");
const jwt = require("jsonwebtoken");

authRouter.post("/signup", async (req, res) => {
  //validate the signup data
  validateSignupData(req, res);

  //hash the password (encrypt)
  const hashedPassword = await bcrypt.hash(req?.body?.password, 10); //10 is the number of rounds of encryption  salt rounds
  req.body.password = hashedPassword;

  //create a new user
  const user = new User(req.body);
  await user.save();
  //send the response
  res.send("user created successfully");
});

authRouter.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) {
    throw new Error("User not found");
  }
  const isPasswordCorrect = await bcrypt.compare(password, user.password);
  if (!isPasswordCorrect) {
    throw new Error("Invalid password");
  } else {
    //create a jwt token
    // const token = jwt.sign({ _id: user._id }, "Dev@tinder123", {
    //   expiresIn: "1d",
    // });
    const token = user.getJwtToken();

    //add token to cookie and send it to the client
    res.cookie("token", token, {
      expires: new Date(Date.now() + 1000 * 60 * 60 * 24),
    });
    res.send({
      message: "Login successful",
      user,
    });
  }
});

authRouter.post("/logout", async (req, res) => {
  // res.clearCookie("token"); //clear the token from the cookie
  res.cookie("token", null, {
    expires: new Date(Date.now()),
  });
  res.send("Logout successful");
});

module.exports = authRouter;
