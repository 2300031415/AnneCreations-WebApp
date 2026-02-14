import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Image } from 'react-native';
import AccordionItem from '../Accordion';

const HelpCenterTabs = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [activeIndex, setActiveIndex] = useState(null);

  const tabs = [
    { id: 0, label: 'English', color: '#008209', icon: require('../../assets/icons/English.png') },
    { id: 1, label: 'Telugu', color: '#C35B00', icon: require('../../assets/icons/Telugu.png') },
    { id: 2, label: 'Hindi', color: '#6A0084', icon: require('../../assets/icons/Hindi.png') },
    { id: 3, label: 'Tamil', color: '#9D0003', icon: require('../../assets/icons/Tamil.png') },
    { id: 4, label: 'Kannada', color: '#F8A900', icon: require('../../assets/icons/Kannada.png') },
  ];

  // 🎥 Added real YouTube videos for visuals
  const faqData = {
    English: [
      {
        id: 1,
        question: 'How do I reset my password?',
        videoId: '9bZkp7q19f0', // PSY - Gangnam Style (fun example)
      },
      {
        id: 2,
        question: 'How to add designs to wishlist?',
        videoId: 'ysz5S6PUM-U', // React Native tutorial
      },
      {
        id: 3,
        question: 'Where can I find my orders?',
        image: require('../../assets/images/thumbnail.png'),
      },
    ],
    Telugu: [
      {
        id: 4,
        question: 'నేను నా పాస్‌వర్డ్‌ను ఎలా రీసెట్‌ చేయాలి?',
        videoId: 'hY7m5jjJ9mM', // funny cat video 😺
      },
      {
        id: 5,
        question: 'నా డిజైన్‌లను ఎలా జోడించాలి?',
        videoId: 'LXb3EKWsInQ', // Drone view sample
      },
    ],
    Hindi: [
      {
        id: 6,
        question: 'मैं अपना पासवर्ड कैसे रीसेट करूं?',
        videoId: '3fumBcKC6RE', // Tech explainer
      },
      {
        id: 7,
        question: 'मैं डिज़ाइन को कैसे पसंद कर सकता हूं?',
        videoId: 'aqz-KE-bpKQ', // Big Buck Bunny (open-source video)
      },
    ],
    Tamil: [
      {
        id: 8,
        question: 'என் கடவுச்சொல்லை எப்படி மாற்றுவது?',
        videoId: 'E7wJTI-1dvQ', // Motivational speech
      },
      {
        id: 9,
        question: 'வடிவமைப்புகளை விருப்பப்பட்டியலில் சேர்க்க எப்படி?',
        image: require('../../assets/images/thumbnail.png'),
      },
    ],
    Kannada: [
      {
        id: 10,
        question: 'ಪಾಸ್ವರ್ಡ್ ಅನ್ನು ಹೇಗೆ ರೀಸೆಟ್ ಮಾಡುವುದು?',
        videoId: 'ScMzIvxBSi4', // Simple travel vlog
      },
      {
        id: 11,
        question: 'ಡಿಸೈನ್ ಅನ್ನು ಇಷ್ಟ ಪಟ್ಟಿಗೆ ಸೇರಿಸಲು ಹೇಗೆ?',
        videoId: '2Vv-BfVoq4g', // Ed Sheeran – Perfect
      },
    ],
  };

  const getCurrentLanguage = () => tabs.find((tab) => tab.id === activeTab)?.label;
  const currentFaqs = faqData[getCurrentLanguage()] || [];

  const handleTabPress = (id) => {
    setActiveTab(id);
    setActiveIndex(null);
  };

  const toggleAccordion = (index) => {
    setActiveIndex(index === activeIndex ? null : index);
  };

  return (
    <View style={styles.container}>
      {/* 🌐 Language Tabs */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tabRow}>
        {tabs.map((tab) => (
          <View key={tab.id} style={styles.tabItem}>
            <TouchableOpacity
              style={[
                styles.tabButton,
                { backgroundColor: tab.color },
                activeTab === tab.id && styles.activeTabButton,
              ]}
              onPress={() => handleTabPress(tab.id)}
            >
              <Image source={tab.icon} style={styles.tabIcon} resizeMode="contain" />
            </TouchableOpacity>
            <Text style={[styles.tabText, activeTab === tab.id && styles.activeTabText]}>
              {tab.label}
            </Text>
          </View>
        ))}
      </ScrollView>

      {/* 📚 Accordion List */}
      <ScrollView style={styles.tabContent}>
        {currentFaqs.length > 0 ? (
          currentFaqs.map((item, index) => (
            <AccordionItem
              key={item.id}
              question={item.question}
              image={item.image}
              videoId={item.videoId}
              isActive={activeIndex === index}
              onToggle={() => toggleAccordion(index)}
            />
          ))
        ) : (
          <Text style={styles.noDataText}>No FAQs available for this language.</Text>
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingTop: 40,
    backgroundColor: '#fff',
    flex: 1,
  },
  tabRow: {
    flexDirection: 'row',
    paddingHorizontal: 10,
    paddingBottom: 10,
  },
  tabItem: {
    alignItems: 'center',
    marginRight: 16,
  },
  tabButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tabIcon: {
    width: 30,
    height: 30,
  },
  tabText: {
    marginTop: 6,
    color: '#000',
    fontSize: 12,
    fontWeight: '600',
    textAlign: 'center',
  },
  activeTabText: {
    color: '#FFB729',
  },
  tabContent: {
    paddingHorizontal: 20,
    paddingTop: 10,
    flex: 1,
  },
  noDataText: {
    textAlign: 'center',
    color: '#777',
    marginTop: 20,
  },
});

export default HelpCenterTabs;
