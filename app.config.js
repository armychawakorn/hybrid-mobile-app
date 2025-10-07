// Dynamic Expo config to load environment variables into expo.extra
// Usage: copy .env.example to .env and fill values, then run `expo start`

require('dotenv').config();

const appJson = require('./app.json');

module.exports = ({ config }) => {
  const base = appJson?.expo || {};
  return {
    ...config,
    ...base,
    extra: {
      ...(base.extra || {}),
      apiBaseUrl: process.env.API_BASE_URL || base?.extra?.apiBaseUrl || 'https://cis.kku.ac.th/api/classroom',
      apiKey: process.env.API_KEY || base?.extra?.apiKey || '',
    },
  };
};

