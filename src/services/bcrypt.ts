import * as bcrypt from 'bcryptjs';

export const hashSync = (data) => {
  try {
    return bcrypt.hashSync(data, 10);
  } catch (e) {
    console.log(e);
    throw e;
  }
};

export const compareSync = (data, hash) => {
  try {
    return bcrypt.compareSync(data, hash);
  } catch (e) {
    console.log(e);
    throw e;
  }
};
