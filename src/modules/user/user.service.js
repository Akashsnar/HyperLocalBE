const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const userRepo = require("./user.repository");

const registerUser = async (email, password) => {
  const existing = await userRepo.findUserByEmail(email);
  if (existing) throw new Error("User already exists");

  const hashed = await bcrypt.hash(password, 10);

  const user = await userRepo.createUser({
    email,
    password: hashed,
  });

  return jwt.sign({ userId: user.id }, process.env.JWT_SECRET);
};

const loginUser = async (email, password) => {
  const user = await userRepo.findUserByEmail(email);
  if (!user) throw new Error("User not found");

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) throw new Error("Invalid credentials");
  return jwt.sign({ userId: user.id }, process.env.JWT_SECRET);
};

module.exports = {
  registerUser,
  loginUser,
};