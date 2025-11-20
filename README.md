# GitHub Governance Lab

A minimal full-stack application for learning GitHub governance, branching models, and code review workflows.

## Setup Instructions

1. Clone this repo
2. Create branches: `develop`, `staging`, `master`
3. Follow the training activity with your three GitHub accounts

## Branching Model
- **develop**: Feature branch (everyone can merge here)
- **staging**: Pre-production testing (only from develop)
- **master**: Production-ready (only from staging)

## Activity Steps
1. Each person makes changes to their assigned directory
2. Create PRs and observe CODEOWNERS notifications
3. Practice branch protection rules
4. Attempt invalid merges to see GitHub enforcement

## Running the App

### Backend Setup
```bash
cd backend
npm install
npm start
```

### Frontend
Open `frontend/index.html` in a browser after backend is running.