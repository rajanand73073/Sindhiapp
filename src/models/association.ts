import Idiom from './idiom';
import Media from './media';
import Domain from './domain';
import Language from './language';
import DomainLanguage from './domainLanguage';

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
  } catch (e) {
    throw e;
  }
};

export default association;
