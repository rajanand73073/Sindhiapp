import { DataTypes, Model } from 'sequelize';
import sequelize from '../services/sequelize';
import * as constants from '../utils/constant';

interface IdiomAttributes {
  id: string;
  idiomCategoryId: string;
  idiomEnglish: string;
  idiomUsage: string;
  idiomUsageMediaId: string;
  idiomMeaning: string;
  idiomMeaningMediaId: string;
  idiom: string;
  idiomMediaId: string;
  priority: number;
  status: string;
  domainId: string;
  timezone: string;
  createdAt: Date;
  updatedAt: Date;
}

class Idiom extends Model<IdiomAttributes> {
  public id: string;
  public idiomCategoryId: string;
  public idiomEnglish: string;
  public idiomUsage: string;
  public idiomUsageMediaId: string;
  public idiomMeaning: string;
  public idiomMeaningMediaId: string;
  public idiom: string;
  public idiomMediaId: string;
  public priority: number;
  public status: string;
  public domainId: string;
  public timezone: string;
  public createdAt: Date;
  public updatedAt: Date;
}

Idiom.init(
  {
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4,
    },
    idiomCategoryId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'idiomCategories',
        key: 'id',
      },
    },
    idiomEnglish: {
      type: DataTypes.STRING,
    },
    idiomUsage: {
      type: DataTypes.STRING,
    },
    idiomUsageMediaId: {
      type: DataTypes.UUID,
      references: {
        model: 'medias',
        key: 'id',
      },
    },
    idiomMeaning: {
      type: DataTypes.STRING,
    },
    idiomMeaningMediaId: {
      type: DataTypes.UUID,
      references: {
        model: 'medias',
        key: 'id',
      },
    },
    idiom: {
      type: DataTypes.STRING,
    },
    idiomMediaId: {
      type: DataTypes.UUID,
      references: {
        model: 'medias',
        key: 'id',
      },
    },
    priority: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
    status: {
      type: DataTypes.ENUM(
        constants.STATUS_ACTIVE,
        constants.STATUS_INACTIVE,
        constants.STATUS_DELETED,
      ),
      defaultValue: constants.STATUS_ACTIVE,
    },
    domainId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'domains',
        key: 'id',
      },
    },
    timezone: {
      type: DataTypes.STRING,
    },
    createdAt: {
      type: DataTypes.DATE,
    },
    updatedAt: {
      type: DataTypes.DATE,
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
