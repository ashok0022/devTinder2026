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

module.exports = { validateSignupData };
