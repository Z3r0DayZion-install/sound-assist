import { registerRootComponent } from 'expo';
import { registerWidgetTaskHandler } from 'react-native-android-widget';

import App from './App';
import { widgetTaskHandler } from './widget-task-handler';

// registerRootComponent calls AppRegistry.registerComponent('main', () => App) and sets
// up the environment correctly whether running in Expo Go or a native build.
registerRootComponent(App);

// Lets Android wake this JS bundle to render the home-screen widget (add/resize/30-min tick).
registerWidgetTaskHandler(widgetTaskHandler);
