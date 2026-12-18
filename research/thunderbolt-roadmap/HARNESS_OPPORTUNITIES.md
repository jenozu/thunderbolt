# Master Harness integration opportunities

> Based only on the public [Master Harness V2 specification](https://github.com/jenozu/master-harness-v2) and material already in this repository.

## The short answer
Master Harness V2 describes how several AI agents could plan, run and check work under clear human control. Its ideas can inform Thunderbolt prototypes. It is a specification, not working software, so none of its patterns is presented as proven here.

## What was reviewed
| | Finding |
|---|---|
| Revision | `6a5843f` |
| Contents | One specification document |
| Implementation | None |
| Tests | None to run |
| Declared license | None |

## Patterns worth testing
1. Use deterministic code before a model where the answer is clear.
2. Keep the agent doing the work separate from the reviewer.
3. Give every approval a scope, reason and expiry.
4. Stop unattended work at defined limits.
5. Report only usage that can be measured.

Any prototype should implement these ideas against Thunderbolt's own interfaces, with separate tests.
