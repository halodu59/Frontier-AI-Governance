<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Frontier AI Risk Dashboard</title>
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />

<style>
/* ── Theme Variables ──────────────────────────────────────────────────────── */
:root {
  --font: 'Plus Jakarta Sans', sans-serif;
  --sidebar-w: 220px;
  --header-h: 56px;
  --radius: 12px;
  --transition: 0.2s ease;
}
[data-theme="dark"] {
  --bg-primary:   #0b0d14;
  --bg-secondary: #111420;
  --bg-card:      #161925;
  --bg-hover:     #1c2030;
  --border:       #1e2438;
  --text-primary: #e4e8f5;
  --text-secondary:#8b91ad;
  --text-muted:   #4a506a;
  --accent:       #4f7efe;
  --sidebar-bg:   #0e1019;
}
[data-theme="light"] {
  --bg-primary:   #f0f2f8;
  --bg-secondary: #e6e9f4;
  --bg-card:      #ffffff;
  --bg-hover:     #eef0fb;
  --border:       #d8dced;
  --text-primary: #141828;
  --text-secondary:#4a5270;
  --text-muted:   #9ba3c0;
  --accent:       #3b6ef0;
  --sidebar-bg:   #e8ebf5;
}

/* ── Reset & Base ─────────────────────────────────────────────────────────── */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
body {
  font-family: var(--font);
  background: var(--bg-primary);
  color: var(--text-primary);
  min-height: 100vh;
  -webkit-font-smoothing: antialiased;
  transition: background var(--transition), color var(--transition);
}
h1,h2,h3,h4 { font-family: var(--font); }
input, textarea, select, button { font-family: var(--font); }
::-webkit-scrollbar { width: 6px; height: 6px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb { background: var(--border); border-radius: 99px; }

/* ── Layout ───────────────────────────────────────────────────────────────── */
#app { display: flex; min-height: 100vh; }

.sidebar {
  width: var(--sidebar-w);
  background: var(--sidebar-bg);
  border-right: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  position: fixed;
  top: 0; left: 0; bottom: 0;
  z-index: 100;
  transition: background var(--transition);
  overflow: hidden;
}

.main-area {
  margin-left: var(--sidebar-w);
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.topbar {
  height: var(--header-h);
  background: var(--bg-card);
  border-bottom: 1px solid var(--border);
  display: flex;
  align-items: center;
  padding: 0 24px;
  gap: 12px;
  position: sticky;
  top: 0;
  z-index: 90;
  transition: background var(--transition);
}

.page-content {
  padding: 28px 28px 48px;
  flex: 1;
}

/* ── Sidebar ──────────────────────────────────────────────────────────────── */
.sidebar-logo {
  padding: 16px 18px;
  border-bottom: 1px solid var(--border);
  display: flex;
  align-items: center;
  gap: 10px;
}
.sidebar-logo-icon {
  width: 32px; height: 32px; border-radius: 8px;
  background: linear-gradient(135deg, #4f7efe, #a78bfa);
  display: flex; align-items: center; justify-content: center;
  flex-shrink: 0;
}
.sidebar-logo-text {
  font-size: 13px; font-weight: 800; line-height: 1.2;
  color: var(--text-primary);
}
.sidebar-logo-sub {
  font-size: 10px; color: var(--text-muted); font-weight: 500;
}
.sidebar-nav {
  flex: 1;
  padding: 12px 10px;
  display: flex;
  flex-direction: column;
  gap: 2px;
  overflow-y: auto;
}
.nav-section-label {
  font-size: 9px; font-weight: 700; letter-spacing: 0.1em;
  text-transform: uppercase; color: var(--text-muted);
  padding: 10px 8px 4px;
}
.nav-item {
  display: flex; align-items: center; gap: 9px;
  padding: 8px 10px; border-radius: 8px;
  cursor: pointer; transition: all 0.15s;
  font-size: 13px; font-weight: 600;
  color: var(--text-secondary);
  border: none; background: transparent; width: 100%; text-align: left;
}
.nav-item:hover { background: var(--bg-hover); color: var(--text-primary); }
.nav-item.active {
  background: var(--accent)18;
  color: var(--accent);
}
.nav-item .badge {
  margin-left: auto;
  font-size: 10px; font-weight: 700;
  padding: 1px 6px; border-radius: 99px;
  background: var(--accent)25; color: var(--accent);
}
.nav-item.active .badge { background: var(--accent)35; }
.sidebar-footer {
  padding: 12px 10px;
  border-top: 1px solid var(--border);
  display: flex; align-items: center; gap: 10px;
}
.avatar {
  width: 30px; height: 30px; border-radius: 50%;
  background: linear-gradient(135deg, #4f7efe, #a78bfa);
  display: flex; align-items: center; justify-content: center;
  font-size: 12px; font-weight: 800; color: white; flex-shrink: 0;
}
.avatar-info { flex: 1; min-width: 0; }
.avatar-name { font-size: 12px; font-weight: 700; color: var(--text-primary); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.avatar-role { font-size: 10px; color: var(--text-muted); }

/* ── Cards & Buttons ──────────────────────────────────────────────────────── */
.card {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  transition: background var(--transition);
}
.btn-primary {
  display: inline-flex; align-items: center; justify-content: center; gap: 6px;
  padding: 8px 18px; border-radius: 8px; border: none; cursor: pointer;
  font-size: 13px; font-weight: 700; font-family: var(--font);
  background: var(--accent); color: white;
  transition: opacity 0.15s, transform 0.1s;
}
.btn-primary:hover { opacity: 0.88; }
.btn-primary:active { transform: scale(0.97); }
.btn-ghost {
  display: inline-flex; align-items: center; justify-content: center; gap: 6px;
  padding: 7px 14px; border-radius: 8px; cursor: pointer;
  font-size: 13px; font-weight: 600; font-family: var(--font);
  background: transparent; color: var(--text-secondary);
  border: 1px solid var(--border);
  transition: all 0.15s;
}
.btn-ghost:hover { background: var(--bg-hover); color: var(--text-primary); border-color: var(--text-muted); }

/* ── Utility ──────────────────────────────────────────────────────────────── */
.text-muted    { color: var(--text-muted); }
.text-secondary{ color: var(--text-secondary); }
</style>

<template id="__bundler_thumbnail" data-bg-color="#0b0d14">
  <svg viewBox="0 0 1200 800" xmlns="http://www.w3.org/2000/svg">
    <!-- Sidebar -->
    <rect x="0" y="0" width="180" height="800" fill="#0e1019"/>
    <rect x="18" y="20" width="28" height="28" rx="7" fill="url(#lg)"/>
    <rect x="18" y="80" width="140" height="10" rx="5" fill="#1e2438"/>
    <rect x="18" y="100" width="140" height="10" rx="5" fill="#4f7efe" opacity=".7"/>
    <rect x="18" y="120" width="140" height="10" rx="5" fill="#1e2438"/>
    <rect x="18" y="140" width="140" height="10" rx="5" fill="#1e2438"/>
    <rect x="18" y="160" width="140" height="10" rx="5" fill="#1e2438"/>
    <!-- Critical pill -->
    <rect x="18" y="680" width="140" height="60" rx="10" fill="#f43f5e18" stroke="#f43f5e44" stroke-width="1"/>
    <rect x="28" y="695" width="40" height="8" rx="4" fill="#f43f5e" opacity=".5"/>
    <text x="28" y="728" font-size="28" font-weight="900" fill="#f43f5e" font-family="sans-serif">3</text>
    <!-- Topbar -->
    <rect x="180" y="0" width="1020" height="56" fill="#161925"/>
    <rect x="200" y="16" width="120" height="14" rx="5" fill="#1e2438"/>
    <!-- KPI Cards -->
    <rect x="200" y="80" width="220" height="90" rx="12" fill="#161925" stroke="#1e2438" stroke-width="1"/>
    <rect x="440" y="80" width="220" height="90" rx="12" fill="#161925" stroke="#1e2438" stroke-width="1"/>
    <rect x="680" y="80" width="220" height="90" rx="12" fill="#161925" stroke="#1e2438" stroke-width="1"/>
    <rect x="920" y="80" width="240" height="90" rx="12" fill="#161925" stroke="#1e2438" stroke-width="1"/>
    <text x="220" y="140" font-size="36" font-weight="900" fill="#4f7efe" font-family="sans-serif">20</text>
    <text x="460" y="140" font-size="36" font-weight="900" fill="#f43f5e" font-family="sans-serif">3</text>
    <text x="700" y="140" font-size="36" font-weight="900" fill="#fb923c" font-family="sans-serif">12.4</text>
    <text x="940" y="140" font-size="36" font-weight="900" fill="#4ade80" font-family="sans-serif">10%</text>
    <!-- Heatmap card -->
    <rect x="200" y="190" width="490" height="360" rx="12" fill="#161925" stroke="#1e2438" stroke-width="1"/>
    <rect x="220" y="210" width="120" height="12" rx="4" fill="#1e2438"/>
    <!-- Heatmap grid cells -->
    <rect x="260" y="235" width="70" height="55" rx="6" fill="#f43f5e22" stroke="#f43f5e44" stroke-width="1"/>
    <rect x="340" y="235" width="70" height="55" rx="6" fill="#f43f5e22" stroke="#f43f5e44" stroke-width="1"/>
    <rect x="420" y="235" width="70" height="55" rx="6" fill="#fb923c22" stroke="#fb923c44" stroke-width="1"/>
    <rect x="500" y="235" width="70" height="55" rx="6" fill="#1e2438"/>
    <rect x="580" y="235" width="70" height="55" rx="6" fill="#1e2438"/>
    <rect x="260" y="300" width="70" height="55" rx="6" fill="#fb923c22" stroke="#fb923c44" stroke-width="1"/>
    <rect x="340" y="300" width="70" height="55" rx="6" fill="#fb923c22" stroke="#fb923c44" stroke-width="1"/>
    <rect x="420" y="300" width="70" height="55" rx="6" fill="#fbbf2422" stroke="#fbbf2444" stroke-width="1"/>
    <rect x="500" y="300" width="70" height="55" rx="6" fill="#1e2438"/>
    <rect x="580" y="300" width="70" height="55" rx="6" fill="#1e2438"/>
    <rect x="260" y="365" width="70" height="55" rx="6" fill="#fbbf2422" stroke="#fbbf2444" stroke-width="1"/>
    <rect x="340" y="365" width="70" height="55" rx="6" fill="#1e2438"/>
    <rect x="420" y="365" width="70" height="55" rx="6" fill="#1e2438"/>
    <rect x="500" y="365" width="70" height="55" rx="6" fill="#1e2438"/>
    <rect x="580" y="365" width="70" height="55" rx="6" fill="#1e2438"/>
    <!-- Category card -->
    <rect x="710" y="190" width="450" height="360" rx="12" fill="#161925" stroke="#1e2438" stroke-width="1"/>
    <rect x="730" y="210" width="100" height="12" rx="4" fill="#1e2438"/>
    <!-- Donut placeholder -->
    <circle cx="810" cy="360" r="60" fill="none" stroke="#4f7efe" stroke-width="22" stroke-dasharray="180 200"/>
    <circle cx="810" cy="360" r="60" fill="none" stroke="#f43f5e" stroke-width="22" stroke-dasharray="80 300" stroke-dashoffset="-180"/>
    <circle cx="810" cy="360" r="60" fill="none" stroke="#fb923c" stroke-width="22" stroke-dasharray="50 330" stroke-dashoffset="-260"/>
    <!-- Bars -->
    <rect x="900" y="290" width="120" height="16" rx="4" fill="#f43f5e" opacity=".8"/>
    <rect x="900" y="315" width="100" height="16" rx="4" fill="#fbbf24" opacity=".8"/>
    <rect x="900" y="340" width="80" height="16" rx="4" fill="#fb923c" opacity=".8"/>
    <rect x="900" y="365" width="60" height="16" rx="4" fill="#a78bfa" opacity=".8"/>
    <rect x="900" y="390" width="55" height="16" rx="4" fill="#34d399" opacity=".8"/>
    <!-- Gradient def -->
    <defs>
      <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#4f7efe"/>
        <stop offset="100%" stop-color="#a78bfa"/>
      </linearGradient>
    </defs>
  </svg>
</template>
</head>
<body data-theme="dark">

<div id="app"></div>

<!-- Data -->
<script src="ai-risk-data.js"></script>

<!-- React + Babel -->
<script src="https://unpkg.com/react@18.3.1/umd/react.development.js" integrity="sha384-hD6/rw4ppMLGNu3tX5cjIb+uRZ7UkRJ6BPkLpg4hAu/6onKUg4lLsHAs9EBPT82L" crossorigin="anonymous"></script>
<script src="https://unpkg.com/react-dom@18.3.1/umd/react-dom.development.js" integrity="sha384-u6aeetuaXnQ38mYT8rp6sbXaQe3NL9t+IBXmnYxwkUI2Hw4bsp2Wvmx4yRQF1uAm" crossorigin="anonymous"></script>
<script src="https://unpkg.com/@babel/standalone@7.29.0/babel.min.js" integrity="sha384-m08KidiNqLdpJqLq95G/LEi8Qvjl/xUYll3QILypMoQ65QorJ9Lvtp2RXYGBFj1y" crossorigin="anonymous"></script>

<!-- Components (order matters) -->
<script type="text/babel" src="ai-risk-shared.jsx"></script>
<script type="text/babel" src="tweaks-panel.jsx"></script>
<script type="text/babel" src="ai-risk-pages-1.jsx"></script>
<script type="text/babel" src="ai-risk-pages-2.jsx"></script>
<script type="text/babel" src="ai-risk-pages-3.jsx"></script>

<!-- Main App -->
<script type="text/babel">

const { useState, useMemo, useEffect } = React;

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "theme": "dark",
  "accentColor": "#4f7efe",
  "density": "comfortable"
} /*EDITMODE-END*/;

const NAV_ITEMS = [
{ id: 'overview', label: 'Overview', icon: 'home', badge: null },
{ id: 'register', label: 'Risk Register', icon: 'table', badge: null },
{ id: 'analysis', label: 'Analysis', icon: 'barChart', badge: null },
{ id: 'mitigation', label: 'Mitigation', icon: 'timeline', badge: null },
{ id: 'deployment', label: 'Deployment', icon: 'checkCircle', badge: null },
{ id: 'scenario', label: 'Scenario Sim', icon: 'sliders', badge: null },
{ id: 'governance', label: 'Governance', icon: 'shield', badge: null }];


function App() {
  const [page, setPage] = useState('overview');
  const [risks, setRisks] = useState(() => window.RISK_DATA.INITIAL_RISKS);
  const [theme, setTheme] = useState(TWEAK_DEFAULTS.theme);
  const { TweaksPanel, TweakSection, TweakRadio, TweakColor, TweakToggle } = window;
  const useTweaksHook = window.useTweaks;

  const [tweaks, setTweak] = useTweaksHook(TWEAK_DEFAULTS);

  // Sync theme
  useEffect(() => {
    document.body.setAttribute('data-theme', tweaks.theme);
    // Apply accent color
    document.documentElement.style.setProperty('--accent', tweaks.accentColor);
    document.documentElement.style.setProperty('--accent-rgb', tweaks.accentColor);
  }, [tweaks.theme, tweaks.accentColor]);

  // Nav badge counts
  const kpis = useMemo(() => window.RISK_DATA.computeKPIs(risks), [risks]);
  const navItems = NAV_ITEMS.map((n) => {
    if (n.id === 'register') return { ...n, badge: risks.length };
    if (n.id === 'governance') return { ...n, badge: risks.filter((r) => r.approvalStatus === 'Pending').length || null };
    return n;
  });

  const PAGE_TITLES = {
    overview: 'Risk Overview',
    register: 'Risk Register',
    analysis: 'Risk Analysis',
    mitigation: 'Mitigation Tracking',
    deployment: 'Deployment Decision',
    scenario: 'Scenario Simulation',
    governance: 'Governance'
  };

  const renderPage = () => {
    const props = { risks, setRisks };
    switch (page) {
      case 'overview':return <OverviewPage {...props} />;
      case 'register':return <RegisterPage {...props} />;
      case 'analysis':return <AnalysisPage {...props} />;
      case 'mitigation':return <MitigationPage {...props} />;
      case 'deployment':return <DeploymentPage {...props} />;
      case 'scenario':return <ScenarioPage {...props} />;
      case 'governance':return <GovernancePage {...props} />;
      default:return <OverviewPage {...props} />;
    }
  };

  return (
    <div id="app" style={{ display: 'flex', minHeight: '100vh' }}>

      {/* ── Sidebar ──────────────────────────────────────────────────────── */}
      <aside className="sidebar">
        <div className="sidebar-logo">
          <div className="sidebar-logo-icon">
            <Icon name="shield" size={16} style={{ color: 'white' }} />
          </div>
          <div>
            <div className="sidebar-logo-text">AI Risk Hub</div>
            <div className="sidebar-logo-sub">Frontier AI · Consulting</div>
          </div>
        </div>

        <nav className="sidebar-nav">
          <div className="nav-section-label">Dashboard</div>
          {navItems.slice(0, 4).map((n) =>
          <button key={n.id} className={`nav-item${page === n.id ? ' active' : ''}`}
          onClick={() => setPage(n.id)}>
              <Icon name={n.icon} size={15} />
              {n.label}
              {n.badge ? <span className="badge">{n.badge}</span> : null}
            </button>
          )}
          <div className="nav-section-label">Advanced</div>
          {navItems.slice(4).map((n) =>
          <button key={n.id} className={`nav-item${page === n.id ? ' active' : ''}`}
          onClick={() => setPage(n.id)}>
              <Icon name={n.icon} size={15} />
              {n.label}
              {n.badge ? <span className="badge">{n.badge}</span> : null}
            </button>
          )}
        </nav>

        {/* Risk pulse indicator */}
        <div style={{ padding: '10px 14px', margin: '0 10px 10px',
          borderRadius: 10, background: '#f43f5e12', border: '1px solid #f43f5e30' }}>
          <div style={{ fontSize: 10, fontWeight: 700, color: '#f43f5e',
            textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 4 }}>
            Critical Risks
          </div>
          <div style={{ fontSize: 22, fontWeight: 900, color: '#f43f5e', lineHeight: 1 }}>{kpis.critical}</div>
          <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 2 }}>Require immediate action</div>
          <div style={{ marginTop: 8 }}>
            <ProgressBar value={kpis.pctMitigated} color="#4ade80" height={4} />
            <div style={{ fontSize: 9, color: 'var(--text-muted)', marginTop: 3 }}>{kpis.pctMitigated}% mitigated</div>
          </div>
        </div>

        <div className="sidebar-footer">
          <div className="avatar">MV</div>
          <div className="avatar-info">
            <div className="avatar-name">Matthieu Vanhille</div>
            <div className="avatar-role">Risk Lead Manager</div>
          </div>
        </div>
      </aside>

      {/* ── Main ─────────────────────────────────────────────────────────── */}
      <div className="main-area">

        {/* Topbar */}
        <header className="topbar">
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: 16, fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1 }}>
              {PAGE_TITLES[page]}
            </span>
            <span style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>
              AI Risk Hub &rsaquo; {PAGE_TITLES[page]}
            </span>
          </div>

          {/* Stats strip */}
          <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
            {[
            [`${kpis.total}`, 'Total Risks', 'var(--text-primary)'],
            [`${kpis.critical}`, 'Critical', '#f43f5e'],
            [`${kpis.avgScore}`, 'Avg Score', '#fb923c'],
            [`${kpis.pctMitigated}%`, 'Mitigated', '#4ade80']].
            map(([v, l, c]) =>
            <div key={l} style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 15, fontWeight: 800, color: c, lineHeight: 1 }}>{v}</div>
                <div style={{ fontSize: 9, color: 'var(--text-muted)', fontWeight: 600,
                textTransform: 'uppercase', letterSpacing: '0.06em', marginTop: 1 }}>{l}</div>
              </div>
            )}
          </div>

          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <button className="btn-ghost" style={{ padding: '6px 10px', fontSize: 12, gap: 5 }}
            onClick={() => setTweak('theme', tweaks.theme === 'dark' ? 'light' : 'dark')}>
              <Icon name={tweaks.theme === 'dark' ? 'sun' : 'moon'} size={14} />
              {tweaks.theme === 'dark' ? 'Light' : 'Dark'}
            </button>
            <button className="btn-ghost" style={{ padding: '6px 10px', fontSize: 12 }}>
              <Icon name="download" size={14} /> Export
            </button>
          </div>
        </header>

        {/* Page */}
        <main className="page-content">
          {renderPage()}
        </main>
      </div>

      {/* ── Tweaks Panel — manages own open/close via host protocol ─────── */}
      <TweaksPanel>
        <TweakSection title="Appearance">
          <TweakRadio label="Theme" id="theme"
          options={[{ label: 'Dark', value: 'dark' }, { label: 'Light', value: 'light' }]}
          value={tweaks.theme} onChange={(v) => setTweak('theme', v)} />
          <TweakColor label="Accent Color" id="accentColor"
          value={tweaks.accentColor} onChange={(v) => setTweak('accentColor', v)} />
          <TweakRadio label="Density" id="density"
          options={[{ label: 'Compact', value: 'compact' }, { label: 'Comfortable', value: 'comfortable' }]}
          value={tweaks.density} onChange={(v) => setTweak('density', v)} />
        </TweakSection>
        <TweakSection title="Data">
          <TweakToggle label="Show Demo Data" id="demoData"
          value={true} onChange={() => {}} />
        </TweakSection>
      </TweaksPanel>
    </div>);

}

const root = ReactDOM.createRoot(document.getElementById('app'));
root.render(<App />);
</script>
</body>
</html>
