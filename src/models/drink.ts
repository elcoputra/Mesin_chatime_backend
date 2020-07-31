import mongoose, { Schema, Types, model } from 'mongoose';

export type DrinkModel = mongoose.Document & {
  email: string;
  toppingId: string;
  liquidId: string;
  option: string;
  thumbnail: number;
};

const drinkSchema = new Schema({
  name: {
    type: String,
    required: [true, 'Masukan Namanya'],
  },
  toppingId: {
    type: Types.ObjectId,
    ref: 'topping',
    required: [true, 'Tolong pilih topingnya'],
  },
  liquidId: {
    type: Types.ObjectId,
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

export default model<DrinkModel>('drink', drinkSchema);
