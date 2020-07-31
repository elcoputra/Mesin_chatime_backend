import jwt from 'jsonwebtoken';

export default (
  req: { isAuth: boolean; userId: string; get: any },
  res: any,
  next: any
) => {
  const authHeader: string = req.get('Authorization');
  if (!authHeader) {
    req.isAuth = false;
    return next();
  }

  const token: string = authHeader.split(' ')[1];
  if (!token || token === '') {
    req.isAuth = false;
    return next();
  }

  let decodedToken: any;
  try {
    decodedToken = jwt.verify(token, '1234');
  } catch (error) {
    req.isAuth = false;
    return next();
  }
  if (!decodedToken) {
    req.isAuth = false;
    return next();
  }
  req.isAuth = true;
  req.userId = decodedToken.userId;
  return next();
};
