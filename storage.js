const HISTORY_KEY = "sowLowHeartRateAlerts";
const SETTINGS_KEY = "sowLowHeartRateSettings";

export const defaultSettings = {
  threshold: 45,
  soundEnabled: true,
  vibrationEnabled: true,
  confirmationEnabled: true,
  confirmationDelay: 3
};

export function loadSettings() {
  try {
    return { ...defaultSettings, ...JSON.parse(localStorage.getItem(SETTINGS_KEY) || "{}") };
  } catch {
    return { ...defaultSettings };
  }
}

export function saveSettings(settings) {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
}

export function loadAlertHistory() {
  try {
    return JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
  } catch {
    return [];
  }
}

export function saveAlertHistory(history) {
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
}

export function addAlert(alert) {
  const history = [alert, ...loadAlertHistory()].slice(0, 100);
  saveAlertHistory(history);
  return history;
}

export function updateLatestAlertStatus(status) {
  const history = loadAlertHistory();
  if (history[0]) {
    history[0].status = status;
    saveAlertHistory(history);
  }
  return history;
}

export function clearAlertHistory() {
  localStorage.removeItem(HISTORY_KEY);
}
