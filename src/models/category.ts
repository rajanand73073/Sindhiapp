import { DataTypes, Model } from 'sequelize';
import sequelize from '../services/sequelize';

interface CategoryAttribute {
  id: string;
  name: string;
  description: string;
  status: string;
  domainId: string;
  createdAt: Date;
  updatedAt: Date;
}

class Category extends Model<CategoryAttribute> {
  public id: string;
  public name: string;
  public description: string;
  public status: string;
  public domainId: string;
  public createdAt: Date;
  public updatedAt: Date;
}

Category.init(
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
    tableName: 'categories',
    modelName: 'categories',
    timestamps: true,
    sequelize,
    indexes: [
      { fields: ['createdAt'] },
      { fields: ['updatedAt'] },
      { fields: ['status'] },
    ],
  },
);

export default Category;
