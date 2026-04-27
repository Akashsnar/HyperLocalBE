const postRepo = require("./post.repository");

const createPost = async (userId, content) => {
  return postRepo.createPost({
    content,
    userId,
  });
};

const fetchPosts = async () => {
  return postRepo.getPosts();
};

module.exports = {
  createPost,
  fetchPosts,
};