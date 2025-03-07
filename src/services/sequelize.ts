import { Sequelize } from 'sequelize';
import config from '../config/config';

let sequelize = new Sequelize(
  config.DATABASE_NAME,
  config.DATABASE_USER,
  config.DATABASE_PASSWORD,
  {
    host: config.DATABASE_HOST,
    port: config.DATABASE_PORT,
    dialect: 'mysql',
    benchmark: true,
    logging: console.log,
    pool: {
      max: 5,
      min: 0,
      idle: 10000,
      acquire: 30000,
    },
    define: {
      freezeTableName: true,
    },
    hooks: {
      beforeCreate(rec: any, opts) {
        rec.createdAt = new Date();
        rec.updatedAt = new Date();
      },
      beforeBulkCreate(recs: any, opts) {
        recs.forEach((rec) => {
          rec.createdAt = new Date();
          rec.updatedAt = new Date();
        });
      },
      beforeUpdate(rec: any, opts) {
        rec.updatedAt = new Date();
      },
    },
  },
);

export default sequelize;
