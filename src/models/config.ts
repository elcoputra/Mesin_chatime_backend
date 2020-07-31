import mongoose, { Schema, Types, model } from 'mongoose';

export type ConfigModel = mongoose.Document & {
  _id: string;
  appName: string;
  primaryColor: string;
  secondaryColor: string;
  thridColor: string;
  forthColor: string;
  dangerColor: string;
  appNameColor: string;
  appNameSize: number;
  contrastColor: string;
};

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

export default model<ConfigModel>('config', configSchema);
