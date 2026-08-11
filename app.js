import { playAlarmSound, startVibration, stopAlarmSound, stopVibration, unlockAudio } from "./alarm.js";
import { drawHeartRateChart } from "./charts.js";
import {
  DEFAULT_HEART_RATE,
  generateLowHeartRateAlert,
  getDemoHeartRate,
  increaseHeartRate,
  isDemoRunning,
  lowerHeartRate,
  pauseDemo,
  resetDemo,
  setDemoHeartRate,
  startDemo
} from "./simulation.js";
import {
  addAlert,
  clearAlertHistory,
  defaultSettings,
  loadAlertHistory,
  loadSettings,
  saveSettings,
  updateLatestAlertStatus
} from "./storage.js";

let settings = loadSettings();
let readings = [];
let lowHeartRateCount = 0;
let alarmActive = false;
let alarmCooldown = false;
let alarmStartedAt = null;
let alarmAcknowledged = false;

const LOW_HEART_RATE_THRESHOLD = settings.threshold;

document.addEventListener("DOMContentLoaded", init);
window.addEventListener("resize", renderChart);

function init() {
  loadSettingsIntoForm();
  bindControls();
  updateDemoHeartRate(DEFAULT_HEART_RATE);
  renderHistory();
  renderChart();
}

function bindControls() {
  byId("startDemoBtn").addEventListener("click", () => {
    unlockAudio();
    setDemoStatus("Normal");
    startDemo((heartRate) => updateDemoHeartRate(heartRate));
  });

  byId("pauseDemoBtn").addEventListener("click", () => {
    pauseDemo();
    setDemoStatus("Monitoring Paused");
    setStatus("Monitoring Paused");
  });

  byId("resetDemoBtn").addEventListener("click", () => {
    resetDemo();
    resetAlarmState();
    readings = [];
    updateDemoHeartRate(DEFAULT_HEART_RATE);
    setDemoStatus("Monitoring Paused");
    renderChart();
  });

  byId("lowerHeartRateBtn").addEventListener("click", () => {
    unlockAudio();
    updateDemoHeartRate(lowerHeartRate());
  });
  byId("increaseHeartRateBtn").addEventListener("click", () => {
    unlockAudio();
    updateDemoHeartRate(increaseHeartRate());
  });
  byId("generateLowAlertBtn").addEventListener("click", () => {
    unlockAudio();
    updateDemoHeartRate(generateLowHeartRateAlert());
    if (!isDemoRunning()) {
      setDemoStatus("Checking reading");
      startDemo((heartRate) => updateDemoHeartRate(heartRate));
    }
  });
  byId("stopAlarmBtn").addEventListener("click", () => stopLowHeartRateAlarm("Stopped"));
  byId("acknowledgeAlertBtn").addEventListener("click", acknowledgeAlert);
  byId("clearHistoryBtn").addEventListener("click", () => {
    if (confirm("Clear alert history?")) {
      clearAlertHistory();
      renderHistory();
    }
  });

  byId("settingsForm").addEventListener("submit", (event) => {
    event.preventDefault();
    saveSettingsFromForm();
  });
}

function updateDemoHeartRate(newHeartRate) {
  const demoHeartRate = setDemoHeartRate(newHeartRate);
  const now = new Date();
  readings = [...readings, { heartRate: demoHeartRate, timestamp: now.toISOString() }].slice(-80);

  updateHeartRateDisplay(demoHeartRate, now);

  // Required exact demo condition. Confirmation delay and cooldown are handled inside the branch.
  if (demoHeartRate < 45) {
    lowHeartRateCount++;
    const requiredReadings = settings.confirmationEnabled ? settings.confirmationDelay : 1;
    if (lowHeartRateCount < requiredReadings) {
      setStatus("Checking Reading");
      setDemoStatus("Checking reading");
    }
    if (lowHeartRateCount >= requiredReadings && !alarmActive && !alarmCooldown) {
      startLowHeartRateAlarm();
    }
  } else {
    lowHeartRateCount = 0;
    alarmCooldown = false;
    if (alarmActive) {
      stopLowHeartRateAlarm("Reset");
    } else {
      hideLowHeartRateWarning();
      setStatus("Normal");
      setDemoStatus("Normal");
    }
  }

  renderChart();
}

function startLowHeartRateAlarm() {
  alarmActive = true;
  alarmAcknowledged = false;
  alarmStartedAt = new Date();
  alarmCooldown = true;

  showLowHeartRateWarning();
  if (settings.soundEnabled) {
    const soundStarted = playAlarmSound();
    byId("soundHint").textContent = soundStarted ? "Alarm sound active." : "Click Start Demo to enable alarm sound.";
  }
  if (settings.vibrationEnabled) startVibration();

  addAlert({
    date: alarmStartedAt.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }),
    time: alarmStartedAt.toLocaleTimeString(),
    heartRate: getDemoHeartRate(),
    type: "Low Heart Rate",
    status: "Active"
  });
  renderHistory();
}

function stopLowHeartRateAlarm(status = "Stopped") {
  alarmActive = false;
  stopAlarmSound();
  stopVibration();
  if (getDemoHeartRate() >= settings.threshold) {
    hideLowHeartRateWarning();
    setStatus("Normal");
    setDemoStatus("Normal");
    alarmCooldown = false;
  } else {
    setStatus(status === "Stopped" ? "Alarm Acknowledged" : "Low Heart Rate Warning");
    setDemoStatus("Low heart rate still detected");
  }
  updateLatestAlertStatus(status);
  renderHistory();
}

function acknowledgeAlert() {
  alarmAcknowledged = true;
  if (alarmActive) stopLowHeartRateAlarm("Acknowledged");
  else {
    setStatus("Alarm Acknowledged");
    updateLatestAlertStatus("Acknowledged");
    renderHistory();
  }
}

function showLowHeartRateWarning() {
  byId("lowHeartRateWarning").classList.remove("hidden");
  byId("lowHeartRateWarning").classList.add("active");
  byId("alarmHeartRate").textContent = getDemoHeartRate();
  byId("alarmThreshold").textContent = settings.threshold;
  byId("alarmStartedAt").textContent = alarmStartedAt.toLocaleTimeString();
  byId("connectionText").textContent = "LOW HEART RATE DETECTED";
  byId("connectionIndicator").classList.add("warning");
  byId("heartRateCard").classList.add("warning");
  setStatus("Alarm Active");
  setDemoStatus("Alarm Active");
}

function hideLowHeartRateWarning() {
  byId("lowHeartRateWarning").classList.add("hidden");
  byId("lowHeartRateWarning").classList.remove("active");
  byId("connectionText").textContent = "Simulation Mode";
  byId("connectionIndicator").classList.remove("warning");
  byId("heartRateCard").classList.remove("warning");
}

function resetAlarmState() {
  lowHeartRateCount = 0;
  alarmActive = false;
  alarmCooldown = false;
  alarmStartedAt = null;
  alarmAcknowledged = false;
  stopAlarmSound();
  stopVibration();
  hideLowHeartRateWarning();
}

function updateHeartRateDisplay(heartRate, date = new Date()) {
  byId("heartRateValue").textContent = heartRate;
  byId("demoHeartRate").textContent = heartRate;
  byId("lastUpdated").textContent = date.toLocaleTimeString();
  byId("alarmHeartRate").textContent = heartRate;
  byId("heartRateStatus").textContent = heartRate < settings.threshold ? "Low Heart Rate Detected" : "Normal";
  byId("heartRateCard").classList.toggle("warning", heartRate < settings.threshold);
}

function setStatus(status) {
  const element = byId("deviceStatus");
  element.textContent = status;
  element.classList.toggle("warning", ["Low Heart Rate Warning", "Alarm Active", "Checking Reading"].includes(status));
}

function setDemoStatus(status) {
  byId("demoStatus").textContent = status;
}

function renderChart() {
  drawHeartRateChart(byId("heartRateChart"), readings, settings.threshold);
}

function renderHistory() {
  const history = loadAlertHistory();
  const body = byId("alertHistoryBody");
  body.innerHTML = history.length
    ? history.map((item) => `<tr><td>${item.date}</td><td>${item.time}</td><td>${item.heartRate} BPM</td><td>${item.type}</td><td>${item.status}</td></tr>`).join("")
    : `<tr><td colspan="5">No alerts recorded.</td></tr>`;
}

function loadSettingsIntoForm() {
  byId("thresholdInput").value = settings.threshold;
  byId("soundEnabled").checked = settings.soundEnabled;
  byId("vibrationEnabled").checked = settings.vibrationEnabled;
  byId("confirmationEnabled").checked = settings.confirmationEnabled;
  byId("confirmationDelay").value = settings.confirmationDelay;
  updateThresholdLabels();
}

function saveSettingsFromForm() {
  const threshold = Number(byId("thresholdInput").value);
  const delay = Number(byId("confirmationDelay").value);
  if (!Number.isFinite(threshold) || threshold < 30 || threshold > 80) {
    byId("thresholdError").textContent = "Enter a valid threshold between 30 and 80 BPM.";
    return;
  }
  if (!Number.isFinite(delay) || delay < 1 || delay > 10) {
    byId("thresholdError").textContent = "Enter a valid confirmation delay between 1 and 10 seconds.";
    return;
  }
  byId("thresholdError").textContent = "";
  settings = {
    ...defaultSettings,
    threshold,
    soundEnabled: byId("soundEnabled").checked,
    vibrationEnabled: byId("vibrationEnabled").checked,
    confirmationEnabled: byId("confirmationEnabled").checked,
    confirmationDelay: delay
  };
  saveSettings(settings);
  updateThresholdLabels();
  updateDemoHeartRate(getDemoHeartRate());
}

function updateThresholdLabels() {
  byId("thresholdDisplay").textContent = settings.threshold;
  byId("demoThreshold").textContent = settings.threshold;
  byId("alarmThreshold").textContent = settings.threshold;
}

function byId(id) {
  return document.getElementById(id);
}
