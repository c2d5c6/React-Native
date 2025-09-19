import 'react-native-gesture-handler';
import { registerRootComponent } from 'expo';
import * as Sentry from '@sentry/react-native';

Sentry.init({
  dsn: 'https://your-sentry-dsn',
  enableStallTracking: false, 
  // other options
});

import App from './App';
registerRootComponent(App);