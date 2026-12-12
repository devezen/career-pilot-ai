import './Tabs.css';

export function Tabs({ items, activeId, onChange, ariaLabel = 'Tabs' }) {
  return (
    <div role="tablist" aria-label={ariaLabel} className="cp-tabs">
      {items.map((item) => {
        const isActive = item.id === activeId;
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            id={`tab-${item.id}`}
            aria-selected={isActive}
            aria-controls={`panel-${item.id}`}
            tabIndex={isActive ? 0 : -1}
            onClick={() => onChange(item.id)}
            className={`cp-tab ${isActive ? 'cp-tab--active' : ''}`}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
