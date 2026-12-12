import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { createClient, type Client } from "@osdk/client";
import {
  ALLOWED_SFX_PURPOSES,
  APP_IDENTIFIER,
  AUDIENCE_MODES,
  BLOB_MIME_CONSTANT,
  CONSENT_DECISIONS,
  CREDENTIAL_CARDS_ADR,
  EXCERPT_MAX,
  EXECUTION_PLANES,
  FORBIDDEN_MUSIC_BEDS,
  FORBIDDEN_SFX_PURPOSES,
  GREEN_CROSS_ADR,
  GREEN_CROSS_POLICY,
  HIBIKI_ACTOR_ADR,
  HIBIKI_ACTOR_DID,
  HIBIKI_ACTOR_GLYPH,
  HIBIKI_ACTOR_ID,
  HIBIKI_CHARTER_GATES,
  HIBIKI_GATE_RULES,
  MUSIC_BEDS,
  NARRATOR_CONSTANT,
  OPERATION_STATUSES,
  PROPOSAL_SEVERITIES,
  RESERVED_YATAVERSE_PORT,
  STORYBOARD_SCENE_NAMES,
  type AllowedSfxPurpose,
  type AudienceMode,
  type ExecutionMode,
  type HibikiCharterGateCode,
  type MusicBed,
  type ProposalSeverity,
} from "./constants.mts";
import {
  $Actions,
  $Interfaces,
  $Objects,
  $ontologyRid,
  approveConsentCard,
  compilePresentationPlan,
  evaluateHibikiCharterGates,
  recordHibikiGateReceipt,
} from "./sdk/dist/index.js";

const osdkDir = import.meta.dirname;
const defaultRepoRoot = resolve(osdkDir, "..");

export const DEFAULT_METADATA_PATH = join(osdkDir, "ontology-metadata.json");
export const DEFAULT_SDK_MANIFEST_PATH = join(osdkDir, "sdk-manifest.json");
export const ONTOLOGY_RID = $ontologyRid;

const SHA256_HEX_RE = /^[0-9a-f]{64}$/;
const ISO_TS_RE = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?Z$/;
const FORBIDDEN_HOST_RE = /(^|\.)gftd(\.|$)/i;
const RESERVED_PORT_8788_RE = /(?:127\.0\.0\.1|localhost|host\.lima\.internal|\[::1\]):8788\b/i;

const FORBIDDEN_CREDENTIAL_KEYS = new Set([
  "privatekey",
  "private_key",
  "passphrase",
  "rawpassphrase",
  "raw_passphrase",
  "secret",
  "secrettoken",
  "secret_token",
  "apikey",
  "api_key",
  "password",
  "token",
  "accesstoken",
  "access_token",
  "clientsecret",
  "client_secret",
  "authorization",
  "bearer",
  "cookie",
]);

const SECRET_LEAK_PATTERNS: ReadonlyArray<{ name: string; re: RegExp }> = [
  { name: "openai-or-stripe-secret-key", re: /\bsk-[A-Za-z0-9_-]{16,}\b/ },
  { name: "github-pat", re: /\b(?:ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9_]{20,}\b/ },
  { name: "github-fine-grained-pat", re: /\bgithub_pat_[A-Za-z0-9_]{20,}\b/ },
  { name: "linear-api-key", re: /\blin_api_[A-Za-z0-9_]{16,}\b/ },
  { name: "aws-access-key", re: /\bAKIA[0-9A-Z]{16}\b/ },
  { name: "postgres-uri", re: /postgres(?:ql)?:\/\/[^/\s]+:[^@\s]+@/i },
  {
    name: "private-key-pem",
    re: new RegExp(`-----${"BEGIN"} (?:RSA |EC |ED25519 |OPENSSH )?PRIVATE KEY-----`),
  },
  {
    name: "credential-assignment-marker",
    re: /\b(?:private[_-]?key|passphrase|secret[_-]?token|api[_-]?key|api[_-]?secret|signing[_-]?key|bearer[_-]?secret|password)\s*[:=]\s*\S+/i,
  },
  { name: "macos-keychain-cli", re: /\bsecurity\s+find-generic-password\b/i },
];

export type ActionApiName =
  | "evaluate-hibiki-charter-gates"
  | "compile-presentation-plan"
  | "approve-consent-card"
  | "record-hibiki-gate-receipt";

type ActionBinding = {
  objectType:
    | "HibikiCharterGate"
    | "PresentationPlan"
    | "StoryboardScene"
    | "HibikiGateReceipt";
  primaryKey: string;
};

export const ACTION_BINDINGS: Record<ActionApiName, ActionBinding> = {
  "evaluate-hibiki-charter-gates": {
    objectType: "HibikiCharterGate",
    primaryKey: "gateId",
  },
  "compile-presentation-plan": {
    objectType: "PresentationPlan",
    primaryKey: "presentationId",
  },
  "approve-consent-card": {
    objectType: "StoryboardScene",
    primaryKey: "sceneId",
  },
  "record-hibiki-gate-receipt": {
    objectType: "HibikiGateReceipt",
    primaryKey: "receiptId",
  },
};

export type StoredObject = Record<string, unknown> & {
  __apiName: string;
  __primaryKey: string;
  __title: string;
};

export interface ParsedHibikiManifest {
  readonly actorId: string;
  readonly actorDid: string;
  readonly actorGlyph: string;
  readonly status: string;
  readonly primaryAdr: string;
  readonly adrs: string[];
  readonly gates: Array<{ id: string; rule: string }>;
  readonly allEightGatesPresent: boolean;
  readonly integrates: string[];
  readonly lexiconResource: string;
  readonly schemaResource: string;
  readonly plannerResource: string;
}

export interface ParsedPresentationLexicon {
  readonly lexiconId: string;
  readonly sha256: string;
  readonly constFalseFields: Record<string, boolean>;
  readonly allConstFalseVerified: boolean;
  readonly narratorConst: string;
  readonly narrationMaxLength: number;
  readonly audienceEnum: string[];
  readonly musicBedEnum: string[];
  readonly blobMimeEnum: string[];
}

export interface LoadedHibikiRepoArtifacts {
  readonly repoRoot: string;
  readonly manifest: ParsedHibikiManifest;
  readonly schemaId: string;
  readonly schemaResource: string;
  readonly lexicon: ParsedPresentationLexicon;
  readonly plannerChecks: {
    readonly excerptMax280: boolean;
    readonly hasBuildPlan: boolean;
    readonly hasRenderR0Guard: boolean;
    readonly hasConsentScene: boolean;
    readonly hasForbiddenSfxSet: boolean;
  };
  readonly app: {
    readonly id: string;
    readonly title: string;
    readonly storageKey: string;
    readonly version: string;
  };
  readonly sdkManifest: {
    readonly ontologySha256: string;
    readonly sdkTreeSha256: string;
    readonly sdkSha256: string;
    readonly fileCount: number;
  };
  readonly errors: string[];
}

export interface OssekaiProposalInput {
  readonly proposalId: string;
  readonly finding: string;
  readonly why?: string;
  readonly action: string;
  readonly severity?: ProposalSeverity | string;
  readonly aggregate?: boolean;
  readonly linkUrl?: string;
  readonly lang?: string;
  readonly verdict?: boolean;
  readonly fullProposalNarration?: boolean;
  readonly depictsPerson?: boolean;
  readonly voiceClone?: boolean;
  readonly engagementOptimized?: boolean;
  readonly fakeUrgency?: boolean;
  readonly manipulativeAudio?: boolean;
  readonly externalGpuRender?: boolean;
  readonly serverHeldKey?: boolean;
  readonly sfxPurposes?: readonly string[];
  readonly musicBed?: string;
  readonly includeConsentCard?: boolean;
}

export interface BuiltHibikiPlan {
  readonly presentationId: string;
  readonly sourceProposalId: string;
  readonly audience: AudienceMode;
  readonly headline: string;
  readonly narrationScript: string;
  readonly storyboard: ReadonlyArray<{
    readonly sceneOrder: number;
    readonly sceneName: (typeof STORYBOARD_SCENE_NAMES)[number];
    readonly role: string;
    readonly text: string;
    readonly isConsentCard: boolean;
    readonly isFinalScene: boolean;
  }>;
  readonly sfxCues: ReadonlyArray<{
    readonly purpose: AllowedSfxPurpose;
    readonly loudnessLufs: number;
    readonly atScene: string;
  }>;
  readonly musicBed: MusicBed;
  readonly narrator: typeof NARRATOR_CONSTANT;
  readonly blobMime: typeof BLOB_MIME_CONSTANT;
  readonly linkUrl: string;
  readonly lang: string;
  readonly r0RenderGated: true;
  readonly gates: {
    readonly verdict: false;
    readonly fullProposalNarration: false;
    readonly depictsPerson: false;
    readonly voiceClone: false;
    readonly engagementOptimized: false;
    readonly fakeUrgency: false;
    readonly manipulativeAudio: false;
    readonly externalGpuRender: false;
    readonly serverHeldKey: false;
  };
}

export class HibikiCharterRefusalError extends Error {
  readonly gate: HibikiCharterGateCode;
  readonly charterRefusal = true;

  constructor(gate: HibikiCharterGateCode, message: string) {
    super(`${gate}: ${message}`);
    this.name = "HibikiCharterRefusalError";
    this.gate = gate;
  }
}

export interface HibikiRuntimeOptions {
  readonly repoRoot?: string;
  readonly endpointUrl?: string;
  readonly token?: string;
  readonly metadataPath?: string;
  readonly storePath?: string;
}

export interface HibikiOsdkRuntime {
  readonly client: Client;
  readonly ontologyRid: string;
  readonly endpointUrl: string;
  readonly repoArtifacts: LoadedHibikiRepoArtifacts;
  readonly requests: Array<{ method: string; path: string; body?: unknown }>;
  readonly getSnapshot: () => { objects: Record<string, Record<string, StoredObject>> };
  readonly hasValidationTicket: (digest: string) => boolean;
}

interface FoundryValidationResult {
  result: "VALID" | "INVALID";
  submissionCriteria: Array<{ result: "VALID" | "INVALID"; configuredFailureMessage?: string }>;
  parameters: Record<string, unknown>;
}

interface OntologyMetadataFile {
  ontology: Record<string, unknown>;
  objectTypes: Record<
    string,
    {
      objectType: {
        apiName: string;
        primaryKey: string;
        titleProperty?: string;
      };
    }
  >;
  actionTypes: Record<string, { apiName: string }>;
}

export const CANONICAL_EXAMPLE_PROPOSAL: OssekaiProposalInput = {
  proposalId: "ossekai-R14-2606",
  finding: "aggregate-share 41% < 50% floor",
  why: "targeted dispatch is drifting above the aggregate-first floor",
  action: "cap mention_dispatcher x 0.5 next quarter until recovery",
  severity: "structural",
  aggregate: true,
  linkUrl: "at://did:web:ossekai.itonami.cloud/app.bsky.feed.post/abc",
  lang: "ja",
};

const CONST_FALSE_FIELDS = [
  "verdict",
  "fullProposalNarration",
  "depictsPerson",
  "voiceClone",
  "engagementOptimized",
  "fakeUrgency",
  "manipulativeAudio",
  "externalGpuRender",
  "serverHeldKey",
] as const;

export function sha256Hex(input: string | Buffer): string {
  return createHash("sha256").update(input).digest("hex");
}

function canonicalize(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value.map((item) => canonicalize(item));
  }
  if (value !== null && typeof value === "object") {
    const out: Record<string, unknown> = {};
    const keys = Object.keys(value as Record<string, unknown>).sort((a, b) =>
      a < b ? -1 : a > b ? 1 : 0,
    );
    for (const key of keys) {
      const v = (value as Record<string, unknown>)[key];
      if (v !== undefined) {
        out[key] = canonicalize(v);
      }
    }
    return out;
  }
  return value;
}

export function computeActionDigest(
  actionApiName: ActionApiName,
  parameters: Record<string, unknown>,
): string {
  const normalized: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(parameters)) {
    if (key === "validationDigest" || key === "executionMode" || key === "dryRunVerified") {
      continue;
    }
    normalized[key] = value;
  }
  const canonicalPayload = JSON.stringify(
    canonicalize({
      ontologyRid: ONTOLOGY_RID,
      actionApiName,
      parameters: normalized,
    }),
  );
  return sha256Hex(canonicalPayload);
}

export function assertSafeEndpoint(endpointUrl: string): void {
  let parsed: URL;
  try {
    parsed = new URL(endpointUrl);
  } catch {
    throw new Error(`GREEN_CROSS_INVALID_ENDPOINT: cannot parse URL "${endpointUrl}"`);
  }

  const host = parsed.hostname.toLowerCase();
  const effectivePort =
    parsed.port !== ""
      ? Number(parsed.port)
      : parsed.protocol === "https:"
        ? 443
        : 80;

  if (effectivePort === RESERVED_YATAVERSE_PORT) {
    throw new Error(
      `RESERVED_PORT_8788_VIOLATION: endpoint "${endpointUrl}" targets reserved Yataverse OSDK port 8788`,
    );
  }

  if (FORBIDDEN_HOST_RE.test(host)) {
    throw new Error(
      `GREEN_CROSS_FORBIDDEN_HOST (${GREEN_CROSS_ADR}): host "${host}" is excluded by standing policy`,
    );
  }

  const isLoopback =
    host === "127.0.0.1" || host === "localhost" || host === "::1" || host === "[::1]";
  if (!isLoopback) {
    throw new Error(
      `GREEN_CROSS_EGRESS_DENIED (${GREEN_CROSS_ADR}): external endpoint "${endpointUrl}" is blocked (egress off by default)`,
    );
  }
}

export function scanForCredentialLeaks(value: unknown, path = "$"): string[] {
  const violations: string[] = [];

  if (typeof value === "string") {
    for (const pattern of SECRET_LEAK_PATTERNS) {
      if (pattern.re.test(value)) {
        violations.push(
          `CREDENTIAL_CARD_VIOLATION (${CREDENTIAL_CARDS_ADR}): matched ${pattern.name} at ${path}`,
        );
      }
    }
    if (RESERVED_PORT_8788_RE.test(value)) {
      violations.push(
        `RESERVED_PORT_8788_VIOLATION: payload references reserved Yataverse port 8788 at ${path}`,
      );
    }
    if (FORBIDDEN_HOST_RE.test(value)) {
      violations.push(
        `GREEN_CROSS_FORBIDDEN_HOST (${GREEN_CROSS_ADR}): payload references excluded host at ${path}`,
      );
    }
    return violations;
  }

  if (Array.isArray(value)) {
    for (let i = 0; i < value.length; i += 1) {
      violations.push(...scanForCredentialLeaks(value[i], `${path}[${i}]`));
    }
    return violations;
  }

  if (value !== null && typeof value === "object") {
    for (const [key, nested] of Object.entries(value as Record<string, unknown>)) {
      const normalizedKey = key.toLowerCase().replace(/[^a-z0-9_]/g, "");
      if (FORBIDDEN_CREDENTIAL_KEYS.has(normalizedKey)) {
        violations.push(
          `CREDENTIAL_CARD_VIOLATION (${CREDENTIAL_CARDS_ADR}): forbidden raw credential field "${key}" at ${path}.${key}`,
        );
      }
      violations.push(...scanForCredentialLeaks(nested, `${path}.${key}`));
    }
  }

  return violations;
}

function boundExcerpt(text: string): string {
  return text.slice(0, Math.min(EXCERPT_MAX, text.length));
}

export function buildHibikiPlan(proposal: OssekaiProposalInput): BuiltHibikiPlan {
  if (proposal.verdict) {
    throw new HibikiCharterRefusalError(
      "H1",
      "hibiki narrates 'ossekai proposes X because Y' — it never carries a truth-verdict",
    );
  }
  if (proposal.fullProposalNarration) {
    throw new HibikiCharterRefusalError(
      "H2",
      "narrating beyond the bounded <=280-char excerpt + action is unrepresentable",
    );
  }
  if (proposal.depictsPerson) {
    throw new HibikiCharterRefusalError(
      "H3",
      "anti-deepfake: no photoreal likeness of a named real person",
    );
  }
  if (proposal.voiceClone) {
    throw new HibikiCharterRefusalError(
      "H3",
      "anti-deepfake: no cloned voice of a named real person; neutral synthetic narrator only",
    );
  }
  if (proposal.engagementOptimized) {
    throw new HibikiCharterRefusalError(
      "H4",
      "no watch/dwell/conversion-optimized edit — clarity+resonance, never compliance-engineering",
    );
  }
  if (proposal.fakeUrgency) {
    throw new HibikiCharterRefusalError(
      "H4",
      "manufactured urgency (countdown/scarcity/'act now') is unrepresentable — non-eschatological",
    );
  }
  if (proposal.manipulativeAudio) {
    throw new HibikiCharterRefusalError(
      "H4",
      "SFX/music may set tone but may not manufacture fear/euphoria — startle-stings unrepresentable",
    );
  }
  if (proposal.externalGpuRender) {
    throw new HibikiCharterRefusalError(
      "H5",
      "render/TTS is Murakumo-fleet only — external-GPU / commercial-TTS unrepresentable",
    );
  }
  if (proposal.serverHeldKey) {
    throw new HibikiCharterRefusalError(
      "H6",
      "publish is member-signed through ossekai — no server-held private key",
    );
  }
  if (proposal.includeConsentCard === false) {
    throw new HibikiCharterRefusalError(
      "H8",
      "the final storyboard scene must always be the consent/opt-out card",
    );
  }

  const leakViolations = scanForCredentialLeaks(proposal, "proposal");
  if (leakViolations.length > 0) {
    throw new HibikiCharterRefusalError("H6", leakViolations.join("; "));
  }

  const finding = proposal.finding.trim();
  const action = proposal.action.trim();
  const why = (proposal.why ?? "").trim();

  if (!finding) {
    throw new HibikiCharterRefusalError("H2", "missing finding — nothing to present");
  }
  if (!action) {
    throw new HibikiCharterRefusalError(
      "H1",
      "missing action — an ossekai proposal must carry a proposed action",
    );
  }

  const severityRaw = (proposal.severity ?? "warn").trim() || "warn";
  const severity: ProposalSeverity = (PROPOSAL_SEVERITIES as readonly string[]).includes(
    severityRaw,
  )
    ? (severityRaw as ProposalSeverity)
    : "warn";

  const aggregateDefault = proposal.aggregate !== undefined ? Boolean(proposal.aggregate) : true;
  const audience: AudienceMode = aggregateDefault ? "aggregate" : "targeted";

  const musicBedRaw =
    proposal.musicBed ??
    (severity === "critical" || severity === "structural" ? "hopeful-sober" : "calm");
  if ((FORBIDDEN_MUSIC_BEDS as readonly string[]).includes(musicBedRaw)) {
    throw new HibikiCharterRefusalError(
      "H8",
      `music mood "${musicBedRaw}" is forbidden (non-eschatological sober palette only)`,
    );
  }
  if (!(MUSIC_BEDS as readonly string[]).includes(musicBedRaw)) {
    throw new HibikiCharterRefusalError(
      "H8",
      `music mood "${musicBedRaw}" is not in allowed palette [${MUSIC_BEDS.join(", ")}]`,
    );
  }
  const musicBed = musicBedRaw as MusicBed;

  const requestedPurposes = proposal.sfxPurposes ?? ["scene-transition", "emphasis", "ambient-bed"];
  const sfxCues: Array<{ purpose: AllowedSfxPurpose; loudnessLufs: number; atScene: string }> = [];
  for (const purpose of requestedPurposes) {
    if ((FORBIDDEN_SFX_PURPOSES as readonly string[]).includes(purpose)) {
      throw new HibikiCharterRefusalError(
        "H4",
        `SFX purpose "${purpose}" is unrepresentable (weaponized sound prohibited)`,
      );
    }
    if (!(ALLOWED_SFX_PURPOSES as readonly string[]).includes(purpose)) {
      throw new HibikiCharterRefusalError(
        "H8",
        `SFX purpose "${purpose}" is not on the allowlist [${ALLOWED_SFX_PURPOSES.join(", ")}]`,
      );
    }
    const allowedPurpose = purpose as AllowedSfxPurpose;
    sfxCues.push({
      purpose: allowedPurpose,
      loudnessLufs: allowedPurpose === "ambient-bed" ? -30 : -23,
      atScene: allowedPurpose === "emphasis" ? "proposed" : "all",
    });
  }

  const headline = boundExcerpt(why ? `${finding}。${why}` : finding);
  const narrationScript = boundExcerpt(`${finding}。${action}`);
  const storyboard = [
    {
      sceneOrder: 1,
      sceneName: "context" as const,
      role: "neutral-title-card",
      text: headline,
      isConsentCard: false,
      isFinalScene: false,
    },
    {
      sceneOrder: 2,
      sceneName: "finding" as const,
      role: "what-ossekai-observed",
      text: finding,
      isConsentCard: false,
      isFinalScene: false,
    },
    {
      sceneOrder: 3,
      sceneName: "stakes" as const,
      role: "why-it-matters",
      text: why || "(no stated why)",
      isConsentCard: false,
      isFinalScene: false,
    },
    {
      sceneOrder: 4,
      sceneName: "proposed" as const,
      role: "the-御節介-proposal",
      text: action,
      isConsentCard: false,
      isFinalScene: false,
    },
    {
      sceneOrder: 5,
      sceneName: "consent" as const,
      role: "opt-out-and-source",
      text: "あなたの選択です — 詳細・停止はこちら / This is your choice — details & opt-out",
      isConsentCard: true,
      isFinalScene: true,
    },
  ];

  return {
    presentationId: `hibiki-${proposal.proposalId || "unknown"}`,
    sourceProposalId: proposal.proposalId,
    audience,
    headline,
    narrationScript,
    storyboard,
    sfxCues,
    musicBed,
    narrator: NARRATOR_CONSTANT,
    blobMime: BLOB_MIME_CONSTANT,
    linkUrl: proposal.linkUrl ?? "",
    lang: proposal.lang ?? "ja",
    r0RenderGated: true,
    gates: {
      verdict: false,
      fullProposalNarration: false,
      depictsPerson: false,
      voiceClone: false,
      engagementOptimized: false,
      fakeUrgency: false,
      manipulativeAudio: false,
      externalGpuRender: false,
      serverHeldKey: false,
    },
  };
}

export function parseManifestEdn(ednText: string): ParsedHibikiManifest {
  const actorId = /:actor\/id\s+"([^"]+)"/.exec(ednText)?.[1] ?? "";
  const actorDid = /:actor\/did\s+"([^"]+)"/.exec(ednText)?.[1] ?? "";
  const actorGlyph = /:actor\/glyph\s+"([^"]+)"/.exec(ednText)?.[1] ?? "";
  const status = /:actor\/status\s+:([a-z0-9-]+)/.exec(ednText)?.[1] ?? "";

  const adrBlock = /:actor\/adr\s+\[([\s\S]*?)\]/.exec(ednText)?.[1] ?? "";
  const adrs = Array.from(adrBlock.matchAll(/"([^"]+)"/g), (m) => m[1]);

  const integratesBlock = /:actor\/integrates\s+\[([\s\S]*?)\]/.exec(ednText)?.[1] ?? "";
  const integrates = Array.from(integratesBlock.matchAll(/"([^"]+)"/g), (m) => m[1]);

  const gatesBlock = /:actor\/gates\s+\[([\s\S]*?)\]/.exec(ednText)?.[1] ?? "";
  const gates: Array<{ id: string; rule: string }> = [];
  for (const m of gatesBlock.matchAll(/\{:gate\/id\s+"([^"]+)"\s+:gate\/rule\s+"([^"]+)"\}/g)) {
    gates.push({ id: m[1], rule: m[2] });
  }

  const gateIds = new Set(gates.map((g) => g.id));
  const allEightGatesPresent = HIBIKI_CHARTER_GATES.every((code) => gateIds.has(code));

  const lexiconResource = /:lexicon\s+"([^"]+)"/.exec(ednText)?.[1] ?? "";
  const schemaResource = /:schema\s+"([^"]+)"/.exec(ednText)?.[1] ?? "";
  const plannerResource = /:planner\s+"([^"]+)"/.exec(ednText)?.[1] ?? "";

  return {
    actorId,
    actorDid,
    actorGlyph,
    status,
    primaryAdr: adrs[0] ?? "",
    adrs,
    gates,
    allEightGatesPresent,
    integrates,
    lexiconResource,
    schemaResource,
    plannerResource,
  };
}

export function parsePresentationLexiconEdn(ednText: string): ParsedPresentationLexicon {
  const lexiconId = /:id\s+"([^"]+)"/.exec(ednText)?.[1] ?? "";
  const constFalseFields: Record<string, boolean> = {};
  for (const field of CONST_FALSE_FIELDS) {
    const re = new RegExp(`:${field}\\s*\\{[^}]*:const\\s+false\\b`, "s");
    constFalseFields[field] = re.test(ednText);
  }
  const allConstFalseVerified = CONST_FALSE_FIELDS.every((f) => constFalseFields[f] === true);

  const narratorConst =
    /:narrator\s*\{[^}]*:const\s+"([^"]+)"/s.exec(ednText)?.[1] ?? "";
  const narrationMaxLength = Number(
    /:narrationScript\s*\{[^}]*:maxLength\s+(\d+)/s.exec(ednText)?.[1] ?? "0",
  );

  const audienceBlock = /:audience\s*\{[^}]*:enum\s+\[([^\]]+)\]/s.exec(ednText)?.[1] ?? "";
  const audienceEnum = Array.from(audienceBlock.matchAll(/"([^"]+)"/g), (m) => m[1]);

  const musicBedBlock = /:musicBed\s*\{[^}]*:enum\s+\[([^\]]+)\]/s.exec(ednText)?.[1] ?? "";
  const musicBedEnum = Array.from(musicBedBlock.matchAll(/"([^"]+)"/g), (m) => m[1]);

  const blobMimeBlock = /:blobMime\s*\{[^}]*:enum\s+\[([^\]]+)\]/s.exec(ednText)?.[1] ?? "";
  const blobMimeEnum = Array.from(blobMimeBlock.matchAll(/"([^"]+)"/g), (m) => m[1]);

  return {
    lexiconId,
    sha256: sha256Hex(ednText),
    constFalseFields,
    allConstFalseVerified,
    narratorConst,
    narrationMaxLength,
    audienceEnum,
    musicBedEnum,
    blobMimeEnum,
  };
}

export function loadHibikiRepoArtifacts(
  repoRoot: string = defaultRepoRoot,
): LoadedHibikiRepoArtifacts {
  const errors: string[] = [];

  const manifestRaw = readFileSync(join(repoRoot, "manifest.edn"), "utf8");
  const manifest = parseManifestEdn(manifestRaw);
  if (manifest.actorId !== HIBIKI_ACTOR_ID) {
    errors.push(`manifest.edn :actor/id expected "${HIBIKI_ACTOR_ID}", got "${manifest.actorId}"`);
  }
  if (manifest.actorDid !== HIBIKI_ACTOR_DID) {
    errors.push(`manifest.edn :actor/did expected "${HIBIKI_ACTOR_DID}", got "${manifest.actorDid}"`);
  }
  if (!manifest.allEightGatesPresent) {
    errors.push(
      `manifest.edn missing H1-H8 gates: got [${manifest.gates.map((g) => g.id).join(", ")}]`,
    );
  }

  const schemaRaw = readFileSync(join(repoRoot, "schema.edn"), "utf8");
  const schemaId = /:schema\/id\s+:([a-z0-9-]+)/.exec(schemaRaw)?.[1] ?? "";
  const schemaResource = /:schema\/resource\s+"([^"]+)"/.exec(schemaRaw)?.[1] ?? "";
  if (schemaId !== "hibiki-presentation" || schemaResource !== "lex/presentation.edn") {
    errors.push(`schema.edn unexpected id/resource: ${schemaId} / ${schemaResource}`);
  }

  const lexiconRaw = readFileSync(join(repoRoot, "lex/presentation.edn"), "utf8");
  const lexicon = parsePresentationLexiconEdn(lexiconRaw);
  if (!lexicon.allConstFalseVerified) {
    errors.push("lex/presentation.edn failed const-false charter verification");
  }
  if (lexicon.narratorConst !== NARRATOR_CONSTANT) {
    errors.push(
      `lex/presentation.edn narrator expected "${NARRATOR_CONSTANT}", got "${lexicon.narratorConst}"`,
    );
  }
  if (lexicon.narrationMaxLength !== EXCERPT_MAX) {
    errors.push(
      `lex/presentation.edn narrationScript maxLength expected ${EXCERPT_MAX}, got ${lexicon.narrationMaxLength}`,
    );
  }
  if (
    !AUDIENCE_MODES.every((m) => lexicon.audienceEnum.includes(m)) ||
    lexicon.audienceEnum.length !== AUDIENCE_MODES.length
  ) {
    errors.push(`lex/presentation.edn audience enum mismatch: [${lexicon.audienceEnum.join(", ")}]`);
  }
  if (
    !MUSIC_BEDS.every((m) => lexicon.musicBedEnum.includes(m)) ||
    lexicon.musicBedEnum.some((m) => (FORBIDDEN_MUSIC_BEDS as readonly string[]).includes(m))
  ) {
    errors.push(`lex/presentation.edn musicBed enum violation: [${lexicon.musicBedEnum.join(", ")}]`);
  }

  const plannerRaw = readFileSync(join(repoRoot, "src/hibiki/methods/present_plan.cljk"), "utf8");
  const plannerChecks = {
    excerptMax280: /\(def\s+EXCERPT-MAX\s+280\)/.test(plannerRaw),
    hasBuildPlan: /\(defn\s+build-plan\b/.test(plannerRaw),
    hasRenderR0Guard: /\(defn\s+render\b[\s\S]*?:r0-gated\s+true/.test(plannerRaw),
    hasConsentScene: /"scene"\s+"consent"[\s\S]*?"role"\s+"opt-out-and-source"/.test(plannerRaw),
    hasForbiddenSfxSet: /FORBIDDEN-SFX-PURPOSE\s+#\{:fear\s+:urgency\s+:hype\s+:startle\s+:dopamine\}/.test(
      plannerRaw,
    ),
  };
  for (const [k, ok] of Object.entries(plannerChecks)) {
    if (!ok) {
      errors.push(`src/hibiki/methods/present_plan.cljk failed structural check: ${k}`);
    }
  }

  const appPkg = JSON.parse(readFileSync(join(repoRoot, "app/package.json"), "utf8")) as {
    version?: string;
    itonami?: { id?: string; title?: string; storageKey?: string };
  };
  const app = {
    id: appPkg.itonami?.id ?? "",
    title: appPkg.itonami?.title ?? "",
    storageKey: appPkg.itonami?.storageKey ?? "",
    version: appPkg.version ?? "",
  };
  if (app.id !== APP_IDENTIFIER) {
    errors.push(`app/package.json itonami.id expected "${APP_IDENTIFIER}", got "${app.id}"`);
  }

  let sdkManifest = {
    ontologySha256: "",
    sdkTreeSha256: "",
    sdkSha256: "",
    fileCount: 0,
  };
  const manifestJsonPath = join(repoRoot, "osdk/sdk-manifest.json");
  if (existsSync(manifestJsonPath)) {
    const parsed = JSON.parse(readFileSync(manifestJsonPath, "utf8")) as Partial<
      typeof sdkManifest
    >;
    sdkManifest = {
      ontologySha256: String(parsed.ontologySha256 ?? ""),
      sdkTreeSha256: String(parsed.sdkTreeSha256 ?? ""),
      sdkSha256: String(parsed.sdkSha256 ?? ""),
      fileCount: Number(parsed.fileCount ?? 0),
    };
  } else {
    errors.push("osdk/sdk-manifest.json is missing");
  }

  return {
    repoRoot,
    manifest,
    schemaId,
    schemaResource,
    lexicon,
    plannerChecks,
    app,
    sdkManifest,
    errors,
  };
}

function validateDomainParameters(
  actionApiName: ActionApiName,
  parameters: Record<string, unknown>,
  mode: ExecutionMode,
  objects: Record<string, Record<string, StoredObject>>,
  artifacts: LoadedHibikiRepoArtifacts,
): string[] {
  const failures: string[] = [];

  if (artifacts.errors.length > 0) {
    failures.push(`REPO_ARTIFACT_ERRORS: ${artifacts.errors.join("; ")}`);
  }

  failures.push(...scanForCredentialLeaks(parameters, `actions.${actionApiName}.parameters`));

  if (parameters.egressPermitted !== false) {
    failures.push(
      `GREEN_CROSS_EGRESS_DENIED (${GREEN_CROSS_ADR}): egressPermitted must be false (fail-closed)`,
    );
  }

  const executionMode = String(parameters.executionMode ?? "");
  if (executionMode !== mode) {
    failures.push(
      `EXECUTION_MODE_MISMATCH: parameter executionMode="${executionMode}" must match request mode "${mode}"`,
    );
  }

  if (mode === "VALIDATE_ONLY" && parameters.dryRunVerified !== false) {
    failures.push("DRY_RUN_FLAG_INVALID: VALIDATE_ONLY must pass dryRunVerified=false");
  }
  if (mode === "VALIDATE_AND_EXECUTE" && parameters.dryRunVerified !== true) {
    failures.push(
      "DRY_RUN_FLAG_INVALID: VALIDATE_AND_EXECUTE must pass dryRunVerified=true after VALIDATE_ONLY",
    );
  }

  const status = String(parameters.status ?? "");
  if (!(OPERATION_STATUSES as readonly string[]).includes(status)) {
    failures.push(`INVALID_STATUS: "${status}" is not an allowed status`);
  }

  const verifiedAt = String(parameters.verifiedAt ?? "");
  if (!ISO_TS_RE.test(verifiedAt)) {
    failures.push(`INVALID_TIMESTAMP: verifiedAt "${verifiedAt}" must be ISO-8601 UTC`);
  }

  if (actionApiName === "evaluate-hibiki-charter-gates") {
    const gateCode = String(parameters.gateCode ?? "");
    const presentationId = String(parameters.presentationId ?? "");
    if (!(HIBIKI_CHARTER_GATES as readonly string[]).includes(gateCode)) {
      failures.push(`INVALID_GATE_CODE: "${gateCode}" must be one of H1..H8`);
    }
    if (!objects.PresentationPlan?.[presentationId]) {
      failures.push(`UNKNOWN_PRESENTATION_PLAN: "${presentationId}" does not exist`);
    }
    if (parameters.actorId !== HIBIKI_ACTOR_ID) {
      failures.push(`INVALID_ACTOR_ID: expected "${HIBIKI_ACTOR_ID}"`);
    }
    if (parameters.appIdentifier !== APP_IDENTIFIER) {
      failures.push(`INVALID_APP_IDENTIFIER: expected "${APP_IDENTIFIER}"`);
    }
    if (parameters.constFalseEnforced !== true) {
      failures.push("H1_H8_CONST_FALSE_REQUIRED: constFalseEnforced must be true");
    }
    if (parameters.consentCardEnforced !== true) {
      failures.push("H8_CONSENT_CARD_REQUIRED: consentCardEnforced must be true");
    }
    if (parameters.reviewedProvidersOnly !== true) {
      failures.push(
        `GREEN_CROSS_UNREVIEWED_PROVIDER (${GREEN_CROSS_ADR}): reviewedProvidersOnly must be true`,
      );
    }
    if (parameters.passed !== true) {
      failures.push(`CHARTER_GATE_FAILED (${gateCode}): gate evaluation did not pass`);
    }
    if (parameters.greenCrossAdr !== GREEN_CROSS_ADR) {
      failures.push(`GREEN_CROSS_ADR_MISMATCH: expected "${GREEN_CROSS_ADR}"`);
    }
    if (parameters.credentialCardsAdr !== CREDENTIAL_CARDS_ADR) {
      failures.push(`CREDENTIAL_CARDS_ADR_MISMATCH: expected "${CREDENTIAL_CARDS_ADR}"`);
    }
  } else if (actionApiName === "compile-presentation-plan") {
    const sourceProposalId = String(parameters.sourceProposalId ?? "");
    if (!objects.OssekaiProposal?.[sourceProposalId]) {
      failures.push(`UNKNOWN_SOURCE_PROPOSAL: "${sourceProposalId}" does not exist`);
    }
    for (const flag of CONST_FALSE_FIELDS) {
      if (parameters[flag] !== false) {
        failures.push(`CHARTER_REFUSAL_${flag.toUpperCase()}: ${flag} must be false (const-false)`);
      }
    }
    const narrator = String(parameters.narrator ?? "");
    if (narrator !== NARRATOR_CONSTANT) {
      failures.push(`H3_NARRATOR_VIOLATION: narrator must be "${NARRATOR_CONSTANT}"`);
    }
    const blobMime = String(parameters.blobMime ?? "");
    if (blobMime !== BLOB_MIME_CONSTANT) {
      failures.push(`H5_BLOB_MIME_VIOLATION: blobMime must be "${BLOB_MIME_CONSTANT}"`);
    }
    const audience = String(parameters.audience ?? "");
    if (!(AUDIENCE_MODES as readonly string[]).includes(audience)) {
      failures.push(`H7_AUDIENCE_VIOLATION: audience "${audience}" must be aggregate|targeted`);
    }
    const musicBed = String(parameters.musicBed ?? "");
    if (!(MUSIC_BEDS as readonly string[]).includes(musicBed)) {
      failures.push(
        `H8_MUSIC_BED_VIOLATION: musicBed "${musicBed}" must be calm|neutral|hopeful-sober`,
      );
    }
    const headline = String(parameters.headline ?? "");
    const script = String(parameters.narrationScript ?? "");
    if (headline.trim().length === 0 || headline.length > EXCERPT_MAX) {
      failures.push(`H2_HEADLINE_BOUND: headline must be 1..${EXCERPT_MAX} chars`);
    }
    if (script.trim().length === 0 || script.length > EXCERPT_MAX) {
      failures.push(`H2_NARRATION_BOUND: narrationScript must be 1..${EXCERPT_MAX} chars`);
    }
    const sceneCount = Number(parameters.sceneCount ?? 0);
    if (!Number.isInteger(sceneCount) || sceneCount < 5) {
      failures.push("H8_STORYBOARD_INCOMPLETE: sceneCount must be >= 5 (including final consent card)");
    }
    if (parameters.consentScenePresent !== true) {
      failures.push(
        "H8_MISSING_CONSENT_CARD: final storyboard scene must be the consent/opt-out card",
      );
    }
    if (parameters.r0RenderGated !== true) {
      failures.push("H5_R0_RENDER_GUARD: live render/TTS must remain R0-gated");
    }
  } else if (actionApiName === "approve-consent-card") {
    const presentationId = String(parameters.presentationId ?? "");
    if (!objects.PresentationPlan?.[presentationId]) {
      failures.push(`UNKNOWN_PRESENTATION_PLAN: "${presentationId}" does not exist`);
    }
    if (parameters.sceneName !== "consent") {
      failures.push('H8_CONSENT_SCENE_NAME: consent card sceneName must be "consent"');
    }
    if (parameters.isConsentCard !== true) {
      failures.push("H8_CONSENT_CARD_FLAG: isConsentCard must be true");
    }
    if (parameters.isFinalScene !== true) {
      failures.push("H8_CONSENT_FINAL_SCENE: consent card must be the final storyboard scene");
    }
    if (parameters.optOutLinkPresent !== true) {
      failures.push("H8_OPT_OUT_REQUIRED: optOutLinkPresent must be true");
    }
    const sceneOrder = Number(parameters.sceneOrder ?? 0);
    if (!Number.isInteger(sceneOrder) || sceneOrder < 5) {
      failures.push("H8_CONSENT_SCENE_ORDER: consent card sceneOrder must be >= 5");
    }
    const text = String(parameters.text ?? "").trim();
    if (text.length === 0) {
      failures.push("H8_CONSENT_TEXT_EMPTY: consent card text cannot be empty");
    }
  } else if (actionApiName === "record-hibiki-gate-receipt") {
    const gateId = String(parameters.gateId ?? "");
    const presentationId = String(parameters.presentationId ?? "");
    const proposalId = String(parameters.proposalId ?? "");
    if (!objects.HibikiCharterGate?.[gateId]) {
      failures.push(`UNKNOWN_CHARTER_GATE: "${gateId}" does not exist`);
    }
    if (!objects.PresentationPlan?.[presentationId]) {
      failures.push(`UNKNOWN_PRESENTATION_PLAN: "${presentationId}" does not exist`);
    }
    if (!objects.OssekaiProposal?.[proposalId]) {
      failures.push(`UNKNOWN_PROPOSAL: "${proposalId}" does not exist`);
    }
    const plane = String(parameters.executionPlane ?? "");
    if (!(EXECUTION_PLANES as readonly string[]).includes(plane)) {
      failures.push(`INVALID_EXECUTION_PLANE: "${plane}"`);
    }
    const consentDecision = String(parameters.consentDecision ?? "");
    if (!(CONSENT_DECISIONS as readonly string[]).includes(consentDecision)) {
      failures.push(`INVALID_CONSENT_DECISION: "${consentDecision}"`);
    }
    if (parameters.consentCardVerified !== true) {
      failures.push("H8_CONSENT_UNVERIFIED: consentCardVerified must be true");
    }
    if (parameters.allEightGatesPassed !== true) {
      failures.push("H1_H8_INCOMPLETE: allEightGatesPassed must be true");
    }
    if (parameters.r0RenderBlocked !== true) {
      failures.push("H5_R0_RENDER_NOT_BLOCKED: r0RenderBlocked must be true at R0");
    }
    if (parameters.reviewedProvidersOnly !== true) {
      failures.push(
        `GREEN_CROSS_UNREVIEWED_PROVIDER (${GREEN_CROSS_ADR}): reviewedProvidersOnly must be true`,
      );
    }
    for (const hashField of ["lexiconSha256", "sdkTreeSha256", "sdkSha256"] as const) {
      const value = String(parameters[hashField] ?? "");
      if (!SHA256_HEX_RE.test(value)) {
        failures.push(`INVALID_SHA256_${hashField}: "${value}"`);
      }
    }
  }

  return failures;
}

function seedObjects(artifacts: LoadedHibikiRepoArtifacts): Record<string, Record<string, StoredObject>> {
  const verifiedAt = "2026-12-12T00:00:00.000Z";
  const plan = buildHibikiPlan(CANONICAL_EXAMPLE_PROPOSAL);

  const objects: Record<string, Record<string, StoredObject>> = {
    OssekaiProposal: {},
    PresentationPlan: {},
    StoryboardScene: {},
    NarrationScript: {},
    SfxCue: {},
    HibikiCharterGate: {},
    HibikiGateReceipt: {},
  };

  const proposalDigest = sha256Hex(`seed:proposal:${CANONICAL_EXAMPLE_PROPOSAL.proposalId}`);
  objects.OssekaiProposal[CANONICAL_EXAMPLE_PROPOSAL.proposalId] = {
    __apiName: "OssekaiProposal",
    __primaryKey: CANONICAL_EXAMPLE_PROPOSAL.proposalId,
    __title: CANONICAL_EXAMPLE_PROPOSAL.finding,
    proposalId: CANONICAL_EXAMPLE_PROPOSAL.proposalId,
    finding: CANONICAL_EXAMPLE_PROPOSAL.finding,
    why: CANONICAL_EXAMPLE_PROPOSAL.why ?? "",
    action: CANONICAL_EXAMPLE_PROPOSAL.action,
    severity: CANONICAL_EXAMPLE_PROPOSAL.severity ?? "structural",
    aggregateDefault: CANONICAL_EXAMPLE_PROPOSAL.aggregate ?? true,
    linkUrl: CANONICAL_EXAMPLE_PROPOSAL.linkUrl ?? "",
    lang: CANONICAL_EXAMPLE_PROPOSAL.lang ?? "ja",
    verdict: false,
    egressPermitted: false,
    dryRunVerified: true,
    executionMode: "VALIDATE_AND_EXECUTE",
    validationDigest: proposalDigest,
    status: "verified",
    verifiedAt,
  };

  const planDigest = sha256Hex(`seed:plan:${plan.presentationId}`);
  objects.PresentationPlan[plan.presentationId] = {
    __apiName: "PresentationPlan",
    __primaryKey: plan.presentationId,
    __title: plan.headline,
    presentationId: plan.presentationId,
    sourceProposalId: plan.sourceProposalId,
    audience: plan.audience,
    headline: plan.headline,
    narrationScript: plan.narrationScript,
    musicBed: plan.musicBed,
    narrator: plan.narrator,
    blobMime: plan.blobMime,
    linkUrl: plan.linkUrl,
    lang: plan.lang,
    sceneCount: plan.storyboard.length,
    consentScenePresent: true,
    r0RenderGated: true,
    ...plan.gates,
    egressPermitted: false,
    dryRunVerified: true,
    executionMode: "VALIDATE_AND_EXECUTE",
    validationDigest: planDigest,
    status: "compiled",
    verifiedAt,
  };

  for (const scene of plan.storyboard) {
    const sceneId = `${plan.presentationId}-scene-${scene.sceneOrder}-${scene.sceneName}`;
    objects.StoryboardScene[sceneId] = {
      __apiName: "StoryboardScene",
      __primaryKey: sceneId,
      __title: scene.sceneName,
      sceneId,
      presentationId: plan.presentationId,
      sceneOrder: scene.sceneOrder,
      sceneName: scene.sceneName,
      role: scene.role,
      text: scene.text,
      isConsentCard: scene.isConsentCard,
      isFinalScene: scene.isFinalScene,
      optOutLinkPresent: scene.isConsentCard,
      egressPermitted: false,
      dryRunVerified: true,
      executionMode: "VALIDATE_AND_EXECUTE",
      validationDigest: sha256Hex(`seed:scene:${sceneId}`),
      status: scene.isConsentCard ? "approved" : "verified",
      verifiedAt,
    };
  }

  const scriptId = `${plan.presentationId}-script-${plan.lang}`;
  objects.NarrationScript[scriptId] = {
    __apiName: "NarrationScript",
    __primaryKey: scriptId,
    __title: plan.lang,
    scriptId,
    presentationId: plan.presentationId,
    lang: plan.lang,
    scriptText: plan.narrationScript,
    charCount: plan.narrationScript.length,
    maxChars: EXCERPT_MAX,
    narrator: plan.narrator,
    boundedToExcerptAndAction: plan.narrationScript.length <= EXCERPT_MAX,
    fullProposalNarration: false,
    voiceClone: false,
    egressPermitted: false,
    dryRunVerified: true,
    executionMode: "VALIDATE_AND_EXECUTE",
    validationDigest: sha256Hex(`seed:script:${scriptId}`),
    status: "verified",
    verifiedAt,
  };

  for (let i = 0; i < plan.sfxCues.length; i += 1) {
    const cue = plan.sfxCues[i];
    const cueId = `${plan.presentationId}-sfx-${i + 1}-${cue.purpose}`;
    objects.SfxCue[cueId] = {
      __apiName: "SfxCue",
      __primaryKey: cueId,
      __title: cue.purpose,
      cueId,
      presentationId: plan.presentationId,
      purpose: cue.purpose,
      loudnessLufs: cue.loudnessLufs,
      atScene: cue.atScene,
      allowlistedPurpose: true,
      manipulativeAudio: false,
      egressPermitted: false,
      dryRunVerified: true,
      executionMode: "VALIDATE_AND_EXECUTE",
      validationDigest: sha256Hex(`seed:sfx:${cueId}`),
      status: "verified",
      verifiedAt,
    };
  }

  for (const gateCode of HIBIKI_CHARTER_GATES) {
    const gateId = `${plan.presentationId}-gate-${gateCode}`;
    objects.HibikiCharterGate[gateId] = {
      __apiName: "HibikiCharterGate",
      __primaryKey: gateId,
      __title: gateCode,
      gateId,
      presentationId: plan.presentationId,
      actorId: artifacts.manifest.actorId || HIBIKI_ACTOR_ID,
      actorGlyph: artifacts.manifest.actorGlyph || HIBIKI_ACTOR_GLYPH,
      adrId: artifacts.manifest.primaryAdr || HIBIKI_ACTOR_ADR,
      gateCode,
      ruleSummary: HIBIKI_GATE_RULES[gateCode],
      constFalseEnforced: artifacts.lexicon.allConstFalseVerified,
      consentCardEnforced: artifacts.plannerChecks.hasConsentScene,
      reviewedProvidersOnly: true,
      passed: artifacts.errors.length === 0,
      greenCrossAdr: GREEN_CROSS_ADR,
      credentialCardsAdr: CREDENTIAL_CARDS_ADR,
      appIdentifier: artifacts.app.id || APP_IDENTIFIER,
      egressPermitted: false,
      dryRunVerified: true,
      executionMode: "VALIDATE_AND_EXECUTE",
      validationDigest: sha256Hex(`seed:gate:${gateId}`),
      status: "evaluated",
      verifiedAt,
    };
  }

  const receiptId = `${plan.presentationId}-receipt-seed`;
  const h8GateId = `${plan.presentationId}-gate-H8`;
  objects.HibikiGateReceipt[receiptId] = {
    __apiName: "HibikiGateReceipt",
    __primaryKey: receiptId,
    __title: h8GateId,
    receiptId,
    gateId: h8GateId,
    presentationId: plan.presentationId,
    proposalId: plan.sourceProposalId,
    executionPlane: "local-node24",
    consentDecision: "opt-in",
    consentCardVerified: true,
    allEightGatesPassed: artifacts.errors.length === 0,
    r0RenderBlocked: true,
    reviewedProvidersOnly: true,
    lexiconSha256: artifacts.lexicon.sha256,
    sdkTreeSha256: artifacts.sdkManifest.sdkTreeSha256 || sha256Hex("pending-sdk-tree"),
    sdkSha256: artifacts.sdkManifest.sdkSha256 || sha256Hex("pending-sdk-all"),
    egressPermitted: false,
    dryRunVerified: true,
    executionMode: "VALIDATE_AND_EXECUTE",
    validationDigest: sha256Hex(`seed:receipt:${receiptId}`),
    status: "recorded",
    verifiedAt,
  };

  return objects;
}

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });
}

export function createHibikiOsdkRuntime(options?: HibikiRuntimeOptions): HibikiOsdkRuntime {
  const endpointUrl = options?.endpointUrl ?? "http://127.0.0.1:18495";
  assertSafeEndpoint(endpointUrl);

  const repoRoot = options?.repoRoot ?? defaultRepoRoot;
  const repoArtifacts = loadHibikiRepoArtifacts(repoRoot);
  const metadataPath = options?.metadataPath ?? DEFAULT_METADATA_PATH;
  const metadata = JSON.parse(readFileSync(metadataPath, "utf8")) as OntologyMetadataFile;

  const actionMetaByApiName = new Map<string, { apiName: string }>();
  for (const [key, actMeta] of Object.entries(metadata.actionTypes)) {
    actionMetaByApiName.set(key, actMeta);
    actionMetaByApiName.set(actMeta.apiName, actMeta);
    const camel = actMeta.apiName.replace(/-([a-z])/g, (_, ch: string) => ch.toUpperCase());
    actionMetaByApiName.set(camel, actMeta);
  }

  let objects = seedObjects(repoArtifacts);
  if (options?.storePath && existsSync(options.storePath)) {
    const saved = JSON.parse(readFileSync(options.storePath, "utf8")) as {
      objects?: Record<string, Record<string, StoredObject>>;
    };
    if (saved.objects) {
      objects = saved.objects;
    }
  }

  const persist = () => {
    if (!options?.storePath) return;
    mkdirSync(dirname(options.storePath), { recursive: true });
    const tmpPath = `${options.storePath}.tmp`;
    writeFileSync(tmpPath, `${JSON.stringify({ objects }, null, 2)}\n`, "utf8");
    renameSync(tmpPath, options.storePath);
  };

  const validationTickets = new Map<
    string,
    { actionApiName: ActionApiName; validatedAt: string }
  >();
  const requests: Array<{ method: string; path: string; body?: unknown }> = [];

  const fetchImpl: typeof fetch = async (input, init) => {
    const reqUrl = typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
    assertSafeEndpoint(reqUrl);
    const parsed = new URL(reqUrl);
    const pathname = parsed.pathname;
    const method = (input instanceof Request ? input.method : init?.method ?? "GET").toUpperCase();

    let rawBody = "";
    if (input instanceof Request) {
      rawBody = await input.clone().text();
    } else if (typeof init?.body === "string") {
      rawBody = init.body;
    }
    const parsedBody = rawBody ? (JSON.parse(rawBody) as Record<string, unknown>) : undefined;
    requests.push({ method, path: pathname + parsed.search, body: parsedBody });

    if (method === "GET" && pathname === "/api/v2/ontologies") {
      return jsonResponse({ data: [metadata.ontology] });
    }

    const objMetaMatch = pathname.match(
      /^\/api\/v2\/ontologies\/[^/]+\/objectTypes\/([^/]+)\/fullMetadata$/,
    );
    if (method === "GET" && objMetaMatch) {
      const typeName = decodeURIComponent(objMetaMatch[1]);
      const objMeta = metadata.objectTypes[typeName];
      if (!objMeta) {
        return jsonResponse({ errorCode: "NOT_FOUND", errorName: "ObjectTypeNotFound" }, 404);
      }
      return jsonResponse(objMeta);
    }

    const actMetaMatch = pathname.match(/^\/api\/v2\/ontologies\/[^/]+\/actionTypes\/([^/]+)$/);
    if (method === "GET" && actMetaMatch) {
      const apiName = decodeURIComponent(actMetaMatch[1]);
      const actMeta = actionMetaByApiName.get(apiName);
      if (!actMeta) {
        return jsonResponse({ errorCode: "NOT_FOUND", errorName: "ActionTypeNotFound" }, 404);
      }
      return jsonResponse(actMeta);
    }

    const getObjMatch = pathname.match(/^\/api\/v2\/ontologies\/[^/]+\/objects\/([^/]+)\/([^/]+)$/);
    if (method === "GET" && getObjMatch) {
      const typeName = decodeURIComponent(getObjMatch[1]);
      const pk = decodeURIComponent(getObjMatch[2]);
      const record = objects[typeName]?.[pk];
      if (!record) {
        return jsonResponse({ errorCode: "NOT_FOUND", errorName: "ObjectNotFound" }, 404);
      }
      return jsonResponse(record);
    }

    if (method === "POST" && pathname.endsWith("/objectSets/loadObjects")) {
      const objectSet = parsedBody?.objectSet as Record<string, unknown> | undefined;
      const pageSize = typeof parsedBody?.pageSize === "number" ? parsedBody.pageSize : 300;
      let rows: StoredObject[] = [];

      if (objectSet?.type === "base" && typeof objectSet.objectType === "string") {
        rows = Object.values(objects[objectSet.objectType] ?? {});
      } else if (objectSet?.type === "filter") {
        const inner = objectSet.objectSet as Record<string, unknown> | undefined;
        const where = objectSet.where as
          | { type?: string; field?: string; value?: unknown }
          | undefined;
        if (inner?.type === "base" && typeof inner.objectType === "string") {
          rows = Object.values(objects[inner.objectType] ?? {});
          if (where?.type === "eq" && typeof where.field === "string") {
            rows = rows.filter((row) => row[where.field!] === where.value);
          }
        }
      } else if (objectSet?.type === "searchAround" && typeof objectSet.link === "string") {
        const link = objectSet.link;
        const inner = objectSet.objectSet as Record<string, unknown> | undefined;
        const filterIds = new Set<string>();
        if (inner?.type === "filter") {
          const where = inner.where as { type?: string; value?: unknown } | undefined;
          if (where?.type === "eq" && typeof where.value === "string") {
            filterIds.add(where.value);
          }
        }
        if (link === "presentationPlans") {
          rows = Object.values(objects.PresentationPlan ?? {}).filter(
            (row) => filterIds.size === 0 || filterIds.has(String(row.sourceProposalId ?? "")),
          );
        } else if (link === "storyboardScenes") {
          rows = Object.values(objects.StoryboardScene ?? {}).filter(
            (row) => filterIds.size === 0 || filterIds.has(String(row.presentationId ?? "")),
          );
        } else if (link === "narrationScripts") {
          rows = Object.values(objects.NarrationScript ?? {}).filter(
            (row) => filterIds.size === 0 || filterIds.has(String(row.presentationId ?? "")),
          );
        } else if (link === "sfxCues") {
          rows = Object.values(objects.SfxCue ?? {}).filter(
            (row) => filterIds.size === 0 || filterIds.has(String(row.presentationId ?? "")),
          );
        } else if (link === "charterGates") {
          rows = Object.values(objects.HibikiCharterGate ?? {}).filter(
            (row) => filterIds.size === 0 || filterIds.has(String(row.presentationId ?? "")),
          );
        } else if (link === "gateReceipts") {
          rows = Object.values(objects.HibikiGateReceipt ?? {}).filter(
            (row) => filterIds.size === 0 || filterIds.has(String(row.gateId ?? "")),
          );
        }
      }

      const slice = rows.slice(0, pageSize);
      return jsonResponse({
        data: slice,
        totalCount: String(rows.length),
      });
    }

    const applyMatch = pathname.match(/^\/api\/v2\/ontologies\/[^/]+\/actions\/([^/]+)\/apply$/);
    if (method === "POST" && applyMatch) {
      const rawActionName = decodeURIComponent(applyMatch[1]);
      const resolvedApiName =
        rawActionName in ACTION_BINDINGS
          ? (rawActionName as ActionApiName)
          : (Object.keys(ACTION_BINDINGS) as ActionApiName[]).find(
              (kebab) =>
                kebab.replace(/-([a-z])/g, (_, ch: string) => ch.toUpperCase()) === rawActionName,
            );
      const binding: ActionBinding | undefined = resolvedApiName
        ? ACTION_BINDINGS[resolvedApiName]
        : undefined;
      if (!binding || !resolvedApiName) {
        return jsonResponse({ errorCode: "NOT_FOUND", errorName: "ActionTypeNotFound" }, 404);
      }

      const parameters = (parsedBody?.parameters ?? {}) as Record<string, unknown>;
      const reqOptions = (parsedBody?.options ?? {}) as { mode?: string; returnEdits?: string };
      const mode: ExecutionMode =
        reqOptions.mode === "VALIDATE_ONLY" ? "VALIDATE_ONLY" : "VALIDATE_AND_EXECUTE";

      const failures = validateDomainParameters(
        resolvedApiName,
        parameters,
        mode,
        objects,
        repoArtifacts,
      );
      const computedDigest = computeActionDigest(resolvedApiName, parameters);
      const providedDigest = String(parameters.validationDigest ?? "");
      if (providedDigest !== computedDigest) {
        failures.push(
          `VALIDATION_DIGEST_MISMATCH: expected "${computedDigest}", got "${providedDigest}"`,
        );
      }

      if (mode === "VALIDATE_AND_EXECUTE") {
        const ticket = validationTickets.get(computedDigest);
        if (!ticket || ticket.actionApiName !== resolvedApiName) {
          failures.push(
            "MISSING_VALIDATE_ONLY_TICKET: run VALIDATE_ONLY before VALIDATE_AND_EXECUTE",
          );
        }
      }

      const validation: FoundryValidationResult = {
        result: failures.length === 0 ? "VALID" : "INVALID",
        submissionCriteria:
          failures.length === 0
            ? [{ result: "VALID" }]
            : failures.map((msg) => ({ result: "INVALID", configuredFailureMessage: msg })),
        parameters: {},
      };

      if (mode === "VALIDATE_ONLY") {
        if (validation.result === "VALID") {
          validationTickets.set(computedDigest, {
            actionApiName: resolvedApiName,
            validatedAt: new Date().toISOString(),
          });
        }
        return jsonResponse({ validation });
      }

      if (validation.result === "INVALID") {
        return jsonResponse({ validation });
      }

      const objMeta = metadata.objectTypes[binding.objectType]?.objectType;
      const pk = String(parameters[binding.primaryKey] ?? "");
      const titleProp = objMeta?.titleProperty ?? binding.primaryKey;
      const stored: StoredObject = {
        ...parameters,
        __apiName: binding.objectType,
        __primaryKey: pk,
        __title: String(parameters[titleProp] ?? pk),
      };
      objects[binding.objectType][pk] = stored;
      persist();

      return jsonResponse({
        validation,
        edits: {
          type: "edits",
          edits: [{ type: "addObject", primaryKey: pk, objectType: binding.objectType }],
          addedObjectCount: 1,
          modifiedObjectsCount: 0,
          deletedObjectsCount: 0,
          addedLinksCount: 0,
          deletedLinksCount: 0,
        },
      });
    }

    return jsonResponse(
      { errorCode: "NOT_FOUND", errorName: "EndpointNotImplemented", path: pathname },
      404,
    );
  };

  const token = options?.token ?? "hibiki-local-in-process-osdk-session";
  const client = createClient(endpointUrl, ONTOLOGY_RID, async () => token, undefined, fetchImpl);

  return {
    client,
    ontologyRid: ONTOLOGY_RID,
    endpointUrl,
    repoArtifacts,
    requests,
    getSnapshot: () => ({ objects: structuredClone(objects) }),
    hasValidationTicket: (digest: string) => validationTickets.has(digest),
  };
}

export {
  $Actions,
  $Interfaces,
  $Objects,
  GREEN_CROSS_POLICY,
  approveConsentCard,
  compilePresentationPlan,
  evaluateHibikiCharterGates,
  recordHibikiGateReceipt,
};
