// ─── Analysis Page ────────────────────────────────────────────────────────────
const { getCategoryBreakdown: getCatBrk, getStakeholderImpact, getRiskColor: gRC, TIMELINE_RISKS: TL } = window.RISK_DATA;

function AreaSparkChart({ data, color = '#4f7efe' }) {
  const w = 600, h = 160;
  const vals = data.map(d => d.total);
  const max = Math.max(...vals) + 2;
  const pts = vals.map((v, i) => {
    const x = (i / (vals.length - 1)) * w;
    const y = h - (v / max) * (h - 20) - 4;
    return [x, y];
  });
  const linePts = pts.map(([x, y]) => `${x},${y}`).join(' ');
  const areaPts = `0,${h} ${linePts} ${w},${h}`;
  const critPts = data.map((d, i) => {
    const x = (i / (data.length - 1)) * w;
    const y = h - (d.critical / max) * (h - 20) - 4;
    return `${x},${y}`;
  }).join(' ');

  return (
    <svg viewBox={`0 0 ${w} ${h}`} style={{ width: '100%', height: '100%', overflow: 'visible' }}>
      <defs>
        <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.25" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* Grid lines */}
      {[0,25,50,75,100].map(pct => {
        const y = h - (pct / 100) * (h - 20) - 4;
        const val = Math.round((pct / 100) * max);
        return (
          <g key={pct}>
            <line x1={0} y1={y} x2={w} y2={y} stroke="var(--border)" strokeWidth="1" strokeDasharray="4,4" />
            <text x={-6} y={y + 4} fontSize={10} fill="var(--text-muted)" textAnchor="end">{val}</text>
          </g>
        );
      })}
      <polygon points={areaPts} fill="url(#areaGrad)" />
      <polyline points={linePts} fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      {/* Critical overlay */}
      <polyline points={critPts} fill="none" stroke="#f43f5e" strokeWidth="1.5" strokeDasharray="5,4" strokeLinecap="round" />
      {/* Dots */}
      {pts.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={3} fill={color} stroke="var(--bg-card)" strokeWidth="2" />
      ))}
      {/* X labels */}
      {data.map((d, i) => {
        if (i % 2 !== 0) return null;
        const x = (i / (data.length - 1)) * w;
        return <text key={i} x={x} y={h + 16} fontSize={10} fill="var(--text-muted)" textAnchor="middle">{d.month.split(' ')[0]}</text>;
      })}
    </svg>
  );
}

function StackedBar({ data }) {
  const max = Math.max(...data.map(d => d.total));
  const levels = ['critical','high','medium','low'];
  const colors = { critical:'#f43f5e', high:'#fb923c', medium:'#fbbf24', low:'#4ade80' };

  return (
    <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
      <div style={{ display:'flex', gap:12, marginBottom:4, flexWrap:'wrap' }}>
        {levels.map(l => (
          <div key={l} style={{ display:'flex', alignItems:'center', gap:5 }}>
            <span style={{ width:10, height:10, borderRadius:2, background:colors[l], display:'block' }}></span>
            <span style={{ fontSize:11, color:'var(--text-muted)', textTransform:'capitalize' }}>{l}</span>
          </div>
        ))}
      </div>
      {data.map((d, i) => (
        <div key={i} style={{ display:'flex', alignItems:'center', gap:10 }}>
          <span style={{ fontSize:11, color:'var(--text-muted)', width:56, flexShrink:0 }}>{d.month.split(' ')[0]}</span>
          <div style={{ flex:1, display:'flex', height:18, borderRadius:4, overflow:'hidden', gap:1 }}>
            {levels.map(l => d[l] > 0 && (
              <div key={l} title={`${l}: ${d[l]}`}
                style={{ width:`${(d[l]/max)*100}%`, minWidth:d[l]>0?4:0,
                  background:colors[l], transition:'width 0.6s', cursor:'default' }} />
            ))}
          </div>
          <span style={{ fontSize:11, fontWeight:700, color:'var(--text-primary)', width:20, textAlign:'right' }}>{d.total}</span>
        </div>
      ))}
    </div>
  );
}

function AnalysisPage({ risks }) {
  const [drillCat, setDrillCat] = React.useState(null);
  const catData = React.useMemo(() => getCatBrk(risks), [risks]);
  const stakeholders = React.useMemo(() => getStakeholderImpact(risks), [risks]);
  const drillRisks = drillCat ? risks.filter(r => r.category === drillCat) : [];

  const projectData = React.useMemo(() => {
    const map = {};
    risks.forEach(r => { if (!map[r.project]) map[r.project] = 0; map[r.project]++; });
    return Object.entries(map).map(([name, count]) => ({ name, count, color: '#4f7efe' }));
  }, [risks]);

  const avgByProject = React.useMemo(() => {
    const map = {};
    risks.forEach(r => {
      if (!map[r.project]) map[r.project] = { sum: 0, count: 0 };
      map[r.project].sum += r.riskScore;
      map[r.project].count++;
    });
    return Object.entries(map).map(([name, v]) => ({
      name, avg: (v.sum / v.count).toFixed(1),
      color: gRC(v.sum / v.count)
    })).sort((a, b) => b.avg - a.avg);
  }, [risks]);

  return (
    <div>
      <SectionHeader title="Risk Analysis"
        sub="Multidimensional breakdown — click any category to drill down" />

      {/* Row 1 */}
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16, marginBottom:16 }}>

        {/* Category bar */}
        <div className="card" style={{ padding:20 }}>
          <h3 style={{ margin:'0 0 4px', fontSize:14, fontWeight:700 }}>Risks by Category</h3>
          <p className="text-muted" style={{ margin:'0 0 16px', fontSize:12 }}>Click a bar to drill down into that category</p>
          <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
            {catData.map((d, i) => (
              <div key={i} style={{ display:'flex', alignItems:'center', gap:10, cursor:'pointer' }}
                onClick={() => setDrillCat(drillCat === d.name ? null : d.name)}>
                <span style={{ width:110, fontSize:12, color: drillCat === d.name ? d.color : 'var(--text-secondary)',
                  fontWeight: drillCat === d.name ? 700 : 400, textAlign:'right', flexShrink:0 }}>{d.name}</span>
                <div style={{ flex:1, height:22, background:'var(--bg-secondary)', borderRadius:5, overflow:'hidden',
                  border: drillCat === d.name ? `1px solid ${d.color}` : '1px solid transparent' }}>
                  <div style={{ height:'100%', width:`${(d.count/Math.max(...catData.map(x=>x.count)))*100}%`,
                    background: d.color, borderRadius:5, opacity: drillCat && drillCat !== d.name ? 0.3 : 1,
                    transition:'all 0.4s' }} />
                </div>
                <span style={{ width:20, fontSize:12, fontWeight:700, color: d.color }}>{d.count}</span>
              </div>
            ))}
          </div>

          {/* Drill-down */}
          {drillCat && (
            <div style={{ marginTop:16, padding:12, borderRadius:10, background:'var(--bg-secondary)',
              border:`1px solid ${window.RISK_DATA.getCategoryColor(drillCat)}40` }}>
              <div style={{ fontSize:12, fontWeight:700, marginBottom:8, color: window.RISK_DATA.getCategoryColor(drillCat) }}>
                {drillCat} — {drillRisks.length} risks
              </div>
              {drillRisks.map(r => (
                <div key={r.id} style={{ display:'flex', justifyContent:'space-between', alignItems:'center',
                  padding:'4px 0', borderBottom:'1px solid var(--border)' }}>
                  <span style={{ fontSize:12, color:'var(--text-secondary)' }}>{r.id} · {r.title}</span>
                  <ScoreCell score={r.riskScore} />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Stakeholder Impact */}
        <div className="card" style={{ padding:20 }}>
          <h3 style={{ margin:'0 0 4px', fontSize:14, fontWeight:700 }}>Stakeholder Impact Exposure</h3>
          <p className="text-muted" style={{ margin:'0 0 16px', fontSize:12 }}>Number of risks affecting each stakeholder group</p>
          <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
            {stakeholders.map((s, i) => (
              <div key={i} style={{ display:'flex', alignItems:'center', gap:10 }}>
                <span style={{ width:130, fontSize:12, color:'var(--text-secondary)', textAlign:'right', flexShrink:0 }}>{s.name}</span>
                <div style={{ flex:1, height:20, background:'var(--bg-secondary)', borderRadius:4, overflow:'hidden' }}>
                  <div style={{ height:'100%', width:`${(s.count/stakeholders[0].count)*100}%`,
                    background:`linear-gradient(90deg, #a78bfa, #4f7efe)`, borderRadius:4 }} />
                </div>
                <span style={{ width:20, fontSize:12, fontWeight:700, color:'#a78bfa' }}>{s.count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Row 2 — Timeline */}
      <div className="card" style={{ padding:20, marginBottom:16 }}>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:16 }}>
          <div>
            <h3 style={{ margin:0, fontSize:14, fontWeight:700 }}>Risk Volume Over Time</h3>
            <p className="text-muted" style={{ margin:'3px 0 0', fontSize:12 }}>
              Total risks (blue) and critical risks (red dashed) — projected through Dec 2025
            </p>
          </div>
          <div style={{ display:'flex', gap:12 }}>
            {[['Total','#4f7efe','solid'],['Critical','#f43f5e','dashed']].map(([l,c,d]) => (
              <div key={l} style={{ display:'flex', alignItems:'center', gap:5 }}>
                <svg width={20} height={2}><line x1={0} y1={1} x2={20} y2={1} stroke={c} strokeWidth={2} strokeDasharray={d==='dashed'?'4,3':undefined}/></svg>
                <span style={{ fontSize:11, color:'var(--text-muted)' }}>{l}</span>
              </div>
            ))}
          </div>
        </div>
        <div style={{ height:180, padding:'0 20px 0 32px' }}>
          <AreaSparkChart data={TL} />
        </div>
      </div>

      {/* Row 3 */}
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16 }}>

        {/* Avg score by project */}
        <div className="card" style={{ padding:20 }}>
          <h3 style={{ margin:'0 0 16px', fontSize:14, fontWeight:700 }}>Avg Risk Score by Project</h3>
          <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
            {avgByProject.map((p, i) => (
              <div key={i}>
                <div style={{ display:'flex', justifyContent:'space-between', marginBottom:4 }}>
                  <span style={{ fontSize:12, color:'var(--text-secondary)' }}>{p.name}</span>
                  <span style={{ fontSize:13, fontWeight:800, color: p.color }}>{p.avg}</span>
                </div>
                <ProgressBar value={(p.avg / 25) * 100} color={p.color} height={8} />
              </div>
            ))}
          </div>
        </div>

        {/* Stacked timeline */}
        <div className="card" style={{ padding:20 }}>
          <h3 style={{ margin:'0 0 16px', fontSize:14, fontWeight:700 }}>Monthly Risk Composition</h3>
          <StackedBar data={TL} />
        </div>
      </div>
    </div>
  );
}

// ─── Mitigation Tracking Page ─────────────────────────────────────────────────

function GanttChart({ tasks }) {
  if (!tasks.length) return <p className="text-muted" style={{ textAlign:'center', padding:20 }}>No tasks to display.</p>;

  const START = new Date('2025-01-01');
  const END = new Date('2026-01-01');
  const totalMs = END - START;
  const toX = (d) => ((new Date(d) - START) / totalMs) * 100;
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

  return (
    <div style={{ overflowX:'auto' }}>
      {/* Month headers */}
      <div style={{ display:'flex', marginBottom:6, marginLeft:200 }}>
        {months.map((m, i) => (
          <div key={i} style={{ flex:1, fontSize:10, color:'var(--text-muted)', textAlign:'center', borderLeft:'1px solid var(--border)' }}>{m}</div>
        ))}
      </div>
      {/* Rows */}
      {tasks.map((t, i) => {
        const left = toX(t.start);
        const width = toX(t.end) - left;
        const color = t.progress === 100 ? '#4ade80' : t.progress > 50 ? '#4f7efe' : '#fb923c';
        return (
          <div key={t.id} style={{ display:'flex', alignItems:'center', marginBottom:6 }}>
            <div style={{ width:200, flexShrink:0, paddingRight:12 }}>
              <div style={{ fontSize:11, color:'var(--text-secondary)', whiteSpace:'nowrap',
                overflow:'hidden', textOverflow:'ellipsis', fontWeight:500 }}>{t.task}</div>
              <div style={{ fontSize:10, color:'var(--text-muted)' }}>{t.owner}</div>
            </div>
            <div style={{ flex:1, height:22, background:'var(--bg-secondary)', borderRadius:4, position:'relative' }}>
              {/* Month gridlines */}
              {months.map((_, mi) => (
                <div key={mi} style={{ position:'absolute', left:`${(mi/12)*100}%`, top:0, bottom:0,
                  width:1, background:'var(--border)', opacity:0.4 }} />
              ))}
              {/* Task bar */}
              <div style={{ position:'absolute', left:`${left}%`, width:`${Math.max(width,1)}%`, top:3, height:16,
                background: color + '40', border:`1px solid ${color}80`, borderRadius:3, overflow:'hidden' }}>
                <div style={{ height:'100%', width:`${t.progress}%`, background:color, transition:'width 0.6s' }} />
                {width > 8 && (
                  <span style={{ position:'absolute', right:4, top:'50%', transform:'translateY(-50%)',
                    fontSize:9, fontWeight:700, color:'white', mixBlendMode:'difference' }}>{t.progress}%</span>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function MitigationPage({ risks }) {
  const [selProject, setSelProject] = React.useState('');
  const [selRisk, setSelRisk] = React.useState('');

  const filteredRisks = selProject ? risks.filter(r => r.project === selProject) : risks;
  const allTasks = React.useMemo(() => {
    return filteredRisks.flatMap(r =>
      r.mitigations.map(m => ({ ...m, riskId: r.id, riskTitle: r.title, project: r.project, riskScore: r.riskScore }))
    );
  }, [filteredRisks]);

  const displayedTasks = selRisk ? allTasks.filter(t => t.riskId === selRisk) : allTasks;

  const totalProgress = React.useMemo(() => {
    if (!filteredRisks.length) return 0;
    return Math.round(filteredRisks.reduce((s, r) => s + r.mitigationProgress, 0) / filteredRisks.length);
  }, [filteredRisks]);

  const statusCounts = React.useMemo(() => {
    const counts = { done: 0, inprogress: 0, pending: 0 };
    allTasks.forEach(t => {
      if (t.progress === 100) counts.done++;
      else if (t.progress > 0) counts.inprogress++;
      else counts.pending++;
    });
    return counts;
  }, [allTasks]);

  return (
    <div>
      <SectionHeader title="Mitigation Tracking"
        sub="Gantt-style timeline of all mitigation tasks across active risks" />

      {/* KPIs */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:12, marginBottom:20 }}>
        <KPICard label="Total Tasks" value={allTasks.length} icon="timeline" accent="#4f7efe" />
        <KPICard label="Completed" value={statusCounts.done} icon="checkCircle" accent="#4ade80" />
        <KPICard label="In Progress" value={statusCounts.inprogress} icon="clock" accent="#fbbf24" />
        <KPICard label="Avg Mitigation" value={`${totalProgress}%`} icon="target" accent="#a78bfa" />
      </div>

      {/* Per-risk progress */}
      <div className="card" style={{ padding:20, marginBottom:16 }}>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:16 }}>
          <h3 style={{ margin:0, fontSize:14, fontWeight:700 }}>Risk Reduction Progress</h3>
          <Select value={selProject} onChange={setSelProject}
            options={window.RISK_DATA.PROJECTS} placeholder="All Projects" style={{ width:160 }} />
        </div>
        <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
          {filteredRisks.sort((a, b) => b.riskScore - a.riskScore).map(r => (
            <div key={r.id} style={{ display:'grid', gridTemplateColumns:'40px 1fr 200px 80px 100px',
              gap:12, alignItems:'center', padding:'8px 0', borderBottom:'1px solid var(--border)' }}>
              <ScoreCell score={r.riskScore} />
              <div>
                <div style={{ fontSize:12, fontWeight:600, color:'var(--text-primary)' }}>{r.title}</div>
                <div style={{ fontSize:11, color:'var(--text-muted)' }}>{r.project} · {r.owner}</div>
              </div>
              <div>
                <ProgressBar value={r.mitigationProgress} color={
                  r.mitigationProgress >= 80 ? '#4ade80' : r.mitigationProgress >= 40 ? '#4f7efe' : '#fb923c'
                } height={6} showLabel />
              </div>
              <StatusBadge status={r.status} />
              <div style={{ fontSize:11, color:'var(--text-muted)', textAlign:'right' }}>
                ↓ {r.riskScore} → <span style={{ color:'#4ade80', fontWeight:700 }}>{r.residualScore}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Gantt */}
      <div className="card" style={{ padding:20 }}>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:16 }}>
          <div>
            <h3 style={{ margin:0, fontSize:14, fontWeight:700 }}>Mitigation Task Timeline</h3>
            <p className="text-muted" style={{ margin:'3px 0 0', fontSize:12 }}>2025 — tasks colored by progress</p>
          </div>
          <Select value={selRisk} onChange={setSelRisk}
            options={filteredRisks.map(r => r.id)} placeholder="All Risks" style={{ width:120 }} />
        </div>
        <GanttChart tasks={displayedTasks} />
        <div style={{ display:'flex', gap:16, marginTop:12, flexWrap:'wrap' }}>
          {[['Complete','#4ade80'],['In Progress','#4f7efe'],['Not Started','#fb923c']].map(([l,c]) => (
            <div key={l} style={{ display:'flex', alignItems:'center', gap:5 }}>
              <span style={{ width:12, height:8, borderRadius:2, background:c, display:'block' }}></span>
              <span style={{ fontSize:11, color:'var(--text-muted)' }}>{l}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { AnalysisPage, MitigationPage });
