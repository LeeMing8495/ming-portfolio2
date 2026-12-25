import { z } from "zod";
import { DATA } from "@/data/resume";
import { githubLogin, type GitHubActivity } from "@/lib/github-activity";

export const runtime = "nodejs";
const levels = [
  "NONE",
  "FIRST_QUARTILE",
  "SECOND_QUARTILE",
  "THIRD_QUARTILE",
  "FOURTH_QUARTILE",
] as const;
const userSchema = z.object({
  login: z.string(),
  createdAt: z.string().datetime(),
  repositories: z.object({ totalCount: z.number().int().nonnegative() }),
  contributionsCollection: z.object({
    contributionCalendar: z.object({
      weeks: z.array(
        z.object({
          contributionDays: z.array(
            z.object({
              date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
              contributionCount: z.number().int().nonnegative(),
              contributionLevel: z.enum(levels),
            }),
          ),
        }),
      ),
    }),
  }),
});
const query = `query PortfolioActivity($login: String!, $from: DateTime!, $to: DateTime!) {
  user(login: $login) {
    login createdAt
    repositories(privacy: PUBLIC, ownerAffiliations: OWNER) { totalCount }
    contributionsCollection(from: $from, to: $to) {
      contributionCalendar { weeks { contributionDays { date contributionCount contributionLevel } } }
    }
  }
}`;
const failure = (error: string, status: number) =>
  Response.json(
    { error },
    { status, headers: { "Cache-Control": "no-store" } },
  );

export async function GET(request: Request) {
  const now = new Date();
  const currentYear = now.getUTCFullYear();
  const rawYear =
    new URL(request.url).searchParams.get("year") || String(currentYear);
  const year = Number(rawYear);
  if (!/^\d{4}$/.test(rawYear) || year < currentYear - 4 || year > currentYear)
    return failure("Choose one of the five most recent years.", 400);
  const login = githubLogin(DATA.github);
  const token = process.env.GITHUB_ACTIVITY_TOKEN;
  if (!login) return failure("The GitHub profile is not configured yet.", 503);
  if (!token)
    return failure(
      "GitHub activity is not connected yet. You can view contributions on my GitHub profile.",
      503,
    );
  // Stable daily bounds let Next cache this read-only query for one hour.
  const lastDate =
    year === currentYear ? now.toISOString().slice(0, 10) : `${year}-12-31`;
  try {
    const response = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        query,
        variables: {
          login,
          from: `${year}-01-01T00:00:00Z`,
          to: `${lastDate}T23:59:59Z`,
        },
      }),
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(12000),
    });
    if (!response.ok)
      return failure(
        "GitHub activity is temporarily unavailable. Please try again later.",
        502,
      );
    const result = await response.json();
    if (result.errors?.length)
      return failure(
        "GitHub activity is temporarily unavailable. Please try again later.",
        502,
      );
    const parsed = userSchema.safeParse(result.data?.user);
    if (!parsed.success)
      return failure(
        "GitHub did not return a complete activity calendar.",
        502,
      );
    const user = parsed.data;
    const joined = user.createdAt.slice(0, 10);
    const days = user.contributionsCollection.contributionCalendar.weeks
      .flatMap((week) => week.contributionDays)
      .filter(
        (day) =>
          day.date >= `${year}-01-01` &&
          day.date <= lastDate &&
          day.date >= joined,
      )
      .map((day) => ({
        date: day.date,
        count: day.contributionCount,
        level: levels.indexOf(day.contributionLevel),
      }))
      .sort((a, b) => a.date.localeCompare(b.date));
    const data: GitHubActivity = {
      login: user.login,
      year,
      years: Array.from({ length: 5 }, (_, i) => currentYear - i).filter(
        (value) => value >= Number(joined.slice(0, 4)),
      ),
      publicRepos: user.repositories.totalCount,
      days,
    };
    return Response.json(data, {
      headers: { "Cache-Control": "no-store" },
    });
  } catch {
    return failure("GitHub could not be reached. Please try again later.", 502);
  }
}
