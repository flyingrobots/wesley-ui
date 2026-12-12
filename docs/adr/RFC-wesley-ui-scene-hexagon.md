---
id: RFC-wesley-ui-scene-hexagon
title: "WUI Bloomin' Onion: Portable Scene Hexagon"
summary: "WUI compiles Buds into portable Scene IR; independent adapters Bloom them under settings; a Garden distributes semantic contracts."
type: decision
visibility: public
status: accepted
stage: editors-edition
ratification: adopted
revision: "0.2.1"
created: 2026-12-10
related:
  - flyingrobots/bijou#302
  - ../../GLOSSARY.md
  - ADR-wesley-ui-compiler-boundary.md
  - ADR-wesley-ui-identity-and-expansion.md
  - ADR-wesley-ui-evidence-and-conformance.md
  - ADR-wesley-ui-bud-garden.md
---

# WUI Bloomin' Onion: Portable Scene Hexagon

**Compile once. Lower by contract. Preserve meaning.**

**Build with Buds. Let them bloom.**

## Table of contents

- [Executive summary](#executive-summary)
- [Motivation](#motivation)
- [Goals and non-goals](#goals-and-non-goals)
- [Vocabulary](#vocabulary)
- [Architecture](#architecture)
- [Data model](#data-model)
- [Compile and lower flows](#compile-and-lower-flows)
- [Settings and expansion](#settings-and-expansion)
- [Actors and jobs](#actors-and-jobs)
- [Ownership and dependencies](#ownership-and-dependencies)
- [Migration sketch](#migration-sketch)
- [Open questions](#open-questions)
- [Prior art](#prior-art)
- [Colophon](#colophon)

## Executive summary

**WUI** (`wesley-ui`, pronounced WOOIEEE) owns compilation of GraphQL/UI SDL into portable Scene IR. Bijou, Geordi, Compound and Lumen retain their domain semantics and own the Bloom of scenes to their respective targets. Bunny supplies graphics mathematics, not UI meaning. A Scene describes what exists; settings select how Buds bloom; evidence establishes what a particular Bloom actually preserves and claims. That recursive expansion pattern is the **Bloomin' Onion**: same core, different bloom.

This is a delta on [DX-042][dx042], [DX-043][dx043], the landed [DX-044–046][dx044] proofs and [VISOR][visor]. It completes the intended compiler boundary without replacing `ui-scene-ir/1`, renaming every product contract a Bijou Block, or building a universal runtime. The first hill is Wesley reproducing the existing DOGFOOD proof chain, followed by an independently owned endpoint consuming the same canonical scene.

| Option | Consequence | Ruling |
| --- | --- | --- |
| A. WUI compile edge and independent adapters | Shared contract without shared application machinery | Accept |
| B. Bijou-specific compiler as permanent authority | A local proof mechanism becomes a second SDL dialect | Reject |
| C. One compiler, UI framework and renderer runtime | Every target inherits one product's architecture | Reject |

Four companion ADRs record the accepting architectural rulings: [compiler boundary][adr1], [identity and expansion][adr2], [evidence and conformance][adr3], and [Bud Garden distribution][adr4]. Canonical vocabulary lives in [`GLOSSARY.md`][glossary]. The exact package topology, wire schemas and fixture migration remain implementation work. Owner adoption of this RFC (0.2.1) and the four ADRs is recorded (flyingrobots/wesley-ui#1). Adoption authorizes design-gated follow-on work against these laws; it does not ship a compiler, Garden service, or migration by itself.

## Motivation

DX-042 and DX-043 established a portable semantic scene, distinct terminal and visual render endpoints, and a Wesley compilation direction. DX-044 through DX-046 landed a narrower, Bijou-owned proof: GraphQL SDL → `bijou-block/1` → `ui-scene-ir/1` → terminal Surface, source maps, debug facts and receipts. The last fixture describes a real DOGFOOD navigation block. That work established the oracle; it did not establish a permanent second compiler.

The architectural gap is not that Bijou compiles SDL today. It is that the constrained, custom GraphQL front end cannot become the universal authoring contract without pulling other products into Bijou's dialect. Compound's eye and facets, Profunctor's recursive page composition, Geordi's render tree and Lumen's scene content identity each offer a different observation of related structure. Their existence is a reason to separate authorities, not to standardize them into one product taxonomy.

Portability means a consumer can interpret a versioned artifact without inheriting the producer's application runtime. It does not mean every adapter can realize every scene, that every product accepts identical domain kinds, or that unlike endpoints produce identical bytes.

## Goals and non-goals

### Goals

- Establish Wesley as the sole supported SDL compile authority for the shared UI profile after migration.
- Preserve the existing versioned Block and Scene IR proof lineage, including source maps and structural facts.
- Make product interpretations independent, explicitly capability-scoped and replaceable.
- Support recursive composition with stable semantic identity across contextual expansion.
- Separate authored content, effective lowering settings, execution choices and observations.
- Earn portability claims through independently owned endpoint conformance and typed refusal evidence.

### Non-goals

- Creating a repository, scaffold, implementation PR, issue, release or migration in this document pass.
- A universal widget catalog, focus manager, layout engine, shader system or action dispatcher in Wesley.
- Renaming Bijou Blocks, Compound units, Profunctor page blocks or Geordi primitives.
- Pixel parity across unlike targets, automatic equivalence of domain kinds or universal adapter support.
- Replacing Geordi's own graphics IR, Lumen's ray-traced scene contract, or Bijou's Surface and TEA runtime.
- Treating GraphQL as a runtime transport or an action declaration as an authorization grant.

## Vocabulary

Canonical definitions live in [`GLOSSARY.md`][glossary]. This table is the short in-RFC subset.

| Term | Meaning |
| --- | --- |
| WUI / `wesley-ui` | Portable UI compile edge (WOOIEEE). |
| Bud | Everyday semantic compositional unit. |
| Bloom | Target-specific realization of a Bud. |
| Garden | Distributable catalog of versioned Buds. |
| Bloomin' Onion | Recursive expansion architecture (affectionate). |
| Hexagon | Ports-and-adapters dependency boundary. |
| Atom / Composite | Relative observations of a Bud at a boundary. |
| Bijou Block | Bijou product contract (`bijou-block/1`); may be a Bud without losing Bijou identity. |
| Scene IR | Versioned semantic artifact; initially `ui-scene-ir/1`. |
| LoweringSettings | Explicit `target`, `outputMode`, `theme` and `policy`. |
| Eye / Ommatidium / Facet | Compound-owned concepts; mapping follows Compound's implementation. |
| Receipt | Scoped evidence; not self-proving authority. |

Bud is everyday vocabulary, not a proposed wire tag or base class. Earlier drafts said Brick; prefer Bud. A Bijou Block can be a Bud without ceasing to be a Bijou Block.

## Architecture

```mermaid
flowchart TB
    W["WUI wesley-ui compilation"] --> K{{"Portable Scene IR contract"}}
    B["Bijou: UI and terminal"] --> K
    G["Geordi: visual endpoints"] --> K
    C["Compound: eye and facets"] --> K
    L["Lumen: ray realization"] --> K
    B -.-> M["Bunny: graphics math"]
    G --> M
    L --> M
    L --> G
    C -.-> M
```

*Figure 1. Hexagon ports. Arrows mean allowed dependencies, not data flow; dotted math edges are optional. The Lumen-to-Geordi edge preserves an existing runtime relationship. The contract is a logical boundary, not a seventh mandatory package.*

WUI owns compilation mechanics, canonical artifact construction and common IR law. Products own the definitions and validation of their namespaced domain semantics. Such declarations and hooks are explicit, version-pinned compiler inputs, not implicit imports from product runtimes. A lowerer may consume the contract through generated DTOs or canonical bytes without linking Wesley or its parser. This authority covers the shared UI compile profile; it does not retire Geordi’s domain-specific graphics authoring path or other non-UI compilers.

Bunny provides reusable math and geometry; its existing Wesley-backed contract generation is compatible with this rule, but it must not depend on UI semantic profiles or product UI behavior. VISOR coordinates cross-repository evidence, not compilation, scene authority or rendering.

Potential first-party Scene consumers include Reader, School, Think, git-cas, Graft, HQ and Dojo. They are prospective adopters of shared Buds, not a claim that any of them ships WUI today.

```mermaid
flowchart LR
    S["GraphQL / UI SDL"] --> W["WUI"]
    P["Product profile declarations"] --> W
    W --> A["Product artifact when applicable"]
    A --> I["Portable Scene IR"]
    W --> I
    I --> B["Bijou Bloom"]
    I --> G["Geordi Bloom"]
    I --> C["Compound Bloom"]
    I --> L["Lumen Bloom"]
```

*Figure 2. Compile fan-out. Arrows mean artifact flow; Bijou's compatibility path includes `bijou-block/1` before `ui-scene-ir/1`. Adapter support is a proposed boundary, not a claim of shipped capability.*

### Bud Garden

A **Garden** distributes versioned Buds as semantic contracts (schema, slots, actions, tokens, digests, target requirements, conformance fixtures)—not framework implementations. Resolution is offline and pinned for WUI compile; no runtime phone-home is required. A shadcn-style registry can be an *export adapter* for web developers without becoming the canonical store. See [ADR: Portable Bud Garden and Distribution][adr4].

## Data model

### Bud algebra (Bloomin' Onion)

```mermaid
classDiagram
    class Bud {
        authoredIdentity
        semanticContract
    }
    class Observation {
        boundary
        settingsDigest
    }
    class Bloom {
        representationIdentity
        originMapping
    }
    class Atom {
        opaqueValue
    }
    class Composite {
        orderedChildren
    }
    Observation "0..*" --> "1" Bud : observes
    Observation "0..1" --> "1" Bloom : realizes
    Bloom <|-- Atom
    Bloom <|-- Composite
    Composite "0..1" *-- "0..*" Bloom : contains
    Bloom "0..*" --> "1..*" Bud : maps to origins
```

*Figure 3. Relative atomicity in the Bloomin' Onion. Atom and Composite classify Blooms at a boundary, not authored Bud types. The same Bud can have many Blooms.*

A Button may be a single leaf to its parent, a string to an agent, a subtree of visual primitives to a renderer, or an interactive native control to a host. A toolbar, window or workspace may likewise be treated as a single unit at a higher boundary. **Atomicity is relative. Authored identity is not.**

An expansion produces a separate representation tree and an origin relation. One authored node can map to several representation nodes; one compact summary can account for several authored nodes. Synthetic decorations carry provenance and no independent authored action authority. A semantic transformation that actually changes meaning, required order or declared behavior requires a new semantic artifact or a separately versioned transformation contract, not a disguised lowering.

Within an authored scene, occurrences have distinct stable IDs; repeated references to a reusable definition do not collapse distinct occurrences. Derived IDs are scoped to their scene, adapter/profile and stable expansion paths, with collisions refused. Stability across different scenes or representation shapes must be explicitly defined, not inferred from matching labels or content hashes.

### Logical IR relationships

```mermaid
erDiagram
    SCENE ||--|{ NODE : contains
    NODE o|--o{ NODE : parents
    SCENE ||--o{ ACTION : declares
    SCENE ||--o{ BINDING : declares
    NODE }o--o{ ACTION : references
    NODE }o--o{ BINDING : references
    NODE ||--o{ TOKEN_USE : references
    NODE ||--o{ I18N_USE : references
    SCENE ||--o{ TARGET_PROFILE : declares
    SCENE ||--o{ RECEIPT : evidenced_by
    TARGET_PROFILE o|--o{ RECEIPT : governs
    SCENE {
        string scene_id
        string ir_version
        string scene_digest
    }
    NODE {
        string occurrence_id
        string kind
        string role
    }
    RECEIPT {
        string evidence_kind
        string input_digest
        string outcome
    }
```

*Figure 4. Logical entities, not a new relational schema. Each receipt is scoped to its input scene; receipts are external evidence, not part of the scene's hashed content. A compile receipt need not select a target profile.*

The authored scene has one root, ordered children, unique occurrence identities and no dangling references, unreachable nodes or composition cycles. References to action and binding declarations do not imply graph ownership. The existing v1 wire schema and hash rules take precedence over this diagram; any incompatible change requires a versioned successor and explicit migration evidence.

## Compile and lower flows

Compilation accepts pinned SDL and profile laws, normalizes and validates them, then emits canonical artifacts, source correspondence and compile evidence. It does not resolve live bindings, read ambient host state or execute declared actions. The product profile may reject unsupported declarations even when the SDL itself is syntactically valid.

```mermaid
sequenceDiagram
    actor App
    participant Low as Product lowerer
    participant IR as Scene and profile
    participant Math as Bunny (optional)
    participant Host as Endpoint host
    App->>Low: lower(scene, settings)
    Low->>IR: Validate input and preflight capabilities
    alt Invalid or unsupported
        Low-->>App: Typed refusal and evidence
    else Admitted
        Low->>Low: Expand within explicit budget
        opt Geometry required
            Low->>Math: Deterministic kernels
            Math-->>Low: Results or failure
        end
        Low->>Low: Validate origin and semantic coverage
        alt Expansion or coverage failure
            Low-->>App: Typed refusal and evidence
        else Valid realization
            Low-->>App: Output + lowering receipt
            App->>Host: Deliver output + receipt
            Host-->>App: Separate observation if supported
        end
    end
```

*Figure 5. Lowering returns a target artifact and scoped evidence, or a typed refusal. Presentation, event routing and action dispatch are separate host operations.*

`lower(scene, settings)` is the conceptual port, not a new function signature imposed on every implementation. Effective inputs include any locale, font, viewport, binding snapshot, resource identity, time sample or other fact that affects output; the top-level settings bind these dependencies explicitly. Unknown required inputs, unsupported capabilities or exhausted expansion budgets cause refusal before successful publication. An optional projection loss requires an explicitly permitted residual; it cannot erase a required semantic obligation.

### Identity and evidence

| Domain | What it binds |
| --- | --- |
| Source digest | Source under the pinned source normalization/encoding contract. |
| Scene digest | Canonical authored scene content, including semantic requirements and references under the pinned IR version. |
| Settings digest | Effective lowering choices and explicit output-affecting dependencies. |
| Invocation identity | Scene, settings, profile, adapter and any other admitted input identities. |
| Output digest | Actual target artifact under its declared encoding. |
| Receipt digest | Canonical evidence envelope, excluding its own digest. |

[Lumen ADR 0005][lumen-identity] gives the concrete precedent: its scene digest covers admitted `SceneSpec` content, not the acceleration structure, image size, sample count, seed or scheduling parameters. Output-affecting render choices remain in provenance, while worker count and band height are execution choices under its determinism claim. UI must preserve the distinction without importing Lumen's encoding or claiming its reproducibility guarantees.

| Evidence layer | Claim |
| --- | --- |
| Compile | Which source and profile produced which canonical artifacts, with diagnostics and source correspondence. |
| Structural | Which authored identities, order, roles, actions, bindings, tokens and localization references are present. |
| Lowering | Which required facts were supported and mapped, which permitted residuals remain, which actual output was produced or why it was refused. |
| Host observation | What was actually presented, activated or executed, if separately observed and attested. |

A successful endpoint accounts for every required fact. An action may remain in structural evidence without an activation affordance when the profile permits a static projection. A renderer cannot infer execution authority from its existence; authorization and event handling belong to the application/host's explicit action boundary. A receipt records claims and provenance, not permission, correctness by assertion or proof of an unobserved host effect.

## Settings and expansion

| Axis | Responsibility | Examples |
| --- | --- | --- |
| `target` | Select endpoint and capability contract. | terminal, HTML, Geordi visual, facet text |
| `outputMode` | Select representation purpose. | interactive, static, pipe, inspection |
| `theme` | Resolve visual or typographic resources. | token pack, font identity, palette |
| `policy` | Constrain presentation and allowed realization. | compact/thick chrome, motion, contrast, accessibility, expansion budget |

The axes are independent inputs, not an assertion that every combination is supported. Accessibility is a cross-cutting requirement, not an alternative to interactivity. Theme determines token values; policy constrains their use. Required constraints win over preferences; impossible combinations fail closed. Defaults, if supported, are versioned, resolved and hashed before lowering. Existing v1 fields with target-like meanings retain their original identity semantics until an explicit versioned mapping is adopted.

```mermaid
stateDiagram-v2
    [*] --> SemanticButton
    SemanticButton --> ResolveSettings
    ResolveSettings --> SelectBase
    state SelectBase <<choice>>
    SelectBase --> Compact : text representation
    SelectBase --> Thick : visual representation
    SelectBase --> HTML : HTML representation
    Compact --> ApplyPolicy
    Thick --> ApplyPolicy
    HTML --> ApplyPolicy
    state ApplyPolicy <<choice>>
    ApplyPolicy --> MotionTree : motion allowed and supported
    ApplyPolicy --> Still : motion omitted by effective policy
    ApplyPolicy --> Refused : required constraint unsupported
    MotionTree --> ValidateCoverage
    Still --> ValidateCoverage
    ValidateCoverage --> Realized : coverage valid
    ValidateCoverage --> Refused : coverage invalid
    Realized --> [*]
    Refused --> [*]
```

*Figure 6. One semantic Button, contextual expansion. Base representation and motion selection are separate stages; HTML may have thick chrome and permitted motion. The branches are illustrative, not an exhaustive target compatibility table.*

Every lowering has finite, explicit resource limits for expansion depth, work and output size; no particular global authored-tree size limit is set by this RFC. Recursive rules must terminate within the admitted budget or refuse. Lowering does not mutate the scene or silently introduce authored meaning. The same scene digest can therefore participate in multiple independently evidenced realizations.

## Actors and jobs

```mermaid
flowchart LR
    A["Author"] --> Write(["Declare scene and intent"])
    Agent["Agent"] --> Write
    Agent --> Inspect(["Inspect facts and receipts"])
    Write --> Compile(["Compile and validate"])
    Eye["Compound contribution"] --> Compose(["Compose observations"])
    Compile --> Lower(["Lower under settings"])
    Compose --> Lower
    Facet["Facet"] --> Lower
    Lower --> Math(["Evaluate numeric contract"])
    Kernel["Bunny math kernel"] --- Math
    Lower --> Present(["Present or inspect artifact"])
    Endpoint["Endpoint host"] --- Present
    Lower --> Inspect
```

*Figure 7. Actors and jobs. Authors and agents declare and inspect; facets and endpoints realize; the math kernel supplies numeric results without knowing UI meaning.*

## Ownership and dependencies

| Owner | Owns | May depend on | Must not absorb |
| --- | --- | --- | --- |
| Wesley-UI | SDL compile, common IR law, artifact and validation hooks | Wesley core, contract definitions, explicit pure domain-profile inputs | Product runtimes or painting |
| Bijou | Block semantics, Surface, TEA, terminal and browser lowering | Portable contracts, optional Bunny, compiler at authoring edge | Other product runtimes as compulsory dependencies |
| Geordi | Visual scene interpretation, render profiles and receipts | Portable contracts, Bunny | Bijou's application state or action authority |
| Compound | Eye composition and facet realization | Portable contracts, optional Bunny where needed | Universal composition ownership |
| Lumen | Ray scene identity, integrator and render provenance | Portable contracts at adapter boundary, Geordi, Bunny | General UI semantics |
| Bunny | Numeric, geometry and graphics primitives | Its own contract/codegen dependencies | UI-specific semantics or runtime dependencies |
| VISOR | Constellation pinning, fixture and cross-repo proof coordination | Artifact/evidence interfaces and pinned implementations for tests | Runtime or semantic authority |

The allowed edges are not obligations. Runtime lowerers depend on contracts, not the compiler implementation. Product profile law can be distributed as declarative data or pure hooks without importing the product's runtime. Existing product-specific artifacts remain first-class; shared IR is not a license for one product to redefine another's vocabulary.

## Migration sketch

```mermaid
flowchart TD
    R["Accept delta architecture"] --> P["Specify Wesley-UI profile and v1 contract inventory"]
    P --> F["Freeze DX-044–046 fixture corpus"]
    F --> T["Dual compile: exact contract parity"]
    T --> N["Negative fixtures and refusal parity"]
    N --> I["Independent second endpoint consumes same IR"]
    I --> S["Switch Bijou authoring compile entry"]
    S --> V["Verify release, replay and rollback"]
    V --> D["Retire custom parser under separate authorization"]
```

*Figure 8. Migration is gated by evidence, not by existence of a new package. No implementation work is authorized here.*

1. Inventory the actual v1 artifacts, hash rules, debug facts and profile semantics; reconcile Compound and the local companion notes.
2. Freeze the DX-044/045/046 corpus and expected evidence, then compile with the existing oracle and the candidate Wesley profile against identical inputs.
3. Require exact bytes/hashes wherever existing contracts promise them; any deliberately non-identical artifact needs an explicit versioned comparator and separately reviewed compatibility decision before the gate can pass.
4. Prove negative fixtures and independently owned endpoint consumption of the same portable scene; compare structural claims and scoped residuals, not unlike output bytes.
5. Switch the authoring entry only with review and rollback evidence; retire the custom parser only under separately authorized migration after release and replay compatibility are verified.

Conformance must cover malformed declarations, duplicate identities, dangling references, unknown required capabilities, unsupported settings, expansion limits, origin coverage and noninteractive action handling. Changing theme, chrome or motion alone must not rewrite the authored scene. A second endpoint cannot earn its portability claim by calling the first endpoint's lowerer and repackaging its output as independent evidence. A shared pinned schema, validator or math primitive is allowed and must be disclosed.

No fixture may be regenerated simply to make a discrepancy disappear. If parity fails, keep the existing compiler and investigate. VISOR is the natural cross-repository evidence coordinator, not the implementation owner.

## Open questions

These questions do not reopen the accepted design laws; they gate the relevant future implementation or source reconciliation.

| ID | Question | Exit evidence |
| --- | --- | --- |
| Q1 | Profile, crate, package or separate repository? | Real build/runtime dependency graph demonstrating the minimal distribution boundary. |
| Q2 | Shared and domain-specific SDL vocabulary? | Versioned profile mapping and explicit product authority for each kind. |
| Q3 | Which v1 fields, encodings and hash inputs must remain unchanged? | Inventory, immutable fixtures and versioned compatibility map. |
| Q4 | Exact settings and derived occurrence ID schemas? | Canonical encoding, deterministic origin mapping, collision and budget tests. |
| Q5 | Which residuals and capability combinations are permitted? | Target-specific coverage/refusal matrix. |
| Q6 | Exact Compound Eye/Ommatidium/Facet contract? | Local source coordinates and reconciliation with its real hierarchy and lifecycle. |
| Q7 | Which independent endpoint is the smallest valid second proof? | Immutable common scene and independently verified receipts. |
| Q8 | Existing receipt envelopes or new versioned extension? | Gap analysis against DX, VISOR and endpoint receipts; no new format by default. |

Expansion mutability, separation of settings, compiler ownership and evidence-before-retirement are no longer open questions. They are accepting decisions in the companion ADRs.

## Prior art

| Source | Inherited decision or evidence |
| --- | --- |
| [DX-042][dx042] and [DX-043][dx043] | Proposed shared UI IR, Wesley semantic compilation, multi-endpoint rendering and structural receipts. |
| [DX-044][dx044], [DX-045][dx045], [DX-046][dx046] | Landed narrow SDL-to-Block-to-Scene chain, grouped debug facts and DOGFOOD fixture. |
| [Bijou browser seam][bijou-browser] | Existing element-tree/HTML lowering, explicit action and live-state nonclaims. |
| [Geordi portable endpoints][geordi-endpoints] and [end-to-end tree][geordi-e2e] | Semantic artifact, capability preflight, endpoint receipts and separate render IR. |
| [VISOR README][visor] and [constellation lock][visor-lock] | Pinned multi-repo proof coordination; no implementation authority. |
| [Compound local checkout][compound] | Eye / ommatidium / facet and Wesley SDL lowering, supplied lineage; exact mapping unverified. |
| [Profunctor Page Builder][page-blocks] and [Geordi page target proof][geordi-page] | Recursive container/leaf vocabulary and separately scoped domain and target evidence. |
| [Lumen ADR 0005][lumen-identity] and [determinism evidence map][lumen-evidence] | Accepted, versioned scene identity distinct from render and execution settings. |
| [Bunny][bunny] | Shared deterministic numerical and geometric primitives, not a renderer or UI framework. |
| [Local companion notes][companion] | Named companion source; local file not inspected. |

The Bijou archive is used because its original design Markdown paths were unavailable at the inspected head. DX-042/043 are recorded as proposed, DX-044/045/046 as landed; neither status implies this delta is already ratified. The Geordi June endpoint design is proposed, its July page target design accepted. Lumen ADR 0005 is accepted; the pinned record includes encoding v2 and its scoped reproducibility clarification. No repository tests were executed during editing.

[dx042]: https://github.com/flyingrobots/bijou/blob/21daddca00797dcc94e8729788f0a20847034c61/docs/book/chapters/05-developer-experience-design-records/0138-dx-042-shared-ui-scene-ir-and-bijou-render-target.tex
[dx043]: https://github.com/flyingrobots/bijou/blob/21daddca00797dcc94e8729788f0a20847034c61/docs/book/chapters/05-developer-experience-design-records/0139-dx-043-portable-bijou-blocks-and-multi-endpoint-ir.tex
[dx044]: https://github.com/flyingrobots/bijou/blob/21daddca00797dcc94e8729788f0a20847034c61/docs/book/chapters/05-developer-experience-design-records/0140-dx-044-graphql-authored-bijou-block-ir-proof.tex
[dx045]: https://github.com/flyingrobots/bijou/blob/21daddca00797dcc94e8729788f0a20847034c61/docs/book/chapters/05-developer-experience-design-records/0141-dx-045-graphql-block-groups-and-debug-facts.tex
[dx046]: https://github.com/flyingrobots/bijou/blob/21daddca00797dcc94e8729788f0a20847034c61/docs/book/chapters/05-developer-experience-design-records/0142-dx-046-graphql-authored-dogfood-block-fixture.tex
[bijou-browser]: https://github.com/flyingrobots/bijou/blob/21daddca00797dcc94e8729788f0a20847034c61/docs/topics/ui-scene-browser/README.md
[geordi-endpoints]: https://github.com/flyingrobots/geordi/blob/1f08cef54c8668b79dbe2f87db555362d24057db/docs/design/2026-06-portable-bijou-ui-render-endpoints.md
[geordi-e2e]: https://github.com/flyingrobots/geordi/blob/main/docs/end-to-end.md
[geordi-page]: https://github.com/flyingrobots/geordi/blob/1f08cef54c8668b79dbe2f87db555362d24057db/docs/design/2026-07-profunctor-page-target-proof.md
[visor]: https://github.com/flyingrobots/visor/blob/ec13b155a9d83967dce23be6a739117bf69aeb58/README.md
[visor-lock]: https://github.com/flyingrobots/visor/blob/ec13b155a9d83967dce23be6a739117bf69aeb58/warpspace.lock.json
[page-blocks]: https://github.com/flyingrobots/profunctor-optics-website/blob/fe482ee1a455642941ada9b4bf59e00118132167/packages/page-contract/generated/page-blocks.md
[lumen-identity]: https://github.com/flyingrobots/lumen/blob/df5a3a146ed9869fbe63fad129efb4ee22535381/docs/adr/0005-scene-content-identity.md
[lumen-evidence]: https://github.com/flyingrobots/lumen/blob/main/docs/explanation.md
[bunny]: https://github.com/flyingrobots/bunny/blob/main/README.md
[compound]: ./quartz/compound/
[companion]: ./bijou-geordi-bunny.md
[adr1]: ./ADR-wesley-ui-compiler-boundary.md
[adr2]: ./ADR-wesley-ui-identity-and-expansion.md
[adr3]: ./ADR-wesley-ui-evidence-and-conformance.md
[adr4]: ./ADR-wesley-ui-bud-garden.md
[glossary]: ../../GLOSSARY.md

## Colophon

Editor's Edition **0.2.1**, 2026-12-11. Vocabulary ratification: **WUI** / WOOIEEE, **Bud**, **Bloom**, **Garden**, and **Bloomin' Onion** are locked in [`GLOSSARY.md`][glossary]; this RFC keeps a short matching table and defers full definitions there. Earlier drafts used Brick; prefer Bud. Revision from the owner's steered RFC and the 0.1 / 0.2.0 review drafts. Accompanied by four accepting ADRs with provisional filenames rather than allocated repository numbers, including [Portable Bud Garden and Distribution][adr4]. Owner adoption recorded 2026-12-12 (flyingrobots/wesley-ui#1). Compound, the local companion notes and the exact local `MARKDOWN.md` conventions remain to reconcile. A compiler, Garden service, or parser retirement still needs its own feature authorization and evidence gates.

One romanesco is enough: the Bloomin' Onion is the architecture nickname, not a CLI. Dig the garden.

**Validation:** Frontmatter, Mermaid figures and captions, balanced fences, TOC anchors, reference definitions (including GLOSSARY and the fourth ADR) and companion ADR paths were checked. Full Mermaid render validation remains environment-dependent. No repository fixture or conformance gate was executed.
