export function splitIntoSections(rows) {
  const grouped = {};

  rows.forEach((row) => {
    const section =
      row.section || "UNCLASSIFIED";

    if (!grouped[section]) {
      grouped[section] = [];
    }

    grouped[section].push(row);
  });

  return grouped;
}