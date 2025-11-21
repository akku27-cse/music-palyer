import { songsData, getImage, getAudio } from '../assets';

export const getImageByPath = (imagePath: string) => {
  const imageName = imagePath.split('/').pop()?.replace('.jpg', '').replace('.png', '');
  return getImage(imageName || 'album');
};

export const getAudioByPath = (audioPath: string) => {
  const fileName = audioPath.split('/').pop() || '';
  return getAudio(fileName);
};

export const getAllSongs = () => {
  return [
    ...songsData.recommendedSongs,
    ...songsData.bengaliSongs,
    ...songsData.hindiSongs,
    ...(songsData.mixedSongs || []),
  ];
};