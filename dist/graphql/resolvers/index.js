"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const drink_1 = __importDefault(require("../../models/drink"));
const user_1 = __importDefault(require("../../models/user"));
const liquid_1 = __importDefault(require("../../models/liquid"));
const topping_1 = __importDefault(require("../../models/topping"));
const config_1 = __importDefault(require("../../models/config"));
exports.default = {
    drinks: (args) => __awaiter(void 0, void 0, void 0, function* () {
        try {
            const drinks = drink_1.default.find().populate(['toppingId', 'liquidId']);
            return drinks.map((drink) => {
                return drink;
            });
        }
        catch (error) {
            throw error;
        }
    }),
    liquids: (args) => __awaiter(void 0, void 0, void 0, function* () {
        try {
            const liquids = yield liquid_1.default.find();
            return liquids.map((liquid) => {
                return liquid;
            });
        }
        catch (error) {
            throw error;
        }
    }),
    toppings: (args) => __awaiter(void 0, void 0, void 0, function* () {
        try {
            const toppings = yield topping_1.default.find();
            return toppings.map((topping) => {
                return topping;
            });
        }
        catch (error) {
            throw error;
        }
    }),
    configApp: () => __awaiter(void 0, void 0, void 0, function* () {
        try {
            const result = yield config_1.default.findById('5f20a5814b33694e199636e5');
            console.log(result);
            return result;
        }
        catch (error) {
            throw error;
        }
    }),
    createDrinks: (args) => __awaiter(void 0, void 0, void 0, function* () {
        try {
            const drink = new drink_1.default({
                name: args.drinkInput.name,
                toppingId: args.drinkInput.toppingId,
                liquidId: args.drinkInput.liquidId,
                option: args.drinkInput.option,
                thumbnail: args.drinkInput.thumbnail,
            });
            return yield drink.save();
        }
        catch (error) {
            throw error;
        }
    }),
    createUser: (args) => __awaiter(void 0, void 0, void 0, function* () {
        try {
            const user = yield user_1.default.findOne({ email: args.userInput.email });
            if (user) {
                throw new Error('Email sudah terdaftar');
            }
            const encrypted = yield bcryptjs_1.default.hash(args.userInput.pass, 12);
            const userData = new user_1.default({
                email: args.userInput.email,
                pass: encrypted,
            });
            const result = yield userData.save();
            return result;
        }
        catch (error) {
            throw error;
        }
    }),
    deleteDrink: (args) => __awaiter(void 0, void 0, void 0, function* () {
        try {
            const check = yield drink_1.default.findById(args._id);
            console.log(check);
            if (!check) {
                return { message: 'Data Tidak Ada', _id: args._id };
            }
            const relsult = yield drink_1.default.deleteOne({ _id: args._id });
            return Object.assign(Object.assign({}, relsult), { _id: args._id });
        }
        catch (error) {
            throw error;
        }
    }),
    updateConfigApp: (args) => __awaiter(void 0, void 0, void 0, function* () {
        try {
            const config = {
                _id: '5f20a5814b33694e199636e5',
                appName: args.configAppInput.appName,
                primaryColor: args.configAppInput.primaryColor,
                secondaryColor: args.configAppInput.secondaryColor,
                thridColor: args.configAppInput.thridColor,
                forthColor: args.configAppInput.forthColor,
                dangerColor: args.configAppInput.dangerColor,
                appNameColor: args.configAppInput.appNameColor,
                appNameSize: args.configAppInput.appNameSize,
                contrastColor: args.configAppInput.contrastColor,
            };
            const result = yield config_1.default.findByIdAndUpdate({ _id: '5f20a5814b33694e199636e5' }, config);
            return result;
        }
        catch (error) {
            throw error;
        }
    }),
    login: (args) => __awaiter(void 0, void 0, void 0, function* () {
        const user = yield user_1.default.findOne({
            email: args.email,
        });
        if (!user) {
            throw new Error('Tidak terdaftar');
        }
        const isEqual = bcryptjs_1.default.compare(args.pass, user.pass);
        if (!isEqual) {
            throw new Error('SALAH!');
        }
        const token = jsonwebtoken_1.default.sign({ userId: user.id, email: user.email }, '1234', {
            expiresIn: '1h',
        });
        return { userId: user.id, token: token, tokenExpiration: 1 };
    }),
};
