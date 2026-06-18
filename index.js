import { registerRootComponent } from 'expo';
import { registerWidgetTaskHandler } from 'react-native-android-widget';
import React from 'react';

import App from './App';
import ErrorBoundary from './ErrorBoundary';
import { widgetTaskHandler } from './widget-task-handler';

function Root() {
  return (
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  );
}

// registerRootComponent calls AppRegistry.registerComponent('main', () => App) and sets
// up the environment correctly whether running in Expo Go or a native build.
registerRootComponent(Root);

// Lets Android wake this JS bundle to render the home-screen widget (add/resize/30-min tick).
registerWidgetTaskHandler(widgetTaskHandler);
