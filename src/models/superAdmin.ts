import { DataTypes, Model } from 'sequelize';
import sequelize from '../services/sequelize';

interface SuperAdminAttributes {
  id: string;
  name: string;
  email: string;
  password: string;
  username: string;
  status: string;
  createdAt: Date;
  updatedAt: Date;
}

class SuperAdmin extends Model<SuperAdminAttributes> {
  public id: string;
  public name: string;
  public email: string;
  public password: string;
  public username: string;
  public status: string;
  public createdAt: Date;
  public updatedAt: Date;
}

SuperAdmin.init(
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
      // unique: true,
      allowNull: false,
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    username: {
      type: DataTypes.STRING,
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
    tableName: 'superAdmins',
    modelName: 'superAdmins',
    timestamps: true,
    sequelize,
    indexes: [
      { fields: ['status'] },
      { fields: ['createdAt'] },
      { fields: ['updatedAt'] },
    ],
  },
);
export default SuperAdmin;
