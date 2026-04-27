require("dotenv").config();
const express = require("express");
const { ApolloServer } = require("apollo-server-express");

const typeDefs = require("./src/graphql/schema");
const resolvers = require("./src/graphql/resolvers");
const jwt = require("jsonwebtoken");

const app = express();

const server = new ApolloServer({
  typeDefs,
  resolvers,
  context: ({ req }) => {
    const token = req.headers.authorization || "";

    try {
      let userId = null;
      if (token.startsWith("Bearer ")) {
        const actualToken = token.split(" ")[1];
        const decoded = jwt.verify(actualToken, process.env.JWT_SECRET);
        userId = decoded.userId;
      }
      // const decoded = jwt.verify(token, process.env.JWT_SECRET);
      return { userId };
    } catch (err) {
      console.log("JWT ERROR:", err.message);
      return {};
    }
  },
});

async function start() {
  await server.start();
  server.applyMiddleware({ app });

  app.listen(4000, () => {
    console.log("Server running on http://localhost:4000/graphql");
  });
}

start();