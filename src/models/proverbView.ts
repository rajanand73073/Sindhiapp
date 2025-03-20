import { DataTypes, Model } from 'sequelize';
import sequelize from '../services/sequelize';
import * as constants from '../utils/constant';

interface ProverbViewAttributes {
  id: string;
  proverbId: string;
  userId: string;
  status: string;
  domainId: string;
  timezone: string;
  createdAt: Date;
  updatedAt: Date;
}

class ProverbView extends Model<ProverbViewAttributes> {
  public id: string;
  public proverbId: string;
  public userId: string;
  public status: string;
  public domainId: string;
  public timezone: string;
  public createdAt: Date;
  public updatedAt: Date;
}

ProverbView.init(
  {
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4,
    },
    proverbId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'proverbs',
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
    tableName: 'proverbViews',
    modelName: 'proverbViews',
    timestamps: true,
    sequelize,
    indexes: [
      { fields: ['status'] },
      { fields: ['createdAt'] },
      { fields: ['updatedAt'] },
    ],
  },
);

export default ProverbView;
