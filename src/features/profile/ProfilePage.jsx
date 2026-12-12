import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Pencil, FileText } from 'lucide-react';
import { AppShell } from '../../components/layout/AppShell';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Avatar } from '../../components/ui/Avatar';
import {
  STUDENT_PROFILE,
  GITHUB_REPOS,
  VERIFIED_SKILLS,
} from '../../data/mockData';
import './ProfilePage.css';

export function ProfilePage() {
  const navigate = useNavigate();
  const [syncText, setSyncText] = useState(STUDENT_PROFILE.lastSynced);
  const [banner, setBanner] = useState('');

  const handleRescan = () => {
    setSyncText('Synced just now');
    setBanner('Re-scanned 38 GitHub repositories. All metrics are up to date.');
  };

  return (
    <AppShell title="Student Profile">
      {/* Identity Banner */}
      <Card as="section" radius="xl" className="profile-banner">
        <div className="profile-banner__left">
          <Avatar
            src={STUDENT_PROFILE.avatarUrl}
            alt={STUDENT_PROFILE.name}
            fallback={STUDENT_PROFILE.initials}
            size="xl"
          />
          <div className="profile-banner__info">
            <div className="profile-banner__name-row">
              <h2 className="text-headline-md">{STUDENT_PROFILE.name}</h2>
              <Badge variant="success">
                {STUDENT_PROFILE.readinessScore}% Readiness
              </Badge>
            </div>
            <p className="text-body-md profile-sub">
              {STUDENT_PROFILE.degree} · {STUDENT_PROFILE.university} (
              {STUDENT_PROFILE.gradFull})
            </p>
            <p className="text-mono-md profile-mono-link">
              {STUDENT_PROFILE.githubUrl} · {STUDENT_PROFILE.email}
            </p>
          </div>
        </div>

        <Button
          variant="secondary"
          onClick={() => navigate('/settings')}
          style={{ alignSelf: 'flex-start' }}
        >
          <Pencil size={18} strokeWidth={1.9} aria-hidden="true" />
          <span>Edit Profile</span>
        </Button>
      </Card>

      {banner && (
        <div className="profile-status-banner" role="status">
          {banner}
        </div>
      )}

      {/* GitHub Analysis + Verified Skills */}
      <section className="profile-grid">
        <Card as="article" className="profile-col-7 profile-card">
          <header className="profile-card__head">
            <div>
              <h3 className="text-headline-sm">GitHub Portfolio Analysis</h3>
              <p className="text-body-sm profile-sub tabular-nums">
                {STUDENT_PROFILE.reposScanned} repositories ·{' '}
                {STUDENT_PROFILE.commitsThisYear} commits this year · {syncText}
              </p>
            </div>
            <button
              type="button"
              onClick={handleRescan}
              className="profile-link-btn"
            >
              Re-scan repos
            </button>
          </header>

          <div className="profile-repos">
            {GITHUB_REPOS.map((repo) => (
              <div key={repo.id} className="profile-repo-item">
                <div>
                  <p className="text-mono-md profile-repo-name">{repo.name}</p>
                  <p className="text-body-sm profile-repo-desc">{repo.details}</p>
                </div>
                <Badge variant={repo.statusVariant}>{repo.status}</Badge>
              </div>
            ))}
          </div>
        </Card>

        <Card as="article" className="profile-col-5 profile-card">
          <h3 className="text-headline-sm">Verified Skills &amp; Resume</h3>

          <div className="profile-skills-wrap">
            {VERIFIED_SKILLS.map((skill) => (
              <Badge
                key={skill.label}
                variant={skill.highlighted ? 'indigo' : 'neutral-dark'}
                size="lg"
              >
                {skill.label}
              </Badge>
            ))}
          </div>

          <div className="profile-resume-box">
            <div className="profile-resume-left">
              <FileText
                size={22}
                style={{ color: 'var(--color-primary)', flexShrink: 0 }}
                aria-hidden="true"
              />
              <div style={{ minWidth: 0 }}>
                <p className="text-label-lg profile-resume-name">
                  {STUDENT_PROFILE.resume.fileName}
                </p>
                <p className="text-body-sm profile-sub tabular-nums">
                  ATS Score: {STUDENT_PROFILE.resume.atsScore}/100 · Updated{' '}
                  {STUDENT_PROFILE.resume.updatedAt}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() =>
                setBanner(
                  'Resume checker ready — upload a new PDF to refresh your ATS score.'
                )
              }
              className="profile-link-btn"
            >
              Update
            </button>
          </div>
        </Card>
      </section>
    </AppShell>
  );
}
