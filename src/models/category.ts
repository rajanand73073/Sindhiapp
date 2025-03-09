import { DataTypes, Model } from 'sequelize';
import sequelize from '../services/sequelize';




interface CategoryAttribute {
    id:string;
    name:string;
    description:string;
    createdAt: Date;
    updatedAt: Date;
}

class Category extends Model<CategoryAttribute>{
    id:string;
    name:string;
    description:string;
    createdAt: Date;
    updatedAt: Date;
}

Category.init( {
    id: {
      primaryKey: true,
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    description: {
      type: DataTypes.TEXT,
    },
    createdAt: {
      type: DataTypes.DATE,
    },
    updatedAt: {
      type: DataTypes.DATE,
    },
  },{
    tableName: 'category',
    modelName: 'category',
    timestamps: true,
    sequelize,
    indexes: [
      { fields: ['createdAt'] },
      { fields: ['updatedAt'] },
    ],
  
  });
  
  export default Category