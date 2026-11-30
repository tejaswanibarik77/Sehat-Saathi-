import { LanguageCode } from '../types/health';

export interface VoiceFlowLabels {
  stateIdle: string;
  stateListening: string;
  stateProcessing: string;
  stateSpeaking: string;
  tapMicPrompt: string;
  tapMicInterrupt: string;
  whichLanguagePrompt: string;
  confirmLanguageQuestion: (langName: string) => string;
  languageChangedSuccess: string;
  homeHowCanIHelp: string;
  yesBtn: string;
  chooseAnotherBtn: string;
}

export const VOICE_FLOW_LABELS: Record<LanguageCode, VoiceFlowLabels> = {
  en: {
    stateIdle: 'Ready to Speak',
    stateListening: 'Listening',
    stateProcessing: 'Processing',
    stateSpeaking: 'Speaking',
    tapMicPrompt: 'Tap the microphone and speak',
    tapMicInterrupt: 'Tap microphone to interrupt',
    whichLanguagePrompt: 'Which language would you like to speak in?',
    confirmLanguageQuestion: (langName) => `Do you want to continue in ${langName}?`,
    languageChangedSuccess: 'Language changed successfully.',
    homeHowCanIHelp: 'How can I help you?',
    yesBtn: 'Yes, Continue',
    chooseAnotherBtn: 'Choose Another Language',
  },
  hi: {
    stateIdle: 'बोलने के लिए तैयार',
    stateListening: 'सुन रहे हैं',
    stateProcessing: 'समझ रहे हैं',
    stateSpeaking: 'बोल रहे हैं',
    tapMicPrompt: 'माइक्रोफ़ोन दबाएँ और बोलें',
    tapMicInterrupt: 'रोकने के लिए माइक्रोफ़ोन दबाएँ',
    whichLanguagePrompt: 'आप किस भाषा में बात करना चाहेंगे?',
    confirmLanguageQuestion: (langName) => `क्या आप ${langName} में जारी रखना चाहते हैं?`,
    languageChangedSuccess: 'भाषा सफलतापूर्वक बदल दी गई है।',
    homeHowCanIHelp: 'मैं आपकी कैसे मदद कर सकता हूँ?',
    yesBtn: 'हाँ, आगे बढ़ें',
    chooseAnotherBtn: 'दूसरी भाषा चुनें',
  },
  bn: {
    stateIdle: 'কথা বলতে প্রস্তুত',
    stateListening: 'শুনছি',
    stateProcessing: 'প্রসেস হচ্ছে',
    stateSpeaking: 'কথা বলছি',
    tapMicPrompt: 'মাইক্রোফোন চাপুন এবং কথা বলুন',
    tapMicInterrupt: 'থামাতে মাইক্রোফোন চাপুন',
    whichLanguagePrompt: 'আপনি কোন ভাষায় কথা বলতে চান?',
    confirmLanguageQuestion: (langName) => `আপনি কি ${langName} ভাষায় চালিয়ে যেতে চান?`,
    languageChangedSuccess: 'ভাষা সফলভাবে পরিবর্তন করা হয়েছে।',
    homeHowCanIHelp: 'আমি আপনাকে কীভাবে সাহায্য করতে পারি?',
    yesBtn: 'হ্যাঁ, এগিয়ে যান',
    chooseAnotherBtn: 'অন্য ভাষা বেছে নিন',
  },
  or: {
    stateIdle: 'କହିବା ପାଇଁ ପ୍ରସ୍ତୁତ',
    stateListening: 'ଶୁଣୁଛି',
    stateProcessing: 'ବୁଝୁଛି',
    stateSpeaking: 'କହୁଛି',
    tapMicPrompt: 'ମାଇକ୍ରୋଫୋନ୍ ଦବାନ୍ତୁ ଏବଂ କୁହନ୍ତୁ',
    tapMicInterrupt: 'ଅଟକାଇବା ପାଇଁ ମାଇକ୍ରୋଫୋନ୍ ଦବାନ୍ତୁ',
    whichLanguagePrompt: 'ଆପଣ କେଉଁ ଭାଷାରେ କଥା ହେବାକୁ ଚାହାଁନ୍ତି?',
    confirmLanguageQuestion: (langName) => `ଆପଣ ${langName} ରେ ଜାରି ରଖିବାକୁ ଚାହାଁନ୍ତି କି?`,
    languageChangedSuccess: 'ଭାଷା ସଫଳତାର ସହିତ ପରିବର୍ତ୍ତନ ହୋଇଛି।',
    homeHowCanIHelp: 'ମୁଁ ଆପଣଙ୍କୁ କିପରି ସାହାଯ୍ୟ କରିପାରିବି?',
    yesBtn: 'ହଁ, ଆଗକୁ ବଢ଼ନ୍ତୁ',
    chooseAnotherBtn: 'ଅନ୍ୟ ଭାଷା ବାଛନ୍ତୁ',
  },
  ta: {
    stateIdle: 'பேசத் தயார்',
    stateListening: 'கேட்கிறது',
    stateProcessing: 'செயலாக்குகிறது',
    stateSpeaking: 'பேசுகிறது',
    tapMicPrompt: 'மைக்ரோஃபோனை அழுத்திப் பேசுங்கள்',
    tapMicInterrupt: 'நிறுத்த மைக்ரோஃபோனை அழுத்தவும்',
    whichLanguagePrompt: 'நீங்கள் எந்த மொழியில் பேச விரும்புகிறீர்கள்?',
    confirmLanguageQuestion: (langName) => `நீங்கள் ${langName} மொழியில் தொடர விரும்புகிறீர்களா?`,
    languageChangedSuccess: 'மொழி வெற்றிகரமாக மாற்றப்பட்டது.',
    homeHowCanIHelp: 'நான் உங்களுக்கு எப்படி உதவ முடியும்?',
    yesBtn: 'ஆம், தொடரவும்',
    chooseAnotherBtn: 'வேறு மொழியைத் தேர்ந்தெடுக்கவும்',
  },
  te: {
    stateIdle: 'మాట్లాడటానికి సిద్ధంగా ఉంది',
    stateListening: 'వింటోంది',
    stateProcessing: 'ప్రాసెస్ చేస్తోంది',
    stateSpeaking: 'మాట్లాడుతోంది',
    tapMicPrompt: 'మైక్రోఫోన్ నొక్కి మాట్లాడండి',
    tapMicInterrupt: 'ఆపడానికి మైక్రోఫోన్ నొక్కండి',
    whichLanguagePrompt: 'మీరు ఏ భాషలో మాట్లాడాలనుకుంటున్నారు?',
    confirmLanguageQuestion: (langName) => `మీరు ${langName} లో కొనసాగాలనుకుంటున్నారా?`,
    languageChangedSuccess: 'భాష విజయవంతంగా మార్చబడింది.',
    homeHowCanIHelp: 'నేను మీకు ఎలా సహాయం చేయగలను?',
    yesBtn: 'అవును, కొనసాగండి',
    chooseAnotherBtn: 'మరో భాషను ఎంచుకోండి',
  },
  mr: {
    stateIdle: 'बोलण्यासाठी तयार',
    stateListening: 'ऐकत आहे',
    stateProcessing: 'प्रक्रिया सुरू आहे',
    stateSpeaking: 'बोलत आहे',
    tapMicPrompt: 'मायक्रोफोन दाबा आणि बोला',
    tapMicInterrupt: 'थांबवण्यासाठी मायक्रोफोन दाबा',
    whichLanguagePrompt: 'तुम्हाला कोणत्या भाषेत बोलायचे आहे?',
    confirmLanguageQuestion: (langName) => `तुम्हाला ${langName} मध्ये पुढे जायचे आहे का?`,
    languageChangedSuccess: 'भाषा यशस्वीरित्या बदलली आहे.',
    homeHowCanIHelp: 'मी तुम्हाला कशी मदत करू शकतो?',
    yesBtn: 'होय, पुढे जा',
    chooseAnotherBtn: 'दुसरी भाषा निवडा',
  },
};
