// App.web.js or in your main component
import { Platform } from 'react-native';

// Add web-specific styles
const webStyles = Platform.OS === 'web' ? {
  html: {
    fontSize: '16px', // Control base font size
    overflow: 'auto', // Enable scrolling
  },
  body: {
    margin: 0,
    padding: 0,
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    overflow: 'auto', // Enable scrolling
  }
} : {};