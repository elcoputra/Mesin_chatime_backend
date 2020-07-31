export const Drink = `
type Drink {
  _id: ID!
  name: String!
  toppingId: Topping!
  liquidId: Liquid!
  option: String!
  thumbnail : Int!
}
`;

export const DrinkInput = `
input DrinkInput {
  name: String!
  toppingId: ID!
  liquidId: ID!
  option: String!
  thumbnail : Int!
}`;
