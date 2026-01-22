import React, { useState } from 'react';
import {
  LayoutDashboard,
  FileText,
  Settings,
  Activity,
  ChevronRight,
  TrendingUp,
  Zap,
  Clock,
  ExternalLink
} from 'lucide-react';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('insights');

  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '3rem' }}>
          <div style={{
            width: '32px',
            height: '32px',
            background: 'linear-gradient(135deg, #007bff, #00d4ff)',
            borderRadius: '8px'
          }} />
          <h2 style={{ fontSize: '1.25rem' }}>ViralTone X</h2>
        </div>

        <nav style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <NavItem
            icon={<LayoutDashboard size={20} />}
            label="Overview"
            active={activeTab === 'overview'}
            onClick={() => setActiveTab('overview')}
          />
          <NavItem
            icon={<Activity size={20} />}
            label="Insights"
            active={activeTab === 'insights'}
            onClick={() => setActiveTab('insights')}
          />
          <NavItem
            icon={<FileText size={20} />}
            label="Drafts"
            active={activeTab === 'drafts'}
            onClick={() => setActiveTab('drafts')}
          />
          <NavItem
            icon={<Settings size={20} />}
            label="Settings"
            active={activeTab === 'settings'}
            onClick={() => setActiveTab('settings')}
          />
        </nav>

        <div style={{ marginTop: 'auto', padding: '1rem', background: 'rgba(255, 255, 255, 0.02)', borderRadius: '12px' }}>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Next Generation In:</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '4px' }}>
            <Clock size={14} color="#007bff" />
            <span style={{ fontWeight: 600 }}>02:45:12</span>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
          <div>
            <h1 style={{ fontSize: '2rem' }}>Deep Analysis</h1>
            <p style={{ color: 'var(--text-secondary)' }}>Monitoring "Recent Article Challenge" conversation</p>
          </div>
          <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Zap size={18} /> Run Analysis Now
          </button>
        </header>

        {/* Stats Grid */}
        <div className="grid-stats">
          <StatCard icon={<TrendingUp color="#007bff" />} label="Avg. Viral Score" value="78.4" trend="+12%" />
          <StatCard icon={<FileText color="#28a745" />} label="Analyzed Posts" value="1,240" trend="+45" />
          <StatCard icon={<Zap color="#ffc107" />} label="Top Hook" value="Data Shock" trend="High Signal" />
        </div>

        {/* Content Section */}
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
          <div className="glass-card">
            <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Zap size={20} color="#007bff" /> Latest Insights
            </h3>

            <section style={{ marginBottom: '2rem' }}>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>DOMINANT TONES</p>
              <div style={{ display: 'flex', flexWrap: 'wrap' }}>
                <span className="insight-chip">Confident (84)</span>
                <span className="insight-chip">Skeptical (62)</span>
                <span className="insight-chip">Urgent (45)</span>
              </div>
            </section>

            <section>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>TOP TOPIC ANGLES</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <AngleItem label="The hidden cost of manual content curation" signal="Strong" />
                <AngleItem label="Why distribution matters more than quality in 2026" signal="Trending" />
                <AngleItem label="How AI-first editors are replacing newsrooms" signal="Emerging" />
              </div>
            </section>
          </div>

          <div className="glass-card">
            <h3 style={{ marginBottom: '1.5rem' }}>Recent Drafts</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <DraftItem title="The Distribution Fallacy" date="2h ago" />
              <DraftItem title="Why Your Hooks Are Failing" date="6h ago" />
              <DraftItem title="Data: The New Editor" date="10h ago" />
            </div>
            <button style={{ width: '100%', marginTop: '1.5rem', background: 'transparent', border: '1px solid var(--border-color)', color: 'var(--text-secondary)' }}>
              View All Drafts
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

const NavItem = ({ icon, label, active, onClick }) => (
  <div
    onClick={onClick}
    style={{
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      padding: '12px 16px',
      borderRadius: '10px',
      cursor: 'pointer',
      background: active ? 'rgba(0, 123, 255, 0.1)' : 'transparent',
      color: active ? '#007bff' : 'var(--text-secondary)',
      transition: 'all 0.2s ease'
    }}
    className="nav-item"
  >
    {icon}
    <span style={{ fontWeight: active ? 600 : 500 }}>{label}</span>
  </div>
);

const StatCard = ({ icon, label, value, trend }) => (
  <div className="glass-card">
    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
      <div style={{ padding: '8px', background: 'rgba(255, 255, 255, 0.05)', borderRadius: '8px' }}>{icon}</div>
      <span style={{ color: '#28a745', fontSize: '0.875rem', fontWeight: 600 }}>{trend}</span>
    </div>
    <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>{label}</p>
    <h2 style={{ fontSize: '1.5rem', marginTop: '4px' }}>{value}</h2>
  </div>
);

const AngleItem = ({ label, signal }) => (
  <div style={{
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '12px',
    background: 'rgba(255, 255, 255, 0.02)',
    borderRadius: '10px'
  }}>
    <span style={{ fontSize: '0.9rem' }}>{label}</span>
    <span style={{
      fontSize: '0.7rem',
      padding: '2px 8px',
      borderRadius: '4px',
      background: signal === 'Strong' ? 'rgba(40, 167, 69, 0.1)' : 'rgba(0, 123, 255, 0.1)',
      color: signal === 'Strong' ? '#28a745' : '#007bff'
    }}>{signal}</span>
  </div>
);

const DraftItem = ({ title, date }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
    <div>
      <h4 style={{ fontSize: '0.9rem', fontWeight: 600 }}>{title}</h4>
      <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{date}</p>
    </div>
    <ChevronRight size={16} color="var(--text-secondary)" />
  </div>
);

export default Dashboard;
