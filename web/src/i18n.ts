import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

const enBase = {
	appName: 'TourShield',
	tagline: 'Travel safer with AI + Blockchain',
	heroDesc: 'Digital ID, AI safety score, geo-fencing alerts, and an authority dashboard — all in one secure app.',
	nav: { features: 'Features', score: 'Safety Score', alerts: 'Alerts', contact: 'Contact' },
	cta: { getStarted: 'Get Started', learnMore: 'Learn More', pressHold: 'Press & Hold' },
	sections: { coreFeatures: 'Core Features', geoMock: 'Geo-fencing Mock', panic: 'Panic Button', recentAlerts: 'Recent Alerts', languageLinks: 'Language & Links' },
	features: {
		id: 'Digital Tourist ID', idDesc: 'Secure onboarding with KYC. Time-limited, chain-registered ID with QR.',
		score: 'AI Safety Score', scoreDesc: 'AI analyzes patterns and zones to compute a safety score.',
		geofence: 'Geo-fencing Alerts', geofenceDesc: 'Enter/exit notifications for restricted or high-risk areas.',
		panic: 'Panic Button', panicDesc: 'One-tap panic shares live location with police & contacts.',
		multi: 'Multilingual', multiDesc: 'Switch languages easily (English/Hindi) for accessibility.',
		auth: 'Authority Dashboard', authDesc: 'Heatmaps, risk overlays, verification, and E-FIR automation.'
	},
	footer: { rights: 'All rights reserved', comingSoon: 'Soon on App Store and Google Play' },
	labels: {
		safety: 'Safety',
		why: 'Why',
		name: 'Name',
		nationality: 'Nationality',
		passport: 'Passport',
		aadhaar: 'Aadhaar',
		expires: 'Expires',
		onchainTx: 'On-chain Tx',
		newsletterPlaceholder: 'Email for updates',
		subscribe: 'Subscribe',
		quickLinks: 'Quick Links',
		home: 'Home',
		about: 'About Us',
		faq: 'FAQ',
		contact: 'Contact Us',
		privacy: 'Privacy Policy',
		terms: 'Terms of Service',
		contactTitle: 'Contact',
		email: 'support@tourshield.app',
		phone: '+91 99999 88888',
		accessibility: 'Accessibility & Trust',
		accessibilityStatement: 'Accessibility Statement',
		encryption: 'End-to-end encryption',
		gdpr: 'GDPR-ready privacy',
		blockchainLogs: 'Verified blockchain logs',
		highContrast: 'High Contrast',
		fontUp: 'A+',
		dataPrivacy: 'Data privacy & security'
	},
	alerts: { panic: 'Panic', entered: 'Entered Zone', exited: 'Exited Zone' },
	scoreLabel: 'Safety',
	why: 'Why',
	highRiskZone: 'High-risk Zone',
	verificationPreview: 'Verification preview — scan Digital ID QR to verify identity'
}

const resources = {
	en: { translation: enBase },
	hi: { translation: {
		...enBase,
		tagline: 'एआई और ब्लॉकचेन के साथ सुरक्षित यात्रा',
		heroDesc: 'डिजिटल आईडी, एआई सुरक्षा स्कोर, जियो-फेंसिंग अलर्ट और प्राधिकरण डैशबोर्ड — सब कुछ एक सुरक्षित ऐप में।',
		nav: { features: 'विशेषताएँ', score: 'सुरक्षा स्कोर', alerts: 'चेतावनियाँ', contact: 'संपर्क' },
		cta: { getStarted: 'शुरू करें', learnMore: 'और जानें', pressHold: 'दबाकर रखें' },
		sections: { coreFeatures: 'मुख्य विशेषताएँ', geoMock: 'जियो-फेंसिंग मॉक', panic: 'पैनिक बटन', recentAlerts: 'हाल की चेतावनियाँ', languageLinks: 'भाषा और लिंक' },
		features: {
			id: 'डिजिटल टूरिस्ट आईडी', idDesc: 'केवाईसी से सुरक्षित ऑनबोर्डिंग। समय-सीमित चेन-पंजीकृत आईडी और क्यूआर।',
			score: 'एआई सुरक्षा स्कोर', scoreDesc: 'एआई पैटर्न और जोन का विश्लेषण कर स्कोर देता है।',
			geofence: 'जियो-फेंसिंग अलर्ट', geofenceDesc: 'प्रतिबंधित/उच्च-जोखिम क्षेत्रों में प्रवेश/निकास पर सूचनाएँ।',
			panic: 'पैनिक बटन', panicDesc: 'एक टैप में पुलिस और संपर्कों को लाइव लोकेशन साझा करें।',
			multi: 'बहुभाषी', multiDesc: 'आसानी से भाषा बदलें (अंग्रेज़ी/हिन्दी) बेहतर पहुँच हेतु।',
			auth: 'प्राधिकरण डैशबोर्ड', authDesc: 'हीटमैप, जोखिम ओवरले, सत्यापन और ई-एफआईआर।'
		},
		footer: { rights: 'सर्वाधिकार सुरक्षित', comingSoon: 'जल्द ही ऐप स्टोर और गूगल प्ले पर' },
		labels: {
			...enBase.labels,
			name: 'नाम', nationality: 'राष्ट्रीयता', passport: 'पासपोर्ट', aadhaar: 'आधार', expires: 'समाप्ति', onchainTx: 'ऑन-चैन Tx',
			quickLinks: 'त्वरित लिंक', home: 'होम', about: 'हमारे बारे में', faq: 'प्रश्नोत्तर', contact: 'संपर्क', privacy: 'गोपनीयता नीति', terms: 'सेवा की शर्तें',
			contactTitle: 'संपर्क', encryption: 'एंड-टू-एंड एन्क्रिप्शन', gdpr: 'GDPR-तैयार गोपनीयता', blockchainLogs: 'सत्यापित ब्लॉकचेन लॉग', highContrast: 'हाई कॉन्ट्रास्ट'
		},
		alerts: { panic: 'पैनिक', entered: 'क्षेत्र में प्रवेश', exited: 'क्षेत्र से निकास' },
		scoreLabel: 'सुरक्षा',
		why: 'क्यों',
		highRiskZone: 'उच्च-जोखिम क्षेत्र',
		verificationPreview: 'सत्यापन पूर्वावलोकन — पहचान सत्यापित करने हेतु क्यूआर स्कैन करें'
	} },
	bn: { translation: { ...enBase, tagline: 'এআই এবং ব্লকচেইনের সাথে নিরাপদ ভ্রমণ' } },
	ta: { translation: { ...enBase, tagline: 'ஏஐ மற்றும் பிளாக்செயின் உடன் பாதுகாப்பான பயணம்' } },
	te: { translation: { ...enBase, tagline: 'ఏఐ మరియు బ్లాక్‌చైన్‌తో సురక్షిత ప్రయాణం' } },
	mr: { translation: { ...enBase, tagline: 'एआय आणि ब्लॉकचेनसह सुरक्षित प्रवास' } },
	gu: { translation: { ...enBase, tagline: 'એઆઈ અને બ્લોકચેઇન સાથે સલામત પ્રવાસ' } },
	kn: { translation: { ...enBase, tagline: 'ಎಐ ಮತ್ತು ಬ್ಲಾಕ್‌ಚೈನ್ ಜೊತೆ ಸುರಕ್ಷಿತ ಪ್ರಯಾಣ' } },
	ml: { translation: { ...enBase, tagline: 'എഐയും ബ്ലോക്‌ചെയിനും കൂടെ സുരക്ഷിത യാത്ര' } },
	pa: { translation: { ...enBase, tagline: 'ਏਆਈ ਅਤੇ ਬਲਾਕਚੇਨ ਨਾਲ ਸੁਰੱਖਿਅਤ ਯਾਤਰਾ' } },
	or: { translation: { ...enBase, tagline: 'ଏଆଇ ଏବଂ ବ୍ଲକଚେନ ସହିତ ନିରାପଦ ଯାତ୍ରା' } },
	ur: { translation: { ...enBase, tagline: 'AI اور بلاک چین کے ساتھ محفوظ سفر' } },
	as: { translation: { ...enBase, tagline: 'এ আই আৰু ব্লকচেইনৰে সুৰক্ষিত ভ্ৰমণ' } },
}

i18n.use(initReactI18next).init({ resources, lng: 'en', fallbackLng: 'en', interpolation: { escapeValue: false } })

export default i18n
