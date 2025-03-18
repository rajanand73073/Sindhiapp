import Language from './language';
import DomainLanguage from './domainLanguage';
import Media from './media';
import Domain from './domain';
import IdiomCategory from './idiomCategory';
import IdiomCategoryLanguage from './idiomCategoryLanguage';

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
  } catch (e) {
    throw e;
  }
};

export default association;
