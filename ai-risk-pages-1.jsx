// ─── AI Risk Dashboard — Sample Dataset ───────────────────────────────────────
// window.RISK_DATA is the single source of truth for all pages.

(function () {

const INITIAL_RISKS = [
  {
    id:'R001', title:'Biased Training Data',
    description:'Historical recruitment data encodes systemic biases against protected groups including gender, race, and age, causing discriminatory shortlisting.',
    category:'Bias/Fairness', project:'HireAI', aiSystem:'Recruitment Screening',
    severity:5, likelihood:4, riskScore:20,
    status:'In Progress', owner:'Dr. Sarah Chen', team:'AI Safety',
    mitigationProgress:55, dateIdentified:'2025-01-10', targetDate:'2025-08-30',
    mitigations:[
      {id:'M001',task:'Audit training data for bias markers',start:'2025-01-20',end:'2025-03-15',progress:100,owner:'Dr. Sarah Chen'},
      {id:'M002',task:'Apply fairness constraints to model',start:'2025-03-16',end:'2025-06-01',progress:70,owner:'ML Team'},
      {id:'M003',task:'Deploy ongoing bias monitoring',start:'2025-06-01',end:'2025-08-30',progress:15,owner:'Ops Team'},
    ],
    residualSeverity:3, residualLikelihood:2, residualScore:6,
    stakeholderImpact:['Candidates','HR Teams','Legal/Compliance','Regulators'],
    approvalStatus:'Pending', approvedBy:null, approvalDate:null,
    comments:['Initial audit revealed 23% gender bias in historical data.','Mitigation plan approved by CTO on Jan 25.'],
  },
  {
    id:'R002', title:'Model Hallucination in Diagnosis',
    description:'LLM-based diagnostic system may generate confident but clinically incorrect recommendations, endangering patient safety.',
    category:'Safety', project:'MedDiag Pro', aiSystem:'Clinical Decision Support',
    severity:5, likelihood:3, riskScore:15,
    status:'In Progress', owner:'Dr. James Okafor', team:'Clinical AI',
    mitigationProgress:40, dateIdentified:'2025-02-05', targetDate:'2025-10-31',
    mitigations:[
      {id:'M004',task:'Implement RAG with validated clinical database',start:'2025-02-15',end:'2025-05-01',progress:80,owner:'ML Team'},
      {id:'M005',task:'Add mandatory human-in-loop review',start:'2025-04-01',end:'2025-07-01',progress:50,owner:'Clinical Team'},
      {id:'M006',task:'Calibrate confidence thresholds',start:'2025-07-01',end:'2025-10-31',progress:0,owner:'ML Team'},
    ],
    residualSeverity:3, residualLikelihood:2, residualScore:6,
    stakeholderImpact:['Patients','Physicians','Hospital Administration','Regulators'],
    approvalStatus:'Approved', approvedBy:'Chief Medical Officer', approvalDate:'2025-02-20',
    comments:['FDA guidance on AI/ML-based SaMDs reviewed.','Clinical advisory board briefed on risk.'],
  },
  {
    id:'R003', title:'Adversarial Attack on Perception',
    description:'Physical adversarial inputs (sticker attacks on road signs) could fool the vision model and trigger dangerous driving decisions.',
    category:'Security', project:'AutoDrive AI', aiSystem:'Autonomous Perception',
    severity:5, likelihood:3, riskScore:15,
    status:'Mitigated', owner:'Eng. Marco Rossi', team:'Security',
    mitigationProgress:90, dateIdentified:'2025-01-20', targetDate:'2025-07-01',
    mitigations:[
      {id:'M007',task:'Adversarial training on perturbed datasets',start:'2025-02-01',end:'2025-04-30',progress:100,owner:'ML Team'},
      {id:'M008',task:'Deploy multi-sensor fusion redundancy',start:'2025-04-01',end:'2025-06-30',progress:90,owner:'Eng. Marco Rossi'},
    ],
    residualSeverity:5, residualLikelihood:1, residualScore:5,
    stakeholderImpact:['Passengers','Pedestrians','Insurance','Regulators'],
    approvalStatus:'Approved', approvedBy:'VP Engineering', approvalDate:'2025-02-01',
    comments:['Red team exercise completed. 4 novel attack vectors identified and mitigated.'],
  },
  {
    id:'R004', title:'Personal Data Breach via Model Inversion',
    description:'Financial model could leak personal financial details through model inversion or membership inference attacks on the API.',
    category:'Privacy', project:'FinRisk AI', aiSystem:'Credit Risk Scoring',
    severity:4, likelihood:4, riskScore:16,
    status:'In Progress', owner:'Ana Lima', team:'Privacy',
    mitigationProgress:35, dateIdentified:'2025-03-01', targetDate:'2025-12-01',
    mitigations:[
      {id:'M009',task:'Implement differential privacy in training',start:'2025-03-15',end:'2025-06-30',progress:60,owner:'ML Team'},
      {id:'M010',task:'Deploy model output anonymization',start:'2025-07-01',end:'2025-09-30',progress:0,owner:'Ana Lima'},
      {id:'M011',task:'Annual privacy impact assessment',start:'2025-10-01',end:'2025-12-01',progress:0,owner:'Legal Team'},
    ],
    residualSeverity:4, residualLikelihood:2, residualScore:8,
    stakeholderImpact:['Customers','Regulators','Legal','Investors'],
    approvalStatus:'Pending', approvedBy:null, approvalDate:null,
    comments:['GDPR DPA notified. Privacy-by-design review scheduled for Q3.'],
  },
  {
    id:'R005', title:'EU AI Act Non-compliance',
    description:'HireAI classified as High-Risk under EU AI Act but lacks required conformity assessment documentation and human oversight records.',
    category:'Compliance', project:'HireAI', aiSystem:'Recruitment Screening',
    severity:4, likelihood:3, riskScore:12,
    status:'Open', owner:'Legal Team', team:'Legal',
    mitigationProgress:15, dateIdentified:'2025-03-15', targetDate:'2026-02-02',
    mitigations:[
      {id:'M012',task:'Conduct EU AI Act conformity assessment',start:'2025-04-01',end:'2025-08-31',progress:30,owner:'Legal Team'},
      {id:'M013',task:'Build required technical documentation',start:'2025-09-01',end:'2025-12-31',progress:0,owner:'ML Team'},
    ],
    residualSeverity:4, residualLikelihood:1, residualScore:4,
    stakeholderImpact:['Regulators','Customers','Employees','Investors'],
    approvalStatus:'Rejected', approvedBy:null, approvalDate:null,
    comments:['EU AI Act Art. 10-15 requirements gap analysis completed. 7 gaps identified.'],
  },
  {
    id:'R006', title:'Model Drift in Grid Optimization',
    description:'EV adoption has shifted power demand patterns significantly; model trained on historical data may produce suboptimal load-balancing decisions.',
    category:'Operational', project:'GridOpt AI', aiSystem:'Load Forecasting',
    severity:4, likelihood:4, riskScore:16,
    status:'In Progress', owner:'Eng. Fatima Al-Said', team:'Ops',
    mitigationProgress:60, dateIdentified:'2025-02-20', targetDate:'2025-09-01',
    mitigations:[
      {id:'M014',task:'Deploy automated drift detection monitoring',start:'2025-03-01',end:'2025-05-01',progress:100,owner:'ML Team'},
      {id:'M015',task:'Implement online/continual learning pipeline',start:'2025-05-01',end:'2025-09-01',progress:40,owner:'Eng. Fatima Al-Said'},
    ],
    residualSeverity:3, residualLikelihood:2, residualScore:6,
    stakeholderImpact:['Grid Operators','Energy Consumers','Regulators'],
    approvalStatus:'Approved', approvedBy:'CTO', approvalDate:'2025-03-01',
    comments:['Drift detected in peak demand prediction (MAPE +12%). Monitoring dashboard live.'],
  },
  {
    id:'R007', title:'Sensor Failure Undetected by AI',
    description:'Camera or LiDAR sensor degradation may not be flagged quickly enough, leading to unsafe continued autonomous operation on faulty inputs.',
    category:'Safety', project:'AutoDrive AI', aiSystem:'Autonomous Perception',
    severity:5, likelihood:2, riskScore:10,
    status:'Open', owner:'Eng. Marco Rossi', team:'Safety',
    mitigationProgress:20, dateIdentified:'2025-04-01', targetDate:'2025-11-01',
    mitigations:[
      {id:'M016',task:'Build real-time sensor health monitoring module',start:'2025-05-01',end:'2025-08-01',progress:20,owner:'Eng. Marco Rossi'},
    ],
    residualSeverity:5, residualLikelihood:1, residualScore:5,
    stakeholderImpact:['Passengers','Pedestrians','Insurance'],
    approvalStatus:'Pending', approvedBy:null, approvalDate:null,
    comments:[],
  },
  {
    id:'R008', title:'Unexplainable AI Recommendations',
    description:'Clinical staff cannot understand the reasoning behind AI diagnoses, reducing clinician trust and preventing meaningful human oversight.',
    category:'Compliance', project:'MedDiag Pro', aiSystem:'Clinical Decision Support',
    severity:3, likelihood:5, riskScore:15,
    status:'In Progress', owner:'Dr. James Okafor', team:'Clinical AI',
    mitigationProgress:50, dateIdentified:'2025-01-25', targetDate:'2025-08-01',
    mitigations:[
      {id:'M017',task:'Integrate SHAP/LIME explainability layer',start:'2025-02-01',end:'2025-05-31',progress:80,owner:'ML Team'},
      {id:'M018',task:'Develop clinician-facing explanation UI',start:'2025-05-01',end:'2025-08-01',progress:30,owner:'UX Team'},
    ],
    residualSeverity:3, residualLikelihood:2, residualScore:6,
    stakeholderImpact:['Physicians','Patients','Hospital Admin'],
    approvalStatus:'Approved', approvedBy:'Chief Medical Officer', approvalDate:'2025-02-01',
    comments:['XAI benchmark set at minimum 70% clinician comprehension rate.'],
  },
  {
    id:'R009', title:'Over-reliance on AI Credit Scoring',
    description:'Loan officers may defer entirely to AI recommendations, removing human judgment from high-stakes financial decisions and creating accountability gaps.',
    category:'Operational', project:'FinRisk AI', aiSystem:'Credit Risk Scoring',
    severity:3, likelihood:4, riskScore:12,
    status:'Open', owner:'Ana Lima', team:'Risk Management',
    mitigationProgress:10, dateIdentified:'2025-03-10', targetDate:'2025-10-01',
    mitigations:[
      {id:'M019',task:'Mandatory override training for loan officers',start:'2025-04-01',end:'2025-06-30',progress:20,owner:'HR Training'},
      {id:'M020',task:'Implement mandatory human review for edge cases',start:'2025-07-01',end:'2025-10-01',progress:0,owner:'Ana Lima'},
    ],
    residualSeverity:3, residualLikelihood:2, residualScore:6,
    stakeholderImpact:['Customers','Loan Officers','Regulators'],
    approvalStatus:'Pending', approvedBy:null, approvalDate:null,
    comments:[],
  },
  {
    id:'R010', title:'Public Backlash on Automated Hiring',
    description:'Media coverage of AI-driven hiring could generate public backlash and brand damage if perceived as dehumanizing or discriminatory.',
    category:'Reputational', project:'HireAI', aiSystem:'Recruitment Screening',
    severity:4, likelihood:3, riskScore:12,
    status:'Open', owner:'Communications Team', team:'Comms',
    mitigationProgress:5, dateIdentified:'2025-04-01', targetDate:'2025-09-01',
    mitigations:[
      {id:'M021',task:'Develop transparent AI hiring communication strategy',start:'2025-04-15',end:'2025-07-01',progress:10,owner:'Comms Team'},
    ],
    residualSeverity:3, residualLikelihood:2, residualScore:6,
    stakeholderImpact:['Candidates','Public','Media','Employees'],
    approvalStatus:'Pending', approvedBy:null, approvalDate:null,
    comments:[],
  },
  {
    id:'R011', title:'Training Data Poisoning',
    description:'A malicious actor could inject corrupted data into the grid training pipeline, deliberately manipulating load forecasting outputs.',
    category:'Security', project:'GridOpt AI', aiSystem:'Load Forecasting',
    severity:5, likelihood:2, riskScore:10,
    status:'Mitigated', owner:'Eng. Fatima Al-Said', team:'Security',
    mitigationProgress:95, dateIdentified:'2025-01-15', targetDate:'2025-06-01',
    mitigations:[
      {id:'M022',task:'Implement data provenance and integrity checks',start:'2025-01-25',end:'2025-04-30',progress:100,owner:'Security Team'},
      {id:'M023',task:'Deploy anomaly detection in training pipeline',start:'2025-04-01',end:'2025-06-01',progress:90,owner:'ML Team'},
    ],
    residualSeverity:5, residualLikelihood:1, residualScore:5,
    stakeholderImpact:['Grid Operators','Energy Consumers','National Security'],
    approvalStatus:'Approved', approvedBy:'CISO', approvalDate:'2025-01-30',
    comments:['Penetration test completed. No active threats detected.'],
  },
  {
    id:'R012', title:'High False Positive in Cancer Detection',
    description:'Elevated false positive rate in cancer screening leads to unnecessary patient anxiety and costly follow-up procedures.',
    category:'Safety', project:'MedDiag Pro', aiSystem:'Clinical Decision Support',
    severity:4, likelihood:3, riskScore:12,
    status:'In Progress', owner:'Dr. James Okafor', team:'Clinical AI',
    mitigationProgress:45, dateIdentified:'2025-02-15', targetDate:'2025-09-15',
    mitigations:[
      {id:'M024',task:'Recalibrate decision threshold on validation set',start:'2025-03-01',end:'2025-05-31',progress:70,owner:'ML Team'},
      {id:'M025',task:'Clinical trial to validate new thresholds',start:'2025-06-01',end:'2025-09-15',progress:0,owner:'Clinical Team'},
    ],
    residualSeverity:3, residualLikelihood:2, residualScore:6,
    stakeholderImpact:['Patients','Physicians','Hospital Admin'],
    approvalStatus:'Approved', approvedBy:'Chief Medical Officer', approvalDate:'2025-03-01',
    comments:['Current FPR: 18%. Target: below 8%.'],
  },
  {
    id:'R013', title:'Cascading Grid Failure from Bad Prediction',
    description:'Incorrect load balancing AI decisions could trigger cascading equipment failures across interconnected grid segments.',
    category:'Safety', project:'GridOpt AI', aiSystem:'Load Forecasting',
    severity:5, likelihood:2, riskScore:10,
    status:'Open', owner:'Eng. Fatima Al-Said', team:'Safety',
    mitigationProgress:15, dateIdentified:'2025-03-20', targetDate:'2025-12-01',
    mitigations:[
      {id:'M026',task:'Implement safety kill-switch for AI recommendations',start:'2025-04-01',end:'2025-07-01',progress:30,owner:'Eng. Team'},
    ],
    residualSeverity:5, residualLikelihood:1, residualScore:5,
    stakeholderImpact:['Grid Operators','Energy Consumers','Emergency Services'],
    approvalStatus:'Pending', approvedBy:null, approvalDate:null,
    comments:[],
  },
  {
    id:'R014', title:'GDPR Right to Explanation Violation',
    description:'Automated credit decisions may not satisfy GDPR Art. 22 requirement to provide meaningful explanations to data subjects upon request.',
    category:'Compliance', project:'FinRisk AI', aiSystem:'Credit Risk Scoring',
    severity:4, likelihood:2, riskScore:8,
    status:'Open', owner:'Legal Team', team:'Legal',
    mitigationProgress:20, dateIdentified:'2025-02-01', targetDate:'2025-11-01',
    mitigations:[
      {id:'M027',task:'Build customer-facing explanation portal',start:'2025-03-01',end:'2025-07-31',progress:35,owner:'Product Team'},
    ],
    residualSeverity:3, residualLikelihood:1, residualScore:3,
    stakeholderImpact:['Customers','Regulators','Legal'],
    approvalStatus:'Pending', approvedBy:null, approvalDate:null,
    comments:['DPA guidance on GDPR Art. 22 reviewed. Legal opinion obtained.'],
  },
  {
    id:'R015', title:'Overclaiming Autonomy in Marketing',
    description:'Marketing materials overstate the autonomy and safety of the driving system, creating liability and consumer expectation gaps.',
    category:'Reputational', project:'AutoDrive AI', aiSystem:'Autonomous Perception',
    severity:3, likelihood:3, riskScore:9,
    status:'Open', owner:'Communications Team', team:'Comms',
    mitigationProgress:0, dateIdentified:'2025-04-10', targetDate:'2025-07-01',
    mitigations:[
      {id:'M028',task:'Review and update all marketing claims with legal sign-off',start:'2025-04-15',end:'2025-07-01',progress:0,owner:'Legal + Comms'},
    ],
    residualSeverity:2, residualLikelihood:2, residualScore:4,
    stakeholderImpact:['Consumers','Regulators','Media'],
    approvalStatus:'Pending', approvedBy:null, approvalDate:null,
    comments:[],
  },
  {
    id:'R016', title:'Third-Party AI Component Vulnerability',
    description:'Open-source perception models in the stack may contain unpatched CVEs from the supply chain, creating exploitable attack vectors.',
    category:'Security', project:'AutoDrive AI', aiSystem:'Autonomous Perception',
    severity:3, likelihood:3, riskScore:9,
    status:'In Progress', owner:'Eng. Marco Rossi', team:'Security',
    mitigationProgress:30, dateIdentified:'2025-03-05', targetDate:'2025-10-01',
    mitigations:[
      {id:'M029',task:'Software composition analysis (SCA) scanning',start:'2025-03-15',end:'2025-05-31',progress:60,owner:'Security Team'},
      {id:'M030',task:'Establish AI component patching policy',start:'2025-06-01',end:'2025-10-01',progress:0,owner:'Eng. Marco Rossi'},
    ],
    residualSeverity:3, residualLikelihood:2, residualScore:6,
    stakeholderImpact:['Passengers','OEM Partners','Regulators'],
    approvalStatus:'Pending', approvedBy:null, approvalDate:null,
    comments:['2 critical CVEs identified in open-source object detection library.'],
  },
  {
    id:'R017', title:'Algorithmic Collusion in Pricing',
    description:'AI-driven pricing recommendations could implicitly coordinate with competitor systems, raising anti-trust concerns.',
    category:'Compliance', project:'FinRisk AI', aiSystem:'Credit Risk Scoring',
    severity:4, likelihood:2, riskScore:8,
    status:'Open', owner:'Legal Team', team:'Legal',
    mitigationProgress:5, dateIdentified:'2025-04-05', targetDate:'2025-12-01',
    mitigations:[
      {id:'M031',task:'Anti-trust review of AI pricing algorithms',start:'2025-05-01',end:'2025-08-31',progress:0,owner:'Legal Team'},
    ],
    residualSeverity:4, residualLikelihood:1, residualScore:4,
    stakeholderImpact:['Regulators','Customers','Investors'],
    approvalStatus:'Pending', approvedBy:null, approvalDate:null,
    comments:[],
  },
  {
    id:'R018', title:'Demographic Parity Violation',
    description:'Model acceptance rates show statistically significant disparity across demographic groups (current gap: 11.3%).',
    category:'Bias/Fairness', project:'HireAI', aiSystem:'Recruitment Screening',
    severity:4, likelihood:4, riskScore:16,
    status:'In Progress', owner:'Dr. Sarah Chen', team:'AI Safety',
    mitigationProgress:35, dateIdentified:'2025-02-10', targetDate:'2025-10-01',
    mitigations:[
      {id:'M032',task:'Re-train with adversarial de-biasing',start:'2025-03-01',end:'2025-06-30',progress:50,owner:'ML Team'},
      {id:'M033',task:'Post-hoc fairness calibration',start:'2025-07-01',end:'2025-10-01',progress:0,owner:'Dr. Sarah Chen'},
    ],
    residualSeverity:3, residualLikelihood:2, residualScore:6,
    stakeholderImpact:['Candidates','Legal','Regulators','HR Teams'],
    approvalStatus:'Pending', approvedBy:null, approvalDate:null,
    comments:['Current disparity gap: 11.3% (Male vs Female acceptance rate).'],
  },
  {
    id:'R019', title:'Edge Case Failure in Adverse Weather',
    description:'Autonomous system performance degrades significantly in heavy rain, snow, or fog due to training data gaps (34% accuracy drop).',
    category:'Safety', project:'AutoDrive AI', aiSystem:'Autonomous Perception',
    severity:5, likelihood:3, riskScore:15,
    status:'In Progress', owner:'Eng. Marco Rossi', team:'Safety',
    mitigationProgress:55, dateIdentified:'2025-01-30', targetDate:'2025-09-30',
    mitigations:[
      {id:'M034',task:'Augment training with synthetic adverse weather data',start:'2025-02-01',end:'2025-05-31',progress:90,owner:'ML Team'},
      {id:'M035',task:'Geofencing restrictions for adverse conditions',start:'2025-06-01',end:'2025-09-30',progress:25,owner:'Ops Team'},
    ],
    residualSeverity:4, residualLikelihood:2, residualScore:8,
    stakeholderImpact:['Passengers','Pedestrians','Regulators'],
    approvalStatus:'Approved', approvedBy:'VP Engineering', approvalDate:'2025-02-15',
    comments:['Test results: 34% accuracy drop in heavy rain. Target: <5% drop.'],
  },
  {
    id:'R020', title:'Incomplete AI Decision Audit Trail',
    description:'AI decision logs are insufficient to reconstruct medical AI decision-making for regulatory review, creating litigation exposure.',
    category:'Compliance', project:'MedDiag Pro', aiSystem:'Clinical Decision Support',
    severity:3, likelihood:3, riskScore:9,
    status:'Open', owner:'Dr. James Okafor', team:'Clinical AI',
    mitigationProgress:0, dateIdentified:'2025-04-01', targetDate:'2025-11-01',
    mitigations:[
      {id:'M036',task:'Implement immutable AI decision logging',start:'2025-05-01',end:'2025-08-31',progress:0,owner:'Platform Team'},
    ],
    residualSeverity:2, residualLikelihood:2, residualScore:4,
    stakeholderImpact:['Physicians','Hospital Admin','Regulators','Legal'],
    approvalStatus:'Pending', approvedBy:null, approvalDate:null,
    comments:[],
  },
];

const AUDIT_LOG = [
  {id:'AL001',ts:'2025-04-28 14:32',user:'Dr. Sarah Chen',action:'Updated mitigation progress',risk:'R001',detail:'M002 progress updated 60% → 70%'},
  {id:'AL002',ts:'2025-04-27 09:15',user:'Ana Lima',action:'Added comment',risk:'R004',detail:'"GDPR DPA notified. Privacy-by-design review scheduled for Q3."'},
  {id:'AL003',ts:'2025-04-26 16:48',user:'Eng. Marco Rossi',action:'Status changed',risk:'R003',detail:'Status updated: In Progress → Mitigated'},
  {id:'AL004',ts:'2025-04-25 11:02',user:'Chief Medical Officer',action:'Approved risk',risk:'R002',detail:'Approval granted for mitigation plan'},
  {id:'AL005',ts:'2025-04-24 13:20',user:'ML Team',action:'Updated mitigation progress',risk:'R019',detail:'M034 progress updated 70% → 90%'},
  {id:'AL006',ts:'2025-04-23 10:05',user:'Legal Team',action:'Added comment',risk:'R005',detail:'"EU AI Act Art. 10-15 requirements gap analysis completed. 7 gaps identified."'},
  {id:'AL007',ts:'2025-04-22 15:33',user:'CTO',action:'Approved risk',risk:'R006',detail:'Approval granted — drift monitoring in place'},
  {id:'AL008',ts:'2025-04-21 08:47',user:'CISO',action:'Approved risk',risk:'R011',detail:'Penetration test passed. Risk accepted at residual level.'},
  {id:'AL009',ts:'2025-04-20 14:11',user:'Dr. James Okafor',action:'Risk identified',risk:'R020',detail:'New risk R020 added to register'},
  {id:'AL010',ts:'2025-04-18 09:30',user:'VP Engineering',action:'Approved risk',risk:'R019',detail:'Mitigation plan approved. Geofencing approach endorsed.'},
  {id:'AL011',ts:'2025-04-15 16:22',user:'Eng. Fatima Al-Said',action:'Updated mitigation progress',risk:'R006',detail:'M015 continual learning pipeline — first milestone hit'},
  {id:'AL012',ts:'2025-04-10 11:00',user:'Communications Team',action:'Risk identified',risk:'R015',detail:'New risk R015 added to register'},
];

const TIMELINE_RISKS = [
  {month:'Jan 2025',total:8,critical:2,high:3,medium:2,low:1},
  {month:'Feb 2025',total:12,critical:2,high:4,medium:4,low:2},
  {month:'Mar 2025',total:16,critical:3,high:5,medium:5,low:3},
  {month:'Apr 2025',total:20,critical:3,high:7,medium:7,low:3},
  {month:'May 2025',total:18,critical:2,high:6,medium:7,low:3},
  {month:'Jun 2025',total:16,critical:2,high:5,medium:6,low:3},
  {month:'Jul 2025',total:14,critical:1,high:5,medium:6,low:2},
  {month:'Aug 2025',total:12,critical:1,high:4,medium:5,low:2},
  {month:'Sep 2025',total:11,critical:1,high:3,medium:5,low:2},
  {month:'Oct 2025',total:9,critical:0,high:3,medium:4,low:2},
  {month:'Nov 2025',total:7,critical:0,high:2,medium:3,low:2},
  {month:'Dec 2025',total:5,critical:0,high:1,medium:2,low:2},
];

// ─── Helper Functions ─────────────────────────────────────────────────────────

function getRiskLevel(score) {
  if (score >= 20) return 'critical';
  if (score >= 12) return 'high';
  if (score >= 6)  return 'medium';
  return 'low';
}

function getRiskColor(score) {
  if (score >= 20) return '#f43f5e';
  if (score >= 12) return '#fb923c';
  if (score >= 6)  return '#fbbf24';
  return '#4ade80';
}

function getStatusColor(status) {
  const map = {
    'Open':'#fb923c','In Progress':'#4f7efe',
    'Mitigated':'#4ade80','Accepted':'#a78bfa','Closed':'#6b7280'
  };
  return map[status] || '#6b7280';
}

function getCategoryColor(cat) {
  const map = {
    'Bias/Fairness':'#a78bfa','Safety':'#f43f5e','Security':'#fb923c',
    'Privacy':'#4f7efe','Compliance':'#fbbf24','Operational':'#34d399','Reputational':'#f9a8d4'
  };
  return map[cat] || '#6b7280';
}

function computeKPIs(risks) {
  const total = risks.length;
  const critical = risks.filter(r => r.riskScore >= 20).length;
  const avgScore = total ? (risks.reduce((s,r) => s + r.riskScore, 0) / total).toFixed(1) : 0;
  const mitigated = risks.filter(r => r.status === 'Mitigated' || r.status === 'Closed').length;
  const pctMitigated = total ? Math.round((mitigated / total) * 100) : 0;
  return {total, critical, avgScore, pctMitigated};
}

function getHeatmapData(risks) {
  const grid = {};
  for (let s = 1; s <= 5; s++) {
    for (let l = 1; l <= 5; l++) {
      grid[`${s}-${l}`] = { risks: [], count: 0, score: s * l };
    }
  }
  risks.forEach(r => {
    const key = `${r.severity}-${r.likelihood}`;
    if (grid[key]) { grid[key].risks.push(r); grid[key].count++; }
  });
  return grid;
}

function getCategoryBreakdown(risks) {
  const cats = {};
  risks.forEach(r => {
    if (!cats[r.category]) cats[r.category] = { name: r.category, count: 0, color: getCategoryColor(r.category) };
    cats[r.category].count++;
  });
  return Object.values(cats).sort((a, b) => b.count - a.count);
}

function getStakeholderImpact(risks) {
  const smap = {};
  risks.forEach(r => {
    r.stakeholderImpact.forEach(s => {
      smap[s] = (smap[s] || 0) + 1;
    });
  });
  return Object.entries(smap)
    .map(([name, count]) => ({name, count}))
    .sort((a,b) => b.count - a.count)
    .slice(0, 8);
}

window.RISK_DATA = {
  INITIAL_RISKS,
  AUDIT_LOG,
  TIMELINE_RISKS,
  getRiskLevel,
  getRiskColor,
  getStatusColor,
  getCategoryColor,
  computeKPIs,
  getHeatmapData,
  getCategoryBreakdown,
  getStakeholderImpact,
  PROJECTS: ['AutoDrive AI','MedDiag Pro','FinRisk AI','GridOpt AI','HireAI'],
  CATEGORIES: ['Bias/Fairness','Safety','Security','Privacy','Compliance','Operational','Reputational'],
  STATUSES: ['Open','In Progress','Mitigated','Accepted','Closed'],
  AI_SYSTEMS: ['Autonomous Perception','Clinical Decision Support','Credit Risk Scoring','Load Forecasting','Recruitment Screening'],
};

})();
