import { DataTypes, Model } from 'sequelize';
import sequelize from '../services/sequelize';
import Category from './category';

interface IdiomsAttributes {
  id: string;
  idiom: string;
  meaning: string;
  usage: string;
  meaningAudioId: string;
  usageAudioId: string;
  CategoryId: string;
  createdAt: Date;
  updatedAt: Date;
}

class Idioms extends Model<IdiomsAttributes> {
  id: string;
  idiom: string;
  meaning: string;
  usage: string;
  meaningAudioId: string;
  usageAudioId: string;
  CategoryId: string;
  createdAt: Date;
  updatedAt: Date;
}

Idioms.init(
  {
    id: {
      primaryKey: true,
      type: DataTypes.UUID,
    },
    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    updatedAt: {
      type: DataTypes.DATE,
      allowNull: false,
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
      // Audio file for meaning
      type: DataTypes.STRING, // Store audio file URL
      allowNull: false,
    },
    usage: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    usageAudioId: {
      type: DataTypes.UUID,
      references: {
        model: 'medias',
        key: 'id',
      },
      allowNull: true,
    },
    CategoryId: {
      // Foreign key reference
      type: DataTypes.STRING,
      allowNull: false,
      references: {
        model: 'category', // Refers to Category model
        key: 'id',
      },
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

export default Idioms;
