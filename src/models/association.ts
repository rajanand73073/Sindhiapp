import Language from './language';
import DomainLanguage from './domainLanguage';
import Media from './media';
import Domain from './domain';
import IdiomCategory from './idiomCategory';
import IdiomCategoryLanguage from './idiomCategoryLanguage';
import Idiom from './idiom';
import IdiomView from './idiomVisit';
import IdiomCategoryCompletion from './idiomCategoryCompletion';

const association = () => {
  try {
    Language.hasOne(DomainLanguage, { foreignKey: 'languageId' });
    DomainLanguage.belongsTo(Language, { foreignKey: 'languageId' });

    Media.hasOne(Domain, { foreignKey: 'mediaId' });
    Domain.belongsTo(Media, { foreignKey: 'mediaId' });

    IdiomCategory.hasMany(IdiomCategoryLanguage, {
      foreignKey: 'idiomCategoryId',
    });
    IdiomCategoryLanguage.belongsTo(IdiomCategory, {
      foreignKey: 'idiomCategoryId',
    });

    Media.hasOne(IdiomCategory, { foreignKey: 'mediaId' });
    IdiomCategory.belongsTo(Media, { foreignKey: 'mediaId' });

    IdiomCategory.hasMany(Idiom, { foreignKey: 'idiomCategoryId' });
    Idiom.belongsTo(IdiomCategory, { foreignKey: 'idiomCategoryId' });

    Media.hasOne(Idiom, {
      foreignKey: 'idiomUsageMediaId',
    });
    Idiom.belongsTo(Media, {
      foreignKey: 'idiomUsageMediaId',
      as: 'idiomUsageMedia',
    });

    Media.hasOne(Idiom, {
      foreignKey: 'idiomMeaningMediaId',
    });
    Idiom.belongsTo(Media, {
      foreignKey: 'idiomMeaningMediaId',
      as: 'idiomMeaningMedia',
    });

    Media.hasOne(Idiom, {
      foreignKey: 'idiomMediaId',
    });
    Idiom.belongsTo(Media, {
      foreignKey: 'idiomMediaId',
      as: 'idiomMedia',
    });

    Idiom.hasMany(IdiomView, {
      foreignKey: 'idiomId',
    });
    IdiomView.belongsTo(Idiom, {
      foreignKey: 'idiomId',
    });

    IdiomCategory.hasMany(IdiomCategoryCompletion, {
      foreignKey: 'idiomCategoryId',
    });
    IdiomCategoryCompletion.belongsTo(IdiomCategory, {
      foreignKey: 'idiomCategoryId',
    });
  } catch (e) {
    throw e;
  }
};

export default association;
