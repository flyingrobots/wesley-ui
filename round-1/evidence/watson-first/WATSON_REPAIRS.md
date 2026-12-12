# Watson — Recall / Repair Menu / Probe Triage

**Manner:** plain  
**Phase:** recall  
**Continuation:** same front-office sequential context (disclosed). Fresh Task Watson not available.  
**Inputs:** frozen `WATSON_FIRST.md`; `HOLMES.md`; `MORIARTY.md`; provisional finding IDs F-1..F-4 below.

## Preservation
First deposition remains unchanged at `evidence/watson/WATSON_FIRST.md`.

## Adjudication alignment
- W-F-1 / H-F-1 / M-F-1 → global **F-1** (catalog expectedOutcome drift on `expansion-budget-documented`): CONFIRMED LOW FOLLOW_UP.
- W-F-2 → global **F-2** (matrix frontmatter still “awaiting merge”): INFORMATIONAL PRE_EXISTING FOLLOW_UP.
- H-F-2 → global **F-3** (catalog not runtime oracle): INFORMATIONAL FOLLOW_UP.
- M-F-2 → global **F-4** (narrow unsupported-settings check): INFORMATIONAL FOLLOW_UP for #12.

No CONFIRMED CRITICAL/HIGH. No REQUIRED_REPAIR under adverse-consequence rule for #12 Acceptance.

## Repair Menu

### W-R-1 → R-1 (optional)
**Finding IDs:** F-1  
**Type:** DOC  
**Edit:** In `docs/oracle/refusal-fixtures.json` (and index row), set `expansion-budget-documented.expectedOutcome` to `Admit` (or introduce a distinct field `documentsCode` / split outcomes) so JSON matches Admit-when-absent; keep Refuse on `expansion-budget-exhausted-explicit`.  
**Audience:** maintainers / catalog consumers  
**Rationale:** removes wrong-action risk from reading `expectedOutcome` alone.  
**Effort:** S  
**Disposition:** FOLLOW_UP  
**Scope:** FOLLOW_UP (not required before undraft for Acceptance)  
**Validation:** PROPOSED — re-read catalog vs tests.

### W-R-2 → R-2 (optional)
**Finding IDs:** F-2  
**Type:** DOC  
**Edit:** Separate follow-up to refresh Q5 matrix frontmatter status after #6 merge (out of F3 necessity).  
**Disposition:** FOLLOW_UP  
**Scope:** FOLLOW_UP

## Probe Triage

### W-P-1 → P-1
**Origin:** M-A-2 silent-degrade-admits  
**Disposition:** ARCHIVE  
**Rationale:** Investigative mutant; suite already contains silent-degrade-guard and origin-coverage tests expressing the contract. No new maintained test required.  
**Validation:** mutant KILLED with matching expected_red.

### W-P-2
**Origin:** M-A-1 matrix coverage  
**Disposition:** PROMOTE already satisfied — catalog coverage test is maintained. ARCHIVE the ad-hoc Python print as evidence only.

## Adverse-consequence check
Before “nothing to do” for REQUIRED_REPAIR: Acceptance obligations are met with citations; F-1 does not cause wrong merge relative to executed suite + exhausted-budget fixture; no audience loses integrity of refusal law on this head. Therefore **no REQUIRED_REPAIR THIS_CHANGE**.
