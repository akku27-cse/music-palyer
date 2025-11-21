import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  Pressable,
  SafeAreaView,
  ScrollView,
  Linking,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;
type RouteProp = {
  params: {
    artistName?: string;
  };
};

interface ArtistProfileProps {
  isVisible?: boolean;
  onClose?: () => void;
  artistName?: string;
}

const artistImage = require('../../assets/images/album.png');

const ArtistProfile = ({ isVisible = true, onClose, artistName: propArtistName }: ArtistProfileProps) => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RouteProp>();
  
  const artistName = propArtistName || route.params?.artistName || 'Deya Mukherjee';
  
  const handleClose = () => {
    if (onClose) {
      onClose();
    } else {
      navigation.goBack();
    }
  };
  const artistData = {
    name: artistName,
    image: artistImage,
    phone: '+91 98765 43210',
    email: 'deya.mukherjee@music.com',
    education: 'Master of Music, Berklee College of Music',
    experience: '8+ years in Music Production & Performance',
    bio: 'Renowned music artist and composer with expertise in Bengali and Hindi music. Known for soulful melodies and innovative compositions.',
    albums: 15,
    songs: 120,
    followers: '2.5M',
    social: {
      instagram: 'https://instagram.com/deyamukherjee',
      facebook: 'https://facebook.com/deyamukherjee',
      twitter: 'https://twitter.com/deyamukherjee',
      youtube: 'https://youtube.com/deyamukherjee',
      spotify: 'https://spotify.com/artist/deyamukherjee',
    }
  };

  const openSocialLink = (url: string) => {
    Linking.openURL(url);
  };

  if (!isVisible) return null;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <LinearGradient
          colors={['#1a2a5e', '#07152F']}
          style={styles.header}
        >
          <Pressable style={styles.backButton} onPress={handleClose}>
            <Icon name="arrow-back" size={24} color="#FFFFFF" />
          </Pressable>
          
          <View style={styles.profileSection}>
            <Image source={artistData.image} style={styles.artistImage} />
            <Text style={styles.artistName}>{artistData.name}</Text>
            <Text style={styles.artistBio}>{artistData.bio}</Text>
            
            <View style={styles.statsContainer}>
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>{artistData.albums}</Text>
                <Text style={styles.statLabel}>Albums</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>{artistData.songs}</Text>
                <Text style={styles.statLabel}>Songs</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>{artistData.followers}</Text>
                <Text style={styles.statLabel}>Followers</Text>
              </View>
            </View>
          </View>
        </LinearGradient>

        <View style={styles.content}>
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Contact Information</Text>
            <View style={styles.contactItem}>
              <Icon name="call" size={20} color="#4CAF50" />
              <Text style={styles.contactText}>{artistData.phone}</Text>
            </View>
            <View style={styles.contactItem}>
              <Icon name="mail" size={20} color="#2196F3" />
              <Text style={styles.contactText}>{artistData.email}</Text>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Professional Background</Text>
            <View style={styles.infoItem}>
              <Icon name="school" size={20} color="#FF9800" />
              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>Education</Text>
                <Text style={styles.infoText}>{artistData.education}</Text>
              </View>
            </View>
            <View style={styles.infoItem}>
              <Icon name="briefcase" size={20} color="#9C27B0" />
              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>Experience</Text>
                <Text style={styles.infoText}>{artistData.experience}</Text>
              </View>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Social Media</Text>
            <View style={styles.socialContainer}>
              <Pressable style={[styles.socialButton, { backgroundColor: '#E4405F' }]} 
                onPress={() => openSocialLink(artistData.social.instagram)}>
                <Icon name="logo-instagram" size={24} color="#FFFFFF" />
                <Text style={styles.socialText}>Instagram</Text>
              </Pressable>
              
              <Pressable style={[styles.socialButton, { backgroundColor: '#1877F2' }]} 
                onPress={() => openSocialLink(artistData.social.facebook)}>
                <Icon name="logo-facebook" size={24} color="#FFFFFF" />
                <Text style={styles.socialText}>Facebook</Text>
              </Pressable>
              
              <Pressable style={[styles.socialButton, { backgroundColor: '#1DA1F2' }]} 
                onPress={() => openSocialLink(artistData.social.twitter)}>
                <Icon name="logo-twitter" size={24} color="#FFFFFF" />
                <Text style={styles.socialText}>Twitter</Text>
              </Pressable>
              
              <Pressable style={[styles.socialButton, { backgroundColor: '#FF0000' }]} 
                onPress={() => openSocialLink(artistData.social.youtube)}>
                <Icon name="logo-youtube" size={24} color="#FFFFFF" />
                <Text style={styles.socialText}>YouTube</Text>
              </Pressable>
              
              <Pressable style={[styles.socialButton, { backgroundColor: '#1DB954' }]} 
                onPress={() => openSocialLink(artistData.social.spotify)}>
                <Icon name="musical-notes" size={24} color="#FFFFFF" />
                <Text style={styles.socialText}>Spotify</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#07152F',
  },
  header: {
    paddingTop: 20,
    paddingBottom: 30,
  },
  backButton: {
    position: 'absolute',
    top: 20,
    left: 20,
    zIndex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)',
    borderRadius: 20,
    padding: 8,
  },
  profileSection: {
    alignItems: 'center',
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  artistImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 15,
    borderWidth: 3,
    borderColor: '#FFFFFF',
  },
  artistName: {
    fontSize: 28,
    fontFamily: 'Poppins-Bold',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  artistBio: {
    fontSize: 16,
    fontFamily: 'Poppins-Regular',
    color: '#A7B3CF',
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 22,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontFamily: 'Poppins-Bold',
    color: '#FFFFFF',
  },
  statLabel: {
    fontSize: 14,
    fontFamily: 'Poppins-Regular',
    color: '#A7B3CF',
  },
  content: {
    padding: 20,
  },
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 20,
    fontFamily: 'Poppins-Bold',
    color: '#FFFFFF',
    marginBottom: 15,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    backgroundColor: 'rgba(255,255,255,0.05)',
    padding: 15,
    borderRadius: 10,
  },
  contactText: {
    fontSize: 16,
    fontFamily: 'Poppins-Regular',
    color: '#FFFFFF',
    marginLeft: 15,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 15,
    backgroundColor: 'rgba(255,255,255,0.05)',
    padding: 15,
    borderRadius: 10,
  },
  infoContent: {
    marginLeft: 15,
    flex: 1,
  },
  infoLabel: {
    fontSize: 14,
    fontFamily: 'Poppins-SemiBold',
    color: '#A7B3CF',
    marginBottom: 4,
  },
  infoText: {
    fontSize: 16,
    fontFamily: 'Poppins-Regular',
    color: '#FFFFFF',
    lineHeight: 22,
  },
  socialContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  socialButton: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '48%',
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
  },
  socialText: {
    fontSize: 14,
    fontFamily: 'Poppins-SemiBold',
    color: '#FFFFFF',
    marginLeft: 8,
  },
});

export default ArtistProfile;