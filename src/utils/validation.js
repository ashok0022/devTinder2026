const validator = require("validator");

validateSignupData = (req, res, next) => {
  const { firstName, lastName, email, password, age, gender } = req.body;
  if (!firstName) {
    throw new Error("First name is required");
  }
  if (!lastName) {
    throw new Error("Last name is required");
  }
  if (!email) {
    throw new Error("Email is required");
  }
  if (email) {
    if (!validator.isEmail(email)) {
      throw new Error("Invalid email");
    }
  }
};

const validateEditProfileData = (req) => {
  const allowedEditProfileFields = [
    "firstName",
    "lastName",
    // "email",
    "age",
    "gender",
    "about",
    // "skills",
    // "photoUrl",
  ];

  const isEditAllowed = Object.keys(req.body).every((field) =>
    allowedEditProfileFields.includes(field),
  );

  return isEditAllowed;
};

module.exports = { validateSignupData, validateEditProfileData };
