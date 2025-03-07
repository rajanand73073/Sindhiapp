import * as jwt from 'jsonwebtoken';
import config from '../config/config';

export const encode = (data) => {
  return jwt.sign(data, config.JWT_SECRET);
};

export const decode = (data) => {
  return jwt.verify(data, config.JWT_SECRET);
};
