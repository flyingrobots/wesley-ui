# Watson — First deposition (sequential labeled pass)

**Manner:** plain  
**Phase:** first deposition  
**Reviewer basis:** SEQUENTIAL labeled pass by front office (fresh Task agents commissioned on grok-4.7-high but had not filed depositions when this was frozen).  
**Prior exposure (disclosed):** Front office had already sealed the head, read matrix/fixtures/index/PR/issue snapshots, refusal modules, and executed `npm test` before this deposition. This is **not** a blind first-read. Blindness is not claimed.

**Audience:** Taskalisk merge-gate maintainer; future F5 consumers of the refusal suite.  
**Available material:** PR #28 body; issue #12 Acceptance; `docs/residuals-refusal-matrix.md`; `docs/oracle/refusal-fixture-index.md`; `docs/oracle/refusal-fixtures.json`; `AGENTS.md` delta; `packages/wesley-ui/src/refusal-parity.test.ts` headers/structure (skimmed after exposure).

## Per-perspective answers

### Maintainer (merge gate)
**Do I need to change anything?** From the PR surfaces alone, the author claims Acceptance is met: fixture index maps D7 rows → typed outcomes; silent degrade fails the suite; production Bijou path unchanged. The suite path is named (`refusal-parity.test.ts`). CI check `test` is reported SUCCESS on the head in the sealed PR metadata.

**Can I tell from this?** Mostly yes. The fixture index Table 1 is the readable map. One reader friction: fixture `expansion-budget-documented` is labeled expected outcome “Refuse (documented)” while the accompanying note and suite behavior admit when `policy.expansionBudget` is absent. A careful maintainer can still see the exhausted-budget fixture and the “no silent default” note, but the catalog `expectedOutcome: "Refuse"` for that id is easy to misread.

### F5 / suite consumer
**Do I need to change anything?** No product action required by this PR beyond depending on the new refusal exports if desired. AGENTS.md states production Bijou path stays unchanged and points at the suite.

**Can I tell from this?** Yes that F3 is a WUI-owned refusal suite beside the temporary oracle-adapter; the export surface is additive on `index.ts`.

## Observations (W-C / W-F)

### W-C-1
**Claim:** A merge-gate reader can determine whether each D7 Bijou-oracle matrix case has a fixture and typed outcome from the fixture index + JSON catalog.  
**Assessment:** SUPPORTED (with caveat below)  
**Basis:** SOURCE  
**Evidence:** `docs/oracle/refusal-fixture-index.md` Table 1; `docs/oracle/refusal-fixtures.json`  
**Limits:** Index is human-facing; machine catalog is the companion. Catalog coverage is enforced in the suite by parsing the matrix markdown.

### W-C-2
**Claim:** A reader can tell that successful degrade without typed refusal fails the suite.  
**Assessment:** SUPPORTED  
**Basis:** SOURCE  
**Evidence:** Index row `silent-degrade-guard`; AGENTS.md bullet; PR summary; test describe `Silent degrade guard`.

### W-C-3
**Claim:** A reader could wrongly conclude the production Bijou authoring path was rewritten.  
**Assessment:** REFUTED for a careful reader; residual risk LOW for skim readers who see `compileSdl` in the malformed-SDL test.  
**Basis:** SOURCE  
**Evidence:** Diff touches only refusal module + docs + export re-exports; AGENTS.md explicitly says production path unchanged; oracle-adapter files absent from the diff.

### W-F-1
**Mechanism:** Catalog/index label `expansion-budget-documented` uses expected outcome “Refuse” while the fixture’s purpose is documenting admit-when-absent (no silent default).  
**Status:** HYPOTHESIS → treat as reader ambiguity pending Holmes/Moriarty on whether suite/catalog diverge.  
**Severity:** LOW  
**Impact:** Maintainer skims catalog JSON → may think absent-budget must Refuse → confusion, not a silent product failure.  
**Disposition suggestion:** FOLLOW_UP DOC unless verification shows Acceptance unpaid.  
**Decision relevance:** Does not by itself falsify “fixture and expected typed outcome” for the matrix row (exhausted path still present).

### W-F-2
**Mechanism:** Matrix document frontmatter still says Q5 decision “awaiting maintainer merge” / `status: draft` though #6/#22 already landed; PR only adds F3 pointer.  
**Status:** CONFIRMED as prose staleness (SOURCE of file).  
**Severity:** INFORMATIONAL  
**Origin:** PRE_EXISTING (frontmatter not rewritten by this PR beyond pointer).  
**Disposition:** FOLLOW_UP / ACCEPTED as non-blocking for #12 Acceptance.

## Limits
- No probes in this deposition.
- Fresh independent Watson blindness unavailable; exposure disclosed.
- Did not re-read entire Bijou oracle implementation for behavioral parity beyond WUI suite claims.

## Freeze
This first deposition is frozen as of write time for recall.
