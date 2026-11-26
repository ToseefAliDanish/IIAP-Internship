# Day 1 – Testing Fundamentals

## Project: IT Operations Testing Lab

### Objective

Learn software testing fundamentals and implement automated
unit tests using Vitest.

## Concepts Studied

### 1. Why Testing?

- Detect software bugs.
- Improve code quality.
- Increase application reliability.
- Prevent unexpected behavior.

### 2. Test Pyramid

- Unit Testing
- Integration Testing
- End-to-End Testing

### 3. Vitest

- JavaScript testing framework.
- Writing automated test cases.
- Running tests.
- Assertions and matchers.

### 4. Utility Function Testing

- Service charge calculation.
- Discount calculation.
- Username validation.
- Email validation.
- Role checking.
- Permission checking.
- Ticket priority.
- Resolution time.

### 5. Validation Schema Testing

- Used Zod to validate email addresses.
- Checked valid and invalid input.

### 6. Mocking

- Created a mock database function.
- Used `vi.fn()`.
- Tested function calls and responses.

### 7. Testing Methods

- Positive testing.
- Negative testing.
- Boundary testing.
- Regression testing.
- Test coverage.

## Project Structure

Day-1-Testing-Lab/

    src/
        business.js

    tests/
        business.test.js

    package.json
    README.md

## Technologies

- JavaScript
- Node.js
- Vitest
- Zod

## Installation

Install dependencies:

    npm install

## Run Tests

Run tests in watch mode:

    npm test

Run tests once:

    npm run test:run

## Test Coverage

Install coverage support:

    npm install -D @vitest/coverage-v8

Run coverage:

    npx vitest run --coverage

## Test Cases

The project contains 23 automated tests covering:

- Service charge calculations.
- Discount calculations.
- Username validation.
- Email validation.
- Role management.
- Permission management.
- Ticket priority.
- Resolution time.
- Database mocking.

## Learning Outcome

Learned how to write, execute and understand automated
unit tests using Vitest.

Also learned how to test valid inputs, invalid inputs,
business logic and mocked dependencies.
