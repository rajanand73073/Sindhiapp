import { DataTypes, Model } from 'sequelize';
import sequelize from '../services/sequelize';

interface IdiomAttributes {
  id: string;
  idiom: string;
  meaning: string;
  usage: string;
  meaningAudioId: string;
  usageAudioId: string;
  status: string;
  categoryId: string;
  domainId: string;
  createdAt: Date;
  updatedAt: Date;
}

class Idiom extends Model<IdiomAttributes> {
  public id: string;
  public idiom: string;
  public meaning: string;
  public usage: string;
  public meaningAudioId: string;
  public usageAudioId: string;
  public status: string;
  public categoryId: string;
  public domainId: string;
  public createdAt: Date;
  public updatedAt: Date;
}

Idiom.init(
  {
    id: {
      primaryKey: true,
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
    },

    idiom: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    meaning: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    meaningAudioId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'medias',
        key: 'id',
      },
    },
    usage: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    usageAudioId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'medias',
        key: 'id',
      },
    },
    status: {
      type: DataTypes.ENUM('ACTIVE', 'INACTIVE', 'DELETED'),
      defaultValue: 'ACTIVE',
    },
    categoryId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'categories',
        key: 'id',
      },
    },
    domainId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'domains',
        key: 'id',
      },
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
    tableName: 'idioms',
    modelName: 'idioms',
    timestamps: true,
    sequelize,
    indexes: [
      { fields: ['status'] },
      { fields: ['createdAt'] },
      { fields: ['updatedAt'] },
    ],
  },
);

export default Idiom;
