import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Target, Flame } from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  Cell,
  LabelList,
  Tooltip,
} from 'recharts';
import { AppShell } from '../../components/layout/AppShell';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { ProgressBar, CircularProgress } from '../../components/ui/Progress';
import {
  STUDENT_PROFILE,
  SKILL_GAPS,
  INITIAL_LEARNING_TASKS,
  WEEKLY_STREAK_DAYS,
  WEEKLY_ACTIVITY,
  RECENT_ASSESSMENTS,
} from '../../data/mockData';
import './DashboardPage.css';

const BAR_COLORS = {
  soft: '#EEF2FF',
  primary: '#004369',
  accent: '#4F46E5',
  muted: '#E7E7F3',
};

function CustomDayTick({ x, y, payload }) {
  const isToday = payload.value === 'Fri';
  return (
    <text
      x={x}
      y={y + 14}
      textAnchor="middle"
      fill={isToday ? '#4F46E5' : '#41474F'}
      fontSize={12}
      fontWeight={700}
      fontFamily="Lato, sans-serif"
    >
      {payload.value}
    </text>
  );
}

export function DashboardPage() {
  const [tasks, setTasks] = useState(INITIAL_LEARNING_TASKS);

  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const completedCount = tasks.filter((t) => t.completed).length;
  const remainingMinutes = tasks
    .filter((t) => !t.completed)
    .reduce((sum, t) => sum + t.minutes, 0);
  const completionPct = Math.round((completedCount / tasks.length) * 100);

  return (
    <AppShell title="Career Dashboard">
      {/* Top KPI Row */}
      <section aria-label="Key career metrics" className="dash-kpi-grid">
        {/* Career Readiness Score */}
        <Card as="article" fullHeight className="dash-card-stack dash-card-stack--sm">
          <header className="dash-card-header">
            <div>
              <h2 className="text-title-md">Career Readiness Score</h2>
              <p className="text-body-sm dash-card-sub">
                Updated today via GitHub &amp; quizzes
              </p>
            </div>
            <Badge variant="success">{STUDENT_PROFILE.readinessDelta}</Badge>
          </header>

          <div className="dash-readiness-body">
            <CircularProgress value={STUDENT_PROFILE.readinessScore} />
            <p className="text-body-md dash-card-sub dash-readiness-text">
              Above the <strong className="tabular-nums">75%</strong> benchmark for
              summer Frontend internships.
            </p>
          </div>
        </Card>

        {/* Target Career Role */}
        <Card as="article" fullHeight className="dash-card-stack dash-card-stack--sm">
          <header className="dash-card-header">
            <div>
              <h2 className="text-title-md">Target Career Role</h2>
              <p className="text-body-sm dash-card-sub">
                {STUDENT_PROFILE.trackLabel}
              </p>
            </div>
            <Target
              size={22}
              style={{ color: 'var(--color-indigo-accent)', flexShrink: 0 }}
              aria-hidden="true"
            />
          </header>

          <div>
            <p className="text-headline-md">{STUDENT_PROFILE.targetRole}</p>
            <p className="text-body-md dash-role-meta">
              {STUDENT_PROFILE.matchingInternshipsCount} matching internships open ·{' '}
              {STUDENT_PROFILE.remainingSkillGaps} remaining skill gaps
            </p>
          </div>

          <div className="dash-role-pills">
            <Badge variant="indigo">React</Badge>
            <Badge variant="indigo">TypeScript</Badge>
            <Badge variant="neutral">Testing</Badge>
          </div>
        </Card>

        {/* Learning Streak */}
        <Card as="article" fullHeight className="dash-card-stack dash-card-stack--sm">
          <header className="dash-card-header">
            <div>
              <h2 className="text-title-md">Learning Streak</h2>
              <p className="text-body-sm dash-card-sub">
                Weekly goal: {STUDENT_PROFILE.weeklyGoalHours.toFixed(1)} hrs
              </p>
            </div>
            <Flame
              size={22}
              fill="currentColor"
              style={{ color: 'var(--color-warning)', flexShrink: 0 }}
              aria-hidden="true"
            />
          </header>

          <div className="dash-streak-row">
            <span className="text-display-sm tabular-nums">
              {STUDENT_PROFILE.streakDays} Days
            </span>
            <span className="text-body-md dash-card-sub tabular-nums">
              · {STUDENT_PROFILE.weeklyLoggedHours}h logged this week
            </span>
          </div>

          <div className="dash-streak-days">
            {WEEKLY_STREAK_DAYS.map((day, idx) => (
              <div key={`${day.short}-${idx}`} className="dash-streak-day">
                <span
                  className={`dash-streak-bar ${
                    day.current
                      ? 'dash-streak-bar--accent'
                      : day.active
                      ? 'dash-streak-bar--primary'
                      : ''
                  }`}
                />
                <span
                  className="text-label-sm"
                  style={{
                    color: day.current
                      ? 'var(--color-on-surface)'
                      : 'var(--color-on-surface-variant)',
                  }}
                >
                  {day.short}
                </span>
              </div>
            ))}
          </div>
        </Card>
      </section>

      {/* Middle Row: Skill Gap Visualization + Today's Learning Tasks */}
      <section className="dash-grid-12">
        <Card as="article" className="dash-col-7 dash-card-stack">
          <header className="dash-section-head">
            <div>
              <h2 className="text-headline-sm">Skill Gap Visualization</h2>
              <p className="text-body-sm dash-card-sub">
                Your current proficiency vs. Frontend Engineer role target (80%)
              </p>
            </div>
            <Badge variant="indigo">2 priority gaps</Badge>
          </header>

          <div className="dash-skills-list">
            {SKILL_GAPS.map((skill) => {
              const barColor =
                skill.status === 'exceeds'
                  ? 'primary'
                  : skill.status === 'near'
                  ? 'indigo'
                  : 'warning';
              const scoreClass =
                skill.status === 'exceeds'
                  ? 'dash-skill__score--success'
                  : skill.status === 'near'
                  ? 'dash-skill__score--near'
                  : 'dash-skill__score--gap';

              return (
                <div key={skill.id}>
                  <div className="dash-skill__row text-body-md">
                    <span className="dash-skill__name">{skill.name}</span>
                    <span className={`tabular-nums ${scoreClass}`}>
                      {skill.current}% / {skill.target}%
                    </span>
                  </div>
                  <ProgressBar value={skill.current} color={barColor} size="md" />
                </div>
              );
            })}
          </div>
        </Card>

        <Card as="article" className="dash-col-5 dash-card-stack dash-card-stack--sm">
          <header className="dash-section-head">
            <div>
              <h2 className="text-headline-sm">Today&apos;s Learning Tasks</h2>
              <p className="text-body-sm dash-card-sub">
                {completedCount} of {tasks.length} completed · ~{remainingMinutes} min
                left
              </p>
            </div>
            <span
              className="text-label-md tabular-nums"
              style={{ color: 'var(--color-indigo-accent)' }}
            >
              {completionPct}%
            </span>
          </header>

          <div className="dash-tasks-list">
            {tasks.map((task) => (
              <label
                key={task.id}
                className={`dash-task ${task.completed ? 'dash-task--done' : ''}`}
              >
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => toggleTask(task.id)}
                  className="dash-task__checkbox"
                />
                <div className="dash-task__body">
                  <p
                    className={`text-body-md ${
                      task.completed ? 'dash-task__title--done' : 'dash-task__title'
                    }`}
                  >
                    {task.title}
                  </p>
                  <span
                    className={`text-body-sm tabular-nums ${
                      !task.completed && task.highlight
                        ? 'dash-task__meta--highlight'
                        : 'dash-task__meta'
                    }`}
                  >
                    {task.meta}
                  </span>
                </div>
              </label>
            ))}
          </div>
        </Card>
      </section>

      {/* Bottom Row: Weekly Activity Chart + Assessment Performance */}
      <section className="dash-grid-12">
        <Card as="article" className="dash-col-6 dash-card-stack">
          <header className="dash-section-head">
            <div>
              <h2 className="text-headline-sm">Weekly Activity</h2>
              <p className="text-body-sm dash-card-sub">
                Study &amp; coding hours over the past 7 days
              </p>
            </div>
            <span
              className="text-headline-sm tabular-nums"
              style={{ color: 'var(--color-primary)' }}
            >
              {STUDENT_PROFILE.weeklyLoggedHours} hrs
            </span>
          </header>

          <div className="dash-chart-wrap">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={WEEKLY_ACTIVITY.map((d) => ({
                  ...d,
                  plotHours: d.hours === 0 ? 0.08 : d.hours,
                }))}
                margin={{ top: 22, right: 6, left: 6, bottom: 8 }}
              >
                <XAxis
                  dataKey="day"
                  axisLine={{ stroke: '#C0C7D0' }}
                  tickLine={false}
                  tick={<CustomDayTick />}
                />
                <Tooltip
                  cursor={{ fill: 'rgba(238, 242, 255, 0.5)' }}
                  formatter={(_val, _name, item) => [
                    `${item.payload.hours} hrs`,
                    'Logged',
                  ]}
                  contentStyle={{
                    borderRadius: '8px',
                    border: '1px solid #C0C7D0',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="plotHours" maxBarSize={36} radius={[6, 6, 0, 0]}>
                  {WEEKLY_ACTIVITY.map((entry) => (
                    <Cell key={entry.day} fill={BAR_COLORS[entry.tone]} />
                  ))}
                  <LabelList
                    dataKey="label"
                    position="top"
                    style={{
                      fontSize: 11,
                      fontWeight: 700,
                      fill: '#41474F',
                      fontFamily: 'Lato, sans-serif',
                    }}
                  />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card as="article" className="dash-col-6 dash-card-stack dash-card-stack--sm">
          <header className="dash-section-head">
            <div>
              <h2 className="text-headline-sm">Assessment Performance</h2>
              <p className="text-body-sm dash-card-sub">
                Recent verified skill evaluations
              </p>
            </div>
            <Link to="/assessments" className="dash-link">
              Take new quiz
            </Link>
          </header>

          <div className="dash-assessments-list">
            {RECENT_ASSESSMENTS.map((item) => (
              <div key={item.id} className="dash-assessment-row">
                <div>
                  <p className="text-body-md dash-assessment-title">{item.title}</p>
                  <p className="text-body-sm dash-card-sub tabular-nums">
                    {item.meta}
                  </p>
                </div>
                <Badge variant={item.badgeVariant}>{item.score}%</Badge>
              </div>
            ))}
          </div>
        </Card>
      </section>
    </AppShell>
  );
}
