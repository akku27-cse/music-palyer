import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  FlatList,
  Image,
  Pressable,
  SafeAreaView,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { songsData, getImage } from '../../assets';

interface Song {
  id: string;
  title: string;
  artist: string;
  image: string;
  audioFile: string;
}

interface SearchScreenProps {
  isVisible: boolean;
  onClose: () => void;
  onSongSelect: (song: Song) => void;
}

const getImageSource = (imagePath: string) => {
  const imageName = imagePath.split('/').pop()?.replace('.jpg', '').replace('.png', '');
  return getImage(imageName || 'album');
};

const SearchScreen = ({ isVisible, onClose, onSongSelect }: SearchScreenProps) => {
  const [searchText, setSearchText] = useState('');
  
  const allSongs: Song[] = [
    ...songsData.recommendedSongs,
    ...songsData.bengaliSongs,
    ...songsData.hindiSongs,
    ...(songsData.mixedSongs || []),
  ];

  const filteredSongs = allSongs.filter(song =>
    song.title.toLowerCase().includes(searchText.toLowerCase()) ||
    song.artist.toLowerCase().includes(searchText.toLowerCase())
  );

  if (!isVisible) return null;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={onClose}>
          <Icon name="arrow-back" size={24} color="#FFFFFF" />
        </Pressable>
        <TextInput
          style={styles.searchInput}
          placeholder="Search songs..."
          placeholderTextColor="#9AA4C1"
          value={searchText}
          onChangeText={setSearchText}
          autoFocus
        />
      </View>

      <FlatList
        data={filteredSongs}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Pressable style={styles.songItem} onPress={() => {
            onSongSelect(item);
            onClose();
          }}>
            <Image source={getImageSource(item.image)} style={styles.songImage} />
            <View style={styles.songInfo}>
              <Text style={styles.songTitle}>{item.title}</Text>
              <Text style={styles.songArtist}>{item.artist}</Text>
            </View>
          </Pressable>
        )}
        style={styles.list}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#07152F',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  searchInput: {
    flex: 1,
    marginLeft: 15,
    fontSize: 16,
    fontFamily: 'Poppins-Regular',
    color: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#9AA4C1',
    paddingVertical: 8,
  },
  list: {
    flex: 1,
    paddingHorizontal: 20,
  },
  songItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  songImage: {
    width: 50,
    height: 50,
    borderRadius: 10,
    marginRight: 15,
  },
  songInfo: {
    flex: 1,
  },
  songTitle: {
    fontSize: 16,
    fontFamily: 'Poppins-SemiBold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  songArtist: {
    fontSize: 14,
    fontFamily: 'Poppins-Regular',
    color: '#9AA4C1',
  },
});

export default SearchScreen;