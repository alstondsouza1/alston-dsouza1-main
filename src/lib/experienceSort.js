function endDateValue(dateRange) {
  const end = dateRange
    .split(/\s+[–—-]\s+/)
    .at(-1)
    ?.trim();
  if (!end) return Number.NEGATIVE_INFINITY;
  if (/^(present|current)$/i.test(end)) return Number.POSITIVE_INFINITY;
  const value = Date.parse(`1 ${end}`);
  return Number.isNaN(value) ? Number.NEGATIVE_INFINITY : value;
}

export function sortExperiencesByEndDate(items) {
  return [...items].sort((a, b) => endDateValue(b.date) - endDateValue(a.date));
}
