import mongoose, { Schema, Types, model } from 'mongoose'
import { type } from 'os';

export type ToppingModel = mongoose.Document & {
    name: string
}

const toppingSchema = new Schema({
    name:{
        type: String,
        required: [true, 'Masukan nama topping'],
    },

});

export default model<ToppingModel>('topping',toppingSchema)