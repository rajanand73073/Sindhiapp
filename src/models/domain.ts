import { DataTypes, Model } from 'sequelize';
import sequelize from '../services/sequelize';

interface DomainAttributes {
  id: string;
  domainName: string;
  organisationName: string;
  contactPerson: string;
  designation: string;
  email: string;
  phone: string;
  password: string;
  otp: string;
  mediaId: string;
  inviteUrl: string;
  appUrl: string;
  status: string;
  createdAt: Date;
  updatedAt: Date;
}

class Domain extends Model<DomainAttributes> {
  public id: string;
  public domainName: string;
  public organisationName: string;
  public contactPerson: string;
  public designation: string;
  public email: string;
  public phone: string;
  public password: string;
  public otp: string;
  public mediaId: string;
  public inviteUrl: string;
  public appUrl: string;
  public status: string;
  public createdAt: Date;
  public updatedAt: Date;
}

Domain.init(
  {
    id: {
      primaryKey: true,
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
    },
    domainName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    organisationName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    contactPerson: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    designation: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING,
      // unique: true,
      allowNull: false,
    },
    phone: {
      type: DataTypes.STRING,
      // unique: true,
      allowNull: false,
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    otp: {
      type: DataTypes.STRING,
    },
    mediaId: {
      type: DataTypes.UUID,
      references: {
        model: 'medias',
        key: 'id',
      },
    },
    inviteUrl: {
      type: DataTypes.STRING,
    },
    appUrl: {
      type: DataTypes.STRING,
    },
    status: {
      type: DataTypes.ENUM('ACTIVE', 'INACTIVE', 'DELETED', 'PENDING'),
      defaultValue: 'PENDING',
    },
    createdAt: {
      type: DataTypes.DATE,
    },
    updatedAt: {
      type: DataTypes.DATE,
    },
  },
  {
    tableName: 'domains',
    modelName: 'domains',
    timestamps: true,
    sequelize,
    indexes: [
      { fields: ['status'] },
      { fields: ['createdAt'] },
      { fields: ['updatedAt'] },
    ],
  },
);
export default Domain;
