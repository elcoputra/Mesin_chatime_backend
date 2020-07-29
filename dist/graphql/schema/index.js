"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const graphql_1 = require("graphql");
exports.default = graphql_1.buildSchema(`
type FeedBack {
    _id:ID!
    message: String!
}
type Drink {
    _id: ID!
    name: String!
    toppingId: Topping!
    liquidId: Liquid!
    option: String!
    thumbnail : Int!
}
type User {
    _id: ID!
    email: String!
    pass: String
}
type Auth {
    userId: ID!
    token: String!
    tokenExpiration: Int!
}
type Liquid{
    _id: ID!
    name: String!
}
type Topping{
    _id: ID!
    name: String!
}
type ConfigApp{
    _id: ID
    appName: String
    primaryColor: String
    secondaryColor: String
    thridColor: String
    forthColor: String
    dangerColor: String
    appNameColor: String
    appNameSize: Int
    contrastColor: String
}
input DrinkInput {
    name: String!
    toppingId: ID!
    liquidId: ID!
    option: String!
    thumbnail : Int!
}
input UserInput {
    email: String!
    pass: String!
},
input ConfigAppInput{
    _id: ID
    appName: String
    primaryColor: String
    secondaryColor: String
    thridColor: String
    forthColor: String
    dangerColor: String
    appNameColor: String
    appNameSize: Int
    contrastColor: String
}
type RootQuery{
    login(email:String!, pass:String!): Auth!
    drinks: [Drink!]!
    liquids: [Liquid!]!
    toppings: [Topping!]!
    feedBack: [FeedBack]
    configApp: ConfigApp
}
type RootMutation{
    createDrinks(drinkInput : DrinkInput): Drink
    createUser(userInput : UserInput): User
    deleteDrink(_id: ID!): FeedBack
    updateConfigApp(configAppInput: ConfigAppInput):ConfigApp
}
schema {
    query: RootQuery,
    mutation: RootMutation,
}
`);
