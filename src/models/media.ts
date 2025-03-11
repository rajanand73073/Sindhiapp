import { DataTypes, Model } from 'sequelize';
import sequelize from '../services/sequelize';

interface MediaAttributes {
  id: string;
  type: string;
  url: string;
  createdBy: string;
  ownerId: string;
  status: string;
  domainId: string;
  createdAt: Date;
  updatedAt: Date;
}

class Media extends Model<MediaAttributes> {
  public id: string;
  public type: string;
  public url: string;
  public createdBy: string;
  public ownerId: string;
  public status: string;
  public domainId: string;
  public createdAt: Date;
  public updatedAt: Date;
}

Media.init(
  {
    id: {
      primaryKey: true,
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
    },
    type: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    url: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    createdBy: {
      type: DataTypes.UUID,
    },
    ownerId: {
      type: DataTypes.UUID,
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
    tableName: 'medias',
    modelName: 'medias',
    timestamps: true,
    sequelize,
    indexes: [
      { fields: ['status'] },
      { fields: ['createdAt'] },
      { fields: ['updatedAt'] },
    ],
  },
);
export default Media;
