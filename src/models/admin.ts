import { DataTypes, Model } from 'sequelize';
import sequelize from '../services/sequelize';

interface AdminAttributes {
  id: string;
  name: string;
  email: string;
  password: string;
  username: string;
  status: string;
  domainId: string;
  createdAt: Date;
  updatedAt: Date;
}

class Admin extends Model<AdminAttributes> {
  public id: string;
  public name: string;
  public email: string;
  public password: string;
  public username: string;
  public status: string;
  public domainId: string;
  public createdAt: Date;
  public updatedAt: Date;
}

Admin.init(
  {
    id: {
      primaryKey: true,
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING,
      unique: true,
      allowNull: false,
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    username: {
      type: DataTypes.STRING,
    },

    domainId: {
      type: DataTypes.UUID,
      references: {
        model: 'domains',
        key: 'id',
      },
      allowNull: false,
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
    tableName: 'admins',
    modelName: 'admins',
    timestamps: true,
    sequelize,
    indexes: [
      { fields: ['status'] },
      { fields: ['createdAt'] },
      { fields: ['updatedAt'] },
    ],
  },
);
export default Admin;
