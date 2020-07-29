"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const liquidSchema = new mongoose_1.Schema({
    name: {
        type: String,
        required: [true, 'Masukan nama liquid'],
    },
});
exports.default = mongoose_1.model('liquid', liquidSchema);
