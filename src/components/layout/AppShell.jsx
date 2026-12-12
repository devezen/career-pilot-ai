import { useState } from 'react';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';
import './AppShell.css';

export function AppShell({ title, narrow = false, mainClassName = '', children }) {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  return (
    <div className="cp-shell">
      <Sidebar
        mobileOpen={mobileNavOpen}
        onCloseMobile={() => setMobileNavOpen(false)}
      />

      <div className="cp-shell__workspace">
        <Topbar title={title} onOpenMobileNav={() => setMobileNavOpen(true)} />
        <main
          className={[
            'cp-shell__main',
            narrow ? 'cp-shell__main--narrow' : '',
            mainClassName,
          ]
            .filter(Boolean)
            .join(' ')}
        >
          {children}
        </main>
      </div>
    </div>
  );
}
