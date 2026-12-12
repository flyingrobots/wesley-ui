# oracle-adapter (temporary)

This module is the F1 stand-in for Wesley parse. It loads Bijou's compile-only `compileGraphqlBijouBlock` from a `BIJOU_ROOT` checkout (source or dist files), not from the `@flyingrobots/bijou` npm package.

F2 (flyingrobots/wesley-ui#11) replaces this adapter with Wesley as the sole SDL parser. Do not import Surface, terminal hosts, or other product runtimes here.

WUI thin emitters still own `bijou-block/1` → `ui-scene-ir/1` mapping and the `sha256:` digest alphabet.

Bijou remains production authoring until F5 (flyingrobots/bijou#531).
