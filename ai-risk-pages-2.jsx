// ─── Overview Page ────────────────────────────────────────────────────────────
const { useState: useState1, useMemo: useMemo1 } = React;
const { computeKPIs, getHeatmapData, getCategoryBreakdown, getRiskColor, getRiskLevel, TIMELINE_RISKS } = window.RISK_DATA;

function HeatmapCell({ s, l, data, onHover, hovered }) {
  const key = `${s}-${l}`;
  const cell = data[key] || { count: 0, score: s * l, risks: [] };
  const score = s * l;
  const color = getRiskColor(score);
  const isEmpty = cell.count === 0;
  const isHov = hovered === key;
  return (
    <div onMouseEnter={() => onHover(key)} onMouseLeave={() => onHover(null)}
      style={{
        width: '100%', aspectRatio: '1', borderRadius: 8,
        background: isEmpty ? 'var(--bg-secondary)' : color + '30',
        border: `1px solid ${isEmpty ? 'var(--border)' : color + '60'}`,
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        justifyContent: 'center', cursor: cell.count > 0 ? 'pointer' : 'default',
        transition: 'all 0.15s', position: 'relative',
        transform: isHov ? 'scale(1.06)' : 'scale(1)',
        boxShadow: isHov ? `0 0 0 2px ${color}` : 'none',
      }}>
      {cell.count > 0 && (
        <>
          <span style={{ fontSize: 18, fontWeight: 800, color, lineHeight: 1 }}>{cell.count}</span>
          <span style={{ fontSize: 9, color, fontWeight: 600, opacity: 0.8 }}>risk{cell.count > 1 ? 's' : ''}</span>
        </>
      )}
    </div>
  );
}

function RiskHeatmap({ risks }) {
  const [hovered, setHovered] = useState1(null);
  const data = useMemo1(() => getHeatmapData(risks), [risks]);
  const hoveredCell = hovered ? data[hovered] : null;

  return (
    <div>
      <div style={{ display: 'flex', gap: 12 }}>
        {/* Y-axis label */}
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
          paddingBottom: 28, paddingTop: 4, alignItems: 'flex-end' }}>
          {[5,4,3,2,1].map(s => (
            <span key={s} style={{ fontSize: 11, color: 'var(--text-muted)', width: 14, textAlign: 'right' }}>{s}</span>
          ))}
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 6 }}>
            {[5,4,3,2,1].flatMap(s =>
              [1,2,3,4,5].map(l => (
                <HeatmapCell key={`${s}-${l}`} s={s} l={l} data={data}
                  onHover={setHovered} hovered={hovered} />
              ))
            )}
          </div>
          {/* X-axis */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 6, marginTop: 6 }}>
            {[1,2,3,4,5].map(l => (
              <span key={l} style={{ fontSize: 11, color: 'var(--text-muted)', textAlign: 'center' }}>{l}</span>
            ))}
          </div>
        </div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4 }}>
        <span style={{ fontSize: 11, color: 'var(--text-muted)', paddingLeft: 26 }}>↑ Severity</span>
        <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>Likelihood →</span>
      </div>

      {/* Tooltip */}
      {hoveredCell && hoveredCell.count > 0 && (
        <div className="card" style={{ marginTop: 12, padding: '10px 14px', borderRadius: 10,
          border: `1px solid ${getRiskColor(hoveredCell.score)}50` }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
            <span style={{ fontSize: 12, fontWeight: 700, color: getRiskColor(hoveredCell.score) }}>
              Score {hoveredCell.score} — {getRiskLevel(hoveredCell.score).toUpperCase()}
            </span>
            <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{hoveredCell.count} risk(s)</span>
          </div>
          {hoveredCell.risks.map(r => (
            <div key={r.id} style={{ fontSize: 11, color: 'var(--text-secondary)', paddingLeft: 8,
              borderLeft: `2px solid ${getRiskColor(hoveredCell.score)}60`, marginBottom: 2 }}>
              {r.id} · {r.title}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function MiniLineChart({ data }) {
  const w = 100, h = 36;
  const vals = data.map(d => d.total);
  const max = Math.max(...vals);
  const pts = vals.map((v, i) => {
    const x = (i / (vals.length - 1)) * w;
    const y = h - (v / max) * (h - 4) - 2;
    return `${x},${y}`;
  }).join(' ');
  const area = `0,${h} ${pts} ${w},${h}`;

  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ overflow: 'hidden' }}>
      <defs>
        <linearGradient id="lg1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4f7efe" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#4f7efe" stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={area} fill="url(#lg1)" />
      <polyline points={pts} fill="none" stroke="#4f7efe" strokeWidth="2"
        strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function OverviewPage({ risks }) {
  const kpis = useMemo1(() => computeKPIs(risks), [risks]);
  const catData = useMemo1(() => getCategoryBreakdown(risks), [risks]);
  const byLevel = useMemo1(() => {
    const levels = { critical: 0, high: 0, medium: 0, low: 0 };
    risks.forEach(r => levels[getRiskLevel(r.riskScore)]++);
    return [
      { name: 'Critical', count: levels.critical, color: '#f43f5e' },
      { name: 'High', count: levels.high, color: '#fb923c' },
      { name: 'Medium', count: levels.medium, color: '#fbbf24' },
      { name: 'Low', count: levels.low, color: '#4ade80' },
    ];
  }, [risks]);

  return (
    <div>
      <SectionHeader title="Risk Overview"
        sub="Consolidated view of all frontier AI risks across active projects" />

      {/* KPI Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: 24 }}>
        <KPICard label="Total Risks" value={kpis.total} icon="layers"
          accent="#4f7efe" sub="Across all projects" trend={2} />
        <KPICard label="Critical Risks" value={kpis.critical} icon="alertTriangle"
          accent="#f43f5e" sub="Score ≥ 20 (immediate action)" trend={0} />
        <KPICard label="Avg Risk Score" value={kpis.avgScore} icon="target"
          accent="#fb923c" sub="Out of max 25" />
        <KPICard label="Mitigated" value={`${kpis.pctMitigated}%`} icon="checkCircle"
          accent="#4ade80" sub="Closed or fully mitigated" trend={-8} />
      </div>

      {/* Main Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>

        {/* Heatmap */}
        <div className="card" style={{ padding: 20 }}>
          <div style={{ marginBottom: 14 }}>
            <h3 style={{ margin: 0, fontSize: 14, fontWeight: 700 }}>Risk Heatmap</h3>
            <p className="text-muted" style={{ margin: '3px 0 0', fontSize: 12 }}>Severity × Likelihood</p>
          </div>
          <RiskHeatmap risks={risks} />
          {/* Legend */}
          <div style={{ display: 'flex', gap: 12, marginTop: 14, flexWrap: 'wrap' }}>
            {[['Critical','#f43f5e'],[' High','#fb923c'],['Medium','#fbbf24'],['Low','#4ade80']].map(([l,c]) => (
              <div key={l} style={{ display:'flex', alignItems:'center', gap:5 }}>
                <span style={{ width:10, height:10, borderRadius:2, background:c, display:'block' }}></span>
                <span style={{ fontSize:11, color:'var(--text-muted)' }}>{l}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Category Distribution */}
        <div className="card" style={{ padding: 20 }}>
          <div style={{ marginBottom: 14 }}>
            <h3 style={{ margin: 0, fontSize: 14, fontWeight: 700 }}>Risk by Category</h3>
            <p className="text-muted" style={{ margin: '3px 0 0', fontSize: 12 }}>Distribution across risk types</p>
          </div>
          <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
            <DonutChart data={catData} size={130} thickness={26} />
            <div style={{ flex: 1 }}>
              <HBarChart data={catData} valueKey="count" labelKey="name" colorKey="color" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom row */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>

        {/* Risk Level Breakdown */}
        <div className="card" style={{ padding: 20 }}>
          <h3 style={{ margin: '0 0 16px', fontSize: 14, fontWeight: 700 }}>Risk Level Breakdown</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {byLevel.map(l => (
              <div key={l.name}>
                <div style={{ display:'flex', justifyContent:'space-between', marginBottom:4 }}>
                  <span style={{ fontSize: 13, color:'var(--text-secondary)', fontWeight:600 }}>{l.name}</span>
                  <span style={{ fontSize: 13, fontWeight: 800, color: l.color }}>{l.count}</span>
                </div>
                <ProgressBar value={kpis.total ? (l.count / kpis.total) * 100 : 0} color={l.color} height={8} />
              </div>
            ))}
          </div>
        </div>

        {/* Risk Trend */}
        <div className="card" style={{ padding: 20 }}>
          <h3 style={{ margin: '0 0 16px', fontSize: 14, fontWeight: 700 }}>Risk Trend (2025)</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
            {TIMELINE_RISKS.slice(0, 6).map((m, i) => (
              <div key={i} style={{ display:'flex', alignItems:'center', gap:12,
                padding:'6px 0', borderBottom:'1px solid var(--border)' }}>
                <span style={{ fontSize:12, color:'var(--text-muted)', width:68, flexShrink:0 }}>{m.month}</span>
                <div style={{ flex:1, height:6, background:'var(--bg-secondary)', borderRadius:99, overflow:'hidden' }}>
                  <div style={{ height:'100%', width:`${(m.total/20)*100}%`, borderRadius:99,
                    background: `linear-gradient(90deg, #4f7efe, #a78bfa)`, transition:'width 0.6s' }} />
                </div>
                <span style={{ fontSize:12, fontWeight:700, color:'var(--text-primary)', width:20, textAlign:'right' }}>{m.total}</span>
                <div style={{ display:'flex', gap:4 }}>
                  {m.critical > 0 && <span style={{ width:6,height:6,borderRadius:'50%',background:'#f43f5e',display:'block',marginTop:1 }}></span>}
                  {m.high > 0 && <span style={{ width:6,height:6,borderRadius:'50%',background:'#fb923c',display:'block',marginTop:1 }}></span>}
                </div>
              </div>
            ))}
          </div>
          <p className="text-muted" style={{ margin:'12px 0 0', fontSize:11, textAlign:'center' }}>
            Trend: ↓ 15 open risks projected by Dec 2025 via active mitigations
          </p>
        </div>
      </div>
    </div>
  );
}

// ─── Risk Register Page ────────────────────────────────────────────────────────

function RiskDetailModal({ risk, onClose, onSave }) {
  const [form, setForm] = React.useState({ ...risk });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  return (
    <Modal open={true} onClose={onClose} title={`${risk.id} — ${risk.title}`} width={700}>
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16 }}>
        {[
          ['Title','title','text'],['Owner','owner','text'],
          ['Status','status','select'],['Category','category','select'],
        ].map(([label, key, type]) => (
          <div key={key}>
            <label style={{ fontSize:11, fontWeight:600, color:'var(--text-muted)',
              textTransform:'uppercase', letterSpacing:'0.06em', display:'block', marginBottom:4 }}>{label}</label>
            {type === 'text' ? (
              <input value={form[key]} onChange={e => set(key, e.target.value)}
                style={{ width:'100%', padding:'8px 10px', borderRadius:8, border:'1px solid var(--border)',
                  background:'var(--bg-secondary)', color:'var(--text-primary)', fontSize:13, fontFamily:'inherit', boxSizing:'border-box' }} />
            ) : key === 'status' ? (
              <Select value={form[key]} onChange={v => set(key, v)}
                options={window.RISK_DATA.STATUSES} style={{ width:'100%' }} />
            ) : (
              <Select value={form[key]} onChange={v => set(key, v)}
                options={window.RISK_DATA.CATEGORIES} style={{ width:'100%' }} />
            )}
          </div>
        ))}
        <div>
          <label style={{ fontSize:11, fontWeight:600, color:'var(--text-muted)',
            textTransform:'uppercase', letterSpacing:'0.06em', display:'block', marginBottom:4 }}>Severity (1–5)</label>
          <Slider min={1} max={5} value={form.severity}
            onChange={v => set('severity', v)} color="#fb923c" label="" />
        </div>
        <div>
          <label style={{ fontSize:11, fontWeight:600, color:'var(--text-muted)',
            textTransform:'uppercase', letterSpacing:'0.06em', display:'block', marginBottom:4 }}>Likelihood (1–5)</label>
          <Slider min={1} max={5} value={form.likelihood}
            onChange={v => set('likelihood', v)} color="#4f7efe" label="" />
        </div>
        <div style={{ gridColumn:'1/-1' }}>
          <label style={{ fontSize:11, fontWeight:600, color:'var(--text-muted)',
            textTransform:'uppercase', letterSpacing:'0.06em', display:'block', marginBottom:4 }}>Description</label>
          <textarea value={form.description} onChange={e => set('description', e.target.value)} rows={3}
            style={{ width:'100%', padding:'8px 10px', borderRadius:8, border:'1px solid var(--border)',
              background:'var(--bg-secondary)', color:'var(--text-primary)', fontSize:13,
              fontFamily:'inherit', resize:'vertical', boxSizing:'border-box' }} />
        </div>
        <div>
          <label style={{ fontSize:11, fontWeight:600, color:'var(--text-muted)',
            textTransform:'uppercase', letterSpacing:'0.06em', display:'block', marginBottom:4 }}>Target Date</label>
          <input type="date" value={form.targetDate} onChange={e => set('targetDate', e.target.value)}
            style={{ width:'100%', padding:'8px 10px', borderRadius:8, border:'1px solid var(--border)',
              background:'var(--bg-secondary)', color:'var(--text-primary)', fontSize:13, fontFamily:'inherit', boxSizing:'border-box' }} />
        </div>
        <div>
          <label style={{ fontSize:11, fontWeight:600, color:'var(--text-muted)',
            textTransform:'uppercase', letterSpacing:'0.06em', display:'block', marginBottom:4 }}>Mitigation Progress</label>
          <div style={{ display:'flex', alignItems:'center', gap:10, marginTop:8 }}>
            <input type="range" min={0} max={100} value={form.mitigationProgress}
              onChange={e => set('mitigationProgress', Number(e.target.value))}
              style={{ flex:1, accentColor:'#4ade80' }} />
            <span style={{ fontSize:13, fontWeight:700, color:'#4ade80', minWidth:36 }}>{form.mitigationProgress}%</span>
          </div>
        </div>
      </div>
      <div style={{ display:'flex', justifyContent:'flex-end', gap:10, marginTop:20, paddingTop:16, borderTop:'1px solid var(--border)' }}>
        <button className="btn-ghost" onClick={onClose}>Cancel</button>
        <button className="btn-primary" onClick={() => { onSave({ ...form, riskScore: form.severity * form.likelihood }); onClose(); }}>
          Save Changes
        </button>
      </div>
    </Modal>
  );
}

function RegisterPage({ risks, setRisks }) {
  const [search, setSearch] = React.useState('');
  const [fProject, setFProject] = React.useState('');
  const [fCategory, setFCategory] = React.useState('');
  const [fStatus, setFStatus] = React.useState('');
  const [fSystem, setFSystem] = React.useState('');
  const [editing, setEditing] = React.useState(null);
  const [sortKey, setSortKey] = React.useState('riskScore');
  const [sortDir, setSortDir] = React.useState('desc');

  const filtered = React.useMemo(() => {
    let r = risks;
    if (search) r = r.filter(x => x.title.toLowerCase().includes(search.toLowerCase()) || x.id.toLowerCase().includes(search.toLowerCase()) || x.owner.toLowerCase().includes(search.toLowerCase()));
    if (fProject) r = r.filter(x => x.project === fProject);
    if (fCategory) r = r.filter(x => x.category === fCategory);
    if (fStatus) r = r.filter(x => x.status === fStatus);
    if (fSystem) r = r.filter(x => x.aiSystem === fSystem);
    return [...r].sort((a, b) => {
      const av = a[sortKey], bv = b[sortKey];
      if (typeof av === 'number') return sortDir === 'desc' ? bv - av : av - bv;
      return sortDir === 'desc' ? String(bv).localeCompare(String(av)) : String(av).localeCompare(String(bv));
    });
  }, [risks, search, fProject, fCategory, fStatus, fSystem, sortKey, sortDir]);

  const sort = (k) => { if (sortKey === k) setSortDir(d => d === 'desc' ? 'asc' : 'desc'); else { setSortKey(k); setSortDir('desc'); } };
  const Th = ({ k, label, w }) => (
    <th style={{ padding:'10px 12px', textAlign:'left', fontSize:11, fontWeight:700, letterSpacing:'0.06em',
      textTransform:'uppercase', color:'var(--text-muted)', cursor:'pointer', whiteSpace:'nowrap',
      borderBottom:'2px solid var(--border)', width:w }}
      onClick={() => sort(k)}>
      {label} {sortKey === k ? (sortDir === 'desc' ? '↓' : '↑') : ''}
    </th>
  );

  return (
    <div>
      <SectionHeader title="Risk Register" sub={`${filtered.length} of ${risks.length} risks shown`} />

      {/* Filters */}
      <div className="card" style={{ padding:'14px 16px', marginBottom:16 }}>
        <div style={{ display:'flex', gap:10, flexWrap:'wrap', alignItems:'center' }}>
          <Icon name="filter" size={14} style={{ color:'var(--text-muted)', flexShrink:0 }} />
          <SearchInput value={search} onChange={setSearch} placeholder="Search risks, IDs, owners…" />
          <Select value={fProject} onChange={setFProject} options={window.RISK_DATA.PROJECTS} placeholder="All Projects" style={{ width:160 }} />
          <Select value={fCategory} onChange={setFCategory} options={window.RISK_DATA.CATEGORIES} placeholder="All Categories" style={{ width:160 }} />
          <Select value={fStatus} onChange={setFStatus} options={window.RISK_DATA.STATUSES} placeholder="All Statuses" style={{ width:140 }} />
          <Select value={fSystem} onChange={setFSystem} options={window.RISK_DATA.AI_SYSTEMS} placeholder="All AI Systems" style={{ width:180 }} />
          {(fProject || fCategory || fStatus || fSystem || search) && (
            <button className="btn-ghost" style={{ fontSize:12, padding:'6px 10px' }}
              onClick={() => { setSearch(''); setFProject(''); setFCategory(''); setFStatus(''); setFSystem(''); }}>
              Clear filters
            </button>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="card" style={{ padding:0, overflow:'hidden' }}>
        <div style={{ overflowX:'auto' }}>
          <table style={{ width:'100%', borderCollapse:'collapse', fontSize:13 }}>
            <thead>
              <tr style={{ background:'var(--bg-secondary)' }}>
                <Th k="id" label="ID" w={64} />
                <Th k="title" label="Risk" />
                <Th k="project" label="Project" w={120} />
                <Th k="category" label="Category" w={130} />
                <Th k="riskScore" label="Score" w={72} />
                <Th k="status" label="Status" w={120} />
                <Th k="mitigationProgress" label="Progress" w={120} />
                <Th k="owner" label="Owner" w={150} />
                <th style={{ padding:'10px 12px', borderBottom:'2px solid var(--border)', width:48 }}></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((r, i) => (
                <tr key={r.id} style={{ borderBottom:'1px solid var(--border)',
                  background: i % 2 === 0 ? 'transparent' : 'var(--bg-secondary)22',
                  transition:'background 0.15s', cursor:'pointer' }}
                  onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-hover)'}
                  onMouseLeave={e => e.currentTarget.style.background = i % 2 === 0 ? 'transparent' : 'var(--bg-secondary)22'}>
                  <td style={{ padding:'10px 12px', color:'var(--text-muted)', fontFamily:'monospace', fontSize:12 }}>{r.id}</td>
                  <td style={{ padding:'10px 12px', maxWidth:260 }}>
                    <span style={{ fontWeight:600, color:'var(--text-primary)', display:'block',
                      whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>{r.title}</span>
                    <span style={{ fontSize:11, color:'var(--text-muted)' }}>{r.aiSystem}</span>
                  </td>
                  <td style={{ padding:'10px 12px', color:'var(--text-secondary)', fontSize:12 }}>{r.project}</td>
                  <td style={{ padding:'10px 12px' }}><CategoryBadge category={r.category} /></td>
                  <td style={{ padding:'10px 12px' }}><ScoreCell score={r.riskScore} /></td>
                  <td style={{ padding:'10px 12px' }}><StatusBadge status={r.status} /></td>
                  <td style={{ padding:'10px 12px', minWidth:110 }}>
                    <ProgressBar value={r.mitigationProgress} showLabel height={5} />
                  </td>
                  <td style={{ padding:'10px 12px', fontSize:12, color:'var(--text-secondary)', whiteSpace:'nowrap' }}>{r.owner}</td>
                  <td style={{ padding:'10px 12px' }}>
                    <button className="btn-ghost" style={{ padding:4, borderRadius:6 }} onClick={() => setEditing(r)}>
                      <Icon name="edit" size={14} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <div style={{ padding:40, textAlign:'center', color:'var(--text-muted)' }}>
            <Icon name="search" size={32} style={{ opacity:0.3, marginBottom:8 }} />
            <p style={{ margin:0 }}>No risks match the current filters.</p>
          </div>
        )}
      </div>

      {editing && (
        <RiskDetailModal risk={editing} onClose={() => setEditing(null)}
          onSave={updated => setRisks(rs => rs.map(r => r.id === updated.id ? updated : r))} />
      )}
    </div>
  );
}

Object.assign(window, { OverviewPage, RegisterPage });
