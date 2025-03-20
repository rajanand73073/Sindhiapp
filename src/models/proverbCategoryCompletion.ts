import { DataTypes, Model } from 'sequelize';
import sequelize from '../services/sequelize';
import * as constants from '../utils/constant';

interface ProverbCategoryCompletionAttributes {
  id: string;
  proverbCategoryId: string;
  userId: string;
  completionPercent: number;
  status: string;
  domainId: string;
  timezone: string;
  createdAt: Date;
  updatedAt: Date;
}

class ProverbCategoryCompletion extends Model<ProverbCategoryCompletionAttributes> {
  public id: string;
  public proverbCategoryId: string;
  public userId: string;
  public completionPercent: number;
  public status: string;
  public domainId: string;
  public timezone: string;
  public createdAt: Date;
  public updatedAt: Date;
}

ProverbCategoryCompletion.init(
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
    userId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id',
      },
    },
    completionPercent: {
      type: DataTypes.DECIMAL(10, 2),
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
    tableName: 'proverbCategoryCompletions',
    modelName: 'proverbCategoryCompletions',
    timestamps: true,
    sequelize,
    indexes: [
      { fields: ['status'] },
      { fields: ['createdAt'] },
      { fields: ['updatedAt'] },
    ],
  },
);

export default ProverbCategoryCompletion;
