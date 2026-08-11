export function drawHeartRateChart(canvas, readings, threshold) {
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const ratio = window.devicePixelRatio || 1;
  const width = canvas.clientWidth || 900;
  const height = canvas.clientHeight || 320;
  canvas.width = width * ratio;
  canvas.height = height * ratio;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  ctx.clearRect(0, 0, width, height);

  const pad = 46;
  const min = 30;
  const max = 120;
  drawAxes(ctx, width, height, pad);
  drawThreshold(ctx, width, height, pad, threshold, min, max);

  if (!readings.length) {
    ctx.fillStyle = "#657386";
    ctx.font = "14px Arial";
    ctx.fillText("No demo readings yet", width / 2 - 65, height / 2);
    return;
  }

  readings.forEach((reading, index) => {
    if (index === 0) return;
    const previous = readings[index - 1];
    ctx.beginPath();
    ctx.strokeStyle = reading.heartRate < threshold ? "#c62828" : "#0f5f75";
    ctx.lineWidth = 3;
    ctx.moveTo(xFor(index - 1, readings.length, width, pad), yFor(previous.heartRate, height, pad, min, max));
    ctx.lineTo(xFor(index, readings.length, width, pad), yFor(reading.heartRate, height, pad, min, max));
    ctx.stroke();
  });

  const last = readings.at(-1);
  ctx.fillStyle = "#142033";
  ctx.font = "12px Arial";
  ctx.fillText(`${last.heartRate} BPM`, width - 96, yFor(last.heartRate, height, pad, min, max) - 8);
}

function drawAxes(ctx, width, height, pad) {
  ctx.strokeStyle = "#dbe3ea";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(pad, 18);
  ctx.lineTo(pad, height - pad);
  ctx.lineTo(width - 18, height - pad);
  ctx.stroke();

  ctx.fillStyle = "#657386";
  ctx.font = "12px Arial";
  ctx.fillText("BPM", 10, 18);
  ctx.fillText("Time", width - 58, height - 12);
}

function drawThreshold(ctx, width, height, pad, threshold, min, max) {
  const y = yFor(threshold, height, pad, min, max);
  ctx.strokeStyle = "#c62828";
  ctx.setLineDash([6, 6]);
  ctx.beginPath();
  ctx.moveTo(pad, y);
  ctx.lineTo(width - 18, y);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = "#c62828";
  ctx.font = "12px Arial";
  ctx.fillText(`${threshold} BPM threshold`, pad + 8, y - 8);
}

function xFor(index, count, width, pad) {
  return pad + (index / Math.max(count - 1, 1)) * (width - pad - 24);
}

function yFor(value, height, pad, min, max) {
  return height - pad - ((value - min) / (max - min)) * (height - pad - 24);
}
