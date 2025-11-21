import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  SafeAreaView,
  ScrollView,
  Linking,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

interface ContactScreenProps {
  isVisible?: boolean;
  onClose?: () => void;
}

const ContactScreen = ({ isVisible = true, onClose }: ContactScreenProps) => {
  const navigation = useNavigation<NavigationProp>();
  const contactData = {
    company: 'Apexium Technologies Private Limited',
    email: 'apexiumtechnologies@gmail.com',
    phone: '+91 8967316438',
    address: 'Kolkata, West Bengal, India',
    website: 'https://apexiumtech.com',
    linkedin: 'https://www.linkedin.com/company/103064496/admin/dashboard/',
    supportHours: 'Mon - Fri: 9:00 AM - 6:00 PM IST',
  };

  const openLink = (url: string) => {
    Linking.openURL(url);
  };

  const sendEmail = () => {
    Linking.openURL(`mailto:${contactData.email}`);
  };

  const makeCall = () => {
    Linking.openURL(`tel:${contactData.phone}`);
  };

  const handleClose = () => {
    if (onClose) {
      onClose();
    } else {
      navigation.goBack();
    }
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
            <Icon name="call" size={48} color="#FFFFFF" />
            <Text style={styles.headerTitle}>Contact Us</Text>
            <Text style={styles.headerSubtitle}>We're here to help you</Text>
          </View>
        </LinearGradient>

        <View style={styles.content}>
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Company Information</Text>
            <View style={styles.infoCard}>
              <Icon name="business" size={24} color="#4CAF50" />
              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>Company</Text>
                <Text style={styles.infoText}>{contactData.company}</Text>
              </View>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Get in Touch</Text>
            
            <Pressable style={styles.contactCard} onPress={sendEmail}>
              <Icon name="mail" size={24} color="#2196F3" />
              <View style={styles.contactContent}>
                <Text style={styles.contactLabel}>Email</Text>
                <Text style={styles.contactText}>{contactData.email}</Text>
              </View>
              <Icon name="chevron-forward" size={20} color="#A7B3CF" />
            </Pressable>

            <Pressable style={styles.contactCard} onPress={makeCall}>
              <Icon name="call" size={24} color="#4CAF50" />
              <View style={styles.contactContent}>
                <Text style={styles.contactLabel}>Phone</Text>
                <Text style={styles.contactText}>{contactData.phone}</Text>
              </View>
              <Icon name="chevron-forward" size={20} color="#A7B3CF" />
            </Pressable>

            <View style={styles.infoCard}>
              <Icon name="location" size={24} color="#FF9800" />
              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>Address</Text>
                <Text style={styles.infoText}>{contactData.address}</Text>
              </View>
            </View>

            <View style={styles.infoCard}>
              <Icon name="time" size={24} color="#9C27B0" />
              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>Support Hours</Text>
                <Text style={styles.infoText}>{contactData.supportHours}</Text>
              </View>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Follow Us</Text>
            <View style={styles.socialContainer}>
              <Pressable 
                style={[styles.socialButton, { backgroundColor: '#0077B5' }]}
                onPress={() => openLink(contactData.linkedin)}
              >
                <Icon name="logo-linkedin" size={24} color="#FFFFFF" />
                <Text style={styles.socialText}>LinkedIn</Text>
              </Pressable>

              <Pressable 
                style={[styles.socialButton, { backgroundColor: '#1877F2' }]}
                onPress={() => openLink(contactData.website)}
              >
                <Icon name="globe" size={24} color="#FFFFFF" />
                <Text style={styles.socialText}>Website</Text>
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
  infoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.05)',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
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
  },
  contactCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.05)',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  contactContent: {
    marginLeft: 15,
    flex: 1,
  },
  contactLabel: {
    fontSize: 14,
    fontFamily: 'Poppins-SemiBold',
    color: '#A7B3CF',
    marginBottom: 4,
  },
  contactText: {
    fontSize: 16,
    fontFamily: 'Poppins-Regular',
    color: '#FFFFFF',
  },
  socialContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  socialButton: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '48%',
    padding: 15,
    borderRadius: 10,
  },
  socialText: {
    fontSize: 16,
    fontFamily: 'Poppins-SemiBold',
    color: '#FFFFFF',
    marginLeft: 10,
  },
});

export default ContactScreen;