const express = require("express");
const connectDB = require("./config/database");
const app = express();
const User = require("./models/user");
const { validateSignupData } = require("./utils/validation");
const bcrypt = require("bcrypt");
const cookieParser = require("cookie-parser");
const jwt = require("jsonwebtoken");
const { userAuth } = require("./middlewares/auth");

app.use(express.json()); //middleware given by express to convert json to js object internally.
app.use(cookieParser()); //middleware given by cookie-parser to parse the cookie from the request header

app.post("/signup", async (req, res) => {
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

app.post("/login", async (req, res) => {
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
    res.send("Login successful");
  }
});

app.get("/feed", async (req, res) => {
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

  // const users = await User.find({});
  res.send(user);
});

app.delete("/user", userAuth, async (req, res) => {
  const userId = req.body.userId;
  const user = await User.findByIdAndDelete(userId);
  res.send("User deleted successfully");
});

app.patch("/user", userAuth, async (req, res) => {
  const data = req.body;
  const userId = req.body.userId;

  const user = await User.findByIdAndUpdate(userId, data, {
    returnDocument: "after",
    runValidators: true,
  }); //options is third parameter
  console.log(user, "user");

  res.send("User updated successfully");
});

connectDB()
  .then(() => {
    app.listen(3005, () => {
      console.log("server running on 3005 and connected to MongoDB");
    });
  })
  .catch((err) => {
    console.log(err);
  });
