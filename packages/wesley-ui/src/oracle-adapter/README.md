# oracle-adapter (temporary)

This module is the F1 stand-in for Wesley parse. It loads Bijou's compile-only `compileGraphqlBijouBlock` from a `BIJOU_ROOT` checkout (source or dist files), not from the `@flyingrobots/bijou` npm package.

F2 (flyingrobots/wesley-ui#11) replaces this adapter. Do not import Surface, terminal hosts, or other product runtimes here.

Bijou remains production authoring until F5 (flyingrobots/bijou#531).
