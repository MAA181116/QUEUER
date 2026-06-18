export const TWO_AWAY_THRESHOLD = 2;

export function sanitizePhone(phone) {
  return phone.replace(/[\s().-]/g, '');
}

export function isValidInternationalPhone(phone) {
  return /^\+[1-9]\d{7,14}$/.test(sanitizePhone(phone));
}

export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function createCustomer({ name, phone, email, pax = 1 }) {
  const trimmedName = name.trim();
  const cleanPhone = sanitizePhone(phone);
  const cleanEmail = email.trim().toLowerCase();
  const partySize = Number(pax) || 1;

  if (!trimmedName) throw new Error('Name is required.');
  if (!isValidInternationalPhone(cleanPhone)) throw new Error('Use an international phone number, e.g. +14155552671.');
  if (!isValidEmail(cleanEmail)) throw new Error('Enter a valid email address.');
  if (partySize < 1 || partySize > 99) throw new Error('Party size must be between 1 and 99.');

  return {
    id: crypto.randomUUID(),
    name: trimmedName,
    phone: cleanPhone,
    email: cleanEmail,
    pax: partySize,
    status: 'waiting',
    joinedAt: new Date().toISOString(),
    notifiedTwoAway: false,
    notifiedTurn: false,
  };
}

export function getQueuePosition(queue, customerId) {
  const active = queue.filter((item) => item.status === 'waiting');
  const index = active.findIndex((item) => item.id === customerId);
  return index === -1 ? null : index + 1;
}

export function getNotifications(queue) {
  const active = queue.filter((item) => item.status === 'waiting');
  return active.flatMap((customer, index) => {
    const position = index + 1;
    const notifications = [];
    if (position === TWO_AWAY_THRESHOLD + 1 && !customer.notifiedTwoAway) {
      notifications.push({ customerId: customer.id, kind: 'two-away' });
    }
    if (position === 1 && !customer.notifiedTurn) {
      notifications.push({ customerId: customer.id, kind: 'turn' });
    }
    return notifications;
  });
}

export function notificationCopy(kind, businessName, queueNumber) {
  if (kind === 'two-away') {
    return `You are 2 queue numbers away at ${businessName}. Your queue number is ${queueNumber}.`;
  }
  return `It is your turn at ${businessName}. Please proceed now. Your queue number is ${queueNumber}.`;
}
