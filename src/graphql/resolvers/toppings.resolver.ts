import Topping, { ToppingModel } from '../../models/topping';

export const Toppings = async () => {
  try {
    const toppings: ToppingModel[] = await Topping.find();
    return toppings.map((topping) => {
      return topping;
    });
  } catch (error) {
    throw error;
  }
};
