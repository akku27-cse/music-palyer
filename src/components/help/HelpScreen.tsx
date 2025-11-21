import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

interface HelpScreenProps {
  isVisible?: boolean;
  onClose?: () => void;
}

const HelpScreen = ({ isVisible = true, onClose }: HelpScreenProps) => {
  const navigation = useNavigation<NavigationProp>();

  const handleClose = () => {
    if (onClose) {
      onClose();
    } else {
      navigation.goBack();
    }
  };

  const helpSections = [
    {
      title: "Getting Started",
      icon: "play-circle",
      items: [
        "Tap any song card to start playing music",
        "Use the bottom player for quick controls",
        "Tap the bottom player to open full screen",
        "Search for songs using the search icon"
      ]
    },
    {
      title: "Music Controls",
      icon: "musical-notes",
      items: [
        "Play/Pause: Control music playback",
        "Skip: Move to next/previous song",
        "Shuffle: Randomize song order",
        "Repeat: Loop current song",
        "Volume: Adjust audio level"
      ]
    },
    {
      title: "Navigation",
      icon: "compass",
      items: [
        "Browse Recommended, Bengali, Hindi sections",
        "Access Local Player for all songs",
        "Use side menu for additional options",
        "Click artist names for profiles"
      ]
    },
    {
      title: "Features",
      icon: "star",
      items: [
        "Artist profiles with social media links",
        "Search functionality across all songs",
        "Progress tracking and time display",
        "Favorite songs with heart icon"
      ]
    }
  ];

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
          
          <View style={styles.headerContent}>
            <Icon name="help-circle" size={48} color="#FFFFFF" />
            <Text style={styles.headerTitle}>User Help</Text>
            <Text style={styles.headerSubtitle}>Learn how to use the music player</Text>
          </View>
        </LinearGradient>

        <View style={styles.content}>
          {helpSections.map((section, index) => (
            <View key={index} style={styles.section}>
              <View style={styles.sectionHeader}>
                <Icon name={section.icon as any} size={24} color="#4CAF50" />
                <Text style={styles.sectionTitle}>{section.title}</Text>
              </View>
              
              {section.items.map((item, itemIndex) => (
                <View key={itemIndex} style={styles.helpItem}>
                  <Icon name="checkmark-circle" size={16} color="#2196F3" />
                  <Text style={styles.helpText}>{item}</Text>
                </View>
              ))}
            </View>
          ))}

          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Icon name="information-circle" size={24} color="#FF9800" />
              <Text style={styles.sectionTitle}>Need More Help?</Text>
            </View>
            <View style={styles.contactHelp}>
              <Text style={styles.contactText}>
                If you need additional assistance, please contact our support team through the Contact section in the side menu.
              </Text>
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
  headerContent: {
    alignItems: 'center',
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  headerTitle: {
    fontSize: 28,
    fontFamily: 'Poppins-Bold',
    color: '#FFFFFF',
    marginTop: 15,
    marginBottom: 5,
  },
  headerSubtitle: {
    fontSize: 16,
    fontFamily: 'Poppins-Regular',
    color: '#A7B3CF',
    textAlign: 'center',
  },
  content: {
    padding: 20,
  },
  section: {
    marginBottom: 25,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 15,
    padding: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: 'Poppins-Bold',
    color: '#FFFFFF',
    marginLeft: 10,
  },
  helpItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 10,
    paddingLeft: 10,
  },
  helpText: {
    fontSize: 14,
    fontFamily: 'Poppins-Regular',
    color: '#A7B3CF',
    marginLeft: 10,
    flex: 1,
    lineHeight: 20,
  },
  contactHelp: {
    backgroundColor: 'rgba(255,255,255,0.05)',
    padding: 15,
    borderRadius: 10,
    marginTop: 10,
  },
  contactText: {
    fontSize: 14,
    fontFamily: 'Poppins-Regular',
    color: '#FFFFFF',
    lineHeight: 20,
    textAlign: 'center',
  },
});

export default HelpScreen;