const { gql } = require("apollo-server-express");

const typeDefs = gql`
  type User {
    id: ID!
    email: String!
  }

  type Post {
    id: ID!
    content: String!
    user: User
  }

  type Query {
    posts: [Post]
  }

  type Mutation {
    register(email: String!, password: String!): String
    login(email: String!, password: String!): String
    createPost(content: String!): Post
  }
`;

module.exports = typeDefs;