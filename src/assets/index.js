export { default as songsData } from './data/songsData.json';

export const getImage = (imageName) => {
  try {
    switch(imageName) {
      case 'album': return require('./images/album.png');
      case 'img1': return require('./images/img1.jpg');
      case 'img2': return require('./images/img2.jpg');
      case 'img3': return require('./images/img3.jpg');
      case 'img4': return require('./images/img4.jpg');
      case 'img5': return require('./images/img5.jpg');
      case 'img6': return require('./images/img6.jpg');
      case 'img7': return require('./images/img7.jpg');
      case 'img8': return require('./images/img8.jpg');
      case 'img10': return require('./images/img10.jpg');
      case 'img11': return require('./images/img11.jpg');
      case 'img12': return require('./images/img12.jpg');
      case 'img13': return require('./images/img13.jpg');
      case 'img14': return require('./images/img14.jpg');
      case 'img15': return require('./images/img15.jpg');
      case 'img16': return require('./images/img16.jpg');
      case 'img18': return require('./images/img18.jpg');
      case 'img19': return require('./images/img19.jpg');
      case 'img20': return require('./images/img20.jpg');
      case 'img21': return require('./images/img21.jpg');
      case 'img22': return require('./images/img22.jpg');
      case 'img23': return require('./images/img23.jpg');
      case 'img24': return require('./images/img24.jpg');
      case 'splashimg': return require('./splashimg.png');
      default: return require('./images/album.png');
    }
  } catch (e) {
    return require('./images/album.png');
  }
};

const audioFiles = {
  'Saiyann.mp3': 'https://res.cloudinary.com/didylswaa/video/upload/v1763703222/song_ar3smc.mp3',
  'Mera yrr sajn tu.mp3': 'https://res.cloudinary.com/didylswaa/video/upload/v1763703222/song_ar3smc.mp3',
  'TumseMahabathana.m4a': 'https://res.cloudinary.com/didylswaa/video/upload/v1763703224/TumseMahabathana_ln2zcp.m4a',
  'BeKamleya.m4a': 'https://res.cloudinary.com/didylswaa/video/upload/v1763703222/song_ar3smc.mp3',
  'Dil bekar ha.m4a': 'https://res.cloudinary.com/didylswaa/video/upload/v1763703222/song_ar3smc.mp3',
  'amar kotha sune haso na to.m4a': 'https://res.cloudinary.com/didylswaa/video/upload/v1763703222/song_ar3smc.mp3',
  'chute giye jno hate lagle .m4a': 'https://res.cloudinary.com/didylswaa/video/upload/v1763703222/song_ar3smc.mp3',
  'joto boli naki rati.m4a': 'https://res.cloudinary.com/didylswaa/video/upload/v1763703222/song_ar3smc.mp3',
  'Moromi amar.mp3': 'https://res.cloudinary.com/didylswaa/video/upload/v1763703222/song_ar3smc.mp3',
  'vebechi mone mone.mp3': 'https://res.cloudinary.com/didylswaa/video/upload/v1763703225/vebechi_mone_mone_zmqolz.mp3',
  'mene Tera nam Dil rakh diya.mp3': 'https://res.cloudinary.com/didylswaa/video/upload/v1763703222/song_ar3smc.mp3',
  'hey tamnna hamee.mp3': 'https://res.cloudinary.com/didylswaa/video/upload/v1763703222/song_ar3smc.mp3',
  'jagi hu na soyi hu.mp3': 'https://res.cloudinary.com/didylswaa/video/upload/v1763703222/song_ar3smc.mp3',
  'kal mile .mp3': 'https://res.cloudinary.com/didylswaa/video/upload/v1763703222/song_ar3smc.mp3',
  'pehlebhima.mp3': 'https://res.cloudinary.com/didylswaa/video/upload/v1763703222/song_ar3smc.mp3',
  'suna suna.m4a': 'https://res.cloudinary.com/didylswaa/video/upload/v1763703222/song_ar3smc.mp3',
  'Baadaak k piche chole.mp3': 'https://res.cloudinary.com/didylswaa/video/upload/v1763703222/song_ar3smc.mp3',
  'phele bhi na bengali hindi.mp3': 'https://res.cloudinary.com/didylswaa/video/upload/v1763703222/song_ar3smc.mp3',
  'mor giviro.mp3': 'https://res.cloudinary.com/didylswaa/video/upload/v1763703222/song_ar3smc.mp3',
  'sajai mege.mp3': 'https://res.cloudinary.com/didylswaa/video/upload/v1763703222/song_ar3smc.mp3',
  'terehi galiome awara saam ha.m4a': 'https://res.cloudinary.com/didylswaa/video/upload/v1763703222/terehi_galiome_awara_saam_ha_x0w0mu.mp4',
};

export const getAudio = (fileName) => {
  try {
    const decodedFileName = decodeURIComponent(fileName);
    return { uri: audioFiles[decodedFileName] || 'https://res.cloudinary.com/didylswaa/video/upload/v1763703222/song_ar3smc.mp3' };
  } catch (e) {
    return { uri: 'https://res.cloudinary.com/didylswaa/video/upload/v1763703222/song_ar3smc.mp3' };
  }
};