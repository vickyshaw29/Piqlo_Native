import { getApp, initializeApp } from '@react-native-firebase/app';
import { getAuth } from '@react-native-firebase/auth';

export const ensureFirebaseInitialized = (): void => {
  try {
    getApp();
  } catch {
    initializeApp({
      apiKey: '',
      appId: '',
      messagingSenderId: '',
      projectId: '',
      storageBucket: '',
    });
  }
};

export const firebaseAuth = () => getAuth(getApp());
