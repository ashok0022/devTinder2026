const jwt = require("jsonwebtoken");
const User = require("../models/user");

const userAuth = async (req, res, next) => {
  try {
    const cookies = req.cookies;
    const { token } = cookies;
    if (!token) {
      throw new Error("Token not found");
    }
    const decodedMessage = await jwt.verify(token, "Dev@tinder123"); //verify the token
    const userId = decodedMessage._id;
    const user = await User.findById(userId);

    if (!user) {
      throw new Error("User not found");
    }

    req.user = user;
    next();
  } catch (error) {
    res.status(401).send("Unauthorized");
  }
};

module.exports = { userAuth };
