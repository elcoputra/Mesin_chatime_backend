import {Schema, Types, model} from 'mongoose'

const toppingSchema = new Schema({
    name:{
        type: String,
        required: [true, 'Masukan nama topping'],
    },

});

export default model('topping',toppingSchema)