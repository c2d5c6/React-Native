import 'react-native-gesture-handler';
import { registerRootComponent } from 'expo';
import * as Sentry from '@sentry/react-native';
import App from './App';

Sentry.init({
    dsn: 'https://your-sentry-dsn',  // замени на свой DSN
    enableStallTracking: false,      // чтобы исключить лаги из-за stall tracking
});

registerRootComponent(App);