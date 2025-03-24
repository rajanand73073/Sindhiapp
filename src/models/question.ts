import { DataTypes, Model } from 'sequelize';
import sequelize from '../services/sequelize';
import * as constants from '../utils/constant';
interface QuestionAttributes {
  id: string;
  question: string;
  category: string;
  type: string;
  audio: string;
  status: string;
  timezone: string;
  createdAt: Date;
  updatedAt: Date;
}
class Question extends Model<QuestionAttributes> {
  public id: string;
  public question: string;
  public category: string;
  public type: string;
  public audio: string;
  public status: string;
  public timezone: string;
  public createdAt: Date;
  public updatedAt: Date;
}
Question.init(
  {
    id: {
      primaryKey: true,
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
    },
    question: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    category: {
      type: DataTypes.ENUM('IDIOMS', 'PROVERBS'),
      allowNull: false,
    },

    type: {
      type: DataTypes.ENUM(
        'MCQ',
        'Drag & Drop',
        'Audio',
        'Match',
        'True/False',
        'rearrange',
      ),
    },
    audio: {
      type: DataTypes.UUID,
      references: {
        model: 'medias',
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
    tableName: 'questions',
    modelName: 'questios',
    timestamps: true,
    sequelize,
    indexes: [
      { fields: ['status'] },
      { fields: ['createdAt'] },
      { fields: ['updatedAt'] },
    ],
  },
);

export default Question;
