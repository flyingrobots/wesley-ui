import { mkdirSync, writeFileSync } from 'node:fs';
import { basename, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { compileSdlFile } from './compile.js';
import { verifyDualCompileParity } from './parity.js';
import { resolveBijouRoot } from './paths.js';
import { verifyFrozenCorpus } from './verify-corpus.js';

export interface CliIo {
  readonly writeOut: (line: string) => void;
  readonly writeErr: (line: string) => void;
}

const defaultIo: CliIo = {
  writeOut: (line) => {
    process.stdout.write(`${line}\n`);
  },
  writeErr: (line) => {
    process.stderr.write(`${line}\n`);
  },
};

export function runCli(argv: readonly string[], io: CliIo = defaultIo): number {
  const args = parseArgs(argv);
  if (args.help) {
    writeHelp(io, args.human);
    return 0;
  }
  if (args.schema) {
    io.writeOut(JSON.stringify({
      _schema: { id: 'wui.cli.schema', version: '1.0.0' },
      schemas: [
        'wui.compile.result/1.0.0',
        'wui.compile.error/1.0.0',
        'wui.verify.corpus/1.0.0',
        'wui.verify.parity/1.0.0',
      ],
    }));
    return 0;
  }
  const bijouRoot = resolveBijouRoot(args.bijouRoot);
  if (args.verifyCorpus) {
    if (bijouRoot === undefined) {
      return writeError(io, args.human, 'missing-bijou-root', 'set --bijou-root or BIJOU_ROOT');
    }
    const verified = verifyFrozenCorpus(bijouRoot);
    const line = {
      _schema: { id: 'wui.verify.corpus', version: '1.0.0' },
      ok: verified.ok,
      checked: verified.checked,
      message: verified.message,
    };
    if (args.human) {
      io.writeOut(verified.message);
    } else {
      io.writeOut(JSON.stringify(line));
    }
    return verified.ok ? 0 : 1;
  }
  if (args.verifyParity) {
    if (bijouRoot === undefined) {
      return writeError(io, args.human, 'missing-bijou-root', 'set --bijou-root or BIJOU_ROOT');
    }
    const parity = verifyDualCompileParity(bijouRoot);
    const line = {
      _schema: { id: 'wui.verify.parity', version: '1.0.0' },
      ok: parity.ok,
      checked: parity.checked,
      message: parity.message,
      oraclePath: parity.oraclePath,
      wuiPath: parity.wuiPath,
      pathEvidence: parity.pathEvidence,
      comparisons: parity.comparisons,
    };
    if (args.human) {
      io.writeOut(parity.message);
    } else {
      io.writeOut(JSON.stringify(line));
    }
    return parity.ok ? 0 : 1;
  }
  if (args.sdl === undefined) {
    return writeError(io, args.human, 'missing-file', 'pass --sdl PATH, --verify-corpus, or --verify-parity');
  }
  if (bijouRoot === undefined) {
    return writeError(io, args.human, 'missing-bijou-root', 'set --bijou-root or BIJOU_ROOT');
  }
  const compiled = compileSdlFile({
    sdlPath: args.sdl,
    bijouRoot,
    ...(args.sourceName === undefined ? {} : { sourceName: args.sourceName }),
  });
  if (!compiled.ok) {
    return writeError(io, args.human, compiled.code, compiled.message);
  }
  if (args.out !== undefined) {
    mkdirSync(args.out, { recursive: true });
    const stem = basename(args.sdl).replace(/\.graphql$/u, '');
    writeFileSync(join(args.out, `${stem}.bijou-block.json`), `${JSON.stringify(compiled.artifact, null, 2)}\n`);
    writeFileSync(join(args.out, `${stem}.ui-scene-ir.json`), `${JSON.stringify(compiled.scene, null, 2)}\n`);
    writeFileSync(join(args.out, `${stem}.digests.json`), `${JSON.stringify({
      sdlSha256: compiled.sdlSha256,
      sourceHash: compiled.sourceHash,
      artifactHash: compiled.artifactHash,
      sceneHash: compiled.sceneHash,
    }, null, 2)}\n`);
  }
  const line = {
    _schema: { id: 'wui.compile.result', version: '1.0.0' },
    ok: true,
    sourceName: compiled.sourceName,
    sdlSha256: compiled.sdlSha256,
    sourceHash: compiled.sourceHash,
    artifactHash: compiled.artifactHash,
    sceneHash: compiled.sceneHash,
    outDir: args.out ?? null,
  };
  if (args.human) {
    io.writeOut(`compiled ${compiled.sourceName}`);
    io.writeOut(`sceneHash ${compiled.sceneHash}`);
  } else {
    io.writeOut(JSON.stringify(line));
  }
  return 0;
}

function writeError(io: CliIo, human: boolean, code: string, message: string): number {
  const line = {
    _schema: { id: 'wui.compile.error', version: '1.0.0' },
    ok: false,
    code,
    message,
  };
  if (human) {
    io.writeErr(`${code}: ${message}`);
  } else {
    io.writeOut(JSON.stringify(line));
  }
  return 1;
}

function writeHelp(io: CliIo, human: boolean): void {
  if (human) {
    io.writeOut('wui-compile --sdl PATH [--out DIR] [--bijou-root PATH] [--source-name NAME]');
    io.writeOut('wui-compile --verify-corpus [--bijou-root PATH]');
    io.writeOut('wui-compile --verify-parity [--bijou-root PATH]');
    return;
  }
  io.writeOut(JSON.stringify({
    _schema: { id: 'wui.cli.help', version: '1.0.0' },
    command: 'wui-compile',
    summary: 'Compile frozen-corpus GraphQL SDL to ui-scene-ir/1 under the WUI compile profile.',
    usage: [
      'wui-compile --sdl PATH [--out DIR] [--bijou-root PATH] [--source-name NAME] [--human]',
      'wui-compile --verify-corpus [--bijou-root PATH] [--human]',
      'wui-compile --verify-parity [--bijou-root PATH] [--human]',
    ],
  }));
}

interface ParsedArgs {
  readonly help: boolean;
  readonly schema: boolean;
  readonly human: boolean;
  readonly verifyCorpus: boolean;
  readonly verifyParity: boolean;
  readonly sdl: string | undefined;
  readonly out: string | undefined;
  readonly sourceName: string | undefined;
  readonly bijouRoot: string | undefined;
}

function parseArgs(argv: readonly string[]): ParsedArgs {
  let help = false;
  let schema = false;
  let human = false;
  let verifyCorpus = false;
  let verifyParity = false;
  let sdl: string | undefined;
  let out: string | undefined;
  let sourceName: string | undefined;
  let bijouRoot: string | undefined;
  for (let index = 0; index < argv.length; index += 1) {
    const token = argv[index];
    if (token === '--help' || token === '-h') {
      help = true;
      continue;
    }
    if (token === '--schema') {
      schema = true;
      continue;
    }
    if (token === '--human' || token === '--humanize') {
      human = true;
      continue;
    }
    if (token === '--verify-corpus') {
      verifyCorpus = true;
      continue;
    }
    if (token === '--verify-parity') {
      verifyParity = true;
      continue;
    }
    if (token === '--sdl') {
      sdl = argv[index + 1];
      index += 1;
      continue;
    }
    if (token === '--out') {
      out = argv[index + 1];
      index += 1;
      continue;
    }
    if (token === '--source-name') {
      sourceName = argv[index + 1];
      index += 1;
      continue;
    }
    if (token === '--bijou-root') {
      bijouRoot = argv[index + 1];
      index += 1;
    }
  }
  return { help, schema, human, verifyCorpus, verifyParity, sdl, out, sourceName, bijouRoot };
}

const entry = process.argv[1];
if (entry !== undefined && import.meta.url === pathToFileURL(resolve(entry)).href) {
  process.exitCode = runCli(process.argv.slice(2));
}
