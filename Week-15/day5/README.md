### Day 5 — CI/CD with GitHub Actions

## Topics Covered

- CI/CD fundamentals.
- Continuous Integration.
- Continuous Delivery.
- Continuous Deployment.
- GitHub Actions.
- Workflows.
- Jobs and steps.
- Runners.
- GitHub Secrets.
- Automated linting.
- Type checking.
- Automated testing.
- Production builds.
- Automated deployment.
- Health checks.
- Rollback plans.
- Deployment runbooks.

## Important Definitions

- **CI/CD:** Automation of software integration, testing and deployment.
- **Continuous Integration:** Frequently integrating code changes and running automated checks.
- **Continuous Delivery:** Keeping code ready for deployment, often with manual approval.
- **Continuous Deployment:** Automatically releasing changes that pass required checks.
- **GitHub Actions:** GitHub's automation platform.
- **Workflow:** An automated process defined in YAML.
- **Event:** An action that triggers a workflow.
- **Runner:** A machine that executes workflow jobs.
- **Job:** A group of steps executed by a runner.
- **Step:** An individual task inside a job.
- **Action:** A reusable automation component.
- **Secret:** Sensitive information stored securely in GitHub.
- **Linting:** Checking code for common errors and style problems.
- **Type Checking:** Verifying that code uses data types correctly.
- **Automated Testing:** Running predefined tests automatically.
- **Build:** Preparing an application for execution or deployment.
- **Health Check:** Verifying that an application is functioning.
- **Rollback:** Returning to a previous working application version.
- **Runbook:** Documentation containing operational and deployment instructions.

## CI/CD Pipeline

```text
Developer Push
      |
      v
GitHub Actions
      |
      v
     Lint
      |
      v
 Type Check
      |
      v
    Tests
      |
      v
    Build
      |
      v
   Deploy
      |
      v
 Health Check
      |
      v
 Application Live
```
