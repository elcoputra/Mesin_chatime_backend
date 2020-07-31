import { CreateUser, Login } from './users.resolver';
import { Drinks, CreateDrink, DeleteDrink } from './drink.resolver';
import { Liquids } from './liquids.resolver';
import { Toppings } from './toppings.resolver';
import { ConfigApp, UpdateConfigApp } from './configApp.resolver';

export default {
  // User Resolver
  login: Login,
  createUser: CreateUser,
  // Drink Resolver
  drinks: Drinks,
  createDrinks: CreateDrink,
  deleteDrink: DeleteDrink,
  // Liquid Resolver
  liquids: Liquids,
  // Toppings Resolver
  toppings: Toppings,
  // Config Resolver
  configApp: ConfigApp,
  updateConfigApp: UpdateConfigApp,
};
