import {Schema, Types, model} from 'mongoose'

const liquidSchema = new Schema({
    name:{
        type: String,
        required: [true, 'Masukan nama liquid'],
    },

});

export default model('liquid',liquidSchema)