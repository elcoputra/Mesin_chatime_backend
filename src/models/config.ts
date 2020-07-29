import { Schema, Types, model } from 'mongoose';

const configSchema = new Schema({
  _id: {
    type: Types.ObjectId,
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

export default model('config', configSchema);
