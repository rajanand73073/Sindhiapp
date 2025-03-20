import { DataTypes, Model } from 'sequelize';
import sequelize from '../services/sequelize';
import * as constants from '../utils/constant';

interface ProverbAttributes {
  id: string;
  proverbCategoryId: string;
  proverbEnglish: string;
  proverbUsage: string;
  proverbUsageMediaId: string;
  proverbMeaning: string;
  proverbMeaningMediaId: string;
  proverb: string;
  proverbMediaId: string;
  priority: number;
  status: string;
  domainId: string;
  timezone: string;
  createdAt: Date;
  updatedAt: Date;
}

class Proverb extends Model<ProverbAttributes> {
  public id: string;
  public proverbCategoryId: string;
  public proverbEnglish: string;
  public proverbUsage: string;
  public proverbUsageMediaId: string;
  public proverbMeaning: string;
  public proverbMeaningMediaId: string;
  public proverb: string;
  public proverbMediaId: string;
  public priority: number;
  public status: string;
  public domainId: string;
  public timezone: string;
  public createdAt: Date;
  public updatedAt: Date;
}

Proverb.init(
  {
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4,
    },
    proverbCategoryId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'proverbCategories',
        key: 'id',
      },
    },
    proverbEnglish: {
      type: DataTypes.STRING,
    },
    proverbUsage: {
      type: DataTypes.STRING,
    },
    proverbUsageMediaId: {
      type: DataTypes.UUID,
      references: {
        model: 'medias',
        key: 'id',
      },
    },
    proverbMeaning: {
      type: DataTypes.STRING,
    },
    proverbMeaningMediaId: {
      type: DataTypes.UUID,
      references: {
        model: 'medias',
        key: 'id',
      },
    },
    proverb: {
      type: DataTypes.STRING,
    },
    proverbMediaId: {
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
    tableName: 'proverbs',
    modelName: 'proverbs',
    timestamps: true,
    sequelize,
    indexes: [
      { fields: ['status'] },
      { fields: ['createdAt'] },
      { fields: ['updatedAt'] },
    ],
  },
);

export default Proverb;
