import { addLanguage, addSuperAdmin } from './superAdmin';

const start = async () => {
  try {
    await addSuperAdmin();
    await addLanguage();
  } catch (error) {
    console.log(error);
  }
};
export default start;
