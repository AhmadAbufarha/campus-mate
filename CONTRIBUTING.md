# Contributing to Campus Mate

This file is the team's agreement on how code moves from your machine to the deployed version. Read it once before your first task.

## The three kinds of branches

| Branch | What it holds | Created from | Merged into | Who merges |
|---|---|---|---|---|
| `main` | The stable version that is deployed and shown at reviews | — | — | Team leader, from `dev` only |
| `dev` | Everything finished and reviewed, waiting for the next release | `main` (once) | `main` | Any member, after one approval |
| `feature/*` | One task in progress | `dev` | `dev` | The task owner, after one approval |

Rules that are enforced by GitHub:

- No direct pushes to `main` or `dev`.
- Every pull request needs at least one approval from another member.
- Force pushes and deletion are blocked on `main` and `dev`.

## Naming a branch

```
feature/<area>-<short-description>
```

`<area>` is one of `frontend`, `backend`, `mobile`, `ai`, `docs`. Use lowercase letters and hyphens.

Examples:

```
feature/backend-auth-login
feature/frontend-subject-selection
feature/mobile-courses-screen
feature/docs-add-erd
```

Bug fixes follow the same rules with the prefix `fix/`, for example `fix/backend-login-wrong-status`.

## Daily workflow

1. Start from the latest `dev`:

   ```bash
   git checkout dev
   git pull origin dev
   ```

2. Create a branch for your task:

   ```bash
   git checkout -b feature/backend-auth-login
   ```

3. Work and commit in small steps:

   ```bash
   git add .
   git commit -m "feat: add login endpoint"
   ```

4. Push your branch:

   ```bash
   git push -u origin feature/backend-auth-login
   ```

5. Open a pull request on GitHub **into `dev`**, fill in the template and assign a reviewer.

6. The reviewer responds within 24 hours. After approval, merge with **Squash and merge** and delete the branch.

A task should not stay open for more than two days. If it is bigger than that, split it.

## Commit messages

```
<type>: <what changed, in the present tense>
```

| Type | Use it for |
|---|---|
| `feat` | A new feature or part of one |
| `fix` | A bug fix |
| `docs` | Documentation only |
| `test` | Adding or changing tests |
| `chore` | Setup, configuration, dependencies |

Examples: `feat: add subject selection screen`, `fix: reject login with empty password`, `docs: add API list`.

## Keeping your branch up to date

If `dev` changed while you were working, bring the changes into your branch before opening the pull request:

```bash
git checkout dev
git pull origin dev
git checkout feature/backend-auth-login
git merge dev
```

## Merge conflicts

When two members change the same lines, Git stops and marks the conflict in the file.

1. The task owner resolves it in their own feature branch, together with the other member if needed.
2. Open the marked files, keep the correct lines and remove the `<<<<<<<`, `=======` and `>>>>>>>` markers.
3. Test the affected feature again.
4. Commit and push:

   ```bash
   git add .
   git commit -m "chore: resolve merge conflict with dev"
   git push
   ```

## Releasing `dev` to `main`

The team leader opens a pull request from `dev` into `main` at each review gate, after the main flow has been tested on `dev`:

| Date | Gate | Tag |
|---|---|---|
| 16 December | Walking skeleton on a live link | `v0.1.0` |
| 23 December | Core features review | `v0.2.0` |
| 31 December | MVP delivery | `v1.0.0` |

This pull request is merged with **Create a merge commit**, not squash, so `main` and `dev` keep the same history.

## Secrets

This repository is public.

- Never commit passwords, API keys, tokens or database URLs.
- Real values go in your local `.env` file, which Git ignores.
- When you add a new variable, add its **name only** to `.env.example`.
- If a secret is pushed by mistake, tell the team leader immediately and change that secret. Deleting the commit is not enough.

## Before you open a pull request

- The project runs on your machine.
- The pull request targets `dev`.
- It contains one task only.
- No secrets and no generated folders (`node_modules`, `bin`, `obj`, `build`).
- You can explain every line you added.
