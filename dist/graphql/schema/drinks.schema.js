"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DrinkInput = exports.Drink = void 0;
exports.Drink = `
type Drink {
  _id: ID!
  name: String!
  toppingId: Topping!
  liquidId: Liquid!
  option: String!
  thumbnail : Int!
}
`;
exports.DrinkInput = `
input DrinkInput {
  name: String!
  toppingId: ID!
  liquidId: ID!
  option: String!
  thumbnail : Int!
}`;
