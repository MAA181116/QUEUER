import { createCustomer, getNotifications, getQueuePosition, isValidEmail, isValidInternationalPhone, notificationCopy } from './queueUtils.js';

const STORAGE_KEY = 'queuer-demo-state';
const defaultState = { businessName: 'Demo Bistro', locationName: 'Main Counter', slug: 'demo-bistro-main-counter', queue: [], auditLog: [] };
let state = loadState();

function loadState() { try { return { ...defaultState, ...JSON.parse(localStorage.getItem(STORAGE_KEY)) }; } catch { return defaultState; } }
function persist(next) { state = next; localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); render(); }
const $ = (selector) => document.querySelector(selector);
const activeQueue = () => state.queue.filter((item) => item.status === 'waiting');
const joinUrl = () => `${window.location.origin}${window.location.pathname}?queue=${state.slug}`;
const escapeHtml = (value) => String(value).replace(/[&<>'"]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' })[char]);

function render() {
  $('#waitingCount').textContent = activeQueue().length;
  $('#businessForm').businessName.value = state.businessName;
  $('#businessForm').locationName.value = state.locationName;
  $('#joinUrl').textContent = joinUrl();
  $('#qr').src = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=${encodeURIComponent(joinUrl())}`;
  $('#qr').alt = `QR code for ${state.businessName} queue`;
  const pending = getNotifications(state.queue);
  $('#notifyButton').textContent = `Send due notifications (${pending.length})`;
  $('#notifyButton').disabled = pending.length === 0;
  $('#callNextButton').disabled = activeQueue().length === 0;
  $('#queue').innerHTML = activeQueue().map((customer, index) => `
    <article class="${index === 0 ? 'current' : ''}">
      <strong>#${index + 1} ${escapeHtml(customer.name)}</strong>
      <span>${customer.pax} pax · ${escapeHtml(customer.phone)} · ${escapeHtml(customer.email)}</span>
      <button class="ghost" data-cancel="${customer.id}">Cancel</button>
    </article>`).join('') || '<p class="muted">No customers waiting yet.</p>';
  $('#auditLog').innerHTML = state.auditLog.map((log) => `<p class="log">${new Date(log.at).toLocaleString()} — ${escapeHtml(log.text)}</p>`).join('') || '<p class="muted">Notifications and cancellations will appear here.</p>';
}

$('#businessForm').addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const businessName = data.get('businessName').trim() || defaultState.businessName;
  const locationName = data.get('locationName').trim() || defaultState.locationName;
  persist({ ...state, businessName, locationName, slug: `${businessName}-${locationName}`.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') });
});

$('#joinForm').addEventListener('input', () => {
  const form = $('#joinForm');
  $('#joinButton').disabled = !form.name.value || !isValidInternationalPhone(form.phone.value) || !isValidEmail(form.email.value);
});

$('#joinForm').addEventListener('submit', (event) => {
  event.preventDefault();
  try {
    const customer = createCustomer(Object.fromEntries(new FormData(event.currentTarget)));
    persist({ ...state, queue: [...state.queue, customer] });
    $('#message').hidden = false;
    $('#message').textContent = `${customer.name}, you are queue number ${activeQueue().length}.`;
    event.currentTarget.reset();
    event.currentTarget.pax.value = 1;
  } catch (error) {
    $('#message').hidden = false;
    $('#message').textContent = error.message;
  }
});

$('#queue').addEventListener('click', (event) => {
  const customerId = event.target.dataset.cancel;
  if (!customerId) return;
  persist({ ...state, queue: state.queue.map((item) => item.id === customerId ? { ...item, status: 'cancelled', cancelledAt: new Date().toISOString() } : item), auditLog: [{ at: new Date().toISOString(), text: 'Customer cancelled from queue.' }, ...state.auditLog] });
});

$('#callNextButton').addEventListener('click', () => {
  const next = activeQueue()[0];
  if (!next) return;
  persist({ ...state, queue: state.queue.map((item) => item.id === next.id ? { ...item, status: 'served', servedAt: new Date().toISOString() } : item), auditLog: [{ at: new Date().toISOString(), text: `${next.name} marked as served.` }, ...state.auditLog] });
});

$('#notifyButton').addEventListener('click', () => {
  const pending = getNotifications(state.queue);
  const ids = new Set(pending.map((item) => `${item.customerId}:${item.kind}`));
  const logs = pending.map((notice) => {
    const customer = state.queue.find((item) => item.id === notice.customerId);
    return { at: new Date().toISOString(), text: `Email + SMS/WhatsApp to ${customer.name}: ${notificationCopy(notice.kind, state.businessName, getQueuePosition(state.queue, customer.id))}` };
  });
  persist({ ...state, queue: state.queue.map((item) => ({ ...item, notifiedTwoAway: item.notifiedTwoAway || ids.has(`${item.id}:two-away`), notifiedTurn: item.notifiedTurn || ids.has(`${item.id}:turn`) })), auditLog: [...logs, ...state.auditLog] });
});

$('#joinButton').disabled = true;
render();
