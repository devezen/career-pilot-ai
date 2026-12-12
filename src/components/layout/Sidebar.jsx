import { NavLink, Link } from 'react-router-dom';
import {
  LayoutDashboard,
  ClipboardCheck,
  Route,
  Sparkles,
  Briefcase,
  User,
  Settings,
  X,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { Avatar } from '../ui/Avatar';
import { STUDENT_PROFILE } from '../../data/mockData';
import './Sidebar.css';

const APP_NAV_ITEMS = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/assessments', label: 'Skill Assessment', icon: ClipboardCheck },
  { to: '/roadmap', label: 'Roadmap', icon: Route },
  { to: '/coach', label: 'AI Career Coach', icon: Sparkles },
  { to: '/jobs', label: 'Job Matches', icon: Briefcase },
  { to: '/profile', label: 'Profile', icon: User },
  { to: '/settings', label: 'Settings', icon: Settings },
];

function SidebarNav({ onNavigate }) {
  return (
    <nav aria-label="Main navigation" className="cp-sidebar__nav">
      {APP_NAV_ITEMS.map((item) => {
        const Icon = item.icon;
        return (
          <NavLink
            key={item.to}
            to={item.to}
            onClick={onNavigate}
            className={({ isActive }) =>
              `cp-sidebar__link ${isActive ? 'cp-sidebar__link--active' : ''}`
            }
          >
            <Icon size={20} strokeWidth={1.9} aria-hidden="true" />
            <span>{item.label}</span>
          </NavLink>
        );
      })}
    </nav>
  );
}

export function Sidebar({ mobileOpen, onCloseMobile }) {
  return (
    <>
      {/* Persistent Desktop Sidebar */}
      <aside className="cp-sidebar">
        <div className="cp-sidebar__top">
          <div className="cp-sidebar__brand-wrap">
            <BrandLogo to="/" />
          </div>
          <SidebarNav />
        </div>

        <div className="cp-sidebar__footer">
          <Link to="/profile" className="cp-sidebar__user">
            <Avatar
              src={STUDENT_PROFILE.avatarUrl}
              alt={STUDENT_PROFILE.name}
              fallback={STUDENT_PROFILE.initials}
              size="md"
            />
            <div className="cp-sidebar__user-meta">
              <p className="cp-sidebar__user-name">{STUDENT_PROFILE.name}</p>
              <p className="cp-sidebar__user-sub">
                {STUDENT_PROFILE.university} · {STUDENT_PROFILE.gradShort}
              </p>
            </div>
          </Link>
        </div>
      </aside>

      {/* Mobile Sidebar Drawer */}
      {mobileOpen && (
        <div className="cp-drawer" role="dialog" aria-modal="true" aria-label="Navigation menu">
          <div className="cp-drawer__backdrop" onClick={onCloseMobile} />
          <aside className="cp-drawer__panel">
            <div className="cp-sidebar__top" style={{ padding: 0 }}>
              <div className="cp-drawer__header">
                <BrandLogo to="/" />
                <button
                  type="button"
                  onClick={onCloseMobile}
                  aria-label="Close navigation menu"
                  className="cp-drawer__close"
                >
                  <X size={20} strokeWidth={2} aria-hidden="true" />
                </button>
              </div>
              <SidebarNav onNavigate={onCloseMobile} />
            </div>

            <div className="cp-sidebar__footer" style={{ padding: '16px 0 0 0' }}>
              <Link to="/profile" onClick={onCloseMobile} className="cp-sidebar__user">
                <Avatar
                  src={STUDENT_PROFILE.avatarUrl}
                  alt={STUDENT_PROFILE.name}
                  fallback={STUDENT_PROFILE.initials}
                  size="md"
                />
                <div className="cp-sidebar__user-meta">
                  <p className="cp-sidebar__user-name">{STUDENT_PROFILE.name}</p>
                  <p className="cp-sidebar__user-sub">
                    {STUDENT_PROFILE.university} · {STUDENT_PROFILE.gradShort}
                  </p>
                </div>
              </Link>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
