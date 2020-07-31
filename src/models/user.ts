import mongoose, { Schema, Types, model } from 'mongoose';

export type UserModel = mongoose.Document & {
  email: string;
  pass: string;
}

const userSchema = new Schema({
  email: {
    type: String,
    required: [true, 'Masukan emailnya'],
  },
  pass: {
    type: String,
    required: [true, 'Masukan passwordnya'],
  },
});

export default model<UserModel>('user', userSchema);
