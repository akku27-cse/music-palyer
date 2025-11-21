import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  Pressable,
  SafeAreaView,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

import Video from 'react-native-video';
import ArtistProfile from '../artistProfile/ArtistProfile';
import { getImage, getAudio } from '../../assets';

interface NowPlayingScreenProps {
  isVisible: boolean;
  onClose: () => void;
  currentSong: {
    title: string;
    artist: string;
    image?: string;
    audioFile?: string;
  };
  isPlaying: boolean;
  onPlayPause: () => void;
  onNext: () => void;
  onPrevious: () => void;
  currentTime: number;
  duration: number;
}

const getImageSource = (imagePath?: string) => {
  if (!imagePath) return getImage('album');
  const imageName = imagePath.split('/').pop()?.replace('.jpg', '').replace('.png', '');
  const decodedImageName = decodeURIComponent(imageName || 'album');
  return getImage(decodedImageName);
};

const getAudioSource = (audioPath?: string) => {
  if (!audioPath) return getAudio('song.mp3');
  const fileName = audioPath.split('/').pop() || '';
  console.log('NowPlaying getAudioSource - original fileName:', fileName);
  return getAudio(fileName);
};

const NowPlayingScreen = ({
  isVisible,
  onClose,
  currentSong,
  isPlaying,
  onPlayPause,
  onNext,
  onPrevious,
  currentTime,
  duration,
}: NowPlayingScreenProps) => {
  const [isFavorite, setIsFavorite] = useState(false);
  const [isShuffleOn, setIsShuffleOn] = useState(false);
  const [isRepeatOn, setIsRepeatOn] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [localIsPlaying, setLocalIsPlaying] = useState(isPlaying);
  const [localCurrentTime, setLocalCurrentTime] = useState(currentTime);
  const [localDuration, setLocalDuration] = useState(duration);
  const [showArtistProfile, setShowArtistProfile] = useState(false);
  const videoRef = useRef<Video>(null);
  
  useEffect(() => {
    setLocalIsPlaying(isPlaying);
  }, [isPlaying]);
  
  useEffect(() => {
    setLocalCurrentTime(0);
    setLocalDuration(0);
  }, [currentSong.title]);
  
  const handlePlayPause = () => {
    setLocalIsPlaying(!localIsPlaying);
    onPlayPause();
  };
  
  const handleNext = () => {
    setLocalCurrentTime(0);
    onNext();
  };
  
  const handlePrevious = () => {
    setLocalCurrentTime(0);
    onPrevious();
  };
  
  const toggleVolume = () => {
    setVolume(volume > 0 ? 0 : 0.5);
  };
  
  const toggleShuffle = () => {
    setIsShuffleOn(!isShuffleOn);
  };
  
  const toggleRepeat = () => {
    setIsRepeatOn(!isRepeatOn);
  };
  
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  if (!isVisible) return null;
  
  if (showArtistProfile) {
    return (
      <ArtistProfile
        isVisible={showArtistProfile}
        onClose={() => setShowArtistProfile(false)}
        artistName={currentSong.artist}
      />
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.topBar}>
        <Pressable onPress={onClose}>
          <Icon name="arrow-back" size={24} color="#FFFFFF" />
        </Pressable>
        <Text style={styles.headerTitle}>Playing Now</Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.content}>
        <View style={styles.albumContainer}>
          <Image source={getImageSource(currentSong.image)} style={styles.albumArt} />
        </View>

        <View style={styles.songInfoContainer}>
          <Text style={styles.songTitle}>{currentSong.title}</Text>
          <Pressable onPress={() => setShowArtistProfile(true)}>
            <Text style={[styles.artistName, styles.clickableArtist]}>{currentSong.artist.toUpperCase()}</Text>
          </Pressable>
        </View>

        <View style={styles.interactionIcons}>
          <Pressable onPress={toggleVolume}>
            <Icon 
              name={volume > 0 ? "volume-medium" : "volume-mute"} 
              size={24} 
              color={volume > 0 ? "#FFFFFF" : "rgba(255, 255, 255, 0.7)"} 
            />
          </Pressable>
          <Pressable onPress={() => setIsFavorite(!isFavorite)}>
            <Icon 
              name={isFavorite ? "heart" : "heart-outline"} 
              size={24} 
              color={isFavorite ? "#FF6B6B" : "rgba(255, 255, 255, 0.7)"} 
            />
          </Pressable>
          <Pressable onPress={toggleShuffle}>
            <Icon 
              name="shuffle" 
              size={24} 
              color={isShuffleOn ? "#FFFFFF" : "rgba(255, 255, 255, 0.7)"} 
            />
          </Pressable>
          <Pressable onPress={toggleRepeat}>
            <Icon 
              name={isRepeatOn ? "repeat" : "list"} 
              size={24} 
              color={isRepeatOn ? "#FFFFFF" : "rgba(255, 255, 255, 0.7)"} 
            />
          </Pressable>
        </View>

        <View style={styles.progressSection}>
          <View style={styles.timeContainer}>
            <Text style={styles.timeText}>{formatTime(localCurrentTime)}</Text>
            <Text style={styles.timeText}>{formatTime(localDuration)}</Text>
          </View>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${localDuration > 0 ? (localCurrentTime / localDuration) * 100 : 0}%` }]} />
            <View style={[styles.progressThumb, { left: `${localDuration > 0 ? (localCurrentTime / localDuration) * 100 : 0}%` }]} />
          </View>
        </View>

        <View style={styles.controlsContainer}>
          <Pressable onPress={handlePrevious}>
            <Icon name="play-skip-back" size={32} color="#FFFFFF" />
          </Pressable>
          <Pressable style={styles.playButton} onPress={handlePlayPause}>
            <Icon name={localIsPlaying ? "pause" : "play"} size={36} color="#FFFFFF" />
          </Pressable>
          <Pressable onPress={handleNext}>
            <Icon name="play-skip-forward" size={32} color="#FFFFFF" />
          </Pressable>
        </View>
      </View>
      
      <Video
        key={currentSong.title}
        ref={videoRef}
        source={getAudioSource(currentSong.audioFile)}
        paused={!localIsPlaying}
        audioOnly={true}
        volume={volume}
        repeat={isRepeatOn}
        onEnd={() => {
          if (!isRepeatOn) {
            setLocalIsPlaying(false);
            handleNext();
          }
        }}
        onError={(error) => {
          console.log('NowPlaying Audio Error:', error);
          setLocalIsPlaying(false);
        }}
        onProgress={(data) => setLocalCurrentTime(data.currentTime)}
        onLoad={(data) => {
          setLocalDuration(data.duration || 0);
          setLocalCurrentTime(0);
        }}
        style={{ height: 0, width: 0 }}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#07152F',
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 20,
    paddingHorizontal: 20,
  },
  headerTitle: {
    fontSize: 18,
    fontFamily: 'Poppins-SemiBold',
    color: '#FFFFFF',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  albumContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  albumArt: {
    width: 280,
    height: 280,
    borderRadius: 20,
  },
  songInfoContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  songTitle: {
    fontSize: 24,
    fontFamily: 'Poppins-Bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 8,
  },
  artistName: {
    fontSize: 14,
    fontFamily: 'Poppins-Regular',
    color: '#A7B3CF',
    letterSpacing: 1,
  },
  clickableArtist: {
    color: '#A7B3CF',
  },
  interactionIcons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '70%',
    marginBottom: 40,
  },
  progressSection: {
    width: '100%',
    marginBottom: 40,
  },
  timeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  timeText: {
    fontSize: 14,
    fontFamily: 'Poppins-Regular',
    color: '#FFFFFF',
  },
  progressBar: {
    height: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 2,
    position: 'relative',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 2,
  },
  progressThumb: {
    position: 'absolute',
    top: -6,
    width: 16,
    height: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    marginLeft: -8,
  },
  controlsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 50,
  },
  playButton: {
    backgroundColor: 'transparent',
    borderRadius: 35,
    padding: 15,
  },
});

export default NowPlayingScreen;