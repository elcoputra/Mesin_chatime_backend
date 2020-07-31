"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const drinkSchema = new mongoose_1.Schema({
    name: {
        type: String,
        required: [true, 'Masukan Namanya'],
    },
    toppingId: {
        type: mongoose_1.Types.ObjectId,
        ref: 'topping',
        required: [true, 'Tolong pilih topingnya'],
    },
    liquidId: {
        type: mongoose_1.Types.ObjectId,
        ref: 'liquid',
        required: [true, 'Tolong pilih liquidnya'],
    },
    option: {
        type: String,
        enum: ['LESS_ICE', 'NO_ICE', 'NO_SUGAR'],
        required: true,
    },
    thumbnail: {
        type: Number,
        required: true,
    },
});
exports.default = mongoose_1.model('drink', drinkSchema);
