const prisma = require("../../config/db");

const createUser = (data) => {
  return prisma.user.create({ data });
};

const findUserByEmail = (email) => {
  return prisma.user.findUnique({ where: { email } });
};

module.exports = {
  createUser,
  findUserByEmail,
};