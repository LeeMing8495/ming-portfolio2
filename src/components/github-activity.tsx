"use client";

import { useEffect, useMemo, useState, type KeyboardEvent } from "react";
import {
  Github,
  Activity,
  CalendarDays,
  Flame,
  GitFork,
  ArrowUpRight,
  RefreshCw,
} from "lucide-react";
import {
  activityStats,
  type ContributionDay,
  type GitHubActivity,
} from "@/lib/github-activity";

const dateLabel = (date: string) =>
  new Date(`${date}T12:00:00Z`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
const number = (value: number) => value.toLocaleString("en-US");

export function GitHubActivityPanel({
  login,
  currentYear,
}: {
  login: string;
  currentYear: number;
}) {
  const [year, setYear] = useState(currentYear);
  const [data, setData] = useState<GitHubActivity | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [retry, setRetry] = useState(0);
  const [selected, setSelected] = useState<ContributionDay | null>(null);
  const [focusIndex, setFocusIndex] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      setLoading(true);
      setError("");
      setData(null);
      setSelected(null);
      setFocusIndex(0);
      try {
        const response = await fetch(`/api/github-activity?year=${year}`, {
          signal: controller.signal,
        });
        const payload = await response.json();
        if (!response.ok)
          throw new Error(
            payload.error || "GitHub activity could not be loaded.",
          );
        if (!controller.signal.aborted) setData(payload);
      } catch (cause) {
        if (!controller.signal.aborted)
          setError(
            cause instanceof Error
              ? cause.message
              : "GitHub activity could not be loaded.",
          );
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    void load();
    return () => controller.abort();
  }, [year, retry]);

  const stats = useMemo(() => activityStats(data?.days || []), [data]);
  const years = data?.years.length
    ? data.years
    : Array.from({ length: 5 }, (_, index) => currentYear - index);
  const days = data?.days || [];
  const start = new Date(`${year}-01-01T00:00:00Z`);
  const offset = start.getUTCDay();
  const calendarPosition = (date: string) => {
    const day =
      Math.round(
        (Date.parse(`${date}T00:00:00Z`) - start.getTime()) / 86400000,
      ) + offset;
    return { gridColumn: Math.floor(day / 7) + 1, gridRow: (day % 7) + 2 };
  };
  const ready = !loading && !!data;
  function moveDay(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const steps: Record<string, number> = {
      ArrowLeft: -7,
      ArrowRight: 7,
      ArrowUp: -1,
      ArrowDown: 1,
    };
    let next = index;
    if (event.key in steps)
      next = Math.max(0, Math.min(days.length - 1, index + steps[event.key]));
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = days.length - 1;
    else return;
    event.preventDefault();
    event.currentTarget.parentElement
      ?.querySelector<HTMLButtonElement>(`[data-day-index="${next}"]`)
      ?.focus();
  }

  return (
    <section
      id="github-activity"
      className="section github-section"
      aria-labelledby="github-heading"
    >
      <div className="github-section-heading">
        <span className="section-code">CODE / IN THE OPEN</span>
        <h2 id="github-heading">GitHub Activity</h2>
        <p>
          A view of the work behind the commits, pulled from my GitHub profile.
        </p>
      </div>
      <div className="github-panel">
        <div className="github-panel-heading">
          <div className="github-identity">
            <span className="github-mark">
              <Github size={26} />
            </span>
            <div>
              <span className="github-eyebrow">GITHUB.ACTIVITY</span>
              <h3>{login} contribution feed</h3>
            </div>
          </div>
          <div
            className="github-years"
            role="group"
            aria-label="Contribution year"
          >
            {years.map((value) => (
              <button
                type="button"
                key={value}
                aria-pressed={year === value}
                onClick={() => setYear(value)}
              >
                {value}
              </button>
            ))}
          </div>
        </div>
        <div className="github-panel-body" aria-busy={loading}>
          <div className="github-status" role="status">
            <span>{year} CONTRIBUTION CALENDAR</span>
            <span>
              <i className={ready ? "is-ready" : ""} />
              {loading
                ? "Loading GitHub activity…"
                : ready
                  ? "GitHub data · cached up to 1 hour"
                  : "Activity unavailable"}
            </span>
          </div>
          <dl className="github-stats">
            {[
              { label: "Contributions", value: stats.total, Icon: Activity },
              { label: "Active days", value: stats.active, Icon: CalendarDays },
              { label: "Longest streak", value: stats.longest, Icon: Flame },
              {
                label: "Public repos · now",
                value: data?.publicRepos || 0,
                Icon: GitFork,
              },
            ].map(({ label, value, Icon }) => (
              <div key={label}>
                <dt>
                  <Icon size={17} />
                  {label}
                </dt>
                <dd>
                  {ready ? number(value) : "—"}
                  {ready && label === "Longest streak" && <small> days</small>}
                </dd>
              </div>
            ))}
          </dl>
          {error ? (
            <div className="github-empty">
              <Github size={32} />
              <h4>Activity will appear here</h4>
              <p role="alert">{error}</p>
              <button
                type="button"
                className="button-secondary"
                onClick={() => setRetry((value) => value + 1)}
              >
                <RefreshCw size={16} /> Try again
              </button>
            </div>
          ) : loading ? (
            <div className="github-loading">
              Fetching the contribution calendar from GitHub…
            </div>
          ) : (
            <div className="github-visuals">
              <div className="github-calendar-panel">
                <div
                  className="github-calendar-scroll"
                  role="region"
                  aria-label={`${year} contribution calendar. Use arrow keys to explore days.`}
                  tabIndex={0}
                >
                  <div className="github-calendar-layout">
                    <div className="github-weekdays" aria-hidden="true">
                      <span>Mon</span>
                      <span>Wed</span>
                      <span>Fri</span>
                    </div>
                    <div className="github-calendar">
                      {Array.from({ length: 12 }, (_, month) => {
                        const date = `${year}-${String(month + 1).padStart(2, "0")}-01`;
                        return (
                          <span
                            className="github-month"
                            key={month}
                            style={{
                              gridColumn: calendarPosition(date).gridColumn,
                              gridRow: 1,
                            }}
                          >
                            {new Date(`${date}T12:00:00Z`).toLocaleDateString(
                              "en-US",
                              { month: "short", timeZone: "UTC" },
                            )}
                          </span>
                        );
                      })}
                      {days.map((day, index) => (
                        <button
                          type="button"
                          key={day.date}
                          data-day-index={index}
                          data-level={day.level}
                          className={`github-day${selected?.date === day.date ? " is-selected" : ""}`}
                          style={calendarPosition(day.date)}
                          tabIndex={index === focusIndex ? 0 : -1}
                          aria-label={`${dateLabel(day.date)}: ${number(day.count)} contributions`}
                          aria-pressed={selected?.date === day.date}
                          onMouseEnter={() => setSelected(day)}
                          onFocus={() => {
                            setFocusIndex(index);
                            setSelected(day);
                          }}
                          onClick={() => setSelected(day)}
                          onKeyDown={(event) => moveDay(event, index)}
                        />
                      ))}
                    </div>
                  </div>
                </div>
                {!days.length && (
                  <p className="github-no-days">
                    No tracked days for this year.
                  </p>
                )}
                <div className="github-legend">
                  <span>Less</span>
                  {[0, 1, 2, 3, 4].map((level) => (
                    <i key={level} data-level={level} aria-hidden="true" />
                  ))}
                  <span>More</span>
                </div>
                <p className="github-calendar-note">
                  Hover, tap, or use arrow keys to explore. Blank dates are
                  outside the tracked period.
                </p>
              </div>
              <aside
                className="github-inspector"
                aria-label="Contribution details"
              >
                <h4>DAY INSPECTOR</h4>
                <div className="github-selection" aria-live="polite">
                  <span>
                    {selected
                      ? dateLabel(selected.date)
                      : "Select a contribution day"}
                  </span>
                  <strong>
                    {selected
                      ? `${number(selected.count)} contributions`
                      : "Explore the calendar"}
                  </strong>
                </div>
                <dl>
                  <div>
                    <dt>Peak day</dt>
                    <dd>
                      {stats.peak
                        ? `${number(stats.peak.count)} on ${dateLabel(stats.peak.date)}`
                        : "No contributions recorded"}
                    </dd>
                  </div>
                  <div>
                    <dt>Busiest month</dt>
                    <dd>
                      {stats.busiest
                        ? `${new Date(`${stats.busiest.month}-01T12:00:00Z`).toLocaleDateString("en-US", { month: "long", timeZone: "UTC" })} · ${number(stats.busiest.count)} contributions`
                        : "No contributions recorded"}
                    </dd>
                  </div>
                  <div>
                    <dt>Consistency</dt>
                    <dd>
                      <meter
                        min={0}
                        max={100}
                        value={stats.consistency}
                        aria-label="Percentage of tracked days with contributions"
                      />
                      <span>
                        {stats.consistency}% of {days.length} tracked days
                        active
                      </span>
                    </dd>
                  </div>
                </dl>
              </aside>
            </div>
          )}
          <div className="github-panel-footer">
            <p>
              Streaks apply to the selected year. Contributions follow GitHub’s
              counting rules.
            </p>
            <a
              className="button-secondary"
              href={`https://github.com/${login}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open GitHub Profile <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
