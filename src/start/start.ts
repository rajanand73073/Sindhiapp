import addSuperAdmin from './superAdmin';

const start = async () => {
  try {
    await addSuperAdmin();
  } catch (error) {
    console.log(error);
  }
};
export default start;
