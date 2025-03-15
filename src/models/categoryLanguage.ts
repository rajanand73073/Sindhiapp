import { DataTypes, Model } from 'sequelize';
import sequelize from '../services/sequelize';

interface CategoryLanguageAttribute {
  id: string;
  name: string;
  description: string;
  status: string;
  domainId: string;
  categoryId: string;
  createdAt: Date;
  updatedAt: Date;
}

class CategoryLanguage extends Model<CategoryLanguageAttribute> {
  public id: string;
  public name: string;
  public description: string;
  public status: string;
  public domainId: string;
  public categoryId: string;
  public createdAt: Date;
  public updatedAt: Date;
}

CategoryLanguage.init(
  {
    id: {
      primaryKey: true,
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
    },
    status: {
      type: DataTypes.ENUM('ACTIVE', 'INACTIVE', 'DELETED'),
      defaultValue: 'ACTIVE',
    },
    categoryId: {
      type: DataTypes.UUID,
      references: {
        model: 'categories',
        key: 'id',
      },
    },
    domainId: {
      type: DataTypes.UUID,
      references: {
        model: 'domains',
        key: 'id',
      },
      allowNull: false,
    },

    createdAt: {
      type: DataTypes.DATE,
    },
    updatedAt: {
      type: DataTypes.DATE,
    },
  },
  {
    tableName: 'categorylanguages',
    modelName: 'categorylanguages',
    timestamps: true,
    sequelize,
    indexes: [
      { fields: ['createdAt'] },
      { fields: ['updatedAt'] },
      { fields: ['status'] },
    ],
  },
);

export default CategoryLanguage;
