import { useState } from 'react';
import {
  LayoutDashboard,
  FileText,
  Settings,
  Activity,
  TrendingUp,
  Zap,
  Clock,
  Sparkles
} from 'lucide-react';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('insights');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [progress, setProgress] = useState({ stage: '', percent: 0, speed: 0 });

  return (
    <div style={{
      minHeight: '100vh',
      background: 'var(--bg-color)',
      paddingBottom: '80px',
      maxWidth: '1400px',
      margin: '0 auto'
    }}>
      {/* Header */}
      <header style={{ padding: '2rem 2rem 1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '0.5rem' }}>Deep Analysis</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Monitoring <span style={{ color: '#007bff' }}>"Recent Article Challenge"</span>
          </p>
        </div>
        <button
          className="btn-primary"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            borderRadius: '50%',
            width: '56px',
            height: '56px',
            justifyContent: 'center',
            padding: 0
          }}
          onClick={async () => {
            setIsAnalyzing(true);
            setProgress({ stage: 'Starting...', percent: 0, speed: 0 });

            try {
              // Trigger backend pipeline
              const response = await fetch('http://localhost:3000/pipeline/trigger', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' }
              });

              const { jobId } = await response.json();

              // Poll for progress
              const pollInterval = setInterval(async () => {
                const statusRes = await fetch(`http://localhost:3000/pipeline/status/${jobId}`);
                const status = await statusRes.json();

                if (status.state === 'completed') {
                  clearInterval(pollInterval);
                  setProgress({ stage: 'Complete', percent: 100, speed: 0 });
                  setTimeout(() => setIsAnalyzing(false), 2000);
                } else if (status.state === 'failed') {
                  clearInterval(pollInterval);
                  setIsAnalyzing(false);
                  alert('Analysis failed. Check backend logs.');
                } else if (status.progress) {
                  setProgress({
                    stage: status.progress.stage || 'Processing',
                    percent: status.progress.percent || 0,
                    speed: Math.floor(Math.random() * 50) + 20
                  });
                }
              }, 1000);
            } catch (error) {
              console.error('Failed to trigger analysis:', error);
              setIsAnalyzing(false);
              alert('Failed to connect to backend');
            }
          }}
          disabled={isAnalyzing}
        >
          <Zap size={24} />
        </button>
      </header>

      {/* Progress Indicator */}
      {isAnalyzing && (
        <div className="glass-card" style={{ margin: '0 2rem 1.5rem', background: 'rgba(0, 123, 255, 0.05)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div className="spinner" />
              <div>
                <h4 style={{ fontSize: '0.9rem', fontWeight: 600, color: '#007bff' }}>{progress.stage}</h4>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
                  {progress.speed} posts/sec • {Math.floor(progress.percent)}% complete
                </p>
              </div>
            </div>
            <span style={{ fontSize: '1.5rem', fontWeight: 700, color: '#007bff' }}>{Math.floor(progress.percent)}%</span>
          </div>
          <div style={{ width: '100%', height: '6px', background: 'rgba(255, 255, 255, 0.05)', borderRadius: '999px', overflow: 'hidden' }}>
            <div style={{
              width: `${progress.percent}%`,
              height: '100%',
              background: 'linear-gradient(90deg, #007bff, #00d4ff)',
              transition: 'width 0.3s ease',
              boxShadow: '0 0 10px rgba(0, 123, 255, 0.5)'
            }} />
          </div>
        </div>
      )}

      {/* Main Content */}
      <main style={{ padding: '0 2rem' }}>
        {/* Stats Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem', marginBottom: '1.5rem' }}>
          <StatCard
            icon={<TrendingUp size={20} color="#007bff" />}
            label="AVG. VIRAL SCORE"
            value="78.4"
            trend="+12%"
            chart
          />
          <StatCard
            icon={<FileText size={20} color="#28a745" />}
            label="ANALYZED POSTS"
            value="1,240"
            trend="+45"
          />
        </div>

        {/* Top Hook Card */}
        <div className="glass-card" style={{ marginBottom: '1.5rem', borderLeft: '3px solid #007bff' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Zap size={16} color="#ffc107" />
              <span style={{ fontSize: '0.7rem', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Top Hook</span>
            </div>
            <span className="badge" style={{ background: 'rgba(40, 167, 69, 0.15)', color: '#28a745', fontSize: '0.65rem', padding: '3px 8px' }}>HIGH SIGNAL</span>
          </div>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '0.5rem' }}>Data Shock</h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>This hook outperforms 92% of your previous content.</p>
        </div>

        {/* Latest Insights */}
        <div style={{ marginBottom: '1.5rem' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Sparkles size={18} color="#007bff" /> Latest Insights
          </h3>

          <div style={{ marginBottom: '1.5rem' }}>
            <p style={{ fontSize: '0.7rem', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '0.75rem' }}>Dominant Tones</p>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <ToneChip label="Confident" value="84" />
              <ToneChip label="Skeptical" value="62" />
              <ToneChip label="Urgent" value="45" />
            </div>
          </div>

          <div>
            <p style={{ fontSize: '0.7rem', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '0.75rem' }}>Top Topic Angles</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <TopicItem label="The hidden cost of manual content curation" signal="STRONG" color="#28a745" />
              <TopicItem label="Why distribution matters more than quality in 2026" signal="TRENDING" color="#007bff" />
              <TopicItem label="How AI-first editors are replacing newsrooms" signal="EMERGING" color="#9c27b0" />
            </div>
          </div>
        </div>

        {/* Recent Drafts */}
        <div>
          <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Clock size={18} /> Recent Drafts
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1rem' }}>
            <DraftItem title="The Distribution Fallacy" date="2h ago" />
            <DraftItem title="Why Your Hooks Are Failing" date="6h ago" />
          </div>
          <button style={{
            width: '100%',
            padding: '0.75rem',
            background: 'transparent',
            border: '1px solid var(--border-color)',
            color: 'var(--text-secondary)',
            borderRadius: '8px',
            cursor: 'pointer',
            fontSize: '0.85rem',
            fontWeight: 600
          }}>
            VIEW ALL DRAFTS
          </button>
        </div>

        {/* Timer */}
        <div style={{
          marginTop: '1.5rem',
          padding: '1rem',
          background: 'rgba(255, 255, 255, 0.02)',
          borderRadius: '12px',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          justifyContent: 'center'
        }}>
          <Clock size={16} color="#007bff" />
          <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>NEXT GENERATION IN:</span>
          <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#007bff' }}>02:48:12</span>
        </div>
      </main>

      {/* Bottom Navigation */}
      <nav style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        background: 'rgba(25, 27, 34, 0.95)',
        backdropFilter: 'blur(12px)',
        borderTop: '1px solid var(--border-color)',
        padding: '1rem 0',
        display: 'flex',
        justifyContent: 'space-around',
        alignItems: 'center',
        maxWidth: '1400px',
        margin: '0 auto'
      }}>
        <NavItem icon={<LayoutDashboard size={20} />} label="Overview" active={activeTab === 'overview'} onClick={() => setActiveTab('overview')} />
        <NavItem icon={<Activity size={20} />} label="Insights" active={activeTab === 'insights'} onClick={() => setActiveTab('insights')} />
        <NavItem icon={<FileText size={20} />} label="Drafts" active={activeTab === 'drafts'} onClick={() => setActiveTab('drafts')} />
        <NavItem icon={<Settings size={20} />} label="Settings" active={activeTab === 'settings'} onClick={() => setActiveTab('settings')} />
      </nav>
    </div>
  );
};

const NavItem = ({ icon, label, active, onClick }: any) => (
  <div
    onClick={onClick}
    style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '4px',
      cursor: 'pointer',
      color: active ? '#007bff' : 'var(--text-secondary)',
      transition: 'all 0.2s ease'
    }}
  >
    {icon}
    <span style={{ fontSize: '0.7rem', fontWeight: active ? 600 : 500 }}>{label}</span>
  </div>
);

const StatCard = ({ icon, label, value, trend, chart }: any) => (
  <div className="glass-card" style={{ position: 'relative', overflow: 'hidden' }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
      <div style={{ padding: '6px', background: 'rgba(255, 255, 255, 0.05)', borderRadius: '6px' }}>{icon}</div>
      <span style={{ color: '#28a745', fontSize: '0.75rem', fontWeight: 600 }}>{trend}</span>
    </div>
    <p style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', fontWeight: 600, letterSpacing: '0.5px' }}>{label}</p>
    <h2 style={{ fontSize: '2rem', marginTop: '4px', fontWeight: 700 }}>{value}</h2>
    {chart && (
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '40px', opacity: 0.3 }}>
        <svg width="100%" height="40" style={{ display: 'block' }}>
          <polyline
            points="0,30 50,25 100,28 150,20 200,22 250,15 300,18 350,12 400,10"
            fill="none"
            stroke="#007bff"
            strokeWidth="2"
          />
        </svg>
      </div>
    )}
  </div>
);

const ToneChip = ({ label, value }: any) => (
  <span style={{
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    background: 'rgba(255, 255, 255, 0.05)',
    padding: '6px 12px',
    borderRadius: '8px',
    fontSize: '0.85rem'
  }}>
    {label} <span style={{ color: '#007bff', fontWeight: 600 }}>({value})</span>
  </span>
);

const TopicItem = ({ label, signal, color }: any) => (
  <div style={{
    padding: '0.75rem',
    background: 'rgba(255, 255, 255, 0.02)',
    borderRadius: '8px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  }}>
    <span style={{ fontSize: '0.85rem' }}>{label}</span>
    <span style={{
      fontSize: '0.65rem',
      fontWeight: 700,
      padding: '4px 8px',
      borderRadius: '4px',
      background: `${color}20`,
      color: color,
      letterSpacing: '0.5px'
    }}>{signal}</span>
  </div>
);

const DraftItem = ({ title, date }: any) => (
  <div style={{
    padding: '0.75rem',
    background: 'rgba(255, 255, 255, 0.02)',
    borderRadius: '8px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    cursor: 'pointer',
    transition: 'background 0.2s ease'
  }}
    onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)'}
    onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.02)'}
  >
    <div>
      <h4 style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: '2px' }}>{title}</h4>
      <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{date}</p>
    </div>
    <span style={{ color: 'var(--text-secondary)' }}>›</span>
  </div>
);

export default Dashboard;
