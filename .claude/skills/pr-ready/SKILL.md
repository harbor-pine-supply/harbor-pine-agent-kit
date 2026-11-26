---
description: Prepare the current changes for a pull request by running the checks and writing the PR description. Only when asked with /pr-ready.
disable-model-invocation: true
---

# Get ready for a pull request

1. Run `node scripts/check.mjs`. If it fails, stop and report the line.
2. Run `git status --short` and `git diff --stat`.
3. Write .scratch/pr-description.md with four short sections: what changed and why, how it was checked (paste the check line), risks, and what a reviewer should look at first.
4. Don't commit, push or open the pull request. A person does that after reading the description.
