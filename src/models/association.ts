import Idiom from './idiom';
import Media from './media';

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
  } catch (e) {
    throw e;
  }
};

export default association;
