export function detectEngineeringAnomalies(rows) {
  const alerts = [];

  for (let i = 1; i < rows.length; i++) {
    const prev = rows[i - 1];
    const curr = rows[i];

    const jump = Math.abs(curr.depth - prev.depth);

    if (jump > 1.5) {
      alerts.push({
        type: "DEPTH_JUMP",
        chainage: curr.chainage,
        severity: "medium",
      });
    }

    if (curr.depth < 0) {
      alerts.push({
        type: "NEGATIVE_DEPTH",
        chainage: curr.chainage,
        severity: "high",
      });
    }

    if (curr.interval !== prev.interval) {
      alerts.push({
        type: "INTERVAL_VARIATION",
        chainage: curr.chainage,
        severity: "low",
      });
    }
  }

  return alerts;
}