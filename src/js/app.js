/**
 * FlowApp — Core Application Logic
 * Virtual Application Sorting & Management Software
 * Cherry Computer Ltd © 2025
 */

'use strict';

// ─────────────────────────────────────────────
//  State
// ─────────────────────────────────────────────
let applications = JSON.parse(localStorage.getItem('flowapp_data') || '[]');
let editingId    = null;

// Seed demo data if empty
if (applications.length === 0) {
  applications = [
    { id: uid(), name: 'Google – Software Engineer',      category: 'Employment', status: 'Submitted',   priority: 'High',   date: '2025-06-10', notes: 'Applied via LinkedIn. Waiting for recruiter callback.' },
    { id: uid(), name: 'Oxford University – MSc CS',      category: 'Education',  status: 'In Progress', priority: 'High',   date: '2025-06-14', notes: 'Personal statement submitted. References pending.' },
    { id: uid(), name: 'Innovate UK – Tech Grant',        category: 'Grants',     status: 'Draft',       priority: 'Medium', date: '2025-06-18', notes: 'Need to finalise budget section.' },
    { id: uid(), name: 'Figma Pro Licence',               category: 'Software',   status: 'Approved',    priority: 'Low',    date: '2025-06-20', notes: 'Annual subscription approved by IT.' },
    { id: uid(), name: 'AWS re:Invent 2025',              category: 'Events',     status: 'Submitted',   priority: 'Medium', date: '2025-06-22', notes: 'Ticket requested. Awaiting confirmation.' },
    { id: uid(), name: 'Meta – UX Designer',              category: 'Employment', status: 'Draft',       priority: 'High',   date: '2025-06-25', notes: 'Portfolio needs updating before submission.' },
    { id: uid(), name: 'GitHub Copilot Business',         category: 'Software',   status: 'Approved',    priority: 'Low',    date: '2025-06-28', notes: 'Activated for dev team.' },
    { id: uid(), name: 'Cherry Computer Seed Round',      category: 'Grants',     status: 'In Progress', priority: 'High',   date: '2025-07-01', notes: 'Pitch deck finalised. Investor meetings scheduled.' },
  ];
  save();
}

// ─────────────────────────────────────────────
//  DOM References
// ─────────────────────────────────────────────
const appGrid       = document.getElementById('appGrid');
const statTotal     = document.getElementById('statTotal');
const statApproved  = document.getElementById('statApproved');
const statInProgress= document.getElementById('statInProgress');
const statDraft     = document.getElementById('statDraft');
const searchInput   = document.getElementById('searchInput');
const filterCat     = document.getElementById('filterCategory');
const filterStatus  = document.getElementById('filterStatus');
const sortBy        = document.getElementById('sortBy');
const newAppBtn     = document.getElementById('newAppBtn');
const modalOverlay  = document.getElementById('modalOverlay');
const modalClose    = document.getElementById('modalClose');
const modalCancel   = document.getElementById('modalCancelBtn');
const modalSave     = document.getElementById('modalSaveBtn');
const sidebar       = document.getElementById('sidebar');
const menuToggle    = document.getElementById('menuToggle');
const pageTitle     = document.getElementById('pageTitle');
const navItems      = document.querySelectorAll('.nav-item');
const chatInput     = document.getElementById('chatInput');
const chatSend      = document.getElementById('chatSend');
const chatWindow    = document.getElementById('chatWindow');
const toggles       = document.querySelectorAll('.toggle');

// ─────────────────────────────────────────────
//  Helpers
// ─────────────────────────────────────────────
function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

function save() {
  localStorage.setItem('flowapp_data', JSON.stringify(applications));
}

function formatDate(str) {
  if (!str) return '—';
  const d = new Date(str + 'T00:00:00');
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

// ─────────────────────────────────────────────
//  Render Applications
// ─────────────────────────────────────────────
function getFiltered() {
  const q   = searchInput.value.toLowerCase();
  const cat = filterCat.value;
  const sta = filterStatus.value;
  const srt = sortBy.value;

  let list = applications.filter(a => {
    const matchQ   = a.name.toLowerCase().includes(q) || (a.notes || '').toLowerCase().includes(q);
    const matchCat = !cat || a.category === cat;
    const matchSta = !sta || a.status === sta;
    return matchQ && matchCat && matchSta;
  });

  list.sort((a, b) => {
    if (srt === 'date-desc') return new Date(b.date) - new Date(a.date);
    if (srt === 'date-asc')  return new Date(a.date) - new Date(b.date);
    if (srt === 'name-asc')  return a.name.localeCompare(b.name);
    if (srt === 'name-desc') return b.name.localeCompare(a.name);
    return 0;
  });

  return list;
}

function updateStats() {
  statTotal.textContent     = applications.length;
  statApproved.textContent  = applications.filter(a => a.status === 'Approved').length;
  statInProgress.textContent= applications.filter(a => a.status === 'In Progress').length;
  statDraft.textContent     = applications.filter(a => a.status === 'Draft').length;
}

function renderCards() {
  const list = getFiltered();
  updateStats();

  if (list.length === 0) {
    appGrid.innerHTML = `
      <div class="empty-state">
        <i class="fas fa-inbox"></i>
        <p>No applications found. Hit <strong>+ New Application</strong> to get started.</p>
      </div>`;
    return;
  }

  appGrid.innerHTML = list.map(a => {
    const statusClass = 'status-' + a.status.replace(/\s/g, '-');
    const priClass    = 'pri-' + a.priority;
    return `
      <div class="app-card cat-${a.category} ${priClass}" data-id="${a.id}" onclick="openEdit('${a.id}')">
        <div class="card-top">
          <div>
            <span class="priority-dot"></span>
            <span class="card-title">${escHtml(a.name)}</span>
          </div>
          <span class="card-category">${a.category}</span>
        </div>
        ${a.notes ? `<p class="card-notes">${escHtml(a.notes)}</p>` : ''}
        <div class="card-bottom">
          <span class="card-date"><i class="fas fa-calendar-alt" style="margin-right:.35rem;opacity:.5"></i>${formatDate(a.date)}</span>
          <span class="status-badge ${statusClass}">${a.status}</span>
        </div>
      </div>`;
  }).join('');
}

function escHtml(str) {
  const d = document.createElement('div');
  d.textContent = str;
  return d.innerHTML;
}

// ─────────────────────────────────────────────
//  Modal
// ─────────────────────────────────────────────
function openModal(id = null) {
  editingId = id;
  const app = id ? applications.find(a => a.id === id) : null;
  document.getElementById('formName').value     = app ? app.name     : '';
  document.getElementById('formCategory').value = app ? app.category : 'Employment';
  document.getElementById('formStatus').value   = app ? app.status   : 'Draft';
  document.getElementById('formDate').value     = app ? app.date     : new Date().toISOString().slice(0,10);
  document.getElementById('formPriority').value = app ? app.priority : 'Medium';
  document.getElementById('formNotes').value    = app ? (app.notes || '') : '';

  document.querySelector('.modal-header h2').innerHTML =
    `<i class="fas fa-${id ? 'edit' : 'plus-circle'}"></i> ${id ? 'Edit' : 'New'} Application`;

  modalOverlay.classList.add('open');
}

function closeModal() {
  modalOverlay.classList.remove('open');
  editingId = null;
}

function saveApp() {
  const name = document.getElementById('formName').value.trim();
  if (!name) { alert('Please enter an application name.'); return; }

  const app = {
    id:       editingId || uid(),
    name,
    category: document.getElementById('formCategory').value,
    status:   document.getElementById('formStatus').value,
    date:     document.getElementById('formDate').value,
    priority: document.getElementById('formPriority').value,
    notes:    document.getElementById('formNotes').value.trim(),
  };

  if (editingId) {
    const idx = applications.findIndex(a => a.id === editingId);
    if (idx !== -1) applications[idx] = app;
  } else {
    applications.unshift(app);
  }

  save();
  closeModal();
  renderCards();
}

window.openEdit = (id) => openModal(id);

// ─────────────────────────────────────────────
//  Navigation
// ─────────────────────────────────────────────
const viewTitles = {
  dashboard:    'Dashboard',
  applications: 'Applications',
  calendar:     'Calendar',
  documents:    'Documents',
  'ai-assistant': 'AI Assistant',
  settings:     'Settings',
};

navItems.forEach(item => {
  item.addEventListener('click', e => {
    e.preventDefault();
    const view = item.dataset.view;
    navItems.forEach(n => n.classList.remove('active'));
    item.classList.add('active');
    pageTitle.textContent = viewTitles[view] || 'FlowApp';

    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    const target = document.getElementById('view-' + view);
    if (target) target.classList.add('active');

    if (view === 'calendar') renderCalendar();
    if (view === 'documents') renderDocs();

    // Close sidebar on mobile
    if (window.innerWidth < 900) sidebar.classList.remove('open');
  });
});

// ─────────────────────────────────────────────
//  Calendar
// ─────────────────────────────────────────────
let calDate = new Date();

function renderCalendar() {
  const grid = document.getElementById('calGrid');
  const title = document.getElementById('calTitle');
  const year  = calDate.getFullYear();
  const month = calDate.getMonth();
  const today = new Date();

  title.textContent = calDate.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });

  const days    = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
  const first   = new Date(year, month, 1).getDay(); // 0=Sun
  const offset  = (first === 0) ? 6 : first - 1;
  const total   = new Date(year, month + 1, 0).getDate();

  // Dates with apps
  const eventDates = new Set(
    applications.map(a => { const d = new Date(a.date + 'T00:00:00'); return (d.getMonth() === month && d.getFullYear() === year) ? d.getDate() : null; })
      .filter(Boolean)
  );

  let html = days.map(d => `<div class="cal-day-header">${d}</div>`).join('');
  html += Array(offset).fill('<div class="cal-day empty"></div>').join('');
  for (let i = 1; i <= total; i++) {
    const isToday   = (i === today.getDate() && month === today.getMonth() && year === today.getFullYear());
    const hasEvent  = eventDates.has(i);
    html += `<div class="cal-day ${isToday ? 'today' : ''} ${hasEvent ? 'has-event' : ''}">${i}</div>`;
  }
  grid.innerHTML = html;
}

document.getElementById('calPrev').addEventListener('click', () => {
  calDate.setMonth(calDate.getMonth() - 1); renderCalendar();
});
document.getElementById('calNext').addEventListener('click', () => {
  calDate.setMonth(calDate.getMonth() + 1); renderCalendar();
});

// ─────────────────────────────────────────────
//  Documents (Mock)
// ─────────────────────────────────────────────
const mockDocs = [
  { name: 'CV_2025_Final.pdf',           size: '284 KB', date: '01 Jun 2025', icon: 'fa-file-pdf',  color: '#ff6b6b' },
  { name: 'Personal_Statement.docx',     size: '112 KB', date: '12 Jun 2025', icon: 'fa-file-word', color: '#4dabf7' },
  { name: 'Innovate_UK_Budget.xlsx',     size: '68 KB',  date: '18 Jun 2025', icon: 'fa-file-excel',color: '#38d9a9' },
  { name: 'Portfolio_2025.pdf',          size: '1.2 MB', date: '24 Jun 2025', icon: 'fa-file-pdf',  color: '#ff6b6b' },
  { name: 'Cherry_Pitch_Deck.pptx',      size: '3.8 MB', date: '01 Jul 2025', icon: 'fa-file-powerpoint', color: '#ff922b' },
];

function renderDocs() {
  const list = document.getElementById('docsList');
  list.innerHTML = mockDocs.map(d => `
    <div class="doc-item">
      <i class="fas ${d.icon} doc-icon" style="color:${d.color}"></i>
      <div class="doc-info">
        <div class="doc-name">${d.name}</div>
        <div class="doc-meta">${d.size} · ${d.date}</div>
      </div>
      <div class="doc-actions">
        <button class="btn-icon" title="Preview"><i class="fas fa-eye"></i></button>
        <button class="btn-icon" title="Download"><i class="fas fa-download"></i></button>
      </div>
    </div>`).join('');
}

// ─────────────────────────────────────────────
//  AI Assistant (Mock)
// ─────────────────────────────────────────────
const aiResponses = [
  "Great question! Based on your current applications, I'd recommend prioritising the **Oxford MSc** application — the deadline is approaching and your personal statement needs a final review.",
  "You have **3 high-priority applications** pending. Would you like me to create a task list and set calendar reminders for each?",
  "I noticed your **Innovate UK Grant** is still in Draft status. I can help you outline the budget section if you'd like.",
  "Your approval rate this month is **25%** — which is above the typical benchmark of 18% for this application type. Great work! 🎉",
  "I can suggest the best time to submit your **Meta UX Designer** application based on recruiter activity patterns. Want me to run that analysis?",
  "Tip: Applications submitted on **Tuesday–Thursday mornings** tend to receive faster responses. Consider scheduling your next submission accordingly.",
];

let aiIdx = 0;

function addChatMessage(text, sender = 'ai') {
  const div = document.createElement('div');
  div.className = `chat-message ${sender}`;
  const icon = sender === 'ai' ? 'fa-robot' : 'fa-user';
  div.innerHTML = `
    <div class="msg-avatar"><i class="fas ${icon}"></i></div>
    <div class="msg-content"><p>${text}</p></div>`;
  chatWindow.appendChild(div);
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

function sendChat() {
  const val = chatInput.value.trim();
  if (!val) return;
  addChatMessage(val, 'user');
  chatInput.value = '';

  setTimeout(() => {
    const reply = aiResponses[aiIdx % aiResponses.length];
    aiIdx++;
    addChatMessage(reply, 'ai');
  }, 800);
}

chatSend.addEventListener('click', sendChat);
chatInput.addEventListener('keydown', e => { if (e.key === 'Enter') sendChat(); });

// ─────────────────────────────────────────────
//  Settings Toggles
// ─────────────────────────────────────────────
toggles.forEach(t => {
  t.addEventListener('click', () => t.classList.toggle('active'));
});

// ─────────────────────────────────────────────
//  Event Listeners
// ─────────────────────────────────────────────
newAppBtn.addEventListener('click',    () => openModal());
modalClose.addEventListener('click',   closeModal);
modalCancel.addEventListener('click',  closeModal);
modalSave.addEventListener('click',    saveApp);
modalOverlay.addEventListener('click', e => { if (e.target === modalOverlay) closeModal(); });

searchInput.addEventListener('input',   renderCards);
filterCat.addEventListener('change',    renderCards);
filterStatus.addEventListener('change', renderCards);
sortBy.addEventListener('change',       renderCards);

menuToggle.addEventListener('click', () => sidebar.classList.toggle('open'));

document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

// ─────────────────────────────────────────────
//  Init
// ─────────────────────────────────────────────
renderCards();
