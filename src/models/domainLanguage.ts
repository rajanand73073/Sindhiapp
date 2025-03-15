import { DataTypes, Model } from 'sequelize';
import sequelize from '../services/sequelize';

interface DomainLanguageAttributes {
  id: string;
  name: string;
  status: string;
  domainId: string;
  languageId: string;
  createdAt: Date;
  updatedAt: Date;
}

class DomainLanguage extends Model<DomainLanguageAttributes> {
  public id: string;
  public name: string;
  public status: string;
  public domainId: string;
  public languageId: string;
  public createdAt: Date;
  public updatedAt: Date;
}

DomainLanguage.init(
  {
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4,
    },
    name: {
      type: DataTypes.STRING,
    },
    domainId: {
      type: DataTypes.UUID,
      references: {
        model: 'Domains',
        key: 'id',
      },
      allowNull: false,
    },
    languageId: {
      type: DataTypes.UUID,
      references: {
        model: 'Languages',
        key: 'id',
      },
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM('ACTIVE', 'INACTIVE', 'DELETED'),
      defaultValue: 'ACTIVE',
    },
    createdAt: {
      type: DataTypes.DATE,
    },
    updatedAt: {
      type: DataTypes.DATE,
    },
  },
  {
    tableName: 'domainLanguages',
    modelName: 'domainLanguages',
    timestamps: true,
    sequelize,
    indexes: [{ fields: ['createdAt'] }, { fields: ['updatedAt'] }],
  },
);

export default DomainLanguage;
