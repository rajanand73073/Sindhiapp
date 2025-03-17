import Idiom from './idiom';
import Media from './media';
import Domain from './domain';
import Language from './language';
import DomainLanguage from './domainLanguage';
import Category from './category';
import CategoryLanguage from './categoryLanguage';

const association = () => {
  try {
    Media.hasOne(Idiom, {
      foreignKey: 'meaningAudioId',
      as: 'meaningAudioIdiom',
    });
    Media.hasOne(Idiom, { foreignKey: 'usageAudioId', as: 'usageAudioIdiom' });

    Idiom.belongsTo(Media, {
      foreignKey: 'meaningAudioId',
      as: 'meaningAudio',
    });
    Idiom.belongsTo(Media, { foreignKey: 'usageAudioId', as: 'usageAudio' });

    Domain.hasMany(DomainLanguage, {
      foreignKey: 'domainId',
      as: 'domainLanguages',
    });

    DomainLanguage.belongsTo(Language, {
      foreignKey: 'languageId',
      as: 'language',
    });

    Category.hasMany(CategoryLanguage, {
      foreignKey: 'categoryId',
      as: 'categoryLanguages',
    });
  } catch (e) {
    throw e;
  }
};

export default association;
