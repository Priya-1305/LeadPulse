// DATA
const AGENTS = [
  { id: 'rahul', name: 'Rahul Sharma', color: '#2563EB', capacity: 25 },
  { id: 'sneha', name: 'Sneha Patel', color: '#8B5CF6', capacity: 25 },
  { id: 'vikram', name: 'Vikram Rao', color: '#10B981', capacity: 25 },
  { id: 'meera', name: 'Meera Nair', color: '#F59E0B', capacity: 25 },
];

const LEADS = [
  { id:1, name:'Arun Kumar', phone:'+91 98765 43210', email:'arun.kumar@gmail.com', source:'Facebook', status:'New', agent:'rahul', score:87, vehicle:'Maruti Swift', budget:'₹8–10L', createdAt:'2026-04-30T07:00:00', notes:[], calls:[], followUp:'' },
  { id:2, name:'Priya Nair', phone:'+91 87654 32109', email:'priya.n@yahoo.com', source:'Google', status:'Contacted', agent:'sneha', score:72, vehicle:'Hyundai Creta', budget:'₹12–15L', createdAt:'2026-04-29T10:00:00', notes:[{text:'Interested in EMI options',by:'Sneha',time:'2026-04-29T14:00:00'}], calls:[{duration:'5 min',outcome:'Callback Requested',notes:'Call back on Tuesday',time:'2026-04-29T14:00:00',by:'Sneha'}], followUp:'' },
  { id:3, name:'Mohan Das', phone:'+91 76543 21098', email:'mohan.das@gmail.com', source:'Website', status:'Qualified', agent:'rahul', score:91, vehicle:'Toyota Fortuner', budget:'₹30–35L', createdAt:'2026-04-27T09:00:00', notes:[{text:'Very serious buyer, wants test drive ASAP',by:'Rahul',time:'2026-04-28T11:00:00'}], calls:[{duration:'8 min',outcome:'Interested',notes:'Ready for test drive',time:'2026-04-28T11:00:00',by:'Rahul'}], followUp:'2026-05-02' },
  { id:4, name:'Leena Roy', phone:'+91 65432 10987', email:'leena.r@hotmail.com', source:'Offline', status:'Lost', agent:'vikram', score:31, vehicle:'Maruti Baleno', budget:'₹7–9L', createdAt:'2026-04-25T11:00:00', notes:[{text:'Went with competitor – Nexa gave better deal',by:'Vikram',time:'2026-04-27T15:00:00'}], calls:[{duration:'3 min',outcome:'Not Interested',notes:'Chose another dealer',time:'2026-04-27T15:00:00',by:'Vikram'}], followUp:'' },
  { id:5, name:'Suresh Menon', phone:'+91 54321 09876', email:'suresh.m@gmail.com', source:'Facebook', status:'Converted', agent:'rahul', score:95, vehicle:'Honda City', budget:'₹13–16L', createdAt:'2026-04-20T08:00:00', notes:[], calls:[{duration:'12 min',outcome:'Deal Closed',notes:'Booking done, delivery next week',time:'2026-04-23T10:00:00',by:'Rahul'}], followUp:'' },
  { id:6, name:'Kavya Reddy', phone:'+91 43210 98765', email:'kavya.r@gmail.com', source:'Google', status:'New', agent:'sneha', score:65, vehicle:'Kia Seltos', budget:'₹15–18L', createdAt:'2026-04-30T08:30:00', notes:[], calls:[], followUp:'' },
  { id:7, name:'Rajesh Gupta', phone:'+91 32109 87654', email:'rajesh.g@outlook.com', source:'Website', status:'Contacted', agent:'vikram', score:58, vehicle:'Tata Nexon', budget:'₹9–12L', createdAt:'2026-04-29T12:00:00', notes:[], calls:[{duration:'4 min',outcome:'Callback Requested',notes:'Will call back Thursday',time:'2026-04-29T16:00:00',by:'Vikram'}], followUp:'2026-05-01' },
  { id:8, name:'Deepa Singh', phone:'+91 21098 76543', email:'deepa.s@gmail.com', source:'Facebook', status:'Qualified', agent:'meera', score:84, vehicle:'Hyundai Venue', budget:'₹10–13L', createdAt:'2026-04-26T09:30:00', notes:[{text:'Has budget approved, needs color options',by:'Meera',time:'2026-04-28T10:00:00'}], calls:[{duration:'7 min',outcome:'Interested',notes:'Finalizing color',time:'2026-04-28T10:00:00',by:'Meera'}], followUp:'2026-05-03' },
  { id:9, name:'Arjun Shah', phone:'+91 10987 65432', email:'arjun.s@gmail.com', source:'Offline', status:'New', agent:'rahul', score:43, vehicle:'Maruti Ertiga', budget:'₹11–14L', createdAt:'2026-04-30T06:00:00', notes:[], calls:[], followUp:'' },
  { id:10, name:'Nisha Iyer', phone:'+91 98123 45678', email:'nisha.i@yahoo.com', source:'Google', status:'Contacted', agent:'meera', score:76, vehicle:'Mahindra Scorpio', budget:'₹18–22L', createdAt:'2026-04-28T13:00:00', notes:[], calls:[{duration:'6 min',outcome:'Interested',notes:'Wants brochure',time:'2026-04-29T09:00:00',by:'Meera'}], followUp:'' },
  { id:11, name:'Vikram Pillai', phone:'+91 87123 45678', email:'vp@gmail.com', source:'Facebook', status:'Converted', agent:'sneha', score:98, vehicle:'Toyota Camry', budget:'₹45–50L', createdAt:'2026-04-18T10:00:00', notes:[], calls:[{duration:'15 min',outcome:'Deal Closed',notes:'Premium booking',time:'2026-04-22T11:00:00',by:'Sneha'}], followUp:'' },
  { id:12, name:'Anjali Sharma', phone:'+91 76123 45678', email:'anjali.s@gmail.com', source:'Website', status:'New', agent:'vikram', score:52, vehicle:'Maruti Swift', budget:'₹7–9L', createdAt:'2026-04-30T05:00:00', notes:[], calls:[], followUp:'' },
  { id:13, name:'Kiran Joshi', phone:'+91 65123 45678', email:'kiran.j@gmail.com', source:'Google', status:'Lost', agent:'sneha', score:29, vehicle:'Honda WR-V', budget:'₹12L', createdAt:'2026-04-22T09:00:00', notes:[{text:'Budget too tight, not responding',by:'Sneha',time:'2026-04-25T12:00:00'}], calls:[], followUp:'' },
  { id:14, name:'Ramesh Patil', phone:'+91 54123 45678', email:'ramesh.p@gmail.com', source:'Offline', status:'Qualified', agent:'rahul', score:89, vehicle:'MG Hector', budget:'₹20–25L', createdAt:'2026-04-24T14:00:00', notes:[{text:'Corporate booking for company fleet',by:'Rahul',time:'2026-04-26T10:00:00'}], calls:[{duration:'10 min',outcome:'Interested',notes:'Fleet of 3 vehicles',time:'2026-04-26T10:00:00',by:'Rahul'}], followUp:'2026-05-04' },
  { id:15, name:'Smita Kapoor', phone:'+91 43123 45678', email:'smita.k@gmail.com', source:'Facebook', status:'Contacted', agent:'meera', score:61, vehicle:'Hyundai i20', budget:'₹8–11L', createdAt:'2026-04-28T11:00:00', notes:[], calls:[{duration:'3 min',outcome:'Callback Requested',notes:'Will decide by weekend',time:'2026-04-29T14:00:00',by:'Meera'}], followUp:'2026-05-02' },
  { id:16, name:'Ganesh Kumar', phone:'+91 32123 45678', email:'ganesh.k@gmail.com', source:'Website', status:'New', agent:'sneha', score:44, vehicle:'Tata Tiago', budget:'₹6–8L', createdAt:'2026-04-30T03:00:00', notes:[], calls:[], followUp:'' },
  { id:17, name:'Pooja Mehta', phone:'+91 21123 45678', email:'pooja.m@gmail.com', source:'Google', status:'Contacted', agent:'vikram', score:70, vehicle:'Kia Sonet', budget:'₹10–13L', createdAt:'2026-04-27T15:00:00', notes:[], calls:[{duration:'5 min',outcome:'Interested',notes:'Comparing with Venue',time:'2026-04-28T12:00:00',by:'Vikram'}], followUp:'' },
  { id:18, name:'Ravi Verma', phone:'+91 10123 45678', email:'ravi.v@gmail.com', source:'Offline', status:'Converted', agent:'vikram', score:93, vehicle:'Jeep Compass', budget:'₹28–32L', createdAt:'2026-04-15T10:00:00', notes:[], calls:[{duration:'9 min',outcome:'Deal Closed',notes:'Cash payment',time:'2026-04-19T11:00:00',by:'Vikram'}], followUp:'' },
  { id:19, name:'Sunita Bose', phone:'+91 98001 23456', email:'sunita.b@gmail.com', source:'Facebook', status:'New', agent:'rahul', score:55, vehicle:'Maruti Brezza', budget:'₹12–15L', createdAt:'2026-04-30T04:00:00', notes:[], calls:[], followUp:'' },
  { id:20, name:'Harish Nair', phone:'+91 87001 23456', email:'harish.n@gmail.com', source:'Google', status:'Qualified', agent:'meera', score:82, vehicle:'Hyundai Tucson', budget:'₹27–30L', createdAt:'2026-04-23T10:00:00', notes:[{text:'Serious buyer, used car trade-in discussed',by:'Meera',time:'2026-04-25T11:00:00'}], calls:[{duration:'8 min',outcome:'Interested',notes:'Trade-in evaluation needed',time:'2026-04-25T11:00:00',by:'Meera'}], followUp:'2026-05-05' },
];

// STATE
const state = {
  view: 'dashboard',
  leadId: null,
  filters: { source:'', status:'', agent:'', search:'' },
  selected: new Set(),
  page: 1,
  perPage: 10,
  leads: JSON.parse(JSON.stringify(LEADS)),
  charts: {},
  activeTab: 'call',
};

// UTILS
function getStatusClass(s) {
  return { New:'badge-new', Contacted:'badge-contacted', Qualified:'badge-qualified', Converted:'badge-converted', Lost:'badge-lost' }[s] || 'badge-new';
}
function getScoreClass(n) { return n>=75?'score-hot':n>=50?'score-warm':'score-cold'; }
function getScoreIcon(n) { return n>=75?'🔥':n>=50?'🌡️':'❄️'; }
function getAgeHours(d) { return Math.round((Date.now()-new Date(d).getTime())/3600000); }
function getAgeLabel(h) { return h<24?`${h}h`:`${Math.floor(h/24)}d`; }
function getAgeClass(h) { return h>=24?'age-danger':h>=4?'age-warn':'age-ok'; }
function getAgentById(id) { return AGENTS.find(a=>a.id===id)||{name:id,color:'#64748B'}; }
function getSourceIcon(s) { return {Facebook:'f',Google:'G',Website:'🌐',Offline:'📍'}[s]||'?'; }
function formatTime(iso) {
  const d=new Date(iso);
  return d.toLocaleDateString('en-IN',{day:'2-digit',month:'short'})+' · '+d.toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'});
}
function showToast(msg, type='success') {
  const t=document.getElementById('toast');
  const icon = type==='success'?'✅':type==='error'?'❌':'ℹ️';
  t.innerHTML = `${icon} ${msg}`;
  t.className = `toast ${type} show`;
  setTimeout(()=>t.classList.remove('show'), 3000);
}
function openModal(title, body) {
  document.getElementById('modal-header').innerHTML = `${title}<button class="btn-icon" onclick="closeModal()"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>`;
  document.getElementById('modal-body').innerHTML = body;
  document.getElementById('modal-overlay').classList.add('open');
}
function closeModal() { document.getElementById('modal-overlay').classList.remove('open'); }

// FILTER LEADS
function filteredLeads() {
  const f=state.filters;
  return state.leads.filter(l=>{
    if(f.source && l.source!==f.source) return false;
    if(f.status && l.status!==f.status) return false;
    if(f.agent && l.agent!==f.agent) return false;
    if(f.search) {
      const q=f.search.toLowerCase();
      if(!l.name.toLowerCase().includes(q)&&!l.phone.includes(q)&&!l.email.toLowerCase().includes(q)) return false;
    }
    return true;
  });
}

// NAVIGATE
function navigate(view, id) {
  state.view=view; state.leadId=id||null; state.selected.clear();
  document.querySelectorAll('.nav-item').forEach(n=>n.classList.remove('active'));
  const navId = view==='lead-detail'?'nav-leads':('nav-'+view);
  const el=document.getElementById(navId);
  if(el) el.classList.add('active');
  render();
}

// ===== DASHBOARD VIEW =====
function renderDashboard() {
  const leads = state.leads;
  const total = leads.length;
  const converted = leads.filter(l=>l.status==='Converted').length;
  const lost = leads.filter(l=>l.status==='Lost').length;
  const qualified = leads.filter(l=>l.status==='Qualified').length;
  const contacted = leads.filter(l=>l.status==='Contacted').length;
  const newLeads = leads.filter(l=>l.status==='New').length;
  const convRate = ((converted/total)*100).toFixed(1);
  const agentStats = AGENTS.map(a=>({
    ...a,
    total: leads.filter(l=>l.agent===a.id).length,
    converted: leads.filter(l=>l.agent===a.id&&l.status==='Converted').length,
  })).sort((a,b)=>b.converted-a.converted);
  const maxConv = Math.max(...agentStats.map(a=>a.converted),1);

  document.getElementById('main-content').innerHTML = `
    <div class="page-header">
      <div>
        <div class="page-title">Dashboard</div>
        <div class="page-sub">HSR Motors � Performance Overview � May 2026</div>
      </div>
      <div class="header-actions">
        <select class="input" style="width:140px" onchange="showToast('Period updated','info')">
          <option>This Month</option><option>Last 7 Days</option><option>Last 30 Days</option><option>Custom Range</option>
        </select>
        <button class="btn btn-ghost" onclick="showToast('Report exported','success')">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
          Export
        </button>
      </div>
    </div>
    <div class="kpi-grid">
      <div class="kpi-card">
        <div class="kpi-label">Total Leads</div>
        <div class="kpi-value">${total}</div>
        <div class="kpi-trend up">? 12% vs last month</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Converted</div>
        <div class="kpi-value" style="color:var(--teal)">${converted}</div>
        <div class="kpi-trend up">? 5% vs last month</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Conversion Rate</div>
        <div class="kpi-value" style="color:var(--green)">${convRate}%</div>
        <div class="kpi-trend up">? 2.1 pts</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Avg. Close Time</div>
        <div class="kpi-value" style="color:var(--amber)">4.2d</div>
        <div class="kpi-trend neutral">� same as last month</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Lost Leads</div>
        <div class="kpi-value" style="color:var(--red)">${lost}</div>
        <div class="kpi-trend down">? 3% vs last month</div>
      </div>
    </div>
    <div class="chart-grid" style="padding:14px 28px 0">
      <div class="chart-card">
        <div class="card-title">Lead Funnel</div>
        <canvas id="funnelChart"></canvas>
      </div>
      <div class="chart-card">
        <div class="card-title">Lead Sources</div>
        <canvas id="sourceChart"></canvas>
      </div>
    </div>
    <div class="chart-grid-3" style="padding:14px 28px 20px">
      <div class="chart-card">
        <div class="card-title">Weekly Trend (Last 7 Days)</div>
        <canvas id="trendChart"></canvas>
      </div>
      <div class="chart-card">
        <div class="card-title">? Insights & Alerts</div>
        <div class="insight-item">
          <div class="insight-dot" style="background:var(--red)"></div>
          <div><strong style="color:var(--red)">8 leads</strong> uncontacted for &gt;24 hours. Assign immediately.</div>
        </div>
        <div class="insight-item">
          <div class="insight-dot" style="background:var(--amber)"></div>
          <div><strong style="color:var(--amber)">Vikram</strong> is at 96% capacity. Reassign incoming leads.</div>
        </div>
        <div class="insight-item">
          <div class="insight-dot" style="background:var(--green)"></div>
          <div>Facebook ROI up <strong style="color:var(--green)">14%</strong> vs last month.</div>
        </div>
        <div class="insight-item">
          <div class="insight-dot" style="background:var(--blue-light)"></div>
          <div>Best close time: <strong style="color:var(--blue-light)">Tuesdays 10�12 AM</strong>. Schedule calls then.</div>
        </div>
        <div class="insight-item">
          <div class="insight-dot" style="background:var(--purple)"></div>
          <div><strong>${qualified}</strong> leads in Qualified � move to close this week.</div>
        </div>
      </div>
    </div>
    <div class="chart-grid" style="padding:0 28px 24px">
      <div class="chart-card">
        <div class="card-title">Agent Leaderboard � Conversions</div>
        ${agentStats.map((a,i)=>`
          <div class="lb-row">
            <div class="lb-rank">${i===0?'??':i===1?'??':i===2?'??':i+1}</div>
            <div class="agent-avatar-sm" style="background:${a.color};width:26px;height:26px;font-size:11px">${a.name[0]}</div>
            <div class="lb-name">${a.name}</div>
            <div class="lb-bar-wrap"><div class="lb-bar" style="width:${(a.converted/maxConv)*100}%;background:${a.color}"></div></div>
            <div class="lb-count" style="color:${a.color}">${a.converted}</div>
          </div>`).join('')}
      </div>
      <div class="chart-card">
        <div class="card-title">Agent Workload</div>
        ${agentStats.map(a=>{
          const pct = Math.round((a.total/a.capacity)*100);
          const barColor = pct>=90?'var(--red)':pct>=70?'var(--amber)':'var(--blue)';
          return `<div class="agent-assign-row">
            <div class="agent-avatar-sm" style="background:${a.color};width:28px;height:28px;font-size:11px">${a.name[0]}</div>
            <div style="flex:1">
              <div style="display:flex;justify-content:space-between;margin-bottom:4px">
                <span style="font-size:13px;font-weight:600">${a.name}</span>
                <span style="font-size:12px;color:var(--text3)">${a.total}/${a.capacity}</span>
              </div>
              <div class="capacity-bar-wrap"><div class="capacity-bar" style="width:${pct}%;background:${barColor}"></div></div>
            </div>
          </div>`;
        }).join('')}
      </div>
    </div>`;
  initDashboardCharts(newLeads, contacted, qualified, converted, lost);
}

function initDashboardCharts(newL, cont, qual, conv, lost) {
  const destroyChart = id => { if(state.charts[id]) { state.charts[id].destroy(); delete state.charts[id]; } };
  Chart.defaults.color = '#94A3B8';
  Chart.defaults.font.family = 'Inter';

  destroyChart('funnel'); destroyChart('source'); destroyChart('trend');

  state.charts.funnel = new Chart(document.getElementById('funnelChart'), {
    type:'bar',
    data:{
      labels:['New','Contacted','Qualified','Converted','Lost'],
      datasets:[{
        data:[newL,cont,qual,conv,lost],
        backgroundColor:['rgba(59,130,246,.7)','rgba(245,158,11,.7)','rgba(16,185,129,.7)','rgba(20,184,166,.7)','rgba(239,68,68,.7)'],
        borderRadius:6, borderSkipped:false,
      }]
    },
    options:{ indexAxis:'y', plugins:{legend:{display:false}}, scales:{ x:{grid:{color:'rgba(255,255,255,.04)'}}, y:{grid:{display:false}} }, maintainAspectRatio:true, responsive:true }
  });

  const srcCounts = {};
  state.leads.forEach(l=>srcCounts[l.source]=(srcCounts[l.source]||0)+1);
  state.charts.source = new Chart(document.getElementById('sourceChart'), {
    type:'doughnut',
    data:{
      labels:Object.keys(srcCounts),
      datasets:[{ data:Object.values(srcCounts), backgroundColor:['#2563EB','#8B5CF6','#10B981','#F59E0B'], borderWidth:0, hoverOffset:6 }]
    },
    options:{ plugins:{legend:{position:'bottom',labels:{padding:14,boxWidth:10}}}, cutout:'65%', maintainAspectRatio:true }
  });

  const days=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
  const trendData=[8,14,11,18,12,9,15];
  state.charts.trend = new Chart(document.getElementById('trendChart'), {
    type:'line',
    data:{
      labels:days,
      datasets:[{
        label:'Leads',data:trendData,
        borderColor:'#2563EB',backgroundColor:'rgba(37,99,235,.08)',
        tension:.4,fill:true,pointBackgroundColor:'#2563EB',pointRadius:4,pointHoverRadius:6,
      }]
    },
    options:{ plugins:{legend:{display:false}}, scales:{ x:{grid:{color:'rgba(255,255,255,.04)'}}, y:{grid:{color:'rgba(255,255,255,.04)'},beginAtZero:true} }, maintainAspectRatio:true }
  });
}

// ===== LEADS VIEW =====
function renderLeads() {
  const all = filteredLeads();
  const total = all.length;
  const start = (state.page-1)*state.perPage;
  const paged = all.slice(start, start+state.perPage);
  const totalPages = Math.ceil(total/state.perPage);
  const sel = state.selected;

  const sourcesOpts = ['Facebook','Google','Website','Offline'].map(s=>`<option value="${s}" ${state.filters.source===s?'selected':''}>${s}</option>`).join('');
  const statusOpts = ['New','Contacted','Qualified','Converted','Lost'].map(s=>`<option value="${s}" ${state.filters.status===s?'selected':''}>${s}</option>`).join('');
  const agentOpts = AGENTS.map(a=>`<option value="${a.id}" ${state.filters.agent===a.id?'selected':''}>${a.name}</option>`).join('');

  const paginationBtns = [];
  for(let i=1;i<=totalPages;i++) paginationBtns.push(`<button class="page-btn${i===state.page?' active':''}" onclick="goPage(${i})">${i}</button>`);

  const rows = paged.map(l=>{
    const ageH = getAgeHours(l.createdAt);
    const agent = getAgentById(l.agent);
    const checked = sel.has(l.id)?'checked':'';
    return `<tr data-id="${l.id}" class="${sel.has(l.id)?'selected':''}">
      <td><input type="checkbox" ${checked} onclick="toggleSelect(event,${l.id})"></td>
      <td>
        <div class="lead-name">${l.name}</div>
        <div class="lead-email">${l.email}</div>
      </td>
      <td><div class="lead-phone">${l.phone}</div></td>
      <td><span class="source-badge">${getSourceIcon(l.source)} ${l.source}</span></td>
      <td><span class="badge ${getStatusClass(l.status)}">${l.status}</span></td>
      <td>
        <div style="display:flex;align-items:center;gap:8px">
          <div class="agent-avatar-sm" style="background:${agent.color};width:26px;height:26px;font-size:11px;flex-shrink:0">${agent.name[0]}</div>
          <span style="font-size:13px;font-weight:500">${agent.name.split(' ')[0]}</span>
        </div>
      </td>
      <td><span class="score-badge ${getScoreClass(l.score)}">${getScoreIcon(l.score)} ${l.score}</span></td>
      <td><span class="age-badge ${getAgeClass(ageH)}">${getAgeLabel(ageH)}</span></td>
      <td>
        <button class="btn btn-ghost btn-sm" onclick="navigate('lead-detail',${l.id});event.stopPropagation()">View</button>
      </td>
    </tr>`;
  }).join('');

  const emptyRow = total===0?`<tr><td colspan="9"><div class="empty-state"><svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg><h3>No leads found</h3><p>Try adjusting your filters or search query.</p></div></td></tr>`:'';

  document.getElementById('main-content').innerHTML = `
    <div class="page-header">
      <div>
        <div class="page-title">All Leads</div>
        <div class="page-sub">${total} lead${total!==1?'s':''} ${state.filters.search||state.filters.source||state.filters.status||state.filters.agent?'matching filters':'total'}</div>
      </div>
      <div class="header-actions">
        <button class="btn btn-ghost" onclick="openImportModal()">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
          Import
        </button>
        <button class="btn btn-primary" onclick="openAddLeadModal()">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          Add Lead
        </button>
      </div>
    </div>
    <div class="filter-bar">
      <div class="search-wrap">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        <input class="input search-input" id="search-input" placeholder="Search name, phone, email..." value="${state.filters.search}" oninput="applySearch(this.value)">
      </div>
      <select class="input" style="width:130px" onchange="applyFilter('source',this.value)">
        <option value="">All Sources</option>${sourcesOpts}
      </select>
      <select class="input" style="width:130px" onchange="applyFilter('status',this.value)">
        <option value="">All Statuses</option>${statusOpts}
      </select>
      <select class="input" style="width:140px" onchange="applyFilter('agent',this.value)">
        <option value="">All Agents</option>${agentOpts}
      </select>
      <button class="btn btn-ghost btn-sm" onclick="clearFilters()">Clear Filters</button>
      <div class="filter-spacer"></div>
      <button class="btn btn-ghost btn-sm" onclick="showToast('CSV exported!','success')">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
        Export CSV
      </button>
    </div>
    <div class="bulk-bar ${sel.size>0?'visible':''}" id="bulk-bar">
      <span class="bulk-count">${sel.size} selected</span>
      <button class="btn btn-ghost btn-sm" onclick="bulkAction('assign')">Assign Agent</button>
      <button class="btn btn-ghost btn-sm" onclick="bulkAction('status')">Change Status</button>
      <button class="btn btn-danger btn-sm" onclick="bulkAction('delete')">Delete</button>
      <button class="btn btn-ghost btn-sm" style="margin-left:auto" onclick="clearSelection()">Deselect All</button>
    </div>
    <div class="table-wrap" style="padding:0 28px">
      <table class="leads-table">
        <thead>
          <tr>
            <th><input type="checkbox" id="select-all" onclick="toggleSelectAll(this)" ${sel.size===paged.length&&paged.length>0?'checked':''}></th>
            <th>Name</th><th>Phone</th><th>Source</th><th>Status</th><th>Agent</th><th>Score</th><th>Age</th><th>Action</th>
          </tr>
        </thead>
        <tbody id="leads-tbody">
          ${rows}${emptyRow}
        </tbody>
      </table>
    </div>
    <div class="table-footer">
      <span>Showing ${start+1}�${Math.min(start+state.perPage,total)} of ${total} leads</span>
      <div class="pagination">
        <button class="page-btn" onclick="goPage(${state.page-1})" ${state.page<=1?'disabled':''}>� Prev</button>
        ${paginationBtns.join('')}
        <button class="page-btn" onclick="goPage(${state.page+1})" ${state.page>=totalPages?'disabled':''}>Next �</button>
      </div>
    </div>`;

  document.querySelectorAll('#leads-tbody tr[data-id]').forEach(row=>{
    row.addEventListener('click', e=>{ if(e.target.type!=='checkbox'&&!e.target.closest('button')) navigate('lead-detail', parseInt(row.dataset.id)); });
  });
  document.getElementById('nav-leads-count').textContent = state.leads.length;
}

function applySearch(v) { state.filters.search=v; state.page=1; renderLeads(); }
function applyFilter(key,val) { state.filters[key]=val; state.page=1; renderLeads(); }
function clearFilters() { state.filters={source:'',status:'',agent:'',search:''}; state.page=1; renderLeads(); }
function goPage(p) { const max=Math.ceil(filteredLeads().length/state.perPage); if(p<1||p>max)return; state.page=p; renderLeads(); }
function toggleSelect(e,id) { e.stopPropagation(); if(state.selected.has(id)) state.selected.delete(id); else state.selected.add(id); renderLeads(); }
function toggleSelectAll(el) { const paged=filteredLeads().slice((state.page-1)*state.perPage,state.page*state.perPage); if(el.checked) paged.forEach(l=>state.selected.add(l.id)); else state.selected.clear(); renderLeads(); }
function clearSelection() { state.selected.clear(); renderLeads(); }
function bulkAction(type) {
  if(type==='delete'){ state.leads=state.leads.filter(l=>!state.selected.has(l.id)); state.selected.clear(); showToast('Leads deleted','error'); renderLeads(); return; }
  if(type==='assign') { openModal('Assign Agent', `<div class="form-group"><label class="form-label">Select Agent</label><select class="input" id="bulk-agent">${AGENTS.map(a=>`<option value="${a.id}">${a.name}</option>`).join('')}</select></div><div class="modal-footer"><button class="btn btn-ghost" onclick="closeModal()">Cancel</button><button class="btn btn-primary" onclick="confirmBulkAssign()">Assign</button></div>`); return; }
  if(type==='status') { openModal('Change Status', `<div class="form-group"><label class="form-label">New Status</label><select class="input" id="bulk-status"><option>New</option><option>Contacted</option><option>Qualified</option><option>Converted</option><option>Lost</option></select></div><div class="modal-footer"><button class="btn btn-ghost" onclick="closeModal()">Cancel</button><button class="btn btn-primary" onclick="confirmBulkStatus()">Update</button></div>`); }
}
function confirmBulkAssign() { const a=document.getElementById('bulk-agent').value; state.selected.forEach(id=>{ const l=state.leads.find(x=>x.id===id); if(l) l.agent=a; }); state.selected.clear(); closeModal(); showToast('Leads reassigned','success'); renderLeads(); }
function confirmBulkStatus() { const s=document.getElementById('bulk-status').value; state.selected.forEach(id=>{ const l=state.leads.find(x=>x.id===id); if(l) l.status=s; }); state.selected.clear(); closeModal(); showToast('Status updated','success'); renderLeads(); }

// ===== LEAD DETAIL VIEW =====
function renderLeadDetail(id) {
  const lead = state.leads.find(l=>l.id===id);
  if(!lead){ navigate('leads'); return; }
  const agent = getAgentById(lead.agent);
  const ageH = getAgeHours(lead.createdAt);

  const aiMsg = lead.score>=80
    ? `?? <strong>AI Insight:</strong> This is a high-priority lead (score ${lead.score}). ${lead.status==='Qualified'?'Push for test drive or booking this week.':lead.status==='Contacted'?'Follow up within 24h � high conversion probability.':'Assign and call within 1 hour.'}`
    : lead.score>=50
    ? `?? <strong>AI Insight:</strong> Medium-priority lead. Nurture with brochure or EMI information before next call.`
    : `?? <strong>AI Insight:</strong> Low score lead. Schedule a low-effort touchpoint (WhatsApp) before investing call time.`;

  const timeline = [
    ...lead.calls.map(c=>({ type:'call', icon:'??', label:'Call Logged', detail:`Duration: ${c.duration} � Outcome: <strong>${c.outcome}</strong>`, note:c.notes, by:c.by, time:c.time })),
    ...lead.notes.map(n=>({ type:'note', icon:'??', label:'Note Added', detail:'', note:n.text, by:n.by, time:n.time })),
    { type:'system', icon:'?', label:'Lead Created', detail:`Source: ${lead.source}`, note:'', by:'System', time:lead.createdAt },
  ].sort((a,b)=>new Date(b.time)-new Date(a.time));

  const timelineHtml = timeline.map(t=>`
    <div class="timeline-item">
      <div class="timeline-icon t-${t.type}">${t.icon}</div>
      <div class="timeline-body">
        <div class="timeline-meta">${t.label} � ${formatTime(t.time)} � <strong>${t.by}</strong></div>
        ${t.detail?`<div class="timeline-text">${t.detail}</div>`:''}
        ${t.note?`<div class="timeline-note-text">${t.note}</div>`:''}
      </div>
    </div>`).join('');

  document.getElementById('main-content').innerHTML = `
    <div class="page-header" style="padding-bottom:16px;border-bottom:1px solid var(--border)">
      <div style="display:flex;align-items:center;gap:16px">
        <span class="back-btn" onclick="navigate('leads')">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="15 18 9 12 15 6"/></svg>
          Back to Leads
        </span>
        <span style="color:var(--border2)">|</span>
        <span class="badge ${getStatusClass(lead.status)}">${lead.status}</span>
        <span class="score-badge ${getScoreClass(lead.score)}">${getScoreIcon(lead.score)} ${lead.score}</span>
      </div>
      <div class="header-actions">
        <button class="btn btn-ghost" onclick="openEditModal(${lead.id})">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
          Edit Lead
        </button>
        <button class="btn btn-danger btn-sm" onclick="deleteLead(${lead.id})">Delete</button>
      </div>
    </div>
    <div class="detail-layout">
      <div class="detail-left">
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:4px">
          <div class="agent-avatar-sm" style="background:linear-gradient(135deg,var(--blue),var(--purple));width:46px;height:46px;font-size:18px;flex-shrink:0">${lead.name[0]}</div>
          <div>
            <div style="font-size:18px;font-weight:800">${lead.name}</div>
            <div style="font-size:12px;color:var(--text3)">${lead.vehicle} � ${lead.budget}</div>
          </div>
        </div>
        <div class="ai-banner"><div class="ai-icon">??</div><div style="font-size:12.5px;line-height:1.5;color:var(--text2)">${aiMsg}</div></div>
        <div class="card" style="padding:14px">
          <div class="card-title">Customer Info</div>
          <div class="info-row"><span class="info-label">Phone</span><span class="info-value">${lead.phone}</span></div>
          <div class="info-row"><span class="info-label">Email</span><span class="info-value" style="font-size:12px">${lead.email}</span></div>
          <div class="info-row"><span class="info-label">Source</span><span class="info-value">${getSourceIcon(lead.source)} ${lead.source}</span></div>
          <div class="info-row"><span class="info-label">Vehicle</span><span class="info-value">${lead.vehicle}</span></div>
          <div class="info-row"><span class="info-label">Budget</span><span class="info-value">${lead.budget}</span></div>
          <div class="info-row"><span class="info-label">Age</span><span class="info-value age-badge ${getAgeClass(ageH)}">${getAgeLabel(ageH)} ago</span></div>
        </div>
        <div class="card" style="padding:14px">
          <div class="card-title">Update Status</div>
          <select class="input" id="status-select" onchange="updateStatus(${lead.id},this.value)">
            ${['New','Contacted','Qualified','Converted','Lost'].map(s=>`<option value="${s}" ${lead.status===s?'selected':''}>${s}</option>`).join('')}
          </select>
        </div>
        <div class="card" style="padding:14px">
          <div class="card-title">Assigned Agent</div>
          <select class="input" onchange="updateAgent(${lead.id},this.value)">
            ${AGENTS.map(a=>`<option value="${a.id}" ${lead.agent===a.id?'selected':''}>${a.name}</option>`).join('')}
          </select>
        </div>
        <div class="card" style="padding:14px">
          <div class="card-title">?? Schedule Follow-Up</div>
          <input type="date" class="input" id="followup-date" value="${lead.followUp||''}" style="margin-bottom:8px">
          <button class="btn btn-primary" style="width:100%" onclick="saveFollowUp(${lead.id})">Set Reminder</button>
          ${lead.followUp?`<div style="margin-top:8px;font-size:12px;color:var(--green)">? Reminder set: ${lead.followUp}</div>`:''}
        </div>
        <div style="display:flex;gap:8px">
          <button class="btn btn-ghost" style="flex:1;font-size:12px" onclick="showToast('WhatsApp message sent!','success')">?? WhatsApp</button>
          <button class="btn btn-ghost" style="flex:1;font-size:12px" onclick="showToast('Email sent!','success')">?? Email</button>
        </div>
      </div>
      <div class="detail-right">
        <div class="section-title">Activity Timeline</div>
        <div class="card" style="padding:16px;margin-bottom:16px">
          <div class="action-tabs">
            <div class="action-tab ${state.activeTab==='call'?'active':''}" onclick="switchTab('call',${lead.id})">?? Log Call</div>
            <div class="action-tab ${state.activeTab==='note'?'active':''}" onclick="switchTab('note',${lead.id})">?? Add Note</div>
          </div>
          <div id="action-form">
            ${state.activeTab==='call' ? `
              <div class="grid-2">
                <div class="form-group"><label class="form-label">Duration</label><input class="input" id="call-dur" placeholder="e.g. 5 min"></div>
                <div class="form-group"><label class="form-label">Outcome</label><select class="input" id="call-outcome"><option>Interested</option><option>Callback Requested</option><option>Not Interested</option><option>No Answer</option><option>Deal Closed</option></select></div>
              </div>
              <div class="form-group"><label class="form-label">Notes</label><textarea class="input" id="call-notes" placeholder="What was discussed..."></textarea></div>
              <button class="btn btn-primary" onclick="logCall(${lead.id})">Save Call Log</button>` : `
              <div class="form-group"><label class="form-label">Note</label><textarea class="input" id="note-text" placeholder="Add a note about this lead..." style="min-height:90px"></textarea></div>
              <button class="btn btn-primary" onclick="addNote(${lead.id})">Post Note</button>`}
          </div>
        </div>
        <div class="timeline">${timelineHtml||'<div style="color:var(--text3);font-size:13px;text-align:center;padding:20px">No activity yet.</div>'}</div>
      </div>
    </div>`;
}

function switchTab(tab, id) { state.activeTab=tab; renderLeadDetail(id); }
function updateStatus(id, val) {
  const l=state.leads.find(x=>x.id===id); if(!l)return;
  const old=l.status; l.status=val;
  showToast(`Status: ${old} ? ${val}`, 'success');
  setTimeout(()=>renderLeadDetail(id), 300);
}
function updateAgent(id, val) {
  const l=state.leads.find(x=>x.id===id); if(!l)return;
  l.agent=val; showToast('Agent updated','success');
}
function saveFollowUp(id) {
  const l=state.leads.find(x=>x.id===id); if(!l)return;
  l.followUp=document.getElementById('followup-date').value;
  showToast('Follow-up reminder set!','success');
  renderLeadDetail(id);
}
function logCall(id) {
  const l=state.leads.find(x=>x.id===id); if(!l)return;
  const dur=document.getElementById('call-dur').value;
  const outcome=document.getElementById('call-outcome').value;
  const notes=document.getElementById('call-notes').value;
  if(!dur){showToast('Please enter call duration','error');return;}
  l.calls.unshift({duration:dur,outcome,notes,by:'Rahul',time:new Date().toISOString()});
  if(l.status==='New') l.status='Contacted';
  showToast('Call logged successfully','success');
  renderLeadDetail(id);
}
function addNote(id) {
  const l=state.leads.find(x=>x.id===id); if(!l)return;
  const text=document.getElementById('note-text').value.trim();
  if(!text){showToast('Please enter a note','error');return;}
  l.notes.unshift({text,by:'Rahul',time:new Date().toISOString()});
  showToast('Note added','success');
  renderLeadDetail(id);
}
function deleteLead(id) {
  if(!confirm('Delete this lead? This cannot be undone.')) return;
  state.leads=state.leads.filter(l=>l.id!==id);
  showToast('Lead deleted','error');
  navigate('leads');
}
function openEditModal(id) {
  const l=state.leads.find(x=>x.id===id); if(!l)return;
  openModal(`Edit � ${l.name}`, `
    <div class="grid-2">
      <div class="form-group"><label class="form-label">Name</label><input class="input" id="e-name" value="${l.name}"></div>
      <div class="form-group"><label class="form-label">Phone</label><input class="input" id="e-phone" value="${l.phone}"></div>
    </div>
    <div class="form-group"><label class="form-label">Email</label><input class="input" id="e-email" value="${l.email}"></div>
    <div class="grid-2">
      <div class="form-group"><label class="form-label">Vehicle Interest</label><input class="input" id="e-vehicle" value="${l.vehicle}"></div>
      <div class="form-group"><label class="form-label">Budget</label><input class="input" id="e-budget" value="${l.budget}"></div>
    </div>
    <div class="grid-2">
      <div class="form-group"><label class="form-label">Source</label><select class="input" id="e-source"><option ${l.source==='Facebook'?'selected':''}>Facebook</option><option ${l.source==='Google'?'selected':''}>Google</option><option ${l.source==='Website'?'selected':''}>Website</option><option ${l.source==='Offline'?'selected':''}>Offline</option></select></div>
      <div class="form-group"><label class="form-label">Score (0-100)</label><input class="input" id="e-score" type="number" min="0" max="100" value="${l.score}"></div>
    </div>
    <div class="modal-footer">
      <button class="btn btn-ghost" onclick="closeModal()">Cancel</button>
      <button class="btn btn-primary" onclick="saveEdit(${id})">Save Changes</button>
    </div>`);
}
function saveEdit(id) {
  const l=state.leads.find(x=>x.id===id); if(!l)return;
  l.name=document.getElementById('e-name').value;
  l.phone=document.getElementById('e-phone').value;
  l.email=document.getElementById('e-email').value;
  l.vehicle=document.getElementById('e-vehicle').value;
  l.budget=document.getElementById('e-budget').value;
  l.source=document.getElementById('e-source').value;
  l.score=parseInt(document.getElementById('e-score').value)||l.score;
  closeModal(); showToast('Lead updated','success'); renderLeadDetail(id);
}

// ===== MANAGEMENT VIEW =====
function renderManagement() {
  const dups = [
    { a:'Arun Kumar (+91 98765 43210)', b:'Arun K (+91 98765 43210)', reason:'Same phone number' },
    { a:'Priya Nair (priya.n@yahoo.com)', b:'Priya Naira (priya.n@yahoo.com)', reason:'Same email' },
    { a:'Mohan Das (+91 76543 21098)', b:'M. Das (+91 76543 21098)', reason:'Same phone number' },
  ];
  const agentRows = AGENTS.map(a=>{
    const count=state.leads.filter(l=>l.agent===a.id).length;
    const pct=Math.round((count/a.capacity)*100);
    const barColor=pct>=90?'var(--red)':pct>=70?'var(--amber)':'var(--blue)';
    return `<div class="agent-assign-row">
      <div class="agent-avatar-sm" style="background:${a.color};width:32px;height:32px;font-size:13px">${a.name[0]}</div>
      <div style="flex:1">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:5px">
          <span style="font-size:13px;font-weight:600">${a.name}</span>
          <span style="font-size:11px;color:var(--text3)">${count}/${a.capacity} leads � ${pct}%</span>
        </div>
        <div class="capacity-bar-wrap"><div class="capacity-bar" style="width:${pct}%;background:${barColor}"></div></div>
      </div>
      <button class="btn btn-ghost btn-sm" onclick="showToast('Viewing ${a.name.split(' ')[0]}s leads','info');applyFilter('agent','${a.id}');navigate('leads')">View Leads</button>
    </div>`;
  }).join('');

  const dupCards = dups.map((d,i)=>`
    <div class="dup-card">
      <span style="font-size:18px">??</span>
      <div style="flex:1">
        <div style="font-size:12.5px;font-weight:600;color:var(--amber);margin-bottom:2px">${d.reason}</div>
        <div style="font-size:12px;color:var(--text3)">${d.a}</div>
        <div style="font-size:12px;color:var(--text3)">${d.b}</div>
      </div>
      <button class="btn btn-ghost btn-sm" onclick="resolveDup(${i})">Merge</button>
    </div>`).join('');

  const integrations = [
    { name:'Facebook Lead Ads', icon:'f', status:true, lastSync:'30 min ago' },
    { name:'Google Ads', icon:'G', status:true, lastSync:'1h ago' },
    { name:'Website Contact Form', icon:'??', status:true, lastSync:'2h ago' },
    { name:'JD Power / CarDekho', icon:'??', status:false, lastSync:'Not connected' },
  ];

  document.getElementById('main-content').innerHTML = `
    <div class="page-header">
      <div>
        <div class="page-title">Lead Management</div>
        <div class="page-sub">Import, assign, deduplicate and manage your lead pipeline</div>
      </div>
      <div class="header-actions">
        <button class="btn btn-primary" onclick="openAddLeadModal()">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          Add Lead Manually
        </button>
      </div>
    </div>
    <div class="mgmt-grid">
      <div class="card">
        <div class="card-title">?? Import Leads</div>
        <div class="import-zone" onclick="showToast('CSV import started � processing...','info')" id="import-zone">
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
          <strong>Drop CSV file here</strong>
          <p>or click to browse � Supports .csv, .xlsx</p>
          <p style="margin-top:8px;font-size:11px;color:var(--text3)">Max 5,000 rows � Auto-maps columns</p>
        </div>
        <div style="margin-top:14px">
          <div class="card-title" style="margin-bottom:10px">?? Connected Integrations</div>
          ${integrations.map(i=>`
            <div class="integration-row">
              <div style="width:28px;height:28px;background:var(--surface2);border-radius:6px;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:13px">${i.icon}</div>
              <div style="flex:1">
                <div style="font-size:13px;font-weight:600">${i.name}</div>
                <div style="font-size:11px;color:var(--text3)">Last sync: ${i.lastSync}</div>
              </div>
              <span class="int-status ${i.status?'int-on':'int-off'}">${i.status?'Live':'Disconnected'}</span>
              <button class="btn btn-ghost btn-sm" onclick="showToast('${i.status?'Syncing now...':'Opening connection wizard...'}','info')">${i.status?'Sync':'Connect'}</button>
            </div>`).join('')}
        </div>
      </div>
      <div>
        <div class="card" style="margin-bottom:14px">
          <div class="card-title">?? Agent Assignment Manager</div>
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px">
            <span style="font-size:13px;color:var(--text2)">Unassigned: <strong style="color:var(--amber)">3 leads</strong></span>
            <button class="btn btn-primary btn-sm" onclick="showToast('3 leads auto-assigned by workload','success')">? Auto-Assign</button>
          </div>
          ${agentRows}
        </div>
        <div class="card">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px">
            <div class="card-title" style="margin:0">?? Duplicate Alerts</div>
            <span class="badge badge-contacted">${dups.length} found</span>
          </div>
          <div id="dup-list">${dupCards}</div>
          ${dups.length===0?'<div style="font-size:13px;color:var(--text3);text-align:center;padding:16px">? No duplicates detected</div>':''}
        </div>
      </div>
    </div>`;
}

function resolveDup(i) { showToast('Leads merged successfully','success'); }
function openImportModal() { navigate('management'); }
function openAddLeadModal() {
  openModal('Add New Lead', `
    <div class="grid-2">
      <div class="form-group"><label class="form-label">Full Name *</label><input class="input" id="nl-name" placeholder="e.g. Rahul Kumar"></div>
      <div class="form-group"><label class="form-label">Phone *</label><input class="input" id="nl-phone" placeholder="+91 98765 43210"></div>
    </div>
    <div class="form-group"><label class="form-label">Email</label><input class="input" id="nl-email" placeholder="email@example.com"></div>
    <div class="grid-2">
      <div class="form-group"><label class="form-label">Source</label><select class="input" id="nl-source"><option>Facebook</option><option>Google</option><option>Website</option><option>Offline</option></select></div>
      <div class="form-group"><label class="form-label">Assign To</label><select class="input" id="nl-agent">${AGENTS.map(a=>`<option value="${a.id}">${a.name}</option>`).join('')}</select></div>
    </div>
    <div class="grid-2">
      <div class="form-group"><label class="form-label">Vehicle Interest</label><input class="input" id="nl-vehicle" placeholder="e.g. Maruti Swift"></div>
      <div class="form-group"><label class="form-label">Budget</label><input class="input" id="nl-budget" placeholder="e.g. ?8�10L"></div>
    </div>
    <div class="modal-footer">
      <button class="btn btn-ghost" onclick="closeModal()">Cancel</button>
      <button class="btn btn-primary" onclick="addLead()">Add Lead</button>
    </div>`);
}
function addLead() {
  const name=document.getElementById('nl-name').value.trim();
  const phone=document.getElementById('nl-phone').value.trim();
  if(!name||!phone){showToast('Name and phone are required','error');return;}
  const newLead={
    id: Date.now(), name, phone,
    email: document.getElementById('nl-email').value||'�',
    source: document.getElementById('nl-source').value,
    status: 'New', agent: document.getElementById('nl-agent').value,
    score: Math.floor(Math.random()*40)+30,
    vehicle: document.getElementById('nl-vehicle').value||'Not specified',
    budget: document.getElementById('nl-budget').value||'Not specified',
    createdAt: new Date().toISOString(),
    notes:[], calls:[], followUp:'',
  };
  state.leads.unshift(newLead);
  closeModal(); showToast(`Lead "${name}" added!`,'success');
  navigate('leads');
}

// ===== RENDER ROUTER =====
function render() {
  document.getElementById('nav-leads-count').textContent = state.leads.length;
  if(state.view==='dashboard') renderDashboard();
  else if(state.view==='leads') renderLeads();
  else if(state.view==='lead-detail') renderLeadDetail(state.leadId);
  else if(state.view==='management') renderManagement();
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', ()=>{
  // Nav clicks
  document.querySelectorAll('.nav-item[data-view]').forEach(el=>{
    el.addEventListener('click', e=>{ e.preventDefault(); navigate(el.dataset.view); });
  });
  // Modal close on overlay click
  document.getElementById('modal-overlay').addEventListener('click', e=>{ if(e.target.id==='modal-overlay') closeModal(); });
  // Keyboard ESC
  document.addEventListener('keydown', e=>{ if(e.key==='Escape') closeModal(); });
  // Initial render
  navigate('dashboard');
});
