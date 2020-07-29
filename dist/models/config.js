"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const configSchema = new mongoose_1.Schema({
    _id: {
        type: mongoose_1.Types.ObjectId,
        required: true,
    },
    appName: {
        type: String,
        required: false,
    },
    primaryColor: {
        type: String,
        required: false,
    },
    secondaryColor: {
        type: String,
        required: false,
    },
    thridColor: {
        type: String,
        required: false,
    },
    forthColor: {
        type: String,
        required: false,
    },
    dangerColor: {
        type: String,
        required: false,
    },
    appNameColor: {
        type: String,
        required: false,
    },
    appNameSize: {
        type: Number,
        required: false,
    },
    contrastColor: {
        type: String,
        required: false,
    },
});
exports.default = mongoose_1.model('config', configSchema);
