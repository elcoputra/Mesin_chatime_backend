"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const userSchema = new mongoose_1.Schema({
    email: {
        type: String,
        required: [true, 'Masukan emailnya'],
    },
    pass: {
        type: String,
        required: [true, 'Masukan passwordnya'],
    },
});
exports.default = mongoose_1.model('user', userSchema);
