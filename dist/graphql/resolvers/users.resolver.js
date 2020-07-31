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
exports.Login = exports.CreateUser = void 0;
const user_1 = __importDefault(require("../../models/user"));
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
exports.CreateUser = (args) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const user = yield user_1.default.findOne({
            email: args.userInput.email,
        });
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
});
exports.Login = (args) => __awaiter(void 0, void 0, void 0, function* () {
    const user = yield user_1.default.findOne({
        email: args.email,
    });
    if (!user) {
        throw new Error('Tidak terdaftar');
    }
    const isEqual = yield bcryptjs_1.default.compare(args.pass, user.pass);
    if (!isEqual) {
        throw new Error('SALAH!');
    }
    const token = jsonwebtoken_1.default.sign({ userId: user.id, email: user.email }, '1234', {
        expiresIn: '1h',
    });
    return { userId: user.id, token: token, tokenExpiration: 1 };
});
