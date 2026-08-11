Safety on Your Wrist
A minimalist smartwatch-based heart-rate monitoring prototype that detects when the demo heart rate falls below 45 BPM and activates an alarm.

This project is designed for educational and demonstration purposes. It can operate in Simulation Mode without a physical smartwatch and can later be extended to support Bluetooth-enabled wearable devices.

Features
Minimalist and responsive user interface.

Real-time demo heart-rate display.

Low-heart-rate threshold set to 45 BPM.

Automatic alarm when the heart rate remains below 45 BPM.

Three-reading confirmation system to reduce false alarms.

Repeating alarm sound using the Web Audio API.

Visual low-heart-rate warning.

Optional browser vibration support.

Start, pause, reset, and simulation controls.

Button to generate a low-heart-rate alert immediately.

Heart-rate graph with a 45 BPM threshold line.

Alert history with date, time, BPM, and alert status.

LocalStorage support for saving alert records.

Configurable heart-rate threshold.

Light, clean, and mobile-friendly design.

Works without a smartwatch through Demo Mode.

Important Disclaimer
This project is an educational demonstration using simulated heart-rate data. It is not a medical device and must not be used for diagnosis, emergency decisions, driving safety, or treatment.

A heart-rate reading below 45 BPM may have different meanings depending on the person, activity, sleep state, sensor accuracy, medication, and symptoms. Seek professional medical advice for concerning or repeated readings.

Project Workflow
The website follows this process:

text
Start Demo
    ↓
Generate heart-rate data
    ↓
Display current BPM
    ↓
Compare BPM with 45 BPM threshold
    ↓
Confirm three consecutive low readings
    ↓
Activate alarm
    ↓
Display warning and save alert
    ↓
Stop alarm when acknowledged or BPM returns to 45 BPM or above
Alarm Logic
The default low-heart-rate threshold is:

text
45 BPM
The alarm is triggered when:

text
Heart rate < 45 BPM
To reduce false alarms, the system requires the heart rate to remain below 45 BPM for three consecutive readings.

Example:

javascript
if (heartRate < 45) {
    lowHeartRateCount++;

    if (lowHeartRateCount >= 3 && !alarmActive) {
        startLowHeartRateAlarm();
    }
} else {
    lowHeartRateCount = 0;
    stopLowHeartRateAlarm();
}
The alarm does not restart continuously while the heart rate remains below the threshold. It can restart only after the reading returns to 45 BPM or above and later falls below the threshold again.

Alert States
State	Description
Normal	Heart rate is 45 BPM or above.
Checking Reading	The system is confirming a low reading.
Low Heart Rate Warning	The heart rate has fallen below the threshold.
Alarm Active	The alarm sound and warning display are active.
Alarm Acknowledged	The user has acknowledged the alert.
Monitoring Paused	Demo monitoring is temporarily stopped.
Device Disconnected	No wearable or simulated data is available.
User Interface
The minimalist interface contains:

Header
Project name.

Short description.

Connection status.

Simulation Mode badge.

Heart-rate card
Displays:

Current heart rate.

BPM unit.

Low-heart-rate threshold.

Current system status.

Last updated time.

Demo controls
Start Demo.

Pause Demo.

Reset Demo.

Lower Heart Rate.

Increase Heart Rate.

Generate Low Heart Rate Alert.

Alarm warning
When the heart rate is below 45 BPM, the interface displays:

text
LOW HEART RATE DETECTED
Current reading: 40 BPM
Threshold: below 45 BPM
The warning card changes to red and provides:

Stop Alarm button.

Acknowledge Alert button.

Alarm start time.

Current BPM value.

Heart-rate chart
The chart displays:

Heart rate over time.

Time on the horizontal axis.

BPM on the vertical axis.

A horizontal threshold line at 45 BPM.

Red data points for readings below the threshold.

Alert history
Each alert contains:

Date.

Time.

Heart-rate value.

Alert type.

Alert status.

Example:

text
11 Aug 2026 | 7:30:15 PM | 40 BPM | Low Heart Rate | Acknowledged
Technologies Used
HTML5 for page structure.

CSS3 for styling and responsive layout.

Vanilla JavaScript for application logic.

Web Audio API for the alarm sound.

Vibration API for supported devices.

LocalStorage for saving alert history and settings.

Canvas or a lightweight chart library for heart-rate visualization.

Web Bluetooth API for future smartwatch connectivity.

Project Structure
text
safety-on-your-wrist/
│
├── index.html
├── style.css
│
├── js/
│   ├── app.js
│   ├── alarm.js
│   ├── simulation.js
│   ├── charts.js
│   └── storage.js
│
└── README.md
File Description
index.html
Contains the main website structure, including:

Header.

Heart-rate card.

Status card.

Demo controls.

Alert banner.

Chart container.

Alert history table.

Settings section.

style.css
Controls:

Minimalist layout.

Typography.

Colors.

Responsive behavior.

Alert states.

Buttons.

Cards.

Mobile layout.

app.js
Controls the main application logic:

Initializes the website.

Updates the interface.

Connects modules.

Handles button events.

Manages monitoring states.

alarm.js
Manages:

Alarm sound.

Alarm start and stop.

Warning display.

Optional vibration.

Alarm state.

simulation.js
Generates demo heart-rate data and manages:

Start Demo.

Pause Demo.

Reset Demo.

Increase heart rate.

Lower heart rate.

Low-heart-rate test scenario.

charts.js
Creates and updates:

Heart-rate chart.

Threshold line.

Historical data display.

storage.js
Manages LocalStorage data, including:

Alert history.

User settings.

Heart-rate threshold.

Alarm preferences.

Installation
Option 1: Open directly
For basic Simulation Mode:

Download or clone the project.

Open index.html in a web browser.

Click Start Demo.

Some browser features, such as audio and Bluetooth, may work more reliably when the project is served through a local development server.

Option 2: Use a local server
Using Python:

bash
python -m http.server 5500
Then open:

text
http://localhost:5500
Using Node.js:

bash
npx serve .
Then open the local address shown in the terminal.

How to Use
Open the website.

Click Start Demo.

Observe the simulated heart-rate value.

Click Generate Low Heart Rate Alert.

The demo heart rate will change to approximately 40 BPM.

After the confirmation period, the alarm will start.

Review the warning message and alert history.

Click Stop Alarm to stop the sound.

Click Reset Demo to restore the normal state.

Use the settings panel to change the alarm threshold or alert preferences.

Testing the Alarm
The easiest way to test the alarm is:

Start the website.

Click Start Demo.

Click Generate Low Heart Rate Alert.

Confirm that the heart rate falls below 45 BPM.

Wait for three consecutive low readings.

Verify that:

The warning banner appears.

The alarm sound starts.

The heart-rate card turns red.

The alert is added to the history table.

Click Stop Alarm.

Increase the heart rate to 45 BPM or above.

Confirm that the warning state is reset.

Example Sensor Data
The demo system may use data in the following format:

javascript
{
    timestamp: "2026-08-11T19:30:15.000Z",
    heartRate: 40,
    source: "simulation",
    status: "low-heart-rate"
}
Possible data sources include:

Simulation Mode.

Bluetooth smartwatch.

ESP32 or similar microcontroller.

Compatible heart-rate sensor.

Browser Permissions
The browser may request permission for:

Audio playback.

Notifications.

Vibration.

Bluetooth access.

The user must interact with the page before the browser permits audio playback. If the alarm sound does not play, click Start Demo first and try again.

Future Improvements
Possible future developments include:

Bluetooth smartwatch integration.

ESP32 sensor support.

Real-time heart-rate streaming.

Mobile application integration.

Cloud-based health reports.

User profiles and personalized thresholds.

Heart-rate variability analysis.

Sleep monitoring mode.

Drowsiness detection mode.

Emergency contact notifications.

Exportable PDF reports.

Machine-learning-based analysis.

Improved sensor validation.

Offline Progressive Web App support.

Limitations
The current version uses simulated heart-rate data.

Demo values do not represent actual medical measurements.

The alarm threshold is a project setting and not a universal medical limit.

A low heart-rate reading may be caused by sensor error.

The system does not diagnose heart conditions.

The system does not replace professional medical monitoring.

Browser support for Bluetooth, audio, notifications, and vibration may vary.

The prototype has not been clinically validated.

Privacy
This prototype stores data locally in the browser using LocalStorage.

The application does not upload data to a server by default. Users should clear browser storage before using the application on a shared computer.

The project should not collect personal health information unless proper security, consent, authentication, and data-protection measures are implemented.

License
This project is intended for educational and prototype development purposes.

You may modify and extend the source code for academic projects, demonstrations, and research prototypes. Add a suitable open-source license here if the project is later published publicly.
