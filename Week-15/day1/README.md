# Day 1 — Professional Git Workflow

## Topics Covered

- Git and GitHub workflow.
- Feature branches.
- Pull Requests (PRs).
- Code reviews.
- Merge vs Rebase.
- Resolving merge conflicts.
- Conventional Commits.
- Semantic Versioning.
- Branch protection.

## Important Definitions

- **Git:** A version control system that tracks code changes.
- **GitHub:** An online platform for hosting Git repositories.
- **Repository:** A project tracked by Git.
- **Branch:** A separate line of development.
- **Feature Branch:** A branch created for developing a specific feature.
- **Pull Request:** A request to merge code into another branch.
- **Code Review:** Checking another developer's code before merging.
- **Merge:** Combines changes from different branches.
- **Rebase:** Reapplies commits on top of another branch.
- **Merge Conflict:** An issue when Git cannot automatically combine changes.
- **Conventional Commits:** A standard format for commit messages.
- **Semantic Versioning:** A version format using MAJOR.MINOR.PATCH.
- **Branch Protection:** Rules that prevent unsafe changes to important branches.

## Common Git Commands

```bash
git init
git clone REPOSITORY_URL
git status
git add .
git commit -m "feat: add dashboard"
git push
git pull
git branch
git switch main
git switch -c feature/login
git merge feature/login
git fetch origin
git rebase origin/main
git log --oneline
```
