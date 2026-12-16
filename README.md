# Detection-as-Code

![Test detection rules](https://github.com/MoonisTirmizi/detection-as-code/actions/workflows/test.yml/badge.svg)

Sigma detection rules for Windows security events, tested automatically with GitHub Actions.

## Rules

| Rule | Event ID | Level | Possible false alarm | How to investigate |
|---|---|---|---|---|
| Security log cleared | 1102 | High | Approved maintenance | Check who cleared it and whether it was planned |
| User account created | 4720 | Medium | New employee setup | Confirm who created it and whether it was requested |
| User added to Administrators | 4732 | High | Approved admin access | Check who was added, who added them and whether it was approved |
| New service installed | 7045 | Medium | Software installs and updates | Check the service name, file path and who installed it |
| Scheduled task created | 4698 | Medium | Updaters and maintenance tasks | Check what the task runs and who created it |

## How testing works

Each rule has one sample event that should trigger it and one that should not. On every push, `test.js` checks both, and the run fails if either result is wrong.

## Limitations

- The tester is a small script that supports only simple exact-match rules.
- Sample events are made up.
- The rules have not yet been tested in a live SIEM.
