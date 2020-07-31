import Drink, { DrinkModel } from '../../models/drink';

// List Drink
export const Drinks = async () => {
  try {
    const drinks: DrinkModel[] = await Drink.find().populate([
      'toppingId',
      'liquidId',
    ]);
    return drinks.map((drink) => {
      return drink;
    });
  } catch (error) {
    throw error;
  }
};

// Make Drink
export const CreateDrink = async (args: {
  drinkInput: {
    name: string;
    toppingId: string;
    liquidId: string;
    option: string;
    thumbnail: number;
  };
}) => {
  try {
    const drink = new Drink({
      name: args.drinkInput.name,
      toppingId: args.drinkInput.toppingId,
      liquidId: args.drinkInput.liquidId,
      option: args.drinkInput.option,
      thumbnail: args.drinkInput.thumbnail,
    });
    console.log(drink);
    return await drink.save();
  } catch (error) {
    throw error;
  }
};

// Delete Drink
export const DeleteDrink = async (args: { _id: string }) => {
  try {
    const check: DrinkModel | null = await Drink.findById(args._id);
    console.log(check);
    if (!check) {
      return { message: 'Data Tidak Ada', _id: args._id };
    }
    const relsult = await Drink.deleteOne({ _id: args._id });
    return { ...relsult, _id: args._id };
  } catch (error) {
    throw error;
  }
};
