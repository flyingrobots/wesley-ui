# Errata E-1 — Late Task Watson first deposition

**Timestamp:** 2026-12-12T07:18:00Z  
**Original assertion:** Round-1 first deposition was the sequential labeled `WATSON_FIRST.md` filed to `baker-street/pr-28` (preserved locally as `WATSON_FIRST.sequential-filed.md`).  
**Correction:** Fresh Task Watson (`2a908e90-…`) completed after the case was issued and wrote a fuller first deposition to `WATSON_FIRST.md` (also copied as `WATSON_FIRST.task.md`). That Task paper is now the frozen first deposition for the series. The sequential paper remains historical evidence on the evidence branch / `.sequential-filed.md`.  
**Reason:** Task agent finished after sequential fallback and READY filing.  
**Affected decisions:** Issued **READY** for head `b5d0af3ae28d242a41d21f010d11e5b341b4ab72` is **unchanged**. Task Watson raises W-F-1..W-F-11 (mostly MODERATE reader-ambiguity). None are CRITICAL/HIGH. They do not unpaid the EXECUTED Acceptance evidence (catalog coverage, mutant-killed silent-degrade guard, empty oracle-adapter diff). New batched follow-ups from that paper: presentation digest test weakness (W-F-5), static-action single-mode coverage (W-F-6), compile-path vs helper-path reader risk (W-F-3/W-F-10)—disposition FOLLOW_UP, not REQUIRED_REPAIR for undraft of this Acceptance scope.
