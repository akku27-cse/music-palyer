import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useEffect, useState } from 'react';
import {
  View,
  StyleSheet,
  AccessibilityInfo,
  Image,
} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { RootStackParamList } from '../../App';
import { getImage } from '../../assets';
import AsyncStorage from '@react-native-async-storage/async-storage';

type SplashProps = NativeStackScreenProps<RootStackParamList, 'SplashScreen'>;

export default function SplashScreen({ navigation }: SplashProps) {
  const scale = useSharedValue(0.5);
  const opacity = useSharedValue(0);
    const [isNavigating, setIsNavigating] = useState(false);

const checkAuthStatus = async () => {
    setIsNavigating(true);
    navigation.replace('MusicPlayerScreen');
  };

  useEffect(() => {
    AccessibilityInfo.announceForAccessibility(
      'Welcome to RaagRang! Preparing your experience.'
    );

    scale.value = withTiming(1, { duration: 800, easing: Easing.out(Easing.exp) });
    opacity.value = withTiming(1, { duration: 800, easing: Easing.out(Easing.exp) });
   
  
   const navTimer = setTimeout(() => {
      checkAuthStatus();
     }, 1500);
    
    return () => clearTimeout(navTimer);
},
  []);

  const animatedLogo = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.logoContainer, animatedLogo]}>
        {/* Row: Logo + App Name */}
        <View style={styles.row}>
          <Image source={getImage('splashimg')} style={styles.logo} resizeMode="contain" />
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#07152F',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    bottom: 50,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
   logo: {
    width: '90%',
    height: 100,
    marginLeft: 20,
  },
});