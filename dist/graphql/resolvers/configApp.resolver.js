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
exports.UpdateConfigApp = exports.ConfigApp = void 0;
const config_1 = __importDefault(require("../../models/config"));
exports.ConfigApp = () => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const result = yield config_1.default.findById('5f20a5814b33694e199636e5');
        console.log(result);
        return result;
    }
    catch (error) {
        throw error;
    }
});
exports.UpdateConfigApp = (args) => __awaiter(void 0, void 0, void 0, function* () {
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
});
