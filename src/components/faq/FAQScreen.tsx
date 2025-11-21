import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

interface FAQScreenProps {
  isVisible?: boolean;
  onClose?: () => void;
}

const FAQScreen = ({ isVisible = true, onClose }: FAQScreenProps) => {
  const navigation = useNavigation<NavigationProp>();
  const [expandedItems, setExpandedItems] = useState<number[]>([]);

  const faqData = [
    {
      question: "How do I play music?",
      answer: "Simply tap on any song card from the recommended, Bengali, Hindi, or Local Player sections to start playing music."
    },
    {
      question: "How do I search for songs?",
      answer: "Tap the search icon in the top bar and type the song title or artist name to find your favorite tracks."
    },
    {
      question: "Can I view artist profiles?",
      answer: "Yes! Click on the artist name in the Now Playing screen to view detailed artist information including contact details and social media."
    },
    {
      question: "How do I control playback?",
      answer: "Use the play/pause button, skip forward/backward buttons, or access the full Now Playing screen for advanced controls like shuffle and repeat."
    },
    {
      question: "What audio formats are supported?",
      answer: "The app supports MP3, AAC, and other common audio formats for seamless music playback."
    },
    {
      question: "How do I contact support?",
      answer: "Go to the side menu and tap 'Contact' to find our support email, phone number, and other contact information."
    }
  ];

  const toggleExpanded = (index: number) => {
    setExpandedItems(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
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
      <View style={styles.header}>
        <Pressable onPress={handleClose}>
          <Icon name="arrow-back" size={24} color="#FFFFFF" />
        </Pressable>
        <Text style={styles.headerTitle}>Frequently Asked Questions</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {faqData.map((item, index) => (
          <View key={index} style={styles.faqItem}>
            <Pressable 
              style={styles.questionContainer}
              onPress={() => toggleExpanded(index)}
            >
              <Text style={styles.question}>{item.question}</Text>
              <Icon 
                name={expandedItems.includes(index) ? "chevron-up" : "chevron-down"} 
                size={20} 
                color="#FFFFFF" 
              />
            </Pressable>
            
            {expandedItems.includes(index) && (
              <View style={styles.answerContainer}>
                <Text style={styles.answer}>{item.answer}</Text>
              </View>
            )}
          </View>
        ))}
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
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  headerTitle: {
    fontSize: 18,
    fontFamily: 'Poppins-SemiBold',
    color: '#FFFFFF',
    marginLeft: 15,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  faqItem: {
    marginBottom: 15,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 10,
    overflow: 'hidden',
  },
  questionContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
  },
  question: {
    fontSize: 16,
    fontFamily: 'Poppins-SemiBold',
    color: '#FFFFFF',
    flex: 1,
  },
  answerContainer: {
    paddingHorizontal: 15,
    paddingBottom: 15,
  },
  answer: {
    fontSize: 14,
    fontFamily: 'Poppins-Regular',
    color: '#A7B3CF',
    lineHeight: 20,
  },
});

export default FAQScreen;