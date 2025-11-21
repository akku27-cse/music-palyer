import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  SafeAreaView,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import DeviceInfo from 'react-native-device-info';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

interface SideMenuProps {
  isVisible: boolean;
  onClose: () => void;
}

const SideMenu = ({ isVisible, onClose }: SideMenuProps) => {
  const [appVersion, setAppVersion] = useState('');
  const navigation = useNavigation<NavigationProp>();

  useEffect(() => {
    setAppVersion(DeviceInfo.getVersion());
  }, []);

  const navigateToScreen = (screenName: keyof RootStackParamList, params?: any) => {
    onClose();
    navigation.navigate(screenName as never, params as never);
  };

  if (!isVisible) return null;

  return (
    <View style={styles.overlay}>
      <Pressable style={styles.backdrop} onPress={onClose} />
      <SafeAreaView style={styles.menu}>
        <View style={styles.menuContent}>
          <Pressable style={styles.menuItem} onPress={() => navigateToScreen('ArtistProfile', { artistName: 'Deya Mukherjee' })}>
            <Icon name="person" size={24} color="#FFFFFF" />
            <Text style={styles.menuText}>Artist Profile</Text>
          </Pressable>
          
          <Pressable style={styles.menuItem} onPress={() => navigateToScreen('ContactScreen')}>
            <Icon name="call" size={24} color="#FFFFFF" />
            <Text style={styles.menuText}>Contact</Text>
          </Pressable>
          
          <Pressable style={styles.menuItem} onPress={() => navigateToScreen('FAQScreen')}>
            <Icon name="help-circle" size={24} color="#FFFFFF" />
            <Text style={styles.menuText}>FAQ</Text>
          </Pressable>
          
          <Pressable style={styles.menuItem} onPress={() => navigateToScreen('HelpScreen')}>
            <Icon name="help" size={24} color="#FFFFFF" />
            <Text style={styles.menuText}>User Help</Text>
          </Pressable>
          
          <Pressable style={styles.menuItem} onPress={() => navigateToScreen('AboutScreen')}>
            <Icon name="information-circle" size={24} color="#FFFFFF" />
            <Text style={styles.menuText}>About</Text>
          </Pressable>
        </View>
        
        <View style={styles.footer}>
          <Text style={styles.versionText}>App Version: {appVersion}</Text>
        </View>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 1000,
  },
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  menu: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 280,
    backgroundColor: '#07152F',
    paddingTop: 50,
  },
  menuContent: {
    flex: 1,
    paddingHorizontal: 20,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  menuText: {
    fontSize: 16,
    fontFamily: 'Poppins-Regular',
    color: '#FFFFFF',
    marginLeft: 15,
  },
  footer: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
  },
  versionText: {
    fontSize: 14,
    fontFamily: 'Poppins-Regular',
    color: '#9AA4C1',
    textAlign: 'center',
  },
});

export default SideMenu;