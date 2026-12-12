# oracle-adapter (temporary)

This module is the F1 stand-in for Wesley parse. It loads Bijou's compile-only `compileGraphqlBijouBlock` from a `BIJOU_ROOT` checkout (source preferred over dist), not from the `@flyingrobots/bijou` npm package. A custom Node loader redirects Bijou's `ui-scene-ir` barrel to a Surface-free shim and refuses `ports/surface`, terminal lowering, and packed-surface modules.

For F2 dual-compile parity (flyingrobots/wesley-ui#11) the child also runs Bijou `lowerBijouBlockToUiScene` and `hashUiSceneValue` so the gate can compare `bijou-oracle` digests to the WUI `emitUiScene` path. Full Wesley parse replacement remains deferred until a Wesley UI profile CLI exists; parser retirement is out of scope for #11. Do not import Surface, terminal hosts, or other product runtimes here.

WUI thin emitters still own `bijou-block/1` → `ui-scene-ir/1` mapping and the `sha256:` digest alphabet.

Bijou remains production authoring until F5 (flyingrobots/bijou#531).
