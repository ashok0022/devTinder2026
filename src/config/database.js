const mongoose = require("mongoose");

const connectDB = async () => {
  await mongoose.connect(
    "mongodb+srv://ashok0022:Ashok7987@ashoknode.h07yg.mongodb.net/devTinder",
  );
};

module.exports = connectDB;
