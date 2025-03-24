import { DataTypes, Model } from 'sequelize';
import sequelize from '../services/sequelize';
import * as constants from '../utils/constant';


interface OptionAttributes {
  id: string;
  optionText: string;
  questionId: string;
  isCorrect: boolean;
  questionItem: string;
  answerItem: string;
  correctPosition: number;
  orderIndex: number;
  status: string;
  timezone: string;
  createdAt: Date;
  updatedAt: Date;
}

class Option extends Model<OptionAttributes> {
  public id: string;
  public optionText: string;
  public questionId: string;
  public isCorrect: boolean;
  public questionItem: string;
  public answerItem: string;
  public correctPosition: number;
  public orderIndex: number;
  public status: string;
  public timezone: string;
  public createdAt: Date;
  public updatedAt: Date;
}

Option.init(
  {
    id: {
      primaryKey: true,
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
    },
    optionText: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    questionId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'questions',
        key: 'id',
      },
    },
    isCorrect: {
      type: DataTypes.BOOLEAN,
      allowNull: true,
    },
    questionItem: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    answerItem: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    correctPosition: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    orderIndex: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
     status: {
          type: DataTypes.ENUM(
            constants.STATUS_ACTIVE,
            constants.STATUS_INACTIVE,
            constants.STATUS_DELETED,
          ),
          defaultValue: constants.STATUS_ACTIVE,
        },
    timezone: {
      type: DataTypes.STRING,
    },
    createdAt: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
    updatedAt: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    tableName: 'options',
    modelName: 'options',
    timestamps: true,
    sequelize,
    indexes: [
      { fields: ['status'] },
      { fields: ['createdAt'] },
      { fields: ['updatedAt'] },
    ],
  },
);

export default Option;
