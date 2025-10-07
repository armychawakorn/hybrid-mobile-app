import Constants from 'expo-constants';

const extra = Constants?.expoConfig?.extra || {};

export const API_BASE_URL = extra.apiBaseUrl || 'https://cis.kku.ac.th/api/classroom';
export const API_KEY = extra.apiKey || '';

export const REQUIRED_HEADERS = {
  'Content-Type': 'application/json',
};

