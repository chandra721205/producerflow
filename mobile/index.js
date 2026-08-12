/**
 * ProducerFlow Mobile — React Native entry point.
 *
 * Standard RN 0.76.7 AppRegistry registration. No app.json exists in this
 * project, so the app name is sourced from the existing mobile/package.json
 * ("name": "producerflow-mobile") rather than inventing a new file/value.
 * Registers the existing mobile/src/App.tsx unchanged.
 *
 * @format
 */
import { AppRegistry } from 'react-native';
import App from './src/App';
import { name as appName } from './package.json';

AppRegistry.registerComponent(appName, () => App);
