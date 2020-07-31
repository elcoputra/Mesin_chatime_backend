export const User = `type User {
  _id: ID!
  email: String!
  pass: String
}`;

export const Auth = `
type Auth {
  userId: ID!
  token: String!
  tokenExpiration: Int!
}`;

export const UserInput = `
input UserInput {
  email: String!
  pass: String!
}`;
