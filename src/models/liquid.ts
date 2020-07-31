import mongoose, {Schema, Types, model} from 'mongoose'

export type LiquidModel = mongoose.Document & {
    name: string
}

const liquidSchema = new Schema({
    name:{
        type: String,
        required: [true, 'Masukan nama liquid'],
    },

});

export default model<LiquidModel>('liquid',liquidSchema)