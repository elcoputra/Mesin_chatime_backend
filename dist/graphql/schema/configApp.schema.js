"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ConfigAppInput = exports.ConfigApp = void 0;
exports.ConfigApp = `type ConfigApp{
  _id: ID
  appName: String
  primaryColor: String
  secondaryColor: String
  thridColor: String
  forthColor: String
  dangerColor: String
  appNameColor: String
  appNameSize: Int
  contrastColor: String
}`;
exports.ConfigAppInput = `
input ConfigAppInput{
  _id: ID
  appName: String
  primaryColor: String
  secondaryColor: String
  thridColor: String
  forthColor: String
  dangerColor: String
  appNameColor: String
  appNameSize: Int
  contrastColor: String
}`;
