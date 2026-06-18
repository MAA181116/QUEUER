import test from 'node:test';
import assert from 'node:assert/strict';
import { getNotifications, getQueuePosition, isValidEmail, isValidInternationalPhone, notificationCopy, sanitizePhone } from '../src/queueUtils.js';

test('validates international phone numbers and email addresses', () => {
  assert.equal(sanitizePhone('+1 (415) 555-2671'), '+14155552671');
  assert.equal(isValidInternationalPhone('+14155552671'), true);
  assert.equal(isValidInternationalPhone('4155552671'), false);
  assert.equal(isValidEmail('guest@example.com'), true);
  assert.equal(isValidEmail('guest@'), false);
});

test('calculates active queue position while ignoring cancelled customers', () => {
  const queue = [
    { id: 'a', status: 'cancelled' },
    { id: 'b', status: 'waiting' },
    { id: 'c', status: 'waiting' },
  ];
  assert.equal(getQueuePosition(queue, 'b'), 1);
  assert.equal(getQueuePosition(queue, 'c'), 2);
  assert.equal(getQueuePosition(queue, 'a'), null);
});

test('returns due notifications for turn and two-away customers only once', () => {
  const queue = [
    { id: 'a', status: 'waiting', notifiedTurn: false, notifiedTwoAway: false },
    { id: 'b', status: 'waiting', notifiedTurn: false, notifiedTwoAway: false },
    { id: 'c', status: 'waiting', notifiedTurn: false, notifiedTwoAway: false },
    { id: 'd', status: 'waiting', notifiedTurn: false, notifiedTwoAway: false },
  ];
  assert.deepEqual(getNotifications(queue), [
    { customerId: 'a', kind: 'turn' },
    { customerId: 'c', kind: 'two-away' },
  ]);
});

test('generates notification copy for email, SMS, or WhatsApp providers', () => {
  assert.match(notificationCopy('two-away', 'Demo Bistro', 3), /2 queue numbers away/);
  assert.match(notificationCopy('turn', 'Demo Bistro', 1), /It is your turn/);
});
