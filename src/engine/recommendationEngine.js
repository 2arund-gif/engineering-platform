export function generateEngineeringRecommendations(
  section,
  alerts
) {
  if (!alerts.length) {
    return [
      "Section validated for submission.",
      "No engineering anomalies detected.",
    ];
  }

  return alerts.map((a) => {
    switch (a.type) {
      case "DEPTH_JUMP":
        return `Review abrupt depth transition near chainage ${a.chainage}`;

      case "NEGATIVE_DEPTH":
        return `Negative depth detected at chainage ${a.chainage}`;

      case "INTERVAL_VARIATION":
        return `Interval inconsistency near chainage ${a.chainage}`;

      default:
        return "Manual engineering review recommended.";
    }
  });
}