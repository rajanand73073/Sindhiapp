import multer = require('multer');
import { v4 as uuid } from 'uuid';

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, './src/uploads');
  },
  filename: (req, file, cb) => {
    const ext = file.originalname.split('.').pop();
    const name = uuid().replace(/-/g, '');
    const fullName = name + '.' + ext;
    cb(null, fullName);
  },
});

export default multer({ storage });

export const multerApp = () => {
  const storage = multer.diskStorage({
    destination: (req, file, cb) => {
      cb(null, './src/public/apps');
    },
    filename: (req, file, cb) => {
      const ext = file.originalname.split('.').pop();
      const name = uuid().replace(/-/g, '');
      const fullName = name + '.' + ext;
      cb(null, fullName);
    },
  });
  return multer({ storage });
};
