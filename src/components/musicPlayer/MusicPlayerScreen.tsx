import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  FlatList,
  Image,
  Pressable,
  SafeAreaView,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Ionicons';
import Video from 'react-native-video';
import { songsData, getImage, getAudio } from '../../assets';
import SideMenu from '../sideMenu/SideMenu';
import SearchScreen from '../search/SearchScreen';
import NowPlayingScreen from '../nowPlaying/NowPlayingScreen';

interface Song {
  id: string;
  title: string;
  artist: string;
  image: string;
  audioFile: string;
}

const getImageSource = (imagePath: string) => {
  const imageName = imagePath.split('/').pop()?.replace('.jpg', '').replace('.png', '');
  const decodedImageName = decodeURIComponent(imageName || 'album');
  return getImage(decodedImageName);
};

const getAudioSource = (audioPath: string) => {
  const fileName = audioPath.split('/').pop() || '';
  console.log('getAudioSource - original fileName:', fileName);
  return getAudio(fileName);
};

const recommendedAlbums: Song[] = songsData.recommendedSongs;
const bengaliSongs: Song[] = songsData.bengaliSongs;
const hindiSongs: Song[] = songsData.hindiSongs;
const mixedSongs: Song[] = songsData.mixedSongs || [];

const AlbumCard = ({ item, onPress }: { item: Song; onPress: () => void }) => (
  <Pressable style={styles.albumCard} onPress={onPress}>
    <Image source={getImageSource(item.image)} style={styles.albumImage} />
    <Text style={styles.albumTitle}>{item.title}</Text>
    <Text style={styles.albumArtist}>{item.artist}</Text>
  </Pressable>
);

const MusicPlayerScreen = () => {
  const [isMenuVisible, setIsMenuVisible] = useState(false);
  const [isSearchVisible, setIsSearchVisible] = useState(false);
  const [isNowPlayingVisible, setIsNowPlayingVisible] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [hasPlayedSong, setHasPlayedSong] = useState(false);
  const videoRef = useRef<Video>(null);
  
  const allSongs = [...recommendedAlbums, ...bengaliSongs, ...hindiSongs, ...mixedSongs];
  const currentSong = allSongs[currentSongIndex];
  
  const togglePlayPause = () => {
    console.log('Toggle play/pause - Current state:', isPlaying, 'New state:', !isPlaying);
    console.log('Current song:', currentSong.title);
    setIsPlaying(!isPlaying);
    if (!hasPlayedSong) setHasPlayedSong(true);
  };
  
  const playSong = (songIndex: number) => {
    setCurrentSongIndex(songIndex);
    setCurrentTime(0);
    setIsPlaying(true);
    setHasPlayedSong(true);
  };
  
  useEffect(() => {
    console.log('Audio state changed - isPlaying:', isPlaying);
    console.log('Current song index:', currentSongIndex);
    console.log('Video ref:', videoRef.current);
  }, [isPlaying, currentSongIndex]);
  
  const playNext = () => {
    const nextIndex = (currentSongIndex + 1) % allSongs.length;
    setCurrentSongIndex(nextIndex);
    setCurrentTime(0);
    setIsPlaying(true);
  };
  
  const playPrevious = () => {
    const prevIndex = currentSongIndex === 0 ? allSongs.length - 1 : currentSongIndex - 1;
    setCurrentSongIndex(prevIndex);
    setCurrentTime(0);
    setIsPlaying(true);
  };

  if (isSearchVisible) {
    return (
      <SearchScreen 
        isVisible={isSearchVisible} 
        onClose={() => setIsSearchVisible(false)}
        onSongSelect={(song) => {
          const songIndex = allSongs.findIndex(s => s.id === song.id);
          if (songIndex !== -1) {
            playSong(songIndex);
          }
        }}
      />
    );
  }

  if (isNowPlayingVisible) {
    return (
      <NowPlayingScreen
        isVisible={isNowPlayingVisible}
        onClose={() => setIsNowPlayingVisible(false)}
        currentSong={currentSong}
        isPlaying={isPlaying}
        onPlayPause={togglePlayPause}
        onNext={playNext}
        onPrevious={playPrevious}
        currentTime={currentTime}
        duration={duration}
      />
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Top Bar */}
      <View style={styles.topBar}>
        <Pressable onPress={() => setIsMenuVisible(true)}>
          <Icon name="menu" size={24} color="#FFFFFF" />
        </Pressable>
        <Pressable onPress={() => setIsSearchVisible(true)}>
          <Icon name="search" size={24} color="#FFFFFF" />
        </Pressable>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Recommended Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recommended for you</Text>
          <FlatList
            data={recommendedAlbums}
            renderItem={({ item }) => (
              <AlbumCard 
                item={item} 
                onPress={() => playSong(allSongs.findIndex(song => song.id === item.id))} 
              />
            )}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.albumList}
          />
        </View>

        {/* Bengali Songs Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Bengali</Text>
          <FlatList
            data={bengaliSongs}
            renderItem={({ item }) => (
              <AlbumCard 
                item={item} 
                onPress={() => playSong(allSongs.findIndex(song => song.id === item.id))} 
              />
            )}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.albumList}
          />
        </View>

        {/* Hindi Songs Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Hindi</Text>
          <FlatList
            data={hindiSongs}
            renderItem={({ item }) => (
              <AlbumCard 
                item={item} 
                onPress={() => playSong(allSongs.findIndex(song => song.id === item.id))} 
              />
            )}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.albumList}
          />
        </View>

        {/* Mixed Songs Section */}
        {mixedSongs.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Mixed Collection</Text>
            <FlatList
              data={mixedSongs}
              renderItem={({ item }) => (
                <AlbumCard 
                  item={item} 
                  onPress={() => playSong(allSongs.findIndex(song => song.id === item.id))} 
                />
              )}
              keyExtractor={(item) => item.id}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.albumList}
            />
          </View>
        )}
      </ScrollView>

      {/* Bottom Music Player */}
      {hasPlayedSong && (
        <LinearGradient
          colors={['transparent', '#07152F']}
          style={styles.bottomPlayer}
        >
        <View style={styles.playerContent}>
          <Pressable style={styles.playerInfo} onPress={() => setIsNowPlayingVisible(true)}>
            <Image
              source={getImageSource(currentSong.image)}
              style={styles.playerThumbnail}
            />
            <View style={styles.songInfo}>
              <Text style={styles.songName}>{currentSong.title}</Text>
              <Text style={styles.songArtist}>{currentSong.artist}</Text>
            </View>
          </Pressable>
          
          <View style={styles.playerControls}>
            <Pressable onPress={playPrevious}>
              <Icon name="play-skip-back" size={20} color="#FFFFFF" />
            </Pressable>
            <Pressable style={styles.playButton} onPress={togglePlayPause}>
              <Icon name={isPlaying ? "pause" : "play"} size={24} color="#FFFFFF" />
            </Pressable>
            <Pressable onPress={playNext}>
              <Icon name="play-skip-forward" size={20} color="#FFFFFF" />
            </Pressable>
          </View>
        </View>
        
        {/* Progress Bar */}
        <View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${duration > 0 ? (currentTime / duration) * 100 : 0}%` }]} />
            <View style={[styles.progressThumb, { left: `${duration > 0 ? (currentTime / duration) * 100 : 0}%` }]} />
          </View>
        </View>
        </LinearGradient>
      )}
      
      <Video
        key={`song-${currentSongIndex}`}
        ref={videoRef}
        source={getAudioSource(currentSong.audioFile)}
        paused={!isPlaying}
        audioOnly={true}
        repeat={false}
        resizeMode="contain"
        onEnd={() => {
          console.log('Song ended, playing next');
          playNext();
        }}
        onError={(error) => {
          console.log('Audio Error:', error);
          setIsPlaying(false);
        }}
        onProgress={(data) => {
          setCurrentTime(data.currentTime);
        }}
        onLoad={(data) => {
          console.log('Audio loaded successfully:', {
            duration: data.duration,
            canPlayFastForward: data.canPlayFastForward,
            canPlayReverse: data.canPlayReverse,
            canPlaySlowForward: data.canPlaySlowForward,
            canStepBackward: data.canStepBackward,
            canStepForward: data.canStepForward
          });
          setDuration(data.duration || 0);
        }}
        onLoadStart={() => {
          console.log('Audio loading started for:', currentSong.title);
          console.log('Paused prop:', !isPlaying);
        }}
        onReadyForDisplay={() => {
          console.log('Audio ready for playback');
        }}
        onPlaybackStateChanged={(data) => {
          console.log('Playback state changed:', data);
        }}
        style={{ height: 0, width: 0 }}
      />
      
      <SideMenu 
        isVisible={isMenuVisible} 
        onClose={() => setIsMenuVisible(false)} 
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
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 20,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 24,
    fontFamily: 'Poppins-Bold',
    color: '#FFFFFF',
    marginBottom: 20,
  },
  albumList: {
    paddingRight: 20,
  },
  albumCard: {
    marginRight: 20,
    width: 160,
  },
  albumImage: {
    width: 160,
    height: 160,
    borderRadius: 20,
    marginBottom: 12,
  },
  albumTitle: {
    fontSize: 16,
    fontFamily: 'Poppins-SemiBold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  albumArtist: {
    fontSize: 14,
    fontFamily: 'Poppins-Regular',
    color: '#9AA4C1',
  },
  bottomPlayer: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 10,
  },
  playerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  playerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  playerThumbnail: {
    width: 50,
    height: 50,
    borderRadius: 10,
    marginRight: 12,
  },
  songInfo: {
    flex: 1,
  },
  songName: {
    fontSize: 16,
    fontFamily: 'Poppins-SemiBold',
    color: '#FFFFFF',
    marginBottom: 2,
  },
  songArtist: {
    fontSize: 14,
    fontFamily: 'Poppins-Regular',
    color: '#9AA4C1',
  },
  playerControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
  },
  playButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 20,
    padding: 8,
  },
  progressContainer: {
    paddingHorizontal: 5,
  },
  progressBar: {
    height: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 2,
    position: 'relative',
  },
  progressFill: {
    width: '30%',
    height: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 2,
  },
  progressThumb: {
    position: 'absolute',
    left: '30%',
    top: -4,
    width: 12,
    height: 12,
    backgroundColor: '#FFFFFF',
    borderRadius: 6,
    marginLeft: -6,
  },
});

export default MusicPlayerScreen;