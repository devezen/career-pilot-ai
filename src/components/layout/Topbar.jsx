import { useState } from 'react';
import { Menu, Flame, Bell } from 'lucide-react';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { STUDENT_PROFILE } from '../../data/mockData';
import './Topbar.css';

export function Topbar({ title, onOpenMobileNav }) {
  const [notifOpen, setNotifOpen] = useState(false);

  return (
    <header className="cp-topbar">
      <div className="cp-topbar__left">
        <button
          type="button"
          onClick={onOpenMobileNav}
          aria-label="Open navigation menu"
          className="cp-topbar__menu-btn"
        >
          <Menu size={20} strokeWidth={1.9} aria-hidden="true" />
        </button>
        <h1 className="cp-topbar__title">{title}</h1>
      </div>

      <div className="cp-topbar__right">
        <Badge variant="warning" size="lg">
          <Flame size={16} strokeWidth={2} fill="currentColor" aria-hidden="true" />
          <span>{STUDENT_PROFILE.streakDays}-day streak</span>
        </Badge>

        <Button
          variant="icon"
          aria-label="Notifications"
          aria-expanded={notifOpen}
          onClick={() => setNotifOpen((prev) => !prev)}
        >
          <Bell size={20} strokeWidth={1.9} aria-hidden="true" />
          <span className="cp-topbar__notif-dot" aria-hidden="true" />
        </Button>

        {notifOpen && (
          <div className="cp-topbar__popover" role="region" aria-label="Recent notifications">
            <p className="cp-topbar__popover-title">Notifications</p>
            <div className="cp-topbar__popover-item">
              <strong>92% match unlocked at Linear</strong>
              <span>Add 5 Vitest tests to campus-map-ui to boost odds.</span>
            </div>
            <div className="cp-topbar__popover-item">
              <strong>GitHub audit completed</strong>
              <span>38 repositories scanned · +6% Readiness this month.</span>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
