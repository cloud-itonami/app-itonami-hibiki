export const ONTOLOGY_RID = "ri.ontology.itonami.ontology.app-itonami-hibiki";
export const ONTOLOGY_API_NAME = "app-itonami-hibiki";
export const ONTOLOGY_DISPLAY_NAME = "Itonami Hibiki Ontology";

export const APP_IDENTIFIER = "network.itonami.hibiki";
export const HIBIKI_ACTOR_ID = "hibiki";
export const HIBIKI_ACTOR_DID = "did:web:itonami.cloud:actor:hibiki";
export const HIBIKI_ACTOR_GLYPH = "響";
export const HIBIKI_ACTOR_ADR = "2606241600";
export const GREEN_CROSS_ADR = "ADR-2608130100";
export const CREDENTIAL_CARDS_ADR = "ADR-0093";

export const RESERVED_YATAVERSE_PORT = 8788;
export const EXCERPT_MAX = 280;
export const NARRATOR_CONSTANT = "synthetic-neutral";
export const BLOB_MIME_CONSTANT = "video/mp4";

export const HIBIKI_CHARTER_GATES = [
  "H1",
  "H2",
  "H3",
  "H4",
  "H5",
  "H6",
  "H7",
  "H8",
] as const;
export type HibikiCharterGateCode = (typeof HIBIKI_CHARTER_GATES)[number];

export const HIBIKI_GATE_RULES: Record<HibikiCharterGateCode, string> = {
  H1: "Propose, never act or adjudicate; render and publish are carried by ossekai.",
  H2: "Narration is bounded to the proposal excerpt (<=280 chars) and proposed action.",
  H3: "Neutral synthetic narration; real-person likeness and voice cloning are unrepresentable.",
  H4: "No engagement optimization, fake urgency, or manipulative audio.",
  H5: "Rendering and TTS are Murakumo-only and R0-gated.",
  H6: "Publishing is member-signed through ossekai; no server-held key.",
  H7: "Aggregate audience is the default; targeted delivery is consent-bound.",
  H8: "Sober, non-eschatological presentation with allowlisted audio purposes and final consent card.",
};

export const AUDIENCE_MODES = ["aggregate", "targeted"] as const;
export type AudienceMode = (typeof AUDIENCE_MODES)[number];

export const MUSIC_BEDS = ["calm", "neutral", "hopeful-sober"] as const;
export type MusicBed = (typeof MUSIC_BEDS)[number];

export const FORBIDDEN_MUSIC_BEDS = ["ominous", "euphoric", "tense"] as const;

export const ALLOWED_SFX_PURPOSES = [
  "scene-transition",
  "emphasis",
  "ambient-bed",
] as const;
export type AllowedSfxPurpose = (typeof ALLOWED_SFX_PURPOSES)[number];

export const FORBIDDEN_SFX_PURPOSES = [
  "fear",
  "urgency",
  "hype",
  "startle",
  "dopamine",
] as const;

export const STORYBOARD_SCENE_NAMES = [
  "context",
  "finding",
  "stakes",
  "proposed",
  "consent",
] as const;
export type StoryboardSceneName = (typeof STORYBOARD_SCENE_NAMES)[number];

export const PROPOSAL_SEVERITIES = ["info", "warn", "critical", "structural"] as const;
export type ProposalSeverity = (typeof PROPOSAL_SEVERITIES)[number];

export const CONSENT_DECISIONS = ["opt-in", "opt-out", "deferred"] as const;
export type ConsentDecision = (typeof CONSENT_DECISIONS)[number];

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const OPERATION_STATUSES = [
  "verified",
  "evaluated",
  "compiled",
  "approved",
  "recorded",
  "blocked",
] as const;
export type OperationStatus = (typeof OPERATION_STATUSES)[number];

export const EXECUTION_PLANES = ["local-node24", "awai-vm-linux", "github-ci"] as const;
export type ExecutionPlane = (typeof EXECUTION_PLANES)[number];

export const GREEN_CROSS_POLICY = {
  adr: GREEN_CROSS_ADR,
  credentialCardsAdr: CREDENTIAL_CARDS_ADR,
  failClosed: true,
  defaultEgressPermitted: false,
  reviewedProvidersOnly: true,
  zeroUnreviewedFallback: true,
  reservedPort: RESERVED_YATAVERSE_PORT,
} as const;
