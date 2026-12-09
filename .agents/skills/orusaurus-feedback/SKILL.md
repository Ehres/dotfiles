---
name: orusaurus-feedback
description:
  Handle one Orusaurus review during orus-monorepo's babysit-pr and summarize it
  in the current OpenCode session.
---

# Orusaurus feedback

1. **Pick one review.** On the babysit's PR, use the latest submitted,
   non-dismissed review by `orusaurus` on the starting SHA. If requested or
   acknowledged (the `orus-ai-review-ack` comment marker), record existing
   review IDs and recheck every 5 minutes, or at the next CI check if sooner, up
   to 15 minutes. On timeout, skip the review. If none was present or pending,
   check once more when CI finishes.
2. **Check each point.** Read the summary, inline comments and replies. Skip
   resolved threads and respect human decisions. Verify findings against the
   code. Test justified fixes, group them in one commit and push normally; no 👍
   needed.
3. **Reply and resolve.** Link fixes in their threads. If keeping the code,
   explain why in the thread and PR description, linking the comment. Answer
   questions in the description; preserve existing text. Resolve only Orusaurus
   threads whose points are fully addressed and publications verified. A point
   the user decided to keep counts as addressed once the reply is posted:
   resolve its thread. If Orusaurus raises a settled point again, reply that the
   decision is settled, link the Decisions entry, and resolve every thread on
   it. Leave blocked threads open and say why. On retry, do only what's missing.
4. **Finish CI.** Let the project babysit check the final head, including after
   a late review fix. Keep its CI rules.
5. **Re-request review.** When the selected review raised at least one point and
   every fix or answer is verified on the PR, re-request `orusaurus` on the
   final head, even if only answers were needed and the SHA is unchanged. Check
   pending requests and the PR timeline first, including on retry: skip the
   request if one is pending or a follow-up was already requested for this
   review and head. Otherwise run
   `gh pr edit "$PR_URL" --add-reviewer orusaurus` and verify the request on
   GitHub. Finish without waiting for the follow-up review.
6. **Reply in this OpenCode session only.** Give the PR, CI verdict, re-request
   status and any action needed. In a short bullet per finding, state what
   changed, was answered or remains open, and why. Include useful links after
   the facts.

## Across waits

- Pin the PR, branch, starting SHA and expected head. Before writing or
  resuming, check the open PR, upstream, remote head and checkout still match.
  Touch only this run's edits. Stop on unexpected changes.
- Advance the expected head only after verifying this run's push. For a
  separately authorized merge, verify its first parent is the previous head and
  local, remote and PR heads agree. Update `last_sha` without counting a CI fix.
  Keep the original review SHA and deadline; recheck pending findings against
  the merged code.
- Keep at most one pending OpenCode `automation.create` wake in this session,
  one per recheck. Carry the project checkpoint, pinned heads, review IDs,
  deadline and progress. Replace a pending wake by ID when the head advances;
  ignore stale wakes. Report scheduling failures and leave no wake after
  completion.
