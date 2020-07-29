"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const toppingSchema = new mongoose_1.Schema({
    name: {
        type: String,
        required: [true, 'Masukan nama topping'],
    },
});
exports.default = mongoose_1.model('topping', toppingSchema);
