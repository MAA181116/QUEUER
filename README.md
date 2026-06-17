# Queuer

Queuer is a lightweight static web app for businesses that want self-service QR-code queueing.

## What it does

- Lets a business enter its business/location name and generate a scannable queue URL QR code.
- Lets customers join the queue with name, international phone number, email, and optional pax/party size.
- Tracks a live waiting list and allows staff to call the next customer.
- Flags notification moments when a customer is two queue numbers away and when their turn is up.
- Records an audit trail that models email plus SMS/WhatsApp messages.
- Lets customers or staff cancel a queued order at any time from the live queue.

## Run locally

```bash
npm start
```

Open <http://localhost:5173>.

## Test and build

```bash
npm test
npm run build
```

The build command copies the static app into `dist/`.
