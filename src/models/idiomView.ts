import { DataTypes, Model } from 'sequelize';
import sequelize from '../services/sequelize';
import * as constants from '../utils/constant';

interface IdiomViewAttributes {
  id: string;
  idiomId: string;
  userId: string;
  status: string;
  domainId: string;
  timezone: string;
  createdAt: Date;
  updatedAt: Date;
}

class IdiomView extends Model<IdiomViewAttributes> {
  public id: string;
  public idiomId: string;
  public userId: string;
  public status: string;
  public domainId: string;
  public timezone: string;
  public createdAt: Date;
  public updatedAt: Date;
}

IdiomView.init(
  {
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4,
    },
    idiomId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'idioms',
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
    tableName: 'idiomViews',
    modelName: 'idiomViews',
    timestamps: true,
    sequelize,
    indexes: [
      { fields: ['status'] },
      { fields: ['createdAt'] },
      { fields: ['updatedAt'] },
    ],
  },
);

export default IdiomView;
