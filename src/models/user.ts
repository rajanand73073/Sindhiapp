import { DataTypes, Model } from 'sequelize';
import sequelize from '../services/sequelize';

interface UserAttributes {
  id: string;
  name: string;
  email: string;
  password: string;
  phone: string;
  status: string;
  domainId: string;
  createdAt: Date;
  updatedAt: Date;
}

class User extends Model<UserAttributes> {
  public id: string;
  public name: string;
  public email: string;
  public password: string;
  public phone: string;
  public status: string;
  public domainId: string;
  public createdAt: Date;
  public updatedAt: Date;
}

User.init(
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
      unique: true,
    },
    phone: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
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
    tableName: 'users',
    modelName: 'users',
    timestamps: true,
    sequelize,
    indexes: [
      { fields: ['createdAt'] },
      { fields: ['updatedAt'] },
      { fields: ['status'] },
    ],
  },
);
export default User;
