const prisma = require("../../config/db");

const createPost = (data) => {
  return prisma.post.create({ data });
};

const getPosts = () => {
  return prisma.post.findMany({
    include: { user: true },
    orderBy: { createdAt: "desc" },
  });
};

module.exports = {
  createPost,
  getPosts,
};