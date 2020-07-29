import { Schema, Types, model } from 'mongoose';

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

export default model('user', userSchema);
