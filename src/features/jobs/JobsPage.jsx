import { useState } from 'react';
import { AppShell } from '../../components/layout/AppShell';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { JOB_MATCHES, STUDENT_PROFILE } from '../../data/mockData';
import './JobsPage.css';

const FILTERS = [
  { id: 'all', label: 'All Matches (12)' },
  { id: 'summer2027', label: 'Summer 2027 Internships' },
  { id: 'remoteHybrid', label: 'Remote / Hybrid' },
];

export function JobsPage() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [savedIds, setSavedIds] = useState([]);
  const [appliedIds, setAppliedIds] = useState([]);
  const [statusMessage, setStatusMessage] = useState('');

  const visibleJobs = JOB_MATCHES.filter((job) => {
    if (activeFilter === 'remoteHybrid') {
      return job.workMode === 'remote' || job.workMode === 'hybrid';
    }
    return true;
  });

  const handleJobAction = (job) => {
    if (job.ctaVariant === 'primary') {
      if (!appliedIds.includes(job.id)) {
        setAppliedIds((prev) => [...prev, job.id]);
      }
      setStatusMessage(
        `Tailored resume prepared for ${job.title} at ${job.company}.`
      );
    } else {
      if (!savedIds.includes(job.id)) {
        setSavedIds((prev) => [...prev, job.id]);
      }
      setStatusMessage(`Saved ${job.title} at ${job.company} to your prep list.`);
    }
  };

  return (
    <AppShell title="Job Matches">
      {/* Filter Bar */}
      <section className="jobs-filter-bar" aria-label="Job filters">
        <div className="jobs-filter-pills">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setActiveFilter(f.id)}
              className={`jobs-filter-pill ${
                activeFilter === f.id ? 'jobs-filter-pill--active' : ''
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
        <span className="text-body-sm jobs-sub">
          Ranked by your {STUDENT_PROFILE.readinessScore}% Frontend Readiness Score
        </span>
      </section>

      {statusMessage && (
        <div className="jobs-feedback" role="status">
          {statusMessage}
        </div>
      )}

      {/* Job Match Cards */}
      <section className="jobs-grid">
        {visibleJobs.map((job) => {
          const isApplied = appliedIds.includes(job.id);
          const isSaved = savedIds.includes(job.id);

          return (
            <Card key={job.id} as="article" fullHeight className="jobs-card">
              <div className="jobs-card__top">
                <header className="jobs-card__head">
                  <div>
                    <h2 className="text-headline-sm">{job.title}</h2>
                    <p className="text-body-sm jobs-sub">
                      {job.company} · {job.location} · {job.compensation}
                    </p>
                  </div>
                  <Badge variant={job.matchVariant}>{job.matchScore}% Match</Badge>
                </header>

                <p className="text-body-md jobs-sub">{job.summary}</p>

                <div className="jobs-card__tags">
                  {job.tags.map((tag) => (
                    <Badge
                      key={tag.label}
                      variant={
                        tag.variant === 'neutral' ? 'neutral-dark' : tag.variant
                      }
                      shape="tag"
                    >
                      {tag.label}
                    </Badge>
                  ))}
                </div>
              </div>

              <footer className="jobs-card__foot">
                <span className="text-body-sm jobs-sub tabular-nums">
                  {job.deadline}
                </span>
                <Button
                  variant={job.ctaVariant}
                  onClick={() => handleJobAction(job)}
                >
                  {isApplied
                    ? 'Resume Ready'
                    : isSaved
                    ? 'Saved'
                    : job.ctaLabel}
                </Button>
              </footer>
            </Card>
          );
        })}
      </section>
    </AppShell>
  );
}
