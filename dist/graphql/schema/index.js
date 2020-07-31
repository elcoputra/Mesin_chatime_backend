"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const graphql_1 = require("graphql");
const drinks_schema_1 = require("./drinks.schema");
const user_schema_1 = require("./user.schema");
const liquid_schema_1 = require("./liquid.schema");
const topping_shema_1 = require("./topping.shema");
const configApp_schema_1 = require("./configApp.schema");
exports.default = graphql_1.buildSchema(`
type FeedBack {
    _id:ID!
    message: String!
}
${user_schema_1.User}
${user_schema_1.Auth}
${user_schema_1.UserInput}

${drinks_schema_1.Drink}
${drinks_schema_1.DrinkInput}

${liquid_schema_1.Liquid}

${topping_shema_1.Topping}

${configApp_schema_1.ConfigApp}

${configApp_schema_1.ConfigAppInput}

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
