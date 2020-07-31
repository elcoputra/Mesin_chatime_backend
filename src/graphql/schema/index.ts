import { buildSchema } from 'graphql';

import { Drink, DrinkInput } from './drinks.schema';
import { User, Auth, UserInput } from './user.schema'
import { Liquid } from './liquid.schema'
import { Topping } from './topping.shema'
import {ConfigApp, ConfigAppInput} from './configApp.schema'

export default buildSchema(`
type FeedBack {
    _id:ID!
    message: String!
}
${User}
${Auth}
${UserInput}

${Drink}
${DrinkInput}

${Liquid}

${Topping}

${ConfigApp}

${ConfigAppInput}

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
