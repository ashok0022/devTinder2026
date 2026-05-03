const express = require("express");
const { userAuth } = require("../middlewares/auth");
const requestRouter = express.Router();

requestRouter.post("/sendConnectionRequest", userAuth, async (req, res) => {
  const user = req.user;

  // sending connection request to the user
  console.log("Sending connection request to the user");

  res.send(user.firstName + " has sent you a connection request");
});

module.exports = requestRouter;
