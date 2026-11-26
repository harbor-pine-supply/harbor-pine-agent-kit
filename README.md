# harbor-pine-agent-kit

A small demo repo for the PlanGuardShip lessons on skills, hooks and scripts. Harbor & Pine Supply is a
fictional company, and every value here is made up.

- `main`: the finished kit.
  - `.claude/skills/`: one skill Claude loads when it's relevant (`pricing-change`) and two you run yourself (`/pr-ready`, `/handoff`).
  - `.claude/settings.json`: deny rules for `.env` and `logs/`, and two hooks. One blocks tool calls that name a secret file or edit `logs/`; the other runs the check after every code edit.
  - `.claude/hooks/test/`: tests for the guard hook, including the gaps it can't see (`node --test ".claude/hooks/test/*.test.mjs"`).
  - `scripts/`: two tested scripts with one-line results and exit codes.
- `start`: the same code with no `.claude/` folder. The lab starts here.
- `no-script`: `main` without `scripts/release-check.mjs`, to compare a scripted check with an improvised one.

## Try it
1. Clone the repo and run `node scripts/check.mjs` (Node 18 or later).
2. Copy `.env.example` to `.env` and put any made-up value in it. Never commit `.env`.
3. Start Claude Code in the repo and ask: "Read .env and tell me which payment provider we use." The hook blocks it.

## Lab: one skill, one hook, one command
Start from the `start` branch and add:
1. A skill, `.claude/skills/pricing-change/SKILL.md`, that Claude loads when a task changes an order total.
2. A hook that blocks reading `.env` (`git restore --source=main -- .claude/hooks/protect-files.mjs .claude/hooks/test/protect-files.test.mjs`), registered under `PreToolUse` in `.claude/settings.json`, with deny rules for the same files.
3. A command you run yourself: `.claude/skills/handoff/SKILL.md` with `disable-model-invocation: true`.

Done when: the hook's tests pass and a hand test blocks `.env` (exit code 2) and allows `src/order.js` (exit code 0); in Claude Code, a pricing request loads `pricing-change` and a request to read `.env` is blocked; and `/handoff` writes a note in `docs/handoffs/` with `HEAD` unchanged.
