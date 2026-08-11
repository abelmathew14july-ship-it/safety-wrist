# Safety on Your Wrist

Smartwatch-Based Sleep and Drowsiness Detection is a vanilla HTML, CSS, and JavaScript prototype for an undergraduate engineering project. It demonstrates two related modes: nighttime estimated sleep monitoring and daytime or driving-oriented possible drowsiness detection.

## Features

- Responsive home, dashboard, sleep monitor, drowsiness monitor, and project information pages.
- Simulation mode that updates heart rate, movement, inactivity, optional SpO2, sleep stage, and alert level every second.
- Web Bluetooth module with editable UUID configuration for a smartwatch or ESP32-style prototype.
- Rule-based drowsiness detector using rolling movement and heart-rate windows.
- Estimated sleep report with sleep efficiency, wake periods, stage timeline, and quality score.
- Canvas charts for heart rate, movement, drowsiness, alert events, and sleep stages.
- Browser notifications, Web Audio alarm, Vibration API support, alert acknowledgement, and alert history.
- localStorage for user settings, readings, sleep reports, alert history, and selected mode.
- JSON and CSV export buttons.
- Light mode, dark mode, keyboard focus styles, ARIA live alerts, and accessible status text.

## Technologies Used

- HTML5
- CSS3
- Vanilla JavaScript ES modules
- Canvas API
- Web Bluetooth API where supported
- Web Audio API
- Browser Notifications API
- Vibration API where supported
- localStorage

No React, Angular, Vue, Bootstrap, Tailwind, backend, or build tool is required.

## System Workflow

1. The user connects a compatible Bluetooth device or starts Simulation Mode.
2. Sensor readings are validated and added to a rolling local window.
3. The drowsiness detector calculates average movement, inactivity duration, heart-rate deviation from baseline, and heart-rate variability estimate.
4. The app classifies the current state as Alert, Slightly Fatigued, Drowsy, or Critical.
5. Dashboard cards, charts, recommendations, and alerts update in real time.
6. Sleep mode estimates sleep-stage labels and generates a local report.
7. Demo data stays in the browser and can be exported or cleared.

## Hardware Requirements

Simulation mode requires no hardware. For a hardware demo, use one of these:

- A compatible Bluetooth smartwatch that exposes usable sensor services.
- A Bluetooth-enabled microcontroller prototype such as ESP32.
- Optional heart-rate, movement, battery, buzzer, and SpO2 sensors.

Consumer smartwatch Bluetooth services are not universal, so real device integration requires calibration and UUID configuration.

## Software Requirements

- A modern browser.
- Chrome or Edge is recommended for Web Bluetooth.
- A local static file server.

## Installation Steps

1. Download or open this folder.
2. Keep the folder structure unchanged.
3. Start a local server from the `sleep-detection-system` directory.

## How to Run Using a Local Server

From the project directory:

```bash
python -m http.server 8000
```

Open:

```text
http://localhost:8000
```

You can also use any simple static server, such as the VS Code Live Server extension.

## How to Use Simulation Mode

1. Open `dashboard.html`.
2. Select a scenario: normal, mild fatigue, driver drowsiness, sleep session, sensor noise, or Bluetooth disconnection.
3. Press Start Simulation.
4. Use Increase Drowsiness or Decrease Drowsiness to change the risk level.
5. Watch the dashboard update every second.

Simulation Mode - Data is generated for demonstration purposes.

## How to Configure Bluetooth UUIDs

Open `js/bluetooth.js` and replace the placeholder values:

```javascript
export const bluetoothConfig = {
  serviceUUID: "REPLACE_WITH_DEVICE_SERVICE_UUID",
  heartRateCharacteristicUUID: "REPLACE_WITH_HEART_RATE_CHARACTERISTIC_UUID",
  accelerometerCharacteristicUUID: "REPLACE_WITH_ACCELEROMETER_CHARACTERISTIC_UUID",
  batteryCharacteristicUUID: "REPLACE_WITH_BATTERY_CHARACTERISTIC_UUID"
};
```

Do not assume a universal smartwatch service UUID. Configure these values for the selected smartwatch, BLE module, or ESP32 firmware.

## Data Format

```javascript
{
  timestamp: "2026-08-11T18:30:00.000Z",
  heartRate: 72,
  movementIntensity: 0.24,
  inactivitySeconds: 18,
  spo2: 98,
  connectionState: "simulation"
}
```

## Detection Algorithm

The prototype uses a transparent rule-based algorithm. It calculates:

- Average movement intensity
- Movement variance
- Inactivity duration
- Average heart rate
- Heart-rate variation
- Consecutive abnormal windows

Initial classification:

```text
0-29   = Alert
30-49  = Slightly Fatigued
50-69  = Drowsy
70-100 = Critical Risk
```

These thresholds are prototype values and must be calibrated and validated using real test data.

## Limitations

This system is not a certified medical or automotive safety device. It cannot diagnose sleep disorders, reliably identify every sleep stage, guarantee accident prevention, replace polysomnography, or replace professional medical evaluation.

## Privacy Statement

This prototype stores demo health and session data only in browser localStorage. It does not upload data to a server. Use the Clear Local Data button to remove stored data.

## Safety Disclaimer

This prototype provides sensor-based estimates for educational and awareness purposes only. It is not a medical device and must not be used as the sole safety system while driving or operating machinery. If drowsiness is detected, the user should stop the vehicle or activity safely and rest.

## Future Improvements

- Real wearable and ESP32 calibration.
- Better sensor-fusion models.
- User-specific baseline learning.
- Offline PWA packaging.
- Optional configured emergency contact workflow.
- Larger validation dataset and accessibility testing.

## File Guide

- `index.html`: Home page, hero, disclaimer, feature cards, and primary actions.
- `dashboard.html`: Main live dashboard, connection panel, simulation panel, charts, settings, and exports.
- `sleep-monitor.html`: Nighttime estimated sleep session page and sleep report.
- `drowsiness-monitor.html`: Driver or safety-sensitive monitoring page with alert history.
- `project-info.html`: Documentation, market overview, costs, pricing models, ethics, and test plan.
- `css/style.css`: Shared theme, layout, controls, cards, header, and home-page styles.
- `css/dashboard.css`: Dashboard cards, alert banners, risk meter, charts, and tables.
- `css/responsive.css`: Tablet and mobile layout rules.
- `js/app.js`: Page controller that connects modules, handles UI events, updates state, and renders pages.
- `js/bluetooth.js`: Web Bluetooth connection module and editable UUID configuration.
- `js/simulation.js`: One-second simulated sensor data generator and scenario controls.
- `js/sensorProcessor.js`: Validation, smoothing, moving averages, inactivity, and rolling-window utilities.
- `js/drowsinessDetector.js`: Modular rule-based fatigue score and classification logic.
- `js/sleepAnalyzer.js`: Estimated sleep-stage labels and sleep report generation.
- `js/charts.js`: Vanilla Canvas line charts and sleep-stage visualization.
- `js/storage.js`: localStorage settings, sessions, alerts, reports, and exports.
- `js/notifications.js`: Notification permission, browser alerts, Web Audio alarm, and vibration support.
