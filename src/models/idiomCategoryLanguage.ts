import { DataTypes, Model } from 'sequelize';
import sequelize from '../services/sequelize';
import * as constants from '../utils/constant';

interface IdiomCategoryLanguageAttributes {
  id: string;
  idiomCategoryId: string;
  languageId: string;
  name: string;
  status: string;
  domainId: string;
  timezone: string;
  createdAt: Date;
  updatedAt: Date;
}

class IdiomCategoryLanguage extends Model<IdiomCategoryLanguageAttributes> {
  public id: string;
  public idiomCategoryId: string;
  public languageId: string;
  public name: string;
  public status: string;
  public domainId: string;
  public timezone: string;
  public createdAt: Date;
  public updatedAt: Date;
}

IdiomCategoryLanguage.init(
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
    languageId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'languages',
        key: 'id',
      },
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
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
    tableName: 'idiomCategoryLanguages',
    modelName: 'idiomCategoryLanguages',
    timestamps: true,
    sequelize,
    indexes: [
      { fields: ['status'] },
      { fields: ['createdAt'] },
      { fields: ['updatedAt'] },
    ],
  },
);

export default IdiomCategoryLanguage;
