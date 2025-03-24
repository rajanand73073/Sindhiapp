import Language from './language';
import DomainLanguage from './domainLanguage';
import Media from './media';
import Domain from './domain';
import IdiomCategory from './idiomCategory';
import IdiomCategoryLanguage from './idiomCategoryLanguage';
import Idiom from './idiom';
import IdiomView from './idiomView';
import IdiomCategoryCompletion from './idiomCategoryCompletion';
import ProverbCategory from './proverbCategory';
import ProverbCategoryLanguage from './proverbCategoryLanguage';
import Proverb from './proverb';
import ProverbView from './proverbView';
import ProverbCategoryCompletion from './proverbCategoryCompletion';
import Configuration from './configuration';
import Question from './question';
import Option from './option';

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

    ProverbCategory.hasMany(ProverbCategoryLanguage, {
      foreignKey: 'proverbCategoryId',
    });
    ProverbCategoryLanguage.belongsTo(ProverbCategory, {
      foreignKey: 'proverbCategoryId',
    });

    Media.hasOne(ProverbCategory, { foreignKey: 'mediaId' });
    ProverbCategory.belongsTo(Media, { foreignKey: 'mediaId' });

    ProverbCategory.hasMany(Proverb, { foreignKey: 'proverbCategoryId' });
    Proverb.belongsTo(ProverbCategory, { foreignKey: 'proverbCategoryId' });

    Media.hasOne(Proverb, {
      foreignKey: 'proverbUsageMediaId',
    });
    Proverb.belongsTo(Media, {
      foreignKey: 'proverbUsageMediaId',
      as: 'proverbUsageMedia',
    });

    Media.hasOne(Proverb, {
      foreignKey: 'proverbMeaningMediaId',
    });
    Proverb.belongsTo(Media, {
      foreignKey: 'proverbMeaningMediaId',
      as: 'proverbMeaningMedia',
    });

    Media.hasOne(Proverb, {
      foreignKey: 'proverbMediaId',
    });
    Proverb.belongsTo(Media, {
      foreignKey: 'proverbMediaId',
      as: 'proverbMedia',
    });

    Proverb.hasMany(ProverbView, {
      foreignKey: 'proverbId',
    });
    ProverbView.belongsTo(Proverb, {
      foreignKey: 'proverbId',
    });

    ProverbCategory.hasMany(ProverbCategoryCompletion, {
      foreignKey: 'proverbCategoryId',
    });
    ProverbCategoryCompletion.belongsTo(ProverbCategory, {
      foreignKey: 'proverbCategoryId',
    });

    Media.hasOne(Configuration, {
      foreignKey: 'homeMediaId',
    });
    Configuration.belongsTo(Media, {
      foreignKey: 'homeMediaId',
      as: 'homeMedia',
    });

    Question.hasMany(Option, { foreignKey: 'questionId', onDelete: 'CASCADE' });
    Option.belongsTo(Question, {
      foreignKey: 'questionId',
      onDelete: 'CASCADE',
    });
  } catch (e) {
    throw e;
  }
};

export default association;
