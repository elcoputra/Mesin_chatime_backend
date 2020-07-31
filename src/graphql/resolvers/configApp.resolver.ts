import Config, { ConfigModel } from '../../models/config';

export const ConfigApp = async () => {
  try {
    const result: ConfigModel | null = await Config.findById(
      '5f20a5814b33694e199636e5'
    );
    console.log(result);
    return result;
  } catch (error) {
    throw error;
  }
};

export const UpdateConfigApp = async (args: {
  configAppInput: {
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
}) => {
  try {
    const config = {
      _id: '5f20a5814b33694e199636e5',
      appName: args.configAppInput.appName,
      primaryColor: args.configAppInput.primaryColor,
      secondaryColor: args.configAppInput.secondaryColor,
      thridColor: args.configAppInput.thridColor,
      forthColor: args.configAppInput.forthColor,
      dangerColor: args.configAppInput.dangerColor,
      appNameColor: args.configAppInput.appNameColor,
      appNameSize: args.configAppInput.appNameSize,
      contrastColor: args.configAppInput.contrastColor,
    };
    const result: ConfigModel | null = await Config.findByIdAndUpdate(
      { _id: '5f20a5814b33694e199636e5' },
      config
    );
    return result;
  } catch (error) {
    throw error;
  }
}