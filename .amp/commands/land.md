# /land - Complete Work Session

Complete the current work session by running all quality gates, syncing issues, and pushing changes to remote.

## Steps

1. **Check for uncommitted changes**
   - Run `git status` to see pending changes
   - If changes exist, commit them with a descriptive message

2. **Run quality gates** (if code was modified)
   - Run tests: `npm test` or appropriate test command
   - Run linter: `npm run lint` or appropriate lint command
   - Fix any failures before proceeding

3. **Update issue tracking**
   - Run `bd sync` to sync issue state with git
   - Close any completed issues with `bd close <id>`
   - File new issues for remaining work with `bd new`

4. **Push to remote**
   ```bash
   git pull --rebase
   bd sync
   git push
   ```

5. **Verify completion**
   - Run `git status` and confirm "up to date with origin"
   - Confirm no uncommitted changes remain

6. **Summarize session**
   - List what was accomplished
   - List any new issues created for follow-up
   - Provide context for the next session

## Important

- Do NOT stop until `git push` succeeds
- If push fails, resolve conflicts and retry
- Work is not complete until changes are on remote
