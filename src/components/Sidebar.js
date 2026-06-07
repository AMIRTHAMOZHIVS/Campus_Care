import React from 'react';
import {
  LayoutDashboard,
  MessageSquareWarning,
  ShieldCheck,
  ChartColumn,
  Bell,
  Settings,
} from 'lucide-react';

const items = [
  { label: 'Dashboard', icon: LayoutDashboard, active: true },
  { label: 'Complaints', icon: MessageSquareWarning },
  { label: 'Escalations', icon: ShieldCheck },
  { label: 'Analytics', icon: ChartColumn },
  { label: 'Notifications', icon: Bell },
  { label: 'Settings', icon: Settings },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-mark">C</div>
        <div>
          <h1>CampusCare</h1>
          <p>Complaint resolution suite</p>
        </div>
      </div>

      <nav className="nav-list">
        {items.map(({ label, icon: Icon, active }) => (
          <button key={label} className={`nav-item ${active ? 'active' : ''}`}>
            <Icon size={18} />
            <span>{label}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar-card">
        <p className="eyebrow">Response SLA</p>
        <strong>92%</strong>
        <span>Complaints handled within 24 hours.</span>
      </div>
    </aside>
  );
}