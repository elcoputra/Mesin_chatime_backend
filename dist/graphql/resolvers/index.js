"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const users_resolver_1 = require("./users.resolver");
const drink_resolver_1 = require("./drink.resolver");
const liquids_resolver_1 = require("./liquids.resolver");
const toppings_resolver_1 = require("./toppings.resolver");
const configApp_resolver_1 = require("./configApp.resolver");
exports.default = {
    // User Resolver
    login: users_resolver_1.Login,
    createUser: users_resolver_1.CreateUser,
    // Drink Resolver
    drinks: drink_resolver_1.Drinks,
    createDrinks: drink_resolver_1.CreateDrink,
    deleteDrink: drink_resolver_1.DeleteDrink,
    // Liquid Resolver
    liquids: liquids_resolver_1.Liquids,
    // Toppings Resolver
    toppings: toppings_resolver_1.Toppings,
    // Config Resolver
    configApp: configApp_resolver_1.ConfigApp,
    updateConfigApp: configApp_resolver_1.UpdateConfigApp,
};
