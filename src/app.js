const express = require("express");
const connectDB = require("./config/database");
const app = express();
const cookieParser = require("cookie-parser");
const authRouter = require("./routes/auth");
const profileRouter = require("./routes/profile");
const requestRouter = require("./routes/request");
const userRouter = require("./routes/user");
app.use(express.json()); //middleware given by express to convert json to js object internally.
app.use(cookieParser()); //middleware given by cookie-parser to parse the cookie from the request header

app.use("/", authRouter);
app.use("/", profileRouter);
app.use("/", requestRouter);
app.use("/", userRouter);

connectDB()
  .then(() => {
    app.listen(3005, () => {
      console.log("server running on 3005 and connected to MongoDB");
    });
  })
  .catch((err) => {
    console.log(err);
  });
