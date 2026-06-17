import React from 'react';
import { ClockWeatherWidget } from './widgets/ClockWeatherWidget';
import { loadWidgetSnapshot } from './widgetStorage';

// Called by Android whenever the widget is added/resized, or on its ~30min update tick.
// The app itself (App.js) also pushes fresh renders via requestWidgetUpdate right after
// a successful weather fetch, so the widget updates immediately while the app is open.
export async function widgetTaskHandler(props) {
  switch (props.widgetAction) {
    case 'WIDGET_ADDED':
    case 'WIDGET_UPDATE':
    case 'WIDGET_RESIZED': {
      const snapshot = await loadWidgetSnapshot();
      props.renderWidget(<ClockWeatherWidget snapshot={snapshot} />);
      break;
    }
    case 'WIDGET_DELETED':
    case 'WIDGET_CLICK':
    default:
      break;
  }
}
