import Liquid, { LiquidModel } from '../../models/liquid';

export const Liquids = async () => {
  try {
    const liquids: LiquidModel[] = await Liquid.find();
    return liquids.map((liquid) => {
      return liquid;
    });
  } catch (error) {
    throw error;
  }
}