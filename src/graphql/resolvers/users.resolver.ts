import User, { UserModel } from '../../models/user';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export const CreateUser = async (args: {
  userInput: { email: string; pass: string };
}) => {
  try {
    const user: UserModel | null = await User.findOne({
      email: args.userInput.email,
    });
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
};

export const Login = async (args: { email: string; pass: string }) => {
  const user: UserModel | null = await User.findOne({
    email: args.email,
  });
  if (!user) {
    throw new Error('Tidak terdaftar');
  }
  const isEqual: boolean = await bcrypt.compare(args.pass, user.pass);
  if (!isEqual) {
    throw new Error('SALAH!');
  }
  const token: string = jwt.sign(
    { userId: user.id, email: user.email },
    '1234',
    {
      expiresIn: '1h',
    }
  );

  return { userId: user.id, token: token, tokenExpiration: 1 };
};
