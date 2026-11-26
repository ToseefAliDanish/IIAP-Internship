### Day 5 — Background Jobs, Email Notifications & Logging

## Topics Covered

### 1. Background Jobs

Background jobs execute tasks separately from the main request-response cycle.

Examples:

- Sending emails.
- Generating reports.
- Processing uploaded files.
- Cleaning temporary files.
- Sending notifications.

Benefits:

- Improves application responsiveness.
- Handles time-consuming operations.
- Separates background processing from user requests.

### 2. Scheduled Tasks (Cron)

Cron jobs execute tasks automatically at scheduled times.

Examples:

- Daily reports.
- Weekly summaries.
- Expired session cleanup.
- Automatic database backups.

Node.js Package:

- node-cron

Example:

```javascript
const cron = require("node-cron");

cron.schedule("0 9 * * *", () => {
  console.log("Daily task executed");
});
```

```

```
