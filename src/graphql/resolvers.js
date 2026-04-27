// const bcrypt = require("bcrypt");
// const prisma = require("../config/db");
// const { generateToken } = require("../common/auth/jwt");

// const resolvers = {
//   Query: {
//     posts: async () => {
//       return prisma.post.findMany();
//     },
//   },

//   Mutation: {
//     register: async (_, { email, password }) => {
//       const hashed = await bcrypt.hash(password, 10);

//       const user = await prisma.user.create({
//         data: { email, password: hashed },
//       });

//       return generateToken(user);
//     },

//     createPost: async (_, { content }, context) => {
//       const userId = context.userId;

//       return prisma.post.create({
//         data: { content, userId },
//       });
//     },
//   },
// };

// module.exports = resolvers;



const userService = require("../modules/user/user.service");
const postService = require("../modules/post/post.service");

const resolvers = {
  Query: {
    posts: async () => {
      return postService.fetchPosts();
    },
  },

  Mutation: {
    register: async (_, { email, password }) => {
      return userService.registerUser(email, password);
    },

    login: async (_, { email, password }) => {
      return userService.loginUser(email, password);
    },

    createPost: async (_, { content }, context) => {
      if (!context.userId) throw new Error("Unauthorized");

      return postService.createPost(context.userId, content);
    },
  },
};

module.exports = resolvers;