import { useState } from 'react';
import { AppShell } from '../../components/layout/AppShell';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { TextInput, SelectInput } from '../../components/ui/Input';
import { STUDENT_PROFILE } from '../../data/mockData';
import './SettingsPage.css';

export function SettingsPage() {
  const [targetRole, setTargetRole] = useState('Frontend Engineer');
  const [weeklyHours, setWeeklyHours] = useState(5);
  const [dailyReminders, setDailyReminders] = useState(true);
  const [savedNotice, setSavedNotice] = useState('');
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setSavedNotice(
      `Preferences saved for ${targetRole} (${weeklyHours} hrs/week goal).`
    );
  };

  return (
    <AppShell title="Settings" narrow>
      {savedNotice && (
        <div className="settings-toast" role="status">
          {savedNotice}
        </div>
      )}

      {/* Account & Target Role */}
      <Card as="section" radius="xl" className="settings-card">
        <header className="settings-head">
          <h2 className="text-headline-sm">Career &amp; Account Preferences</h2>
          <p className="text-body-sm settings-sub">
            Update your target role, weekly study goal, and university email.
          </p>
        </header>

        <form onSubmit={handleSave} className="settings-card">
          <div className="settings-form-grid">
            <SelectInput
              label="Target Career Role"
              value={targetRole}
              onChange={(e) => setTargetRole(e.target.value)}
            >
              <option>Frontend Engineer</option>
              <option>Full-Stack Engineer</option>
              <option>Backend Engineer</option>
              <option>ML / Data Engineer</option>
            </SelectInput>

            <TextInput
              label="Weekly Study Goal (hours)"
              type="number"
              min={1}
              max={30}
              value={weeklyHours}
              onChange={(e) => setWeeklyHours(Number(e.target.value))}
              inputClassName="tabular-nums"
            />
          </div>

          <div className="settings-actions">
            <Button type="submit" variant="primary">
              Save Preferences
            </Button>
          </div>
        </form>
      </Card>

      {/* Connected Integrations */}
      <Card
        as="section"
        radius="xl"
        className="settings-card settings-card--accounts"
      >
        <header className="settings-head">
          <h2 className="text-headline-sm">Connected Accounts</h2>
          <p className="text-body-sm settings-sub">
            Manage GitHub repository access and calendar reminders.
          </p>
        </header>

        <div className="settings-row">
          <div>
            <p className="text-label-lg">
              GitHub (@{STUDENT_PROFILE.githubHandle})
            </p>
            <p className="text-body-sm settings-sub">
              Read-only access to public repositories for portfolio scoring
            </p>
          </div>
          <Badge variant="success">Connected</Badge>
        </div>

        <div className="settings-row settings-row--bordered">
          <div>
            <p className="text-label-lg">Daily Streak Reminders</p>
            <p className="text-body-sm settings-sub">
              Email nudge at 7:00 PM PT when today&apos;s tasks are incomplete
            </p>
          </div>
          <input
            type="checkbox"
            checked={dailyReminders}
            onChange={(e) => setDailyReminders(e.target.checked)}
            aria-label="Toggle daily streak reminders"
            className="settings-checkbox"
          />
        </div>
      </Card>

      {/* Danger Zone */}
      <Card as="section" radius="xl" className="settings-danger">
        <div>
          <h2 className="text-title-md settings-danger__title">
            Delete Student Account
          </h2>
          <p className="text-body-sm settings-sub">
            Permanently remove your assessments, roadmap history, and GitHub cache.
          </p>
        </div>
        <Button
          variant="danger"
          onClick={() => setConfirmDeleteOpen(true)}
        >
          Delete Account
        </Button>
      </Card>

      {confirmDeleteOpen && (
        <div
          className="settings-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-modal-title"
        >
          <div className="settings-modal">
            <h3 id="delete-modal-title" className="text-headline-sm">
              Confirm account deletion
            </h3>
            <p className="text-body-md settings-sub">
              This is a frontend preview — no account data will actually be deleted.
            </p>
            <div className="settings-modal__actions">
              <Button
                variant="secondary"
                onClick={() => setConfirmDeleteOpen(false)}
              >
                Cancel
              </Button>
              <Button
                variant="danger"
                onClick={() => {
                  setConfirmDeleteOpen(false);
                  setSavedNotice('Account deletion cancelled (demo mode).');
                }}
              >
                Confirm Delete
              </Button>
            </div>
          </div>
        </div>
      )}
    </AppShell>
  );
}
