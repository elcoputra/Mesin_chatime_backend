"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserInput = exports.Auth = exports.User = void 0;
exports.User = `type User {
  _id: ID!
  email: String!
  pass: String
}`;
exports.Auth = `
type Auth {
  userId: ID!
  token: String!
  tokenExpiration: Int!
}`;
exports.UserInput = `
input UserInput {
  email: String!
  pass: String!
}`;
