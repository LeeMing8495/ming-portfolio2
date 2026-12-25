export type ContributionDay = { date: string; count: number; level: number };
export type GitHubActivity = {
  login: string;
  year: number;
  years: number[];
  publicRepos: number;
  days: ContributionDay[];
};

export function activityStats(days: ContributionDay[]) {
  let total = 0,
    active = 0,
    streak = 0,
    longest = 0;
  let peak: ContributionDay | null = null;
  const months = new Map<string, number>();
  let previous = "";
  for (const day of [...days].sort((a, b) => a.date.localeCompare(b.date))) {
    total += day.count;
    if (day.count > 0) {
      active++;
      const consecutive =
        previous && Date.parse(day.date) - Date.parse(previous) === 86400000;
      streak = consecutive ? streak + 1 : 1;
      longest = Math.max(longest, streak);
      if (!peak || day.count > peak.count) peak = day;
    } else streak = 0;
    previous = day.date;
    const month = day.date.slice(0, 7);
    months.set(month, (months.get(month) || 0) + day.count);
  }
  const busiest = [...months].sort(
    (a, b) => b[1] - a[1] || a[0].localeCompare(b[0]),
  )[0];
  return {
    total,
    active,
    longest,
    peak,
    busiest: busiest?.[1] ? { month: busiest[0], count: busiest[1] } : null,
    consistency: days.length ? Math.round((active / days.length) * 100) : 0,
  };
}

export function githubLogin(url: string) {
  return (
    /^https:\/\/github\.com\/([a-zA-Z0-9-]{1,39})\/?$/.exec(url)?.[1] || ""
  );
}
