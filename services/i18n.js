import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import AsyncStorage from '@react-native-async-storage/async-storage';

const resources = {
    en: {
        translation: {
            tabs: {
                all: "All",
                our_designs: "Our Designs",
                deals: "Today's Deals",
                new: "New Arrivals",
                best: "Best Sellers",
                free: "Free Designs",
                custom: "Custom Design"
            },
            custom_design: {
                title: "Get Your Custom Design",
                new_request: "New Custom Request",
                new_request_desc: "Want something unique? Submit your requirements and our experts will create a custom design just for you.",
                check_requests: "Check Previous Requests",
                check_requests_desc: "Already have a custom request? View the status, download files, or discuss modifications with our team."
            },
            common: {
                show_more: "Show More"
            }
        }
    },
    te: {
        translation: {
            tabs: {
                all: "అన్నీ",
                our_designs: "మా డిజైన్లు",
                deals: "నేటి డీల్స్",
                new: "కొత్తగా వచ్చినవి",
                best: "అత్యధికంగా అమ్ముడైనవి",
                free: "ఉచిత డిజైన్లు",
                custom: "కస్టమ్ డిజైన్"
            },
            custom_design: {
                title: "మీ కస్టమ్ డిజైన్ పొందండి",
                new_request: "కొత్త కస్టమ్ అభ్యర్థన",
                new_request_desc: "ప్రత్యేకంగా ఏదైనా కావాలా? మీ అవసరాలను సమర్పించండి మరియు మా నిపుణులు మీ కోసం ప్రత్యేకమైన డిజైన్‌ను రూపొందిస్తారు.",
                check_requests: "మునుపటి అభ్యర్థనలను తనిఖీ చేయండి",
                check_requests_desc: "ఇప్పటికే కస్టమ్ అభ్యర్థన ఉందా? స్థితిని తనిఖీ చేయండి, ఫైల్‌లను డౌన్‌లోడ్ చేయండి లేదా మా బృందంతో చర్చించండి."
            },
            common: {
                show_more: "మరిన్ని చూడండి"
            }
        }
    },
    hi: {
        translation: {
            tabs: {
                all: "सभी",
                our_designs: "हमारे डिजाइन",
                deals: "आज के सौदे",
                new: "नया आगमन",
                best: "सबसे अच्छा बिकने वाला",
                free: "मुफ्त डिजाइन",
                custom: "कस्टम डिजाइन"
            },
            custom_design: {
                title: "अपना कस्टम डिज़ाइन प्राप्त करें",
                new_request: "नया कस्टम अनुरोध",
                new_request_desc: "कुछ अनोखा चाहते हैं? अपनी आवश्यकताएं जमा करें और हमारे विशेषज्ञ आपके लिए एक कस्टम डिज़ाइन बनाएंगे।",
                check_requests: "पिछले अनुरोधों की जांच करें",
                check_requests_desc: "पहले से ही एक कस्टम अनुरोध है? स्थिति देखें, फ़ाइलें डाउनलोड करें, या हमारी टीम के साथ चर्चा करें।"
            },
            common: {
                show_more: "और दिखाएं"
            }
        }
    }
};

const languageDetector = {
    type: 'languageDetector',
    async: true,
    detect: async (callback) => {
        const savedLanguage = await AsyncStorage.getItem('user_language');
        if (savedLanguage) {
            callback(savedLanguage);
        } else {
            callback('en');
        }
    },
    init: () => { },
    cacheUserLanguage: async (lng) => {
        await AsyncStorage.setItem('user_language', lng);
    },
};

i18n
    .use(languageDetector)
    .use(initReactI18next)
    .init({
        resources,
        fallbackLng: 'en',
        interpolation: {
            escapeValue: false,
        },
        react: {
            useSuspense: false,
        },
    });

export default i18n;
