import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  SafeAreaView,
  ScrollView,
  Image,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import LinearGradient from 'react-native-linear-gradient';
import DeviceInfo from 'react-native-device-info';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

interface AboutScreenProps {
  isVisible?: boolean;
  onClose?: () => void;
}

const AboutScreen = ({ isVisible = true, onClose }: AboutScreenProps) => {
  const navigation = useNavigation<NavigationProp>();
  const [appVersion, setAppVersion] = useState('');
  const [buildNumber, setBuildNumber] = useState('');

  useEffect(() => {
    setAppVersion(DeviceInfo.getVersion());
    setBuildNumber(DeviceInfo.getBuildNumber());
  }, []);

  const handleClose = () => {
    if (onClose) {
      onClose();
    } else {
      navigation.goBack();
    }
  };

  const appLogo = require('../../assets/images/album.png');

  const aboutData = {
    appName: 'RaagRang Music Player',
    company: 'Apexium Technologies Private Limited',
    description: 'A comprehensive music player app designed for seamless music experience with artist profiles, search functionality, and intuitive controls.',
    features: [
      'High-quality audio playback',
      'Artist profiles with social media integration',
      'Advanced search functionality',
      'Playlist management',
      'Shuffle and repeat modes',
      'Volume control',
      'Progress tracking'
    ],
    technologies: [
      'React Native 0.77.0',
      'TypeScript',
      'React Navigation',
      'React Native Video',
      'Vector Icons'
    ],
    copyright: '© 2024 Apexium Technologies Pvt Ltd. All rights reserved.',
    license: 'Licensed under Apexium Technologies Private Limited'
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
          
          <View style={styles.headerContent}>
            <Image source={appLogo} style={styles.appLogo} />
            <Text style={styles.appName}>{aboutData.appName}</Text>
            <Text style={styles.version}>Version {appVersion} ({buildNumber})</Text>
          </View>
        </LinearGradient>

        <View style={styles.content}>
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>About</Text>
            <Text style={styles.description}>{aboutData.description}</Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Key Features</Text>
            {aboutData.features.map((feature, index) => (
              <View key={index} style={styles.featureItem}>
                <Icon name="musical-note" size={16} color="#4CAF50" />
                <Text style={styles.featureText}>{feature}</Text>
              </View>
            ))}
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Built With</Text>
            {aboutData.technologies.map((tech, index) => (
              <View key={index} style={styles.techItem}>
                <Icon name="code-slash" size={16} color="#2196F3" />
                <Text style={styles.techText}>{tech}</Text>
              </View>
            ))}
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Developer</Text>
            <View style={styles.companyInfo}>
              <Icon name="business" size={24} color="#FF9800" />
              <View style={styles.companyDetails}>
                <Text style={styles.companyName}>{aboutData.company}</Text>
                <Text style={styles.companyDescription}>
                  Leading technology company specializing in mobile app development and digital solutions.
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Legal</Text>
            <View style={styles.legalInfo}>
              <Text style={styles.legalText}>{aboutData.copyright}</Text>
              <Text style={styles.legalText}>{aboutData.license}</Text>
            </View>
          </View>

          <View style={styles.footer}>
            <Text style={styles.footerText}>
              Thank you for using RaagRang Music Player!
            </Text>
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
  appLogo: {
    width: 80,
    height: 80,
    borderRadius: 20,
    marginBottom: 15,
  },
  appName: {
    fontSize: 24,
    fontFamily: 'Poppins-Bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 5,
  },
  version: {
    fontSize: 16,
    fontFamily: 'Poppins-Regular',
    color: '#A7B3CF',
  },
  content: {
    padding: 20,
  },
  section: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 20,
    fontFamily: 'Poppins-Bold',
    color: '#FFFFFF',
    marginBottom: 15,
  },
  description: {
    fontSize: 16,
    fontFamily: 'Poppins-Regular',
    color: '#A7B3CF',
    lineHeight: 24,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    backgroundColor: 'rgba(255,255,255,0.05)',
    padding: 10,
    borderRadius: 8,
  },
  featureText: {
    fontSize: 14,
    fontFamily: 'Poppins-Regular',
    color: '#FFFFFF',
    marginLeft: 10,
  },
  techItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    backgroundColor: 'rgba(255,255,255,0.05)',
    padding: 10,
    borderRadius: 8,
  },
  techText: {
    fontSize: 14,
    fontFamily: 'Poppins-Regular',
    color: '#FFFFFF',
    marginLeft: 10,
  },
  companyInfo: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.05)',
    padding: 15,
    borderRadius: 10,
  },
  companyDetails: {
    marginLeft: 15,
    flex: 1,
  },
  companyName: {
    fontSize: 16,
    fontFamily: 'Poppins-SemiBold',
    color: '#FFFFFF',
    marginBottom: 5,
  },
  companyDescription: {
    fontSize: 14,
    fontFamily: 'Poppins-Regular',
    color: '#A7B3CF',
    lineHeight: 20,
  },
  legalInfo: {
    backgroundColor: 'rgba(255,255,255,0.05)',
    padding: 15,
    borderRadius: 10,
  },
  legalText: {
    fontSize: 12,
    fontFamily: 'Poppins-Regular',
    color: '#A7B3CF',
    textAlign: 'center',
    marginBottom: 5,
  },
  footer: {
    alignItems: 'center',
    marginTop: 20,
    padding: 20,
  },
  footerText: {
    fontSize: 16,
    fontFamily: 'Poppins-SemiBold',
    color: '#4CAF50',
    textAlign: 'center',
  },
});

export default AboutScreen;