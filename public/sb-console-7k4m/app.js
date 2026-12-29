import { escapeHtml as e, number, date, label, httpErrorText, userStatus, adminApiUrl } from './lib.js';

const paths = {
  box: '<path d="m12 3 9 5v9l-9 5-9-5V8zM3 8l9 5 9-5m-9 5v9m0-19v10"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  users: '<circle cx="9" cy="8" r="3"/><path d="M3 21v-3a6 6 0 0 1 12 0v3m1-16a3 3 0 0 1 0 6m3 10v-3a6 6 0 0 0-2-4"/>',
  card: '<rect x="2" y="5" width="20" height="15" rx="3"/><path d="M2 10h20M6 16h4"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m3 6 9 7 9-7"/>',
  trash: '<path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7"/>',
  activity: '<path d="M3 12h4l3-9 4 18 3-9h4"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  arrow: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
  refresh: '<path d="M20 8a9 9 0 0 0-15-3L2 8m0-5v5h5m-3 8a9 9 0 0 0 15 3l3-3m0 5v-5h-5"/>',
  lock: '<rect x="5" y="10" width="14" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2"/>',
  shield: '<path d="m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6z"/><path d="m8 12 3 3 5-6"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
  logout: '<path d="M9 3H4v18h5m5-14 5 5-5 5m-7-5h12"/>',
  close: '<path d="m6 6 12 12M6 18 18 6"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  alert: '<path d="m12 3 10 18H2zM12 9v5m0 3h.01"/>',
};
const icon = (name, cls = '') => `<svg class="icon ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.box}</svg>`;
const nav = [
  ['overview', 'Overview', 'grid', 'Your community at a glance.'],
  ['users', 'Users', 'users', 'Manage accounts and access with care.'],
  ['subscriptions', 'Subscriptions', 'card', 'Trials, premium access, and subscription syncs.'],
  ['emails', 'Email activity', 'mail', 'Visibility into verification email requests.'],
  ['deletions', 'Deletion requests', 'trash', 'Track the seven-day account recovery window.'],
  ['health', 'Service health', 'activity', 'Configuration, queues, and recent webhook activity.'],
  ['audit', 'Audit log', 'clock', 'A record of administrator sign-ins and changes.'],
];
const app = document.querySelector('#app');
const dialog = document.querySelector('#dialog');
const state = { user: null, csrf: '', route: 'overview', page: 1, query: '', filter: '', generation: 0, loginEmail: '', codeStep: false };
let toastTimer;
function toast(message) {
  const element = document.querySelector('#toast');
  element.textContent = message;
  element.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => element.classList.remove('visible'), 5500);
}
async function api(path, body, method = body ? 'POST' : 'GET') {
  let response;
  try {
    response = await fetch(adminApiUrl(path), {
      method, credentials: 'same-origin', cache: 'no-store',
      headers: { Accept: 'application/json', ...(body ? { 'Content-Type': 'application/json', 'X-CSRFToken': state.csrf } : {}) },
      body: body ? JSON.stringify(body) : undefined, signal: AbortSignal.timeout(35000),
    });
  } catch { throw new Error('Unable to reach the backend. Check your connection, then try again.'); }
  const payload = await response.json().catch(() => null);
  if (!response.ok) {
    const error = new Error(httpErrorText(response.status, payload));
    error.status = response.status;
    if (state.user && response.status === 403 && payload?.detail === 'Administrator sign-in required.') {
      state.user = null; state.generation++; dialog.close(); renderLogin('Your session ended. Please sign in again.');
    }
    throw error;
  }
  if (payload?.csrf_token) state.csrf = payload.csrf_token;
  return payload;
}

const brand = () => `<span class="brand-mark">${icon('box')}</span><span>SecuraBox<span class="brand-sub">ADMINISTRATION</span></span>`;
function renderLogin(message = '') {
  app.innerHTML = `<main class="login-layout"><section class="login-story"><a class="brand" href="/sb-console-7k4m">${brand()}</a>
    <div class="story-copy"><span class="eyebrow">THE PEOPLE BEHIND THE PRIVACY</span><h1>A little oversight.<br>A lot of peace<br>of mind.</h1><p>Your dedicated space to care for the SecuraBox community.</p></div>
    <div class="story-footer">${icon('shield')} Private by design. Thoughtfully managed.</div><div class="orb orb-one"></div><div class="orb orb-two"></div></section>
    <section class="login-main"><div class="login-card"><span class="login-symbol">${icon(state.codeStep ? 'mail' : 'lock')}</span>
      <span class="eyebrow">SECURABOX CONTROL CENTER</span><h2>${state.codeStep ? 'Check your inbox.' : 'Welcome back.'}</h2>
      <p>${state.codeStep ? `Enter the six-digit code sent to <strong>${e(state.loginEmail)}</strong>.` : 'Sign in with your dedicated administrator account.'}</p>
      <div class="form-error ${message ? '' : 'hidden'}" role="alert">${e(message)}</div>
      <form id="login-form">${state.codeStep ? `<label for="code">Verification code</label><input id="code" class="code-input" name="code" type="text" inputmode="numeric" pattern="[0-9]{6}" maxlength="6" autocomplete="one-time-code" placeholder="000000" required />`
        : `<label for="email">Administrator email</label><input id="email" name="email" type="email" autocomplete="username" value="${e(state.loginEmail)}" placeholder="you@example.com" required /><label for="password">Password</label><input id="password" name="password" type="password" autocomplete="current-password" required />`}
      <button class="button primary full" type="submit">${state.codeStep ? 'Verify & open dashboard' : 'Continue securely'} ${icon('arrow')}</button></form>
      ${state.codeStep ? '<button class="text-button full" data-action="back-login">Use password again / request a new code</button><p class="fine-print">Codes expire after 10 minutes. Never share your sign-in code.</p>'
        : '<p class="fine-print">Access is restricted to authorized administrators.<br>A verification code is required at every sign-in.</p>'}
    </div><span class="login-bottom">SecuraBox · Administration</span></section></main>`;
  document.querySelector(state.codeStep ? '#code' : '#email').focus();
}
function shell() {
  const active = nav.find(item => item[0] === state.route) || nav[0];
  app.innerHTML = `<div class="app-shell"><aside class="sidebar"><a class="brand" href="#overview">${brand()}</a>
    <div class="workspace"><span class="workspace-icon">S</span><div><strong>SecuraBox</strong><small>Operations workspace</small></div><span class="workspace-dot"></span></div>
    <span class="nav-label">WORKSPACE</span><nav aria-label="Main navigation">${nav.map(([key, title, glyph]) => `<a href="#${key}" class="nav-item ${key === state.route ? 'selected' : ''}" ${key === state.route ? 'aria-current="page"' : ''}>${icon(glyph)}<span>${title}</span>${key === state.route ? '<span class="nav-current"></span>' : ''}</a>`).join('')}</nav>
    <div class="sidebar-bottom"><div class="privacy-note">${icon('shield')}<div><strong>Privacy stays private.</strong><p>Account operations.<br>No access to vault contents.</p></div></div>
      <div class="admin-profile"><span class="avatar">${e(state.user.email.slice(0, 1).toUpperCase())}</span><div><strong>Administrator</strong><small title="${e(state.user.email)}">${e(state.user.email)}</small></div><button class="icon-button" data-action="logout" aria-label="Sign out" title="Sign out">${icon('logout')}</button></div></div></aside>
    <div class="main-wrap"><header class="topbar"><div class="breadcrumb"><button class="icon-button menu-toggle" data-action="menu" aria-label="Toggle navigation">${icon('menu')}</button><span>Workspace</span><span class="slash">/</span><strong>${active[1]}</strong></div><span class="session-pill">${icon('lock')} Private workspace</span></header>
      <main class="main-content"><div class="page-heading"><div><span class="eyebrow">YOUR CONTROL CENTER</span><h1>${active[1]}</h1><p>${active[3]}</p></div><button class="button secondary" data-action="refresh">${icon('refresh')} Refresh</button></div>
      <div id="page-content" aria-live="polite"></div><footer class="page-footer"><span>SecuraBox Administration</span><span>Account data only · Session expires after 1 hour</span></footer></main></div></div>`;
}
function badge(text) {
  const positive = ['active', 'premium', 'accepted', 'ready', 'processed', 'reachable'];
  const negative = ['suspended', 'failed', 'revoked', 'billing_issue', 'not configured'];
  const tone = positive.includes(text) ? 'green' : negative.includes(text) ? 'red' : ['trial', 'pending', 'deletion pending', 'queued', 'grace_period'].includes(text) ? 'amber' : 'neutral';
  return `<span class="badge ${tone}"><span></span>${e(label(text))}</span>`;
}
function empty(title = 'Nothing here yet', detail = 'Records will appear here as activity happens.') {
  return `<div class="empty-state">${icon('box')}<h3>${e(title)}</h3><p>${e(detail)}</p></div>`;
}
function emailCell(email, id) {
  const inner = `<span class="mini-avatar">${e(email.slice(0, 1).toUpperCase())}</span><span class="email-text">${e(email)}</span>`;
  return id ? `<button class="user-cell" data-action="user" data-id="${Number(id)}">${inner}</button>` : `<span class="user-cell">${inner}</span>`;
}
function table(headers, rows) {
  return rows.length ? `<div class="table-scroll"><table><thead><tr>${headers.map(x => `<th scope="col">${x}</th>`).join('')}</tr></thead><tbody>${rows.map(cells => `<tr>${cells.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : empty();
}
function chart(points) {
  const max = Math.max(1, ...points.map(x => x.count));
  const ticks = [0, 1, 2, 3];
  return `<svg class="chart" viewBox="0 0 640 220" role="img" aria-label="Registrations over the last fourteen days. Total ${points.reduce((n, d) => n + d.count, 0)}.">
    ${ticks.map(i => `<line x1="36" y1="${25 + i * 48}" x2="630" y2="${25 + i * 48}" stroke="#e9eeeb" stroke-dasharray="3 5"/><text x="24" y="${29 + i * 48}" text-anchor="end" fill="#83918b" font-size="10">${Math.round(max * (3 - i) / 3)}</text>`).join('')}
    ${points.map((d, i) => { const height = Math.max(2, d.count / max * 144); return `<rect x="${47 + i * 41}" y="${169 - height}" width="22" height="${height}" rx="5" fill="${i === points.length - 1 ? '#e2b777' : '#2b6a5a'}"><title>${e(d.date)}: ${d.count} signups</title></rect>${i % 2 === 0 ? `<text x="${58 + i * 41}" y="197" text-anchor="middle" fill="#83918b" font-size="10">${e(new Intl.DateTimeFormat(undefined, {month:'short',day:'numeric'}).format(new Date(d.date + 'T12:00:00')))}</text>` : ''}`; }).join('')}</svg>`;
}
function overview(data) {
  const totals = data.totals;
  const cards = [['users', 'Total users', 'users', 'Registered accounts'], ['new_users_7d', 'New this week', 'activity', 'Joined in the last 7 days'], ['premium', 'Premium access', 'card', 'Current verified access'], ['trials', 'Active trials', 'clock', 'Exploring premium collections']];
  document.querySelector('#page-content').innerHTML = `<section class="welcome-banner"><div><span class="eyebrow">GOOD TO HAVE YOU HERE</span><h2>A clear view of your community.</h2><p>Keep an eye on what matters. We’ll keep the details organized.</p><a class="banner-link" href="#users">Explore your users ${icon('arrow')}</a></div><div class="banner-art" aria-hidden="true"><div class="art-ring"></div><div class="art-square">${icon('box')}</div><span class="art-dot"></span></div></section>
    <div class="stats-grid">${cards.map(([key, title, glyph, foot]) => `<article class="stat-card"><div class="stat-title">${title}<span class="stat-icon">${icon(glyph)}</span></div><strong>${number(totals[key])}</strong><span>${foot}</span></article>`).join('')}</div>
    <div class="overview-grid"><section class="panel"><div class="panel-heading"><div><h2>Community growth</h2><p>New registrations over time</p></div><span class="period">Last 14 days</span></div>${chart(data.signups)}<div class="chart-foot"><span class="legend-dot"></span>New accounts<span class="muted">Updated ${e(date(data.generated_at, true))}</span></div></section>
    <section class="panel attention"><div class="panel-heading"><div><h2>Worth a look</h2><p>Your operational checklist</p></div>${icon('activity')}</div>${[
      ['emails', 'Email failures', totals.email_failures_24h, 'In the last 24 hours', 'mail'],
      ['subscriptions', 'Subscription syncs', totals.sync_pending, 'Waiting for processing', 'refresh'],
      ['deletions', 'Deletion requests', totals.pending_deletions, 'Account recovery window', 'trash'],
    ].map(([route, title, count, detail, glyph]) => `<a class="attention-row" href="#${route}"><span class="attention-icon">${icon(glyph)}</span><span><strong>${title}</strong><small>${detail}</small></span><b>${number(count)}</b>${icon('arrow')}</a>`).join('')}<a class="health-link" href="#health">View service health ${icon('arrow')}</a></section></div>
    <section class="panel"><div class="panel-heading"><div><h2>Latest members</h2><p>The newest additions to SecuraBox</p></div><a class="text-link" href="#users">View all users ${icon('arrow')}</a></div>${table(['User', 'Joined', 'Account status', ''], data.recent_users.map(user => [emailCell(user.email, user.id), e(date(user.date_joined)), badge(userStatus(user)), `<button class="text-button" data-action="user" data-id="${user.id}">View account ${icon('arrow')}</button>`]))}</section>`;
}
const configurations = {
  users: { endpoint: 'users/', title: 'All users', note: 'Search accounts by email address.', filters: [['', 'All accounts'], ['active', 'Active'], ['suspended', 'Suspended'], ['deletion', 'Pending deletion']] },
  deletions: { endpoint: 'users/', title: 'Pending account deletions', note: 'Users can recover their account by signing in within seven days. Permanent deletion is handled by the backend cleanup job.', filters: [] },
  subscriptions: { endpoint: 'subscriptions/', title: 'Subscriptions & trials', note: 'Verified access can include allowed sandbox accounts. This is not a revenue report.', filters: [['', 'All subscriptions'], ['premium', 'Premium access'], ['trial', 'Trials'], ['pending', 'Sync pending'], ['issue', 'Billing / sync issues']] },
  emails: { endpoint: 'emails/', title: 'Email requests', note: '“Accepted” means Brevo accepted the request, not confirmed inbox delivery. History starts after the dashboard deployment.', filters: [['', 'All requests'], ['accepted', 'Accepted'], ['failed', 'Failed']] },
  audit: { endpoint: 'audit/', title: 'Administrator activity', note: 'Sign-ins and account changes are recorded automatically. This history cannot be edited from the dashboard.', filters: [] },
};
function collectionLayout() {
  const config = configurations[state.route];
  document.querySelector('#page-content').innerHTML = `<section class="panel collection-panel"><div class="panel-heading"><div><h2>${config.title}</h2><p>${config.note}</p></div></div><div class="table-toolbar"><label class="search-box">${icon('search')}<input id="table-search" type="search" placeholder="${state.route === 'audit' ? 'Search email or action…' : 'Search by email…'}" value="${e(state.query)}" aria-label="Search records" /></label>${config.filters.length ? `<label class="filter-label"><span class="sr-only">Filter records</span><select id="table-filter">${config.filters.map(([value, text]) => `<option value="${value}" ${state.filter === value ? 'selected' : ''}>${text}</option>`).join('')}</select></label>` : ''}</div><div id="table-results"></div></section>`;
}
function collection(data) {
  let headers; let rows;
  if (state.route === 'users' || state.route === 'deletions') {
    const deletion = state.route === 'deletions';
    headers = deletion ? ['User', 'Requested', 'Deletion due', 'Status', ''] : ['User', 'Joined', 'Account status', 'Role', ''];
    rows = data.results.map(user => [emailCell(user.email, user.id), e(date(deletion ? user.deletion_requested_at : user.date_joined)), deletion ? e(date(user.deletion_due_at, true)) : badge(userStatus(user)), deletion ? badge(new Date(user.deletion_due_at) <= new Date() ? 'awaiting cleanup' : 'recovery window') : `<span class="role-label">${user.is_admin ? 'Administrator' : 'Member'}</span>`, `<button class="text-button" data-action="user" data-id="${user.id}">View ${icon('arrow')}</button>`]);
  } else if (state.route === 'subscriptions') {
    headers = ['User', 'Access', 'Subscription', 'Store / environment', 'Last verified', 'Sync'];
    rows = data.results.map(row => [emailCell(row.email, row.user_id), badge(row.access), `${badge(row.status)}<small class="cell-sub">${row.premium_expires_at ? 'Until ' + e(date(row.premium_expires_at)) : 'Trial ends ' + e(date(row.trial_ends_at))}</small>`, `<span>${e(label(row.store))}</span><small class="cell-sub">${e(row.environment || 'Not recorded')}</small>`, e(date(row.verified_at, true)), `${row.sync_error ? badge('failed') : row.sync_pending ? badge('queued') : ''}<button class="text-button" data-action="sync" data-id="${row.id}" data-email="${e(row.email)}">Request sync</button>`]);
  } else if (state.route === 'emails') {
    headers = ['Recipient', 'Provider', 'Status', 'Result', 'Requested'];
    rows = data.results.map(row => [emailCell(row.recipient), 'Brevo', badge(row.status), e(row.error_code ? label(row.error_code) : 'Request accepted'), e(date(row.created_at, true))]);
  } else {
    headers = ['Administrator', 'Action', 'Account', 'Reason', 'Time'];
    rows = data.results.map(row => [emailCell(row.actor), `<span class="role-label">${e(label(row.action))}</span>`, e(row.target || '—'), `<span class="reason-text">${e(row.reason || '—')}</span>`, e(date(row.created_at, true))]);
  }
  document.querySelector('#table-results').innerHTML = `${table(headers, rows)}<div class="pagination"><span>${number(data.count)} records · Page ${data.page} of ${data.pages}</span><div><button class="button secondary small" data-action="previous" ${data.page <= 1 ? 'disabled' : ''}>Previous</button><button class="button secondary small" data-action="next" ${data.page >= data.pages ? 'disabled' : ''}>Next</button></div></div>`;
}
function health(data) {
  const cards = [
    ['Database', 'Account metadata', data.database === 'reachable', 'The database answered this dashboard request.', 'box'],
    ['Verification email', 'Brevo', data.email_configured, data.email_configured ? 'Sender and API key are configured. Check Email activity for send results.' : 'BREVO_API_KEY or BREVO_FROM_EMAIL is missing.', 'mail'],
    ['Subscription provider', 'RevenueCat', data.billing_configured, data.billing_configured ? 'Required settings are present. This does not confirm provider uptime.' : `Missing / invalid settings: ${data.billing_missing_settings.join(', ')}`, 'card'],
    ['Purchase checkout', 'Mobile app', data.checkout_enabled, data.checkout_enabled ? 'Checkout is enabled in the backend configuration.' : 'Checkout is disabled or billing configuration is incomplete.', 'lock'],
  ];
  document.querySelector('#page-content').innerHTML = `<div class="health-grid">${cards.map(([title, sub, ready, detail, glyph]) => `<article class="panel health-card"><div class="health-card-top"><span class="health-icon">${icon(glyph)}</span>${badge(ready ? 'ready' : 'not configured')}</div><h2>${title}</h2><span class="eyebrow">${sub}</span><p>${e(detail)}</p></article>`).join('')}</div>
    <section class="panel"><div class="panel-heading"><div><h2>Background operations</h2><p>Queues are processed by the backend’s scheduled jobs.</p></div></div><div class="operations-grid">${[['Pending webhooks', data.webhooks_pending], ['Subscription sync errors', data.sync_errors], ['Deletions awaiting cleanup', data.overdue_deletions]].map(([name, count]) => `<div><span>${name}</span><strong>${number(count)}</strong></div>`).join('')}</div><div class="health-times"><span>Last webhook <strong>${e(date(data.last_webhook_at, true))}</strong></span><span>Last email request <strong>${e(date(data.last_email_at, true))}</strong></span></div></section>
    <section class="panel"><div class="panel-heading"><div><h2>Recent subscription events</h2><p>Webhook receipt and processing history</p></div></div>${table(['Event', 'Received', 'Processing'], data.recent_webhooks.map(event => [e(label(event.event_type)), e(date(event.received_at, true)), event.processed_at ? `${badge('processed')}<small class="cell-sub">${e(date(event.processed_at, true))}</small>` : badge('queued')]))}</section>`;
}
async function loadPage(keepLayout = false) {
  const generation = ++state.generation;
  const target = document.querySelector('#page-content');
  if (!target) return;
  if (configurations[state.route] && !keepLayout) collectionLayout();
  const container = document.querySelector('#table-results') || target;
  container.innerHTML = '<div class="loading" role="status"><span class="spinner"></span>Loading workspace data…</div>';
  const query = new URLSearchParams({ page: String(state.page), q: state.query, status: state.route === 'deletions' ? 'deletion' : state.filter });
  try {
    const result = await api(configurations[state.route] ? `${configurations[state.route].endpoint}?${query}` : `${state.route}/`);
    if (generation !== state.generation || !state.user) return;
    if (state.route === 'overview') overview(result);
    else if (state.route === 'health') health(result);
    else collection(result);
  } catch (error) {
    if (generation !== state.generation || !state.user) return;
    container.innerHTML = `<div class="empty-state error-state">${icon('alert')}<h3>We couldn’t load this page.</h3><p>${e(error.message)}</p><button class="button secondary" data-action="refresh">Try again</button></div>`;
  }
}
function navigate() {
  if (!state.user) return;
  const route = location.hash.slice(1);
  state.route = nav.some(item => item[0] === route) ? route : 'overview';
  state.query = ''; state.filter = ''; state.page = 1;
  shell(); loadPage();
}
function openDialog(html) {
  dialog.innerHTML = html;
  if (!dialog.open) dialog.showModal();
}
const closeDialog = () => `<button class="icon-button dialog-close" data-action="close" aria-label="Close dialog">${icon('close')}</button>`;
async function showUser(id) {
  openDialog(`${closeDialog()}<h2 id="dialog-title">Account details</h2><div class="loading">Loading account…</div>`);
  try {
    const { user, billing } = await api(`users/${id}/`);
    if (!dialog.open || !state.user) return;
    openDialog(`${closeDialog()}<span class="eyebrow">ACCOUNT DETAILS</span><h2 id="dialog-title" class="detail-email">${e(user.email)}</h2><div class="detail-badges">${badge(userStatus(user))}${badge(billing?.access || 'no billing record')}</div>
      <dl class="detail-list"><div><dt>Joined</dt><dd>${e(date(user.date_joined, true))}</dd></div><div><dt>Last recorded sign-in</dt><dd>${e(date(user.last_login, true))}</dd></div><div><dt>Role</dt><dd>${user.is_admin ? 'Administrator' : 'Member'}</dd></div><div><dt>Deletion due</dt><dd>${e(date(user.deletion_due_at, true))}</dd></div><div><dt>Subscription</dt><dd>${e(label(billing?.status || 'none'))}</dd></div><div><dt>Premium expires</dt><dd>${e(date(billing?.premium_expires_at, true))}</dd></div></dl>
      <div class="notice">${icon('shield')} Vault contents, passwords, PINs, and recovery keys are not available in this dashboard.</div>
      ${user.is_admin ? '<p class="fine-print">Administrator permissions are managed outside this dashboard.</p>' : `<div class="detail-actions"><button class="button secondary" data-action="account-action" data-operation="revoke_sessions" data-id="${user.id}" data-email="${e(user.email)}">Revoke sessions</button><button class="button ${user.is_active ? 'danger' : 'primary'}" data-action="account-action" data-operation="${user.is_active ? 'suspend' : 'reactivate'}" data-id="${user.id}" data-email="${e(user.email)}" ${!user.is_active && user.deletion_due_at ? 'disabled' : ''}>${user.is_active ? 'Suspend account' : 'Reactivate account'}</button></div>`}`);
  } catch (error) {
    if (dialog.open) openDialog(`${closeDialog()}<h2 id="dialog-title">Unable to load account</h2><p>${e(error.message)}</p>`);
  }
}
function confirmAction(operation, id, email) {
  const copy = {
    suspend: ['Suspend account?', 'The user will be signed out and unable to sign in until reactivated. Their data remains stored.'],
    reactivate: ['Reactivate account?', 'The user will be able to sign in again. Previously issued sessions remain revoked.'],
    revoke_sessions: ['Revoke sessions?', 'The user will need to sign in again on their devices. Their account remains active.'],
    sync: ['Request subscription sync?', 'The billing worker will check RevenueCat. This does not grant premium access or process a payment.'],
  }[operation];
  openDialog(`${closeDialog()}<span class="eyebrow">CONFIRM ADMINISTRATOR ACTION</span><h2 id="dialog-title">${copy[0]}</h2><p class="action-target">${e(email)}</p><p>${copy[1]}</p><form id="action-form" data-operation="${operation}" data-id="${id}"><label for="reason">Reason for this action</label><textarea id="reason" name="reason" minlength="5" maxlength="240" rows="3" placeholder="A short operational note. Do not include passwords or private vault data." required></textarea><p class="fine-print">This action and your reason will appear in the audit log.</p><div class="form-error hidden" role="alert"></div><div class="dialog-actions"><button class="button secondary" type="button" data-action="close">Cancel</button><button class="button ${operation === 'suspend' ? 'danger' : 'primary'}" type="submit">Confirm ${icon('check')}</button></div></form>`);
}

async function click(event) {
  const button = event.target.closest('[data-action]');
  if (!button || button.disabled) return;
  const action = button.dataset.action;
  if (action === 'close') dialog.close();
  if (action === 'menu') document.querySelector('.app-shell').classList.toggle('menu-open');
  if (action === 'back-login') { state.codeStep = false; renderLogin(); }
  if (action === 'refresh') loadPage(Boolean(configurations[state.route]));
  if (action === 'previous' || action === 'next') { state.page += action === 'next' ? 1 : -1; loadPage(true); }
  if (action === 'user') showUser(Number(button.dataset.id));
  if (action === 'account-action' || action === 'sync') confirmAction(action === 'sync' ? 'sync' : button.dataset.operation, Number(button.dataset.id), button.dataset.email);
  if (action === 'logout') {
    button.disabled = true;
    try {
      await api('logout/', {});
      state.user = null; state.codeStep = false; state.generation++; renderLogin();
    } catch (error) { toast(error.message); button.disabled = false; }
  }
}
app.addEventListener('click', click);
dialog.addEventListener('click', click);
let debounce;
app.addEventListener('input', event => {
  if (event.target.id === 'table-search') {
    state.query = event.target.value; state.page = 1;
    clearTimeout(debounce); debounce = setTimeout(() => loadPage(true), 300);
  }
});
app.addEventListener('change', event => {
  if (event.target.id === 'table-filter') { state.filter = event.target.value; state.page = 1; loadPage(true); }
});
async function submit(event) {
  event.preventDefault();
  const form = event.target;
  const submitButton = form.querySelector('[type="submit"]');
  const originalText = submitButton.innerHTML;
  submitButton.disabled = true; submitButton.textContent = 'Please wait…';
  const data = Object.fromEntries(new FormData(form));
  const errorBox = form.querySelector('.form-error') || document.querySelector('.form-error');
  errorBox.classList.add('hidden');
  try {
    if (form.id === 'login-form') {
      if (state.codeStep) {
        const result = await api('verify/', { email: state.loginEmail, code: data.code });
        state.user = result.user; state.codeStep = false; navigate();
      } else {
        await api('login/', data);
        state.loginEmail = data.email; state.codeStep = true; renderLogin();
      }
    } else if (form.id === 'action-form') {
      const operation = form.dataset.operation;
      const endpoint = operation === 'sync' ? `subscriptions/${form.dataset.id}/sync/` : `users/${form.dataset.id}/action/`;
      const result = await api(endpoint, { reason: data.reason, ...(operation === 'sync' ? {} : { action: operation }) });
      dialog.close(); toast(result.detail); loadPage(Boolean(configurations[state.route]));
    }
  } catch (error) { errorBox.textContent = error.message; errorBox.classList.remove('hidden'); }
  finally { submitButton.disabled = false; submitButton.innerHTML = originalText; }
}
app.addEventListener('submit', submit);
dialog.addEventListener('submit', submit);
window.addEventListener('hashchange', navigate);
async function bootstrap() {
  try {
    const result = await api('session/');
    state.user = result.user;
    if (state.user) navigate(); else renderLogin();
  } catch (error) {
    app.innerHTML = `<main class="startup"><div class="empty-state error-state">${icon('alert')}<h1>Connection unavailable</h1><p>${e(error.message)}</p><p>Confirm the backend is deployed and the dashboard proxy points to it.</p><button id="retry-connect" class="button primary">Try again</button></div></main>`;
    document.querySelector('#retry-connect').addEventListener('click', bootstrap);
  }
}
bootstrap();
