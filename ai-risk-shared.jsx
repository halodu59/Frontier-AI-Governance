// ─── Deployment Decision Module ───────────────────────────────────────────────
const { getRiskColor: gRCd, getRiskLevel: gRLd, PROJECTS: PROJ } = window.RISK_DATA;

function VerdictBadge({ verdict }) {
  const map = {
    'GO':          { bg:'#4ade8020', color:'#4ade80', border:'#4ade8060', icon:'checkCircle' },
    'CONDITIONAL': { bg:'#fbbf2420', color:'#fbbf24', border:'#fbbf2460', icon:'alertTriangle' },
    'NO-GO':       { bg:'#f43f5e20', color:'#f43f5e', border:'#f43f5e60', icon:'x' },
  };
  const s = map[verdict] || map['CONDITIONAL'];
  return (
    <div style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:12, padding:'24px 0' }}>
      <div style={{ width:80, height:80, borderRadius:'50%', background:s.bg,
        border:`3px solid ${s.border}`, display:'flex', alignItems:'center', justifyContent:'center',
        boxShadow:`0 0 32px ${s.color}40` }}>
        <Icon name={s.icon} size={36} style={{ color:s.color }} />
      </div>
      <span style={{ fontSize:28, fontWeight:900, letterSpacing:'0.1em', color:s.color }}>{verdict}</span>
    </div>
  );
}

function GaugeBar({ label, before, after, threshold, max=25 }) {
  const bColor = gRCd(before);
  const aColor = gRCd(after);
  const threshPct = (threshold / max) * 100;

  return (
    <div style={{ marginBottom:20 }}>
      <div style={{ display:'flex', justifyContent:'space-between', marginBottom:6 }}>
        <span style={{ fontSize:13, fontWeight:600, color:'var(--text-secondary)' }}>{label}</span>
        <div style={{ display:'flex', gap:12 }}>
          <span style={{ fontSize:12, color:'var(--text-muted)' }}>Before: <b style={{ color:bColor }}>{before.toFixed(1)}</b></span>
          <span style={{ fontSize:12, color:'var(--text-muted)' }}>After: <b style={{ color:aColor }}>{after.toFixed(1)}</b></span>
        </div>
      </div>
      <div style={{ position:'relative', height:28, background:'var(--bg-secondary)', borderRadius:8, overflow:'visible' }}>
        {/* Before bar */}
        <div style={{ position:'absolute', left:0, top:4, height:20, width:`${(before/max)*100}%`,
          background: bColor + '40', borderRadius:6, border:`1px solid ${bColor}60`, transition:'width 0.6s' }} />
        {/* After bar */}
        <div style={{ position:'absolute', left:0, top:4, height:20, width:`${(after/max)*100}%`,
          background: aColor, borderRadius:6, opacity:0.9, transition:'width 0.6s' }} />
        {/* Threshold line */}
        <div style={{ position:'absolute', left:`${threshPct}%`, top:-4, bottom:-4, width:2,
          background:'#ffffff80', borderRadius:2 }}>
          <span style={{ position:'absolute', top:-18, left:'50%', transform:'translateX(-50%)',
            fontSize:10, color:'var(--text-muted)', whiteSpace:'nowrap' }}>Threshold ({threshold})</span>
        </div>
      </div>
      <div style={{ display:'flex', justifyContent:'space-between', marginTop:4 }}>
        <span style={{ fontSize:10, color:'var(--text-muted)' }}>0</span>
        <span style={{ fontSize:10, color:'var(--text-muted)' }}>{max}</span>
      </div>
    </div>
  );
}

function DeploymentPage({ risks }) {
  const [project, setProject] = React.useState('AutoDrive AI');
  const [threshold, setThreshold] = React.useState(10);
  const [justification, setJustification] = React.useState('');

  const projRisks = risks.filter(r => r.project === project);

  const avgBefore = projRisks.length
    ? projRisks.reduce((s, r) => s + r.riskScore, 0) / projRisks.length : 0;
  const avgAfter = projRisks.length
    ? projRisks.reduce((s, r) => s + r.residualScore, 0) / projRisks.length : 0;
  const maxBefore = projRisks.length ? Math.max(...projRisks.map(r => r.riskScore)) : 0;
  const maxAfter  = projRisks.length ? Math.max(...projRisks.map(r => r.residualScore)) : 0;
  const criticalAfter = projRisks.filter(r => r.residualScore >= 20).length;
  const highAfter = projRisks.filter(r => r.residualScore >= 12 && r.residualScore < 20).length;

  const verdict = React.useMemo(() => {
    if (criticalAfter > 0 || avgAfter > threshold * 1.5) return 'NO-GO';
    if (avgAfter > threshold || highAfter > 2) return 'CONDITIONAL';
    return 'GO';
  }, [avgAfter, threshold, criticalAfter, highAfter]);

  const reasons = React.useMemo(() => {
    const r = [];
    if (verdict === 'GO') {
      r.push(`Average residual risk (${avgAfter.toFixed(1)}) is below threshold (${threshold})`);
      r.push('No critical residual risks remain after full mitigation');
      r.push(`${projRisks.filter(r => r.status === 'Mitigated').length} of ${projRisks.length} risks fully mitigated`);
    } else if (verdict === 'CONDITIONAL') {
      if (avgAfter > threshold) r.push(`Average residual risk (${avgAfter.toFixed(1)}) exceeds threshold (${threshold})`);
      if (highAfter > 0) r.push(`${highAfter} high-severity residual risk(s) remain`);
      r.push('Deployment permitted with mandatory monitoring and review gates');
    } else {
      if (criticalAfter > 0) r.push(`${criticalAfter} critical residual risk(s) unacceptable for deployment`);
      r.push(`Residual score (${avgAfter.toFixed(1)}) significantly exceeds threshold`);
      r.push('All critical mitigations must be completed before re-assessment');
    }
    return r;
  }, [verdict, avgAfter, threshold, criticalAfter, highAfter, projRisks]);

  return (
    <div>
      <SectionHeader title="Deployment Decision" sub="Go/No-Go assessment based on residual risk profile after mitigation" />

      <div style={{ display:'grid', gridTemplateColumns:'1fr 360px', gap:16 }}>

        {/* Left: Analysis */}
        <div style={{ display:'flex', flexDirection:'column', gap:16 }}>

          <div className="card" style={{ padding:20 }}>
            <div style={{ display:'flex', gap:16, alignItems:'flex-end', marginBottom:20 }}>
              <div style={{ flex:1 }}>
                <label style={{ fontSize:11, fontWeight:700, color:'var(--text-muted)',
                  textTransform:'uppercase', letterSpacing:'0.06em', display:'block', marginBottom:6 }}>Project</label>
                <Select value={project} onChange={setProject} options={PROJ} style={{ width:'100%' }} />
              </div>
              <div style={{ flex:1 }}>
                <label style={{ fontSize:11, fontWeight:700, color:'var(--text-muted)',
                  textTransform:'uppercase', letterSpacing:'0.06em', display:'block', marginBottom:6 }}>
                  Risk Acceptance Threshold (avg score)
                </label>
                <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                  <input type="range" min={4} max={20} value={threshold}
                    onChange={e => setThreshold(Number(e.target.value))}
                    style={{ flex:1, accentColor:'#4f7efe' }} />
                  <span style={{ fontSize:16, fontWeight:800, color:'#4f7efe', minWidth:24 }}>{threshold}</span>
                </div>
              </div>
            </div>

            <GaugeBar label="Average Risk Score" before={avgBefore} after={avgAfter} threshold={threshold} />
            <GaugeBar label="Maximum Risk Score" before={maxBefore} after={maxAfter} threshold={threshold + 8} />

            <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:10, marginTop:4 }}>
              {[
                ['Risks in Scope', projRisks.length, '#4f7efe'],
                ['Residual Critical', criticalAfter, '#f43f5e'],
                ['Residual High', highAfter, '#fb923c'],
              ].map(([l,v,c]) => (
                <div key={l} className="card" style={{ padding:'14px', background:'var(--bg-secondary)', textAlign:'center' }}>
                  <div style={{ fontSize:24, fontWeight:800, color:c }}>{v}</div>
                  <div style={{ fontSize:11, color:'var(--text-muted)', marginTop:2 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Per-risk comparison table */}
          <div className="card" style={{ padding:20 }}>
            <h3 style={{ margin:'0 0 14px', fontSize:14, fontWeight:700 }}>Risk Before vs After Mitigation</h3>
            <div style={{ overflowX:'auto' }}>
              <table style={{ width:'100%', borderCollapse:'collapse', fontSize:12 }}>
                <thead>
                  <tr style={{ background:'var(--bg-secondary)' }}>
                    {['Risk','Category','Before','After','Reduction','Status'].map(h => (
                      <th key={h} style={{ padding:'8px 10px', textAlign:'left', fontSize:11,
                        fontWeight:700, color:'var(--text-muted)', borderBottom:'2px solid var(--border)',
                        textTransform:'uppercase', letterSpacing:'0.05em' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {projRisks.sort((a,b) => b.riskScore - a.riskScore).map((r,i) => {
                    const reduction = r.riskScore - r.residualScore;
                    const pct = Math.round((reduction / r.riskScore) * 100);
                    return (
                      <tr key={r.id} style={{ borderBottom:'1px solid var(--border)',
                        background: i%2===0?'transparent':'var(--bg-secondary)22' }}>
                        <td style={{ padding:'8px 10px', fontWeight:600, color:'var(--text-primary)' }}>{r.title}</td>
                        <td style={{ padding:'8px 10px' }}><CategoryBadge category={r.category} /></td>
                        <td style={{ padding:'8px 10px' }}><ScoreCell score={r.riskScore} /></td>
                        <td style={{ padding:'8px 10px' }}><ScoreCell score={r.residualScore} /></td>
                        <td style={{ padding:'8px 10px' }}>
                          <span style={{ color:'#4ade80', fontWeight:700 }}>↓{pct}%</span>
                        </td>
                        <td style={{ padding:'8px 10px' }}><StatusBadge status={r.status} /></td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right: Verdict panel */}
        <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
          <div className="card" style={{ padding:20 }}>
            <h3 style={{ margin:'0 0 4px', fontSize:14, fontWeight:700 }}>Recommendation</h3>
            <p className="text-muted" style={{ margin:'0 0 0', fontSize:12 }}>{project}</p>
            <VerdictBadge verdict={verdict} />
            <div style={{ display:'flex', flexDirection:'column', gap:8, marginTop:4 }}>
              {reasons.map((r, i) => (
                <div key={i} style={{ display:'flex', gap:8, fontSize:12, color:'var(--text-secondary)',
                  padding:'6px 10px', borderRadius:8, background:'var(--bg-secondary)' }}>
                  <Icon name={verdict==='GO'?'check':verdict==='CONDITIONAL'?'alertTriangle':'x'} size={14}
                    style={{ color: verdict==='GO'?'#4ade80':verdict==='CONDITIONAL'?'#fbbf24':'#f43f5e',
                      flexShrink:0, marginTop:1 }} />
                  {r}
                </div>
              ))}
            </div>
          </div>

          <div className="card" style={{ padding:20 }}>
            <h3 style={{ margin:'0 0 10px', fontSize:14, fontWeight:700 }}>Decision Justification</h3>
            <textarea value={justification} onChange={e => setJustification(e.target.value)}
              placeholder="Record the rationale for this deployment decision, conditions, and sign-off requirements…"
              rows={5}
              style={{ width:'100%', padding:'10px', borderRadius:8, border:'1px solid var(--border)',
                background:'var(--bg-secondary)', color:'var(--text-primary)', fontSize:13,
                fontFamily:'inherit', resize:'vertical', boxSizing:'border-box', marginBottom:12 }} />
            <button className="btn-primary" style={{ width:'100%' }}>
              <Icon name="check" size={14} /> &nbsp; Submit Decision ({verdict})
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Scenario Simulation ──────────────────────────────────────────────────────

function ScenarioPage({ risks }) {
  const [selId, setSelId] = React.useState(risks[0]?.id || '');
  const base = risks.find(r => r.id === selId) || risks[0];
  const [sev, setSev] = React.useState(base?.severity || 3);
  const [lik, setLik] = React.useState(base?.likelihood || 3);
  const [mitEff, setMitEff] = React.useState(60);

  React.useEffect(() => {
    if (base) { setSev(base.severity); setLik(base.likelihood); setMitEff(base.mitigationProgress); }
  }, [selId]);

  const simScore = sev * lik;
  const simResidual = Math.max(1, Math.round(simScore * (1 - mitEff / 100)));
  const origScore = base?.riskScore || 0;
  const origResidual = base?.residualScore || 0;

  const globalOrig = React.useMemo(() => {
    if (!risks.length) return 0;
    return (risks.reduce((s, r) => s + r.riskScore, 0) / risks.length).toFixed(1);
  }, [risks]);

  const globalSim = React.useMemo(() => {
    if (!risks.length) return 0;
    const replaced = risks.map(r => r.id === selId
      ? { ...r, riskScore: simScore, residualScore: simResidual }
      : r
    );
    return (replaced.reduce((s, r) => s + r.riskScore, 0) / replaced.length).toFixed(1);
  }, [risks, selId, simScore, simResidual]);

  const delta = (globalSim - globalOrig).toFixed(1);
  const deltaResid = simResidual - origResidual;

  const ScenarioBar = ({ label, orig, sim, max=25 }) => {
    const oc = gRCd(orig), sc = gRCd(sim);
    return (
      <div style={{ marginBottom:16 }}>
        <div style={{ display:'flex', justifyContent:'space-between', marginBottom:6 }}>
          <span style={{ fontSize:13, color:'var(--text-secondary)', fontWeight:600 }}>{label}</span>
          <div style={{ display:'flex', gap:12 }}>
            <span style={{ fontSize:12, color:'var(--text-muted)' }}>Baseline: <b style={{ color:oc }}>{orig}</b></span>
            <span style={{ fontSize:12, color:'var(--text-muted)' }}>Simulated: <b style={{ color:sc }}>{sim}</b></span>
          </div>
        </div>
        <div style={{ position:'relative', height:36, background:'var(--bg-secondary)', borderRadius:8 }}>
          <div style={{ position:'absolute', left:0, top:6, height:24,
            width:`${(orig/max)*100}%`, background:oc+'30', borderRadius:6,
            border:`1px dashed ${oc}60`, transition:'width 0.4s' }} />
          <div style={{ position:'absolute', left:0, top:6, height:24,
            width:`${(sim/max)*100}%`, background:sc, borderRadius:6,
            opacity:0.85, transition:'width 0.6s cubic-bezier(0.16,1,0.3,1)' }} />
          {sim !== orig && (
            <div style={{ position:'absolute', left:`${(Math.min(sim,orig)/max)*100}%`, top:6, height:24,
              width:`${(Math.abs(sim-orig)/max)*100}%`,
              background: sim > orig ? '#f43f5e40' : '#4ade8040',
              borderRadius: sim > orig ? '0 6px 6px 0' : '6px 0 0 6px' }} />
          )}
        </div>
      </div>
    );
  };

  const scenarios = [
    { label:'Optimistic', sev: Math.max(1, sev-1), lik: Math.max(1, lik-1), mit: Math.min(100, mitEff+20) },
    { label:'Current', sev, lik, mit: mitEff },
    { label:'Pessimistic', sev: Math.min(5, sev+1), lik: Math.min(5, lik+1), mit: Math.max(0, mitEff-20) },
  ];

  return (
    <div>
      <SectionHeader title="Scenario Simulation"
        sub="Adjust parameters to model how changes affect individual and global risk scores" />

      <div style={{ display:'grid', gridTemplateColumns:'340px 1fr', gap:16 }}>

        {/* Controls */}
        <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
          <div className="card" style={{ padding:20 }}>
            <h3 style={{ margin:'0 0 14px', fontSize:14, fontWeight:700 }}>Simulation Controls</h3>
            <div style={{ marginBottom:16 }}>
              <label style={{ fontSize:11, fontWeight:700, color:'var(--text-muted)',
                textTransform:'uppercase', letterSpacing:'0.06em', display:'block', marginBottom:6 }}>Select Risk</label>
              <Select value={selId} onChange={setSelId} options={risks.map(r => r.id)} style={{ width:'100%' }} />
              {base && <p style={{ margin:'6px 0 0', fontSize:12, color:'var(--text-muted)' }}>{base.title}</p>}
            </div>
            <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
              <Slider label="Severity" min={1} max={5} value={sev} onChange={setSev} color="#fb923c" />
              <Slider label="Likelihood" min={1} max={5} value={lik} onChange={setLik} color="#4f7efe" />
              <Slider label="Mitigation Effectiveness %" min={0} max={100} value={mitEff} onChange={setMitEff} color="#4ade80" />
            </div>
            <button className="btn-ghost" style={{ width:'100%', marginTop:16, fontSize:12 }}
              onClick={() => { if (base) { setSev(base.severity); setLik(base.likelihood); setMitEff(base.mitigationProgress); } }}>
              ↺ Reset to Baseline
            </button>
          </div>

          {/* Global impact summary */}
          <div className="card" style={{ padding:20 }}>
            <h3 style={{ margin:'0 0 14px', fontSize:14, fontWeight:700 }}>Global Impact</h3>
            <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
              {[
                ['Portfolio Avg (Before)', globalOrig, '#fb923c'],
                ['Portfolio Avg (Sim)', globalSim, delta > 0 ? '#f43f5e' : '#4ade80'],
              ].map(([l, v, c]) => (
                <div key={l} style={{ display:'flex', justifyContent:'space-between', alignItems:'center',
                  padding:'10px 12px', borderRadius:8, background:'var(--bg-secondary)' }}>
                  <span style={{ fontSize:12, color:'var(--text-muted)' }}>{l}</span>
                  <span style={{ fontSize:20, fontWeight:800, color:c }}>{v}</span>
                </div>
              ))}
              <div style={{ padding:'10px 12px', borderRadius:8, background:'var(--bg-secondary)',
                border:`1px solid ${Number(delta) > 0 ? '#f43f5e40' : '#4ade8040'}` }}>
                <div style={{ fontSize:12, color:'var(--text-muted)', marginBottom:2 }}>Net Change</div>
                <div style={{ fontSize:22, fontWeight:900, color: Number(delta) > 0 ? '#f43f5e' : '#4ade80' }}>
                  {Number(delta) > 0 ? '+' : ''}{delta}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Results */}
        <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
          <div className="card" style={{ padding:20 }}>
            <h3 style={{ margin:'0 0 16px', fontSize:14, fontWeight:700 }}>Risk Score Comparison — {base?.id}</h3>
            <ScenarioBar label="Inherent Risk Score" orig={origScore} sim={simScore} />
            <ScenarioBar label="Residual Risk Score" orig={origResidual} sim={simResidual} />
            <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:10, marginTop:8 }}>
              {[
                ['Simulated Score', simScore, gRCd(simScore)],
                ['Simulated Residual', simResidual, gRCd(simResidual)],
                ['Residual Δ', `${deltaResid > 0 ? '+' : ''}${deltaResid}`, deltaResid > 0 ? '#f43f5e' : '#4ade80'],
              ].map(([l, v, c]) => (
                <div key={l} style={{ padding:'14px', borderRadius:10, background:'var(--bg-secondary)', textAlign:'center' }}>
                  <div style={{ fontSize:26, fontWeight:900, color:c }}>{v}</div>
                  <div style={{ fontSize:11, color:'var(--text-muted)', marginTop:2 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* What-if scenarios */}
          <div className="card" style={{ padding:20 }}>
            <h3 style={{ margin:'0 0 14px', fontSize:14, fontWeight:700 }}>What-If Scenario Comparison</h3>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:12 }}>
              {scenarios.map(sc => {
                const score = sc.sev * sc.lik;
                const res = Math.max(1, Math.round(score * (1 - sc.mit / 100)));
                const c = gRCd(res);
                const isActive = sc.label === 'Current';
                return (
                  <div key={sc.label} style={{ padding:16, borderRadius:12,
                    background: isActive ? '#4f7efe15' : 'var(--bg-secondary)',
                    border: isActive ? '1px solid #4f7efe60' : '1px solid var(--border)' }}>
                    <div style={{ fontSize:12, fontWeight:700, marginBottom:12, color: isActive ? '#4f7efe' : 'var(--text-muted)',
                      textTransform:'uppercase', letterSpacing:'0.06em' }}>{sc.label}</div>
                    {[['Severity', sc.sev, '#fb923c'],['Likelihood', sc.lik, '#4f7efe'],['Mit. Eff.', `${sc.mit}%`, '#4ade80']].map(([l,v,cv]) => (
                      <div key={l} style={{ display:'flex', justifyContent:'space-between', fontSize:12, marginBottom:4 }}>
                        <span style={{ color:'var(--text-muted)' }}>{l}</span>
                        <span style={{ fontWeight:700, color:cv }}>{v}</span>
                      </div>
                    ))}
                    <div style={{ borderTop:'1px solid var(--border)', marginTop:8, paddingTop:8,
                      display:'flex', justifyContent:'space-between' }}>
                      <span style={{ fontSize:11, color:'var(--text-muted)' }}>Residual</span>
                      <span style={{ fontSize:18, fontWeight:900, color:c }}>{res}</span>
                    </div>
                    <RiskBadge score={res} />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Governance Page ──────────────────────────────────────────────────────────

function GovernancePage({ risks }) {
  const { AUDIT_LOG } = window.RISK_DATA;
  const [selTab, setSelTab] = React.useState('ownership');
  const [newOwner, setNewOwner] = React.useState({});

  const pending = risks.filter(r => r.approvalStatus === 'Pending');
  const approved = risks.filter(r => r.approvalStatus === 'Approved');
  const rejected = risks.filter(r => r.approvalStatus === 'Rejected');

  const approvalColor = { Approved:'#4ade80', Pending:'#fbbf24', Rejected:'#f43f5e' };

  const tabs = [
    { id:'ownership', label:'Risk Ownership', icon:'user' },
    { id:'approvals', label:'Approval Workflow', icon:'checkCircle' },
    { id:'audit', label:'Audit Log', icon:'clock' },
  ];

  return (
    <div>
      <SectionHeader title="Governance" sub="Risk ownership, approval workflows, and full audit trail" />

      {/* Summary KPIs */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:12, marginBottom:20 }}>
        <KPICard label="Approved" value={approved.length} icon="checkCircle" accent="#4ade80" />
        <KPICard label="Pending Review" value={pending.length} icon="clock" accent="#fbbf24" />
        <KPICard label="Rejected" value={rejected.length} icon="x" accent="#f43f5e" />
        <KPICard label="Audit Events" value={AUDIT_LOG.length} icon="layers" accent="#a78bfa" />
      </div>

      {/* Tab Nav */}
      <div style={{ display:'flex', gap:4, marginBottom:16, background:'var(--bg-secondary)',
        padding:4, borderRadius:10, width:'fit-content' }}>
        {tabs.map(t => (
          <button key={t.id} onClick={() => setSelTab(t.id)}
            style={{ display:'flex', alignItems:'center', gap:6, padding:'7px 16px', borderRadius:8,
              border:'none', cursor:'pointer', fontSize:13, fontWeight:600, transition:'all 0.15s',
              background: selTab === t.id ? 'var(--bg-card)' : 'transparent',
              color: selTab === t.id ? 'var(--text-primary)' : 'var(--text-muted)',
              boxShadow: selTab === t.id ? '0 1px 4px rgba(0,0,0,0.2)' : 'none' }}>
            <Icon name={t.icon} size={14} />
            {t.label}
          </button>
        ))}
      </div>

      {/* Tab: Ownership */}
      {selTab === 'ownership' && (
        <div className="card" style={{ padding:0, overflow:'hidden' }}>
          <table style={{ width:'100%', borderCollapse:'collapse', fontSize:13 }}>
            <thead>
              <tr style={{ background:'var(--bg-secondary)' }}>
                {['Risk','Project','Category','Score','Owner','Team','Approval'].map(h => (
                  <th key={h} style={{ padding:'10px 14px', textAlign:'left', fontSize:11, fontWeight:700,
                    color:'var(--text-muted)', borderBottom:'2px solid var(--border)',
                    textTransform:'uppercase', letterSpacing:'0.05em' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {risks.sort((a,b) => b.riskScore - a.riskScore).map((r,i) => (
                <tr key={r.id} style={{ borderBottom:'1px solid var(--border)',
                  background: i%2===0?'transparent':'var(--bg-secondary)22' }}>
                  <td style={{ padding:'10px 14px' }}>
                    <div style={{ fontWeight:600, color:'var(--text-primary)', fontSize:12 }}>{r.title}</div>
                    <div style={{ fontSize:11, color:'var(--text-muted)' }}>{r.id}</div>
                  </td>
                  <td style={{ padding:'10px 14px', fontSize:12, color:'var(--text-secondary)' }}>{r.project}</td>
                  <td style={{ padding:'10px 14px' }}><CategoryBadge category={r.category} /></td>
                  <td style={{ padding:'10px 14px' }}><ScoreCell score={r.riskScore} /></td>
                  <td style={{ padding:'10px 14px', fontSize:12, color:'var(--text-secondary)' }}>{r.owner}</td>
                  <td style={{ padding:'10px 14px' }}>
                    <span style={{ fontSize:11, padding:'2px 8px', borderRadius:4,
                      background:'var(--bg-secondary)', color:'var(--text-muted)' }}>{r.team}</span>
                  </td>
                  <td style={{ padding:'10px 14px' }}>
                    <span style={{ fontSize:11, padding:'2px 8px', borderRadius:4,
                      background: approvalColor[r.approvalStatus] + '20',
                      color: approvalColor[r.approvalStatus] }}>{r.approvalStatus}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Tab: Approvals */}
      {selTab === 'approvals' && (
        <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
          {pending.length > 0 && (
            <div>
              <h3 style={{ margin:'0 0 10px', fontSize:14, fontWeight:700, color:'#fbbf24' }}>
                Pending Review ({pending.length})
              </h3>
              <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
                {pending.map(r => (
                  <div key={r.id} className="card" style={{ padding:'14px 16px', display:'flex',
                    alignItems:'center', gap:16, border:'1px solid #fbbf2430' }}>
                    <ScoreCell score={r.riskScore} />
                    <div style={{ flex:1 }}>
                      <div style={{ fontWeight:700, fontSize:13, color:'var(--text-primary)' }}>{r.title}</div>
                      <div style={{ fontSize:12, color:'var(--text-muted)' }}>{r.project} · Owner: {r.owner}</div>
                    </div>
                    <StatusBadge status={r.status} />
                    <div style={{ display:'flex', gap:8 }}>
                      <button className="btn-primary" style={{ padding:'6px 14px', fontSize:12,
                        background:'#4ade8020', color:'#4ade80', border:'1px solid #4ade8040' }}>
                        <Icon name="check" size={12} /> Approve
                      </button>
                      <button className="btn-ghost" style={{ padding:'6px 14px', fontSize:12,
                        color:'#f43f5e', border:'1px solid #f43f5e40' }}>
                        <Icon name="x" size={12} /> Reject
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          {approved.length > 0 && (
            <div>
              <h3 style={{ margin:'0 0 10px', fontSize:14, fontWeight:700, color:'#4ade80' }}>
                Approved ({approved.length})
              </h3>
              <div style={{ display:'flex', flexDirection:'column', gap:6 }}>
                {approved.map(r => (
                  <div key={r.id} style={{ display:'flex', alignItems:'center', gap:14,
                    padding:'10px 14px', borderRadius:8, background:'var(--bg-secondary)',
                    border:'1px solid #4ade8025' }}>
                    <ScoreCell score={r.riskScore} />
                    <div style={{ flex:1 }}>
                      <span style={{ fontWeight:600, fontSize:13, color:'var(--text-primary)' }}>{r.title}</span>
                      <span style={{ fontSize:11, color:'var(--text-muted)', marginLeft:8 }}>
                        Approved by {r.approvedBy} · {r.approvalDate}
                      </span>
                    </div>
                    <CategoryBadge category={r.category} />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Tab: Audit */}
      {selTab === 'audit' && (
        <div className="card" style={{ padding:0, overflow:'hidden' }}>
          <table style={{ width:'100%', borderCollapse:'collapse', fontSize:13 }}>
            <thead>
              <tr style={{ background:'var(--bg-secondary)' }}>
                {['Timestamp','User','Action','Risk','Detail'].map(h => (
                  <th key={h} style={{ padding:'10px 14px', textAlign:'left', fontSize:11, fontWeight:700,
                    color:'var(--text-muted)', borderBottom:'2px solid var(--border)',
                    textTransform:'uppercase', letterSpacing:'0.05em' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {AUDIT_LOG.map((e, i) => (
                <tr key={e.id} style={{ borderBottom:'1px solid var(--border)',
                  background: i%2===0?'transparent':'var(--bg-secondary)22' }}>
                  <td style={{ padding:'10px 14px', fontSize:12, color:'var(--text-muted)', whiteSpace:'nowrap', fontFamily:'monospace' }}>{e.ts}</td>
                  <td style={{ padding:'10px 14px', fontSize:12, fontWeight:600, color:'var(--text-secondary)' }}>{e.user}</td>
                  <td style={{ padding:'10px 14px' }}>
                    <span style={{ fontSize:11, padding:'2px 8px', borderRadius:4,
                      background:'#4f7efe20', color:'#4f7efe' }}>{e.action}</span>
                  </td>
                  <td style={{ padding:'10px 14px', fontSize:12, fontFamily:'monospace', color:'var(--text-muted)' }}>{e.risk}</td>
                  <td style={{ padding:'10px 14px', fontSize:12, color:'var(--text-secondary)' }}>{e.detail}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

Object.assign(window, { DeploymentPage, ScenarioPage, GovernancePage });
