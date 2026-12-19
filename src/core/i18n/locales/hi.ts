import { type Translations } from '../i18n';

const hi: Translations = {
  common: {
    retry: 'फिर से कोशिश करें',
    loading: 'लोड हो रहा है…',
    cancel: 'रद्द करें',
    confirm: 'पुष्टि करें',
    done: 'हो गया',
    genericError: 'कुछ गलत हो गया। कृपया फिर से कोशिश करें।',
    offline: 'आप ऑफ़लाइन हैं',
  },
  auth: {
    title: 'वापसी पर स्वागत है',
    subtitle: 'जारी रखने के लिए साइन इन करें',
    emailLabel: 'ईमेल',
    passwordLabel: 'पासवर्ड',
    submit: 'साइन इन',
    invalidEmail: 'मान्य ईमेल पता दर्ज करें',
    shortPassword: 'पासवर्ड कम से कम {{min}} अक्षरों का होना चाहिए',
  },
  home: {
    title: 'होम',
    greeting: 'नमस्ते, {{name}}',
    empty: 'अभी यहाँ कुछ नहीं है',
  },
  settings: {
    title: 'सेटिंग्स',
    appearance: 'दिखावट',
    language: 'भाषा',
    themeSystem: 'सिस्टम',
    themeLight: 'लाइट',
    themeDark: 'डार्क',
    logout: 'लॉग आउट',
    logoutConfirmTitle: 'लॉग आउट करें?',
    logoutConfirmMessage: 'आपको फिर से साइन इन करना होगा।',
    notifications: 'सूचनाएँ',
    components: 'कंपोनेंट गैलरी',
    developer: 'डेवलपर',
    version: 'संस्करण {{version}} ({{env}})',
  },
  tabs: {
    home: 'होम',
    settings: 'सेटिंग्स',
  },
};

export default hi;
