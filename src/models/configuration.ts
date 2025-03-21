import { DataTypes, Model } from 'sequelize';
import sequelize from '../services/sequelize';

interface ConfigurationAttributes {
  id: string;
  homeMediaId: string;
  status: string;
  domainId: string;
  timezone: string;
  createdAt: Date;
  updatedAt: Date;
}

class Configuration extends Model<ConfigurationAttributes> {
  public id: string;
  public homeMediaId: string;
  public status: string;
  public domainId: string;
  public timezone: string;
  public createdAt: Date;
  public updatedAt: Date;
}

Configuration.init(
  {
    id: {
      primaryKey: true,
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
    },
    homeMediaId: {
      type: DataTypes.UUID,
      references: {
        model: 'medias',
        key: 'id',
      },
    },
    status: {
      type: DataTypes.ENUM('ACTIVE', 'INACTIVE', 'DELETED'),
      defaultValue: 'ACTIVE',
    },
    domainId: {
      type: DataTypes.UUID,
      references: {
        model: 'domains',
        key: 'id',
      },
      allowNull: false,
    },
    timezone: {
      type: DataTypes.STRING,
    },
    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    updatedAt: {
      type: DataTypes.DATE,
      allowNull: false,
    },
  },
  {
    tableName: 'configurations',
    modelName: 'configurations',
    timestamps: true,
    sequelize,
    indexes: [
      { fields: ['createdAt'] },
      { fields: ['updatedAt'] },
      { fields: ['status'] },
    ],
  },
);
export default Configuration;
