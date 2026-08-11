export const LOW_HEART_RATE_THRESHOLD = 45;
export const DEFAULT_HEART_RATE = 72;

let demoHeartRate = DEFAULT_HEART_RATE;
let timer;
let running = false;

export function getDemoHeartRate() {
  return demoHeartRate;
}

export function isDemoRunning() {
  return running;
}

export function setDemoHeartRate(value) {
  demoHeartRate = clampHeartRate(value);
  return demoHeartRate;
}

export function startDemo(onReading) {
  if (running) return;
  running = true;
  timer = setInterval(() => {
    const drift = Math.round(Math.random() * 4 - 2);
    const next = clampHeartRate(demoHeartRate + drift);
    onReading(setDemoHeartRate(next));
  }, 1000);
}

export function pauseDemo() {
  running = false;
  clearInterval(timer);
}

export function resetDemo() {
  pauseDemo();
  demoHeartRate = DEFAULT_HEART_RATE;
}

export function lowerHeartRate() {
  return setDemoHeartRate(demoHeartRate - 5);
}

export function increaseHeartRate() {
  return setDemoHeartRate(demoHeartRate + 5);
}

export function generateLowHeartRateAlert() {
  return setDemoHeartRate(40);
}

function clampHeartRate(value) {
  const numeric = Number(value);
  if (!Number.isFinite(numeric)) return DEFAULT_HEART_RATE;
  return Math.max(30, Math.min(130, Math.round(numeric)));
}
