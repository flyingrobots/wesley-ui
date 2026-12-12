export const UI_SCENE_IR_VERSION = 'ui-scene-ir/1' as const;
export const BIJOU_BLOCK_ARTIFACT_VERSION = 'bijou-block/1' as const;
export const SHA256_PREFIX = 'sha256:' as const;

export type UiSceneIrVersion = typeof UI_SCENE_IR_VERSION;
export type BijouBlockArtifactVersion = typeof BIJOU_BLOCK_ARTIFACT_VERSION;

export type UiNodeKind =
  | 'box'
  | 'text'
  | 'image'
  | 'group'
  | 'list'
  | 'table'
  | 'custom'
  | 'markdown';

export type UiTextRef =
  | { readonly kind: 'literal'; readonly value: string }
  | { readonly kind: 'i18n'; readonly key: string; readonly fallback?: string };

export interface UiStyleRef {
  readonly fg?: { readonly token: string };
  readonly bg?: { readonly token: string };
  readonly border?: { readonly token: string };
  readonly modifiers?: readonly string[];
}

export interface UiLayoutIntent {
  readonly x?: number;
  readonly y?: number;
  readonly width?: number;
  readonly height?: number;
}

export interface UiNode {
  readonly id: string;
  readonly kind: UiNodeKind;
  readonly role?: string;
  readonly component?: string;
  readonly parentId?: string;
  readonly children?: readonly string[];
  readonly layout?: UiLayoutIntent;
  readonly text?: UiTextRef;
  readonly style?: UiStyleRef;
  readonly actions?: readonly string[];
  readonly metadata?: Readonly<Record<string, unknown>>;
}

export interface UiBinding {
  readonly id: string;
  readonly targetNodeId: string;
  readonly targetProperty: string;
  readonly source: {
    readonly kind: 'state' | 'query' | 'computed';
    readonly path: string;
  };
  readonly when?: string;
}

export interface UiAction {
  readonly id: string;
  readonly label?: UiTextRef;
  readonly command: string;
  readonly keybindings?: readonly string[];
  readonly targetNodeId?: string;
}

export interface UiTokenUse {
  readonly nodeId: string;
  readonly slot: string;
  readonly token: string;
}

export interface UiI18nUse {
  readonly nodeId?: string;
  readonly actionId?: string;
  readonly key: string;
}

export interface UiSourceMapEntry {
  readonly nodeId: string;
  readonly source: string;
}

export interface UiTargetProfileBijouTerminal {
  readonly kind: 'bijou-terminal';
  readonly cols: number;
  readonly rows: number;
}

export type UiTargetProfile = UiTargetProfileBijouTerminal | { readonly kind: string };

export interface UiPortabilityClaim {
  readonly level: 'portable';
}

export interface UiSceneIr {
  readonly irVersion: UiSceneIrVersion;
  readonly id: string;
  readonly sourceHash: string;
  readonly rootNodeId: string;
  readonly nodes: readonly UiNode[];
  readonly bindings: readonly UiBinding[];
  readonly actions: readonly UiAction[];
  readonly tokenUses: readonly UiTokenUse[];
  readonly i18nUses: readonly UiI18nUse[];
  readonly sourceMap: readonly UiSourceMapEntry[];
  readonly targetProfiles: readonly UiTargetProfile[];
  readonly portability?: UiPortabilityClaim;
}

export interface BijouBlockFieldAction {
  readonly id: string;
  readonly command: string;
  readonly keybindings: readonly string[];
}

export interface BijouBlockFieldBinding {
  readonly id: string;
  readonly targetProperty: string;
  readonly source: {
    readonly kind: 'state' | 'query' | 'computed';
    readonly path: string;
  };
  readonly when?: string;
}

export interface BijouBlockGroup {
  readonly id: string;
  readonly label?: string;
  readonly source: string;
  readonly layout: UiLayoutIntent;
}

export interface BijouBlockField {
  readonly fieldName: string;
  readonly nodeId: string;
  readonly groupId?: string;
  readonly graphqlType: string;
  readonly source: string;
  readonly layout: UiLayoutIntent;
  readonly text: UiTextRef;
  readonly style?: UiStyleRef;
  readonly action?: BijouBlockFieldAction;
  readonly binding?: BijouBlockFieldBinding;
}

export interface BijouBlockArtifact {
  readonly artifactVersion: BijouBlockArtifactVersion;
  readonly id: string;
  readonly component: string;
  readonly sourceTypeName: string;
  readonly sourceName: string;
  readonly sourceHash: string;
  readonly rootNodeId: string;
  readonly groups: readonly BijouBlockGroup[];
  readonly fields: readonly BijouBlockField[];
  readonly targetProfiles: readonly UiTargetProfile[];
}

export interface LoweringSettings {
  readonly target: string;
  readonly outputMode: 'interactive' | 'static' | 'pipe' | 'inspection';
  readonly theme: Readonly<Record<string, unknown>>;
  readonly policy: Readonly<Record<string, unknown>>;
}

export interface DeclaredDigest {
  readonly path: string;
  readonly sdlSha256: string;
  readonly sourceName: string;
  readonly sourceHash: string;
  readonly artifactHash: string;
  readonly sceneHash: string;
}

export interface WuiCompileProfile {
  readonly schema: string;
  readonly version: string;
  readonly id: string;
  readonly adapterProfile: string;
  readonly settingsDefaults: LoweringSettings;
  readonly corpus: {
    readonly manifest: string;
    readonly bijouCommit: string;
  };
  readonly declaredDigests: readonly DeclaredDigest[];
  readonly oracleAdapter: {
    readonly temporary: true;
    readonly module: string;
    readonly replacedBy: string;
  };
}

export type CompileErrorCode =
  | 'invalid-sdl'
  | 'missing-file'
  | 'missing-bijou-root'
  | 'digest-mismatch'
  | 'oracle-adapter-failed'
  | 'derived-id-collision';

export interface CompileSuccess {
  readonly ok: true;
  readonly artifact: BijouBlockArtifact;
  readonly scene: UiSceneIr;
  readonly sourceHash: string;
  readonly artifactHash: string;
  readonly sceneHash: string;
  readonly sdlSha256: string;
  readonly sourceName: string;
}

export interface CompileFailure {
  readonly ok: false;
  readonly code: CompileErrorCode;
  readonly message: string;
}

export type CompileResult = CompileSuccess | CompileFailure;
