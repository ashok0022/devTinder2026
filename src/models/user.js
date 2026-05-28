const mongoose = require("mongoose");
const validator = require("validator");
const jwt = require("jsonwebtoken");

const userSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: true,
      minlength: 3,
      maxlength: 20,
    },
    lastName: {
      type: String,
    },
    photoUrl: {
      type: String,
      default:
        "https://files.reva.ac.in/uploads/faculty_images/6555dda53f4471700126117.jpg",
    },
    email: {
      type: String,
      required: true,
      unique: true, // auto index is created on the email field because of the unique constraint
      lowercase: true,
      trim: true, //trim is used to remove the whitespace from the beginning and end of the string
      validate(value) {
        if (!validator.isEmail(value)) {
          throw new Error("Invalid email");
        }
      },
    },
    password: {
      type: String,
      required: true,
    },
    age: {
      type: Number,
      min: 18,
    },
    gender: {
      type: String,
      validate(value) {
        if (value !== "male" && value !== "female") {
          throw new Error("Gender must be either male or female");
        }
      },
    },
    about: {
      type: String,
      default: "this is about default",
    },
    skills: {
      type: [String],
    },
  },
  { timestamps: true },
);

// compound index to speed up the search by first name and last name together
userSchema.index({ firstName: 1, lastName: 1 });

userSchema.methods.getJwtToken = function () {
  return jwt.sign({ _id: this._id }, "Dev@tinder123", {
    expiresIn: "1d",
  });
};

const User = mongoose.model("User", userSchema); //  mongoose model should start with capital letter
module.exports = User;
