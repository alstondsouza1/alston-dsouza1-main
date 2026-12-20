const validPathways = new Set(["all", "engineering", "operations"]);

export function getPathwayFromSearch(search) {
  const value = new URLSearchParams(search).get("pathway");
  return validPathways.has(value) ? value : "all";
}
