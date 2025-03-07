import { DataTypes, Model } from 'sequelize';
import sequelize from '../services/sequelize';

interface LogAttributes {
  id: string;
  requestApi: string;
  requestBody: string;
  responseStatusCode: number;
  responseData: string;
  userData: string;
  executionTimeInMS: number;
  status: string;
  createdAt: Date;
  updatedAt: Date;
}

class Log extends Model<LogAttributes> {
  public id: string;
  public requestApi: string;
  public requestBody: string;
  public responseStatusCode: number;
  public responseData: string;
  public userData: string;
  public executionTimeInMS: number;
  public status: string;
  public createdAt: Date;
  public updatedAt: Date;
}

Log.init(
  {
    id: {
      primaryKey: true,
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
    },
    requestApi: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    requestBody: {
      type: DataTypes.TEXT('medium'),
      allowNull: true,
    },
    responseStatusCode: {
      type: DataTypes.INTEGER,
      defaultValue: 200,
    },
    responseData: {
      type: DataTypes.TEXT('medium'),
      allowNull: true,
    },
    userData: {
      type: DataTypes.TEXT('medium'),
      allowNull: true,
    },
    executionTimeInMS: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
    status: {
      type: DataTypes.ENUM('ACTIVE', 'INACTIVE', 'DELETED'),
      defaultValue: 'ACTIVE',
    },
    createdAt: {
      type: DataTypes.DATE,
    },
    updatedAt: {
      type: DataTypes.DATE,
    },
  },
  {
    tableName: 'logs',
    modelName: 'logs',
    timestamps: true,
    sequelize,
    indexes: [
      { fields: ['status'] },
      { fields: ['createdAt'] },
      { fields: ['updatedAt'] },
    ],
  },
);

export default Log;
