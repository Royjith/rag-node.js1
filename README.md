# rag-node.js1
# harness-node.js — Harness CI Sample App (no Docker)

A minimal Node.js Express app to test Harness Continuous Integration without Docker. Includes a simple endpoint and a Jest + Supertest test.

Quick start (locally)
1. Install dependencies:
   - npm ci
2. Run tests:
   - npm test
3. Run the app:
   - npm start
   - Open http://localhost:3000

Files included
- index.js — minimal Express app
- __tests__/app.test.js — test verifying the root endpoint
- package.json — scripts and dependencies
- .gitignore
- harness-ci.yml — example Harness CI pipeline (no Docker)

How to create the public GitHub repo and push these files (example)
1. From your project folder (after copying the files), run one of these options:

Option A — using GitHub CLI (recommended if installed and authenticated)
  git init
  git add .
  git commit -m "Initial commit — harness-node.js sample app (no Docker)"
  gh repo create Royjith/harness-node.js --public --source=. --remote=origin --push

Option B — using standard git and the web-created repo
  git init
  git add .
  git commit -m "Initial commit — harness-node.js sample app (no Docker)"
  # Create repo on github.com under Royjith (choose Public)
  git remote add origin git@github.com:Royjith/harness-node.js.git
  git branch -M main
  git push -u origin main

Notes for Harness CI
- Edit harness-ci.yml to set project/org/connector IDs as needed for your Harness account, or recreate the two steps (npm ci, npm test) in the Harness UI.
- This repo intentionally does not include Docker; the pipeline just installs dependencies and runs tests.