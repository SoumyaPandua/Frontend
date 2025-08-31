// lib/normalizeResults.js
export function normalizeResults(rawData) {
  if (!rawData || !rawData.length) return [];

  return rawData.map((resultObj) => {
    const key = Object.keys(resultObj)[0]; // e.g. "Resume_vs_JD"
    const details = resultObj[key] || {};

    return {
      resumeName: key?.split("_vs_")[0] || "-",
      jdName: key?.split("_vs_")[1] || "-",
      Skills: details.Skills || null,
      Education: details.Education || null,
      "Job Role": details["Job Role"] || null,
      Experience: details.Experience || null,
      OverallMatchPercentage: details.OverallMatchPercentage ?? null,
      AI_Generated_Estimate_Percentage: details.AI_Generated_Estimate_Percentage ?? null,
      shortlisted: false, // default
    };
  });
}