const jwt = require("jsonwebtoken");
const User = require("../models/user");

const userAuth = async (req, res, next) => {
  try {
    const cookies = req.cookies;
    const { token } = cookies;
    if (!token) {
      return res.status(401).send("please login to access this resource");
    }

    const decodedMessage = jwt.verify(token, "Dev@tinder123");
    const userId = decodedMessage._id;
    const user = await User.findById(userId);

    if (!user) {
      throw new Error("User not found");
    }

    req.user = user;
    next();
  } catch (error) {
    res.status(401).send("Unauthorized" + error.message);
  }
};

module.exports = { userAuth };
