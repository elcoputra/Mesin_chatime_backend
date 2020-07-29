import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

import Drink from '../../models/drink';
import User from '../../models/user';
import Liquid from '../../models/liquid';
import Topping from '../../models/topping';
import Config from '../../models/config';

export default {
  drinks: async (args: any) => {
    try {
      const drinks = Drink.find().populate(['toppingId', 'liquidId']);
      return drinks.map((drink) => {
        return drink;
      });
    } catch (error) {
      throw error;
    }
  },
  liquids: async (args: any) => {
    try {
      const liquids = await Liquid.find();
      return liquids.map((liquid) => {
        return liquid;
      });
    } catch (error) {
      throw error;
    }
  },
  toppings: async (args: any) => {
    try {
      const toppings = await Topping.find();
      return toppings.map((topping) => {
        return topping;
      });
    } catch (error) {
      throw error;
    }
  },
  configApp: async () => {
    try {
      const result = await Config.findById('5f20a5814b33694e199636e5');
      console.log(result);
      return result;
    } catch (error) {
      throw error;
    }
  },
  createDrinks: async (args: any) => {
    try {
      const drink = new Drink({
        name: args.drinkInput.name,
        toppingId: args.drinkInput.toppingId,
        liquidId: args.drinkInput.liquidId,
        option: args.drinkInput.option,
        thumbnail: args.drinkInput.thumbnail,
      });
      return await drink.save();
    } catch (error) {
      throw error;
    }
  },
  createUser: async (args: any) => {
    try {
      const user = await User.findOne({ email: args.userInput.email });
      if (user) {
        throw new Error('Email sudah terdaftar');
      }
      const encrypted = await bcrypt.hash(args.userInput.pass, 12);
      const userData = new User({
        email: args.userInput.email,
        pass: encrypted,
      });
      const result = await userData.save();
      return result;
    } catch (error) {
      throw error;
    }
  },
  deleteDrink: async (args: any) => {
    try {
      const check = await Drink.findById(args._id);
      console.log(check);
      if (!check) {
        return { message: 'Data Tidak Ada', _id: args._id };
      }
      const relsult = await Drink.deleteOne({ _id: args._id });
      return { ...relsult, _id: args._id };
    } catch (error) {
      throw error;
    }
  },
  updateConfigApp: async (args: any) => {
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
      const result = await Config.findByIdAndUpdate(
        { _id: '5f20a5814b33694e199636e5' },
        config
      );
      return result;
    } catch (error) {
      throw error;
    }
  },
  login: async (args: any) => {
    const user: any = await User.findOne({
      email: args.email,
    });
    if (!user) {
      throw new Error('Tidak terdaftar');
    }
    const isEqual = bcrypt.compare(args.pass, user.pass);
    if (!isEqual) {
      throw new Error('SALAH!');
    }
    const token = jwt.sign({ userId: user.id, email: user.email }, '1234', {
      expiresIn: '1h',
    });

    return { userId: user.id, token: token, tokenExpiration: 1 };
  },
};
