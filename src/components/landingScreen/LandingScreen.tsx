import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, Dimensions } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';
import AsyncStorage from '@react-native-async-storage/async-storage';

const { width, height } = Dimensions.get('window');

type LandingPageProps = NativeStackScreenProps<RootStackParamList, 'LandingScreen'>;

interface OnboardingItem {
  image: any;
  text: string;
}

const onboardingData: OnboardingItem[] = [
  {
    image: require('../../assets/landingpage1.png'), 
    text: 'We Provide Professional Home services at a very friendly price',
  },
  {
    image: require('../../assets/landingpage2.png'), 
    text: 'Easy Service booking & Scheduling',
  },
  {
    image: require('../../assets/landingpage3.png'), 
    text: 'Get Beauty parlor at your home & other Personal Grooming needs',
  },
];

const LandingPage: React.FC<LandingPageProps> = ({ navigation }) => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [showLanding, setShowLanding] = useState<boolean>(false);

  useEffect(() => {
    // const checkAuthStatus = async () => {
    //   try {
    //     const token = await AsyncStorage.getItem('token');
    //     const userType = await AsyncStorage.getItem('userType');

    //     if (token && userType === 'customer') {
    //       navigation.reset({
    //         index: 0,
    //         routes: [{name: 'ButtomNavigator'}],
    //       });
    //       return;
    //     }
        
    //     setShowLanding(true);
    //   } catch (error) {
    //     console.log('Error checking authentication', error);
    //     setShowLanding(true);
    //   }
    // };
    // checkAuthStatus();
    setShowLanding(true);
  }, [navigation]);
  const handleNext = (): void => {
    if (currentIndex < onboardingData.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      // Navigate to LoginScreen when onboarding finishes
      navigation.navigate('UserLogin');
    }
  };

  if (!showLanding) {
    return null;
  }

  return (
    <View style={styles.container}>
      {/* Top Section: Circular Image */}
      <View style={styles.topSection}>
        <View style={styles.imageWrapper}>
          <Image
            source={onboardingData[currentIndex].image}
            style={styles.image}
            resizeMode="cover"
          />
        </View>
      </View>

      {/* Bottom Section: Text + Pagination + Button */}
      <View style={styles.bottomSection}>
        {/* Headline */}
        <Text style={styles.headline}>{onboardingData[currentIndex].text}</Text>

        {/* Pagination Indicator */}
        <View style={styles.pagination}>
          {onboardingData.map((_, index) => (
            <View
              key={index}
              style={index === currentIndex ? styles.dotActive : styles.dotInactive}
            />
          ))}
        </View>

        {/* Action Button */}
        <TouchableOpacity style={styles.button} onPress={handleNext}>
          <Ionicons name="arrow-forward" size={24} color="#fff" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default LandingPage;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  topSection: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageWrapper: {
    width: 220,
    height: 220,
    borderRadius: 15,
  },
  image: {
    width: '100%',
    height: '100%',
    borderRadius: 110,
  },
  bottomSection: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 30,
    justifyContent: 'center',
  },
  headline: {
    fontSize: 28,
    textAlign: 'center',
    fontFamily: 'Poppins-SemiBold',
    marginBottom: 40,
    bottom: 70,
    color: '#333',
  },
  pagination: {
    flexDirection: 'row',
    marginBottom: 30,
  },
  dotActive: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#003366',
    marginHorizontal: 5,
  },
  dotInactive: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#D3D3D3',
    marginHorizontal: 5,
  },
  button: {
    backgroundColor: '#008080',
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
});