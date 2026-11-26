# Day 2 — React Testing, API Integration & E2E

## Project

Airport IT Service Desk — Testing Lab

## Objective

Learn how to test React components, backend APIs,
test data environments, and complete application workflows.

## Concepts Studied

### 1. React Testing Library

- Component testing
- render()
- screen
- getByRole()
- getByText()
- getByLabelText()
- fireEvent
- waitFor()
- Mocking fetch requests

### 2. API Integration Testing

- Integration testing
- Express route testing
- Supertest
- HTTP status codes
- API request and response validation
- Authentication testing

### 3. Test Database

- Isolated test data
- Test data reset
- beforeEach()
- Preventing test data interference
- Development, testing, and production environments

### 4. Playwright

- End-to-end testing
- Browser automation
- Chromium
- page.goto()
- locator.fill()
- locator.click()
- expect()
- toBeVisible()

## Hands-on Features

1. Login screen
2. User authentication API
3. IT support ticket creation
4. Ticket listing
5. Ticket validation
6. Isolated in-memory test data

## Project Structure

- server/app.js: Express API routes
- server/store.js: In-memory data store
- server/app.test.js: API integration tests
- src/App.jsx: React application
- src/App.test.jsx: React component tests
- src/main.jsx: React entry point
- src/style.css: Application styling
- e2e/service-desk.spec.js: Playwright E2E test
- vite.config.js: Vite and Vitest configuration
- playwright.config.js: Playwright configuration

## Testing Commands

Install dependencies:

npm install

Install browser:

npx playwright install chromium

Run all Vitest tests:

npm run test:run

Run API tests:

npm run test:run -- server/app.test.js

Run component tests:

npm run test:run -- src/App.test.jsx

Run E2E tests:

npm run test:e2e

Run Playwright UI:

npm run test:e2e:ui

Start application:

npm run dev

## Demo Credentials

Username: admin
Password: admin123

## Expected Test Results

API Integration Tests: 6 passed
React Component Tests: 4 passed
Playwright E2E Tests: 1 passed

## Key Learning

Component testing verifies the React interface.

API integration testing verifies backend routes
and their interaction with the data store.

Playwright verifies complete user workflows
through an actual browser.

A separate test environment prevents automated
tests from affecting production data.

## Important Note

The project uses an in-memory data store for learning.
It is not a persistent PostgreSQL database.

Authentication is simplified for demonstration
and must not be used in production.
