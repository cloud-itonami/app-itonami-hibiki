import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";
import {
  AUDIENCE_MODES,
  CONSENT_DECISIONS,
  EXECUTION_MODES,
  EXECUTION_PLANES,
  HIBIKI_CHARTER_GATES,
  MUSIC_BEDS,
  OPERATION_STATUSES,
  STORYBOARD_SCENE_NAMES,
} from "./constants.mts";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const requiredStr = () => ({ customParameterType: "string" as const, required: true });
const requiredInt = () => ({ customParameterType: "integer" as const, required: true });
const requiredBool = () => ({ customParameterType: "boolean" as const, required: true });
const requiredTs = () => ({ customParameterType: "timestamp" as const, required: true });
const requiredChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description:
    "Canonical SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});

export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description:
    "Palantir OSDK governed execution mode (VALIDATE_ONLY or VALIDATE_AND_EXECUTE).",
});

export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description:
    "Green-Cross ADR-2608130100 egress flag; defaults to false (fail-closed).",
});

export const sptStatus = defineSharedPropertyType({
  apiName: "status",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance status.",
});

export const hibikiGovernedArtifact = defineInterface({
  apiName: "HibikiGovernedArtifact",
  displayName: "Hibiki Governed Artifact",
  description:
    "Common interface for cloud-itonami/app-itonami-hibiki (Hibiki 響) objects governed under charter gates H1-H8 (ADR-2606241600), Green-Cross (ADR-2608130100), and Credential Cards (ADR-0093).",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    status: sptStatus,
  },
});

const interfaceMapping = [
  {
    implements: hibikiGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "status", mapsTo: "status" },
    ],
  },
];

// 1/7: OssekaiProposal
export const ossekaiProposal = defineObject({
  apiName: "OssekaiProposal",
  displayName: "Ossekai Proposal",
  pluralDisplayName: "Ossekai Proposals",
  description:
    "Upstream ossekai 御節介 proposal carried into Hibiki R0 offline presentation planning (never a truth verdict or first-person claim).",
  primaryKeyPropertyApiName: "proposalId",
  titlePropertyApiName: "finding",
  implementsInterfaces: interfaceMapping,
  properties: {
    proposalId: str(),
    finding: str(),
    why: str(),
    action: str(),
    severity: str(),
    aggregateDefault: bool(),
    linkUrl: str(),
    lang: str(),
    verdict: bool(),
    egressPermitted: bool(),
    dryRunVerified: bool(),
    executionMode: str(),
    validationDigest: str(),
    status: str(),
    verifiedAt: ts(),
  },
});

// 2/7: PresentationPlan
export const presentationPlan = defineObject({
  apiName: "PresentationPlan",
  displayName: "Presentation Plan",
  pluralDisplayName: "Presentation Plans",
  description:
    "Deterministic, charter-bounded R0 offline presentation plan derived from an OssekaiProposal (clarity + resonance, never compliance engineering).",
  primaryKeyPropertyApiName: "presentationId",
  titlePropertyApiName: "headline",
  implementsInterfaces: interfaceMapping,
  properties: {
    presentationId: str(),
    sourceProposalId: str(),
    audience: str(),
    headline: str(),
    narrationScript: str(),
    musicBed: str(),
    narrator: str(),
    blobMime: str(),
    linkUrl: str(),
    lang: str(),
    sceneCount: int(),
    consentScenePresent: bool(),
    r0RenderGated: bool(),
    verdict: bool(),
    fullProposalNarration: bool(),
    depictsPerson: bool(),
    voiceClone: bool(),
    engagementOptimized: bool(),
    fakeUrgency: bool(),
    manipulativeAudio: bool(),
    externalGpuRender: bool(),
    serverHeldKey: bool(),
    egressPermitted: bool(),
    dryRunVerified: bool(),
    executionMode: str(),
    validationDigest: str(),
    status: str(),
    verifiedAt: ts(),
  },
});

// 3/7: StoryboardScene
export const storyboardScene = defineObject({
  apiName: "StoryboardScene",
  displayName: "Storyboard Scene",
  pluralDisplayName: "Storyboard Scenes",
  description:
    "Deterministic storyboard scene (context -> finding -> stakes -> proposed -> consent); the final scene is always the consent/opt-out card.",
  primaryKeyPropertyApiName: "sceneId",
  titlePropertyApiName: "sceneName",
  implementsInterfaces: interfaceMapping,
  properties: {
    sceneId: str(),
    presentationId: str(),
    sceneOrder: int(),
    sceneName: str(),
    role: str(),
    text: str(),
    isConsentCard: bool(),
    isFinalScene: bool(),
    optOutLinkPresent: bool(),
    egressPermitted: bool(),
    dryRunVerified: bool(),
    executionMode: str(),
    validationDigest: str(),
    status: str(),
    verifiedAt: ts(),
  },
});

// 4/7: NarrationScript
export const narrationScript = defineObject({
  apiName: "NarrationScript",
  displayName: "Narration Script",
  pluralDisplayName: "Narration Scripts",
  description:
    "Spoken narration bounded to the proposal's <=280-char finding excerpt + proposed action with a neutral synthetic narrator (H2/H3).",
  primaryKeyPropertyApiName: "scriptId",
  titlePropertyApiName: "lang",
  implementsInterfaces: interfaceMapping,
  properties: {
    scriptId: str(),
    presentationId: str(),
    lang: str(),
    scriptText: str(),
    charCount: int(),
    maxChars: int(),
    narrator: str(),
    boundedToExcerptAndAction: bool(),
    fullProposalNarration: bool(),
    voiceClone: bool(),
    egressPermitted: bool(),
    dryRunVerified: bool(),
    executionMode: str(),
    validationDigest: str(),
    status: str(),
    verifiedAt: ts(),
  },
});

// 5/7: SfxCue
export const sfxCue = defineObject({
  apiName: "SfxCue",
  displayName: "SFX Cue",
  pluralDisplayName: "SFX Cues",
  description:
    "Loudness-normalized audio cue restricted to allowlisted purposes (scene-transition, emphasis, ambient-bed); manipulative audio is unrepresentable (H4/H8).",
  primaryKeyPropertyApiName: "cueId",
  titlePropertyApiName: "purpose",
  implementsInterfaces: interfaceMapping,
  properties: {
    cueId: str(),
    presentationId: str(),
    purpose: str(),
    loudnessLufs: int(),
    atScene: str(),
    allowlistedPurpose: bool(),
    manipulativeAudio: bool(),
    egressPermitted: bool(),
    dryRunVerified: bool(),
    executionMode: str(),
    validationDigest: str(),
    status: str(),
    verifiedAt: ts(),
  },
});

// 6/7: HibikiCharterGate
export const hibikiCharterGate = defineObject({
  apiName: "HibikiCharterGate",
  displayName: "Hibiki Charter Gate",
  pluralDisplayName: "Hibiki Charter Gates",
  description:
    "Structural charter gate evaluation (H1-H8 from ADR-2606241600) pinned jointly by lex/presentation.edn and runtime validation under Green-Cross (ADR-2608130100) and Credential Cards (ADR-0093).",
  primaryKeyPropertyApiName: "gateId",
  titlePropertyApiName: "gateCode",
  implementsInterfaces: interfaceMapping,
  properties: {
    gateId: str(),
    presentationId: str(),
    actorId: str(),
    actorGlyph: str(),
    adrId: str(),
    gateCode: str(),
    ruleSummary: str(),
    constFalseEnforced: bool(),
    consentCardEnforced: bool(),
    reviewedProvidersOnly: bool(),
    passed: bool(),
    greenCrossAdr: str(),
    credentialCardsAdr: str(),
    appIdentifier: str(),
    egressPermitted: bool(),
    dryRunVerified: bool(),
    executionMode: str(),
    validationDigest: str(),
    status: str(),
    verifiedAt: ts(),
  },
});

// 7/7: HibikiGateReceipt
export const hibikiGateReceipt = defineObject({
  apiName: "HibikiGateReceipt",
  displayName: "Hibiki Gate Receipt",
  pluralDisplayName: "Hibiki Gate Receipts",
  description:
    "Auditable receipt recording H1-H8 charter compliance, consent-card verification, R0 render blocking, Green-Cross fail-closed posture, and deterministic SHA-256 hashes.",
  primaryKeyPropertyApiName: "receiptId",
  titlePropertyApiName: "gateId",
  implementsInterfaces: interfaceMapping,
  properties: {
    receiptId: str(),
    gateId: str(),
    presentationId: str(),
    proposalId: str(),
    executionPlane: str(),
    consentDecision: str(),
    consentCardVerified: bool(),
    allEightGatesPassed: bool(),
    r0RenderBlocked: bool(),
    reviewedProvidersOnly: bool(),
    lexiconSha256: str(),
    sdkTreeSha256: str(),
    sdkSha256: str(),
    egressPermitted: bool(),
    dryRunVerified: bool(),
    executionMode: str(),
    validationDigest: str(),
    status: str(),
    verifiedAt: ts(),
  },
});

// 6 LinkTypes: proposal -> plan -> scenes / narration / sfx / charter-gates -> receipts
export const proposalPresentationPlansLink = defineLink({
  apiName: "proposal-presentation-plans",
  one: {
    object: ossekaiProposal,
    metadata: {
      apiName: "presentationPlans",
      displayName: "Presentation Plan",
      pluralDisplayName: "Presentation Plans",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: presentationPlan,
    metadata: {
      apiName: "sourceProposal",
      displayName: "Ossekai Proposal",
      pluralDisplayName: "Ossekai Proposals",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sourceProposalId",
});

export const planStoryboardScenesLink = defineLink({
  apiName: "plan-storyboard-scenes",
  one: {
    object: presentationPlan,
    metadata: {
      apiName: "storyboardScenes",
      displayName: "Storyboard Scene",
      pluralDisplayName: "Storyboard Scenes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: storyboardScene,
    metadata: {
      apiName: "presentationPlan",
      displayName: "Presentation Plan",
      pluralDisplayName: "Presentation Plans",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "presentationId",
});

export const planNarrationScriptsLink = defineLink({
  apiName: "plan-narration-scripts",
  one: {
    object: presentationPlan,
    metadata: {
      apiName: "narrationScripts",
      displayName: "Narration Script",
      pluralDisplayName: "Narration Scripts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: narrationScript,
    metadata: {
      apiName: "presentationPlan",
      displayName: "Presentation Plan",
      pluralDisplayName: "Presentation Plans",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "presentationId",
});

export const planSfxCuesLink = defineLink({
  apiName: "plan-sfx-cues",
  one: {
    object: presentationPlan,
    metadata: {
      apiName: "sfxCues",
      displayName: "SFX Cue",
      pluralDisplayName: "SFX Cues",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: sfxCue,
    metadata: {
      apiName: "presentationPlan",
      displayName: "Presentation Plan",
      pluralDisplayName: "Presentation Plans",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "presentationId",
});

export const planCharterGatesLink = defineLink({
  apiName: "plan-charter-gates",
  one: {
    object: presentationPlan,
    metadata: {
      apiName: "charterGates",
      displayName: "Hibiki Charter Gate",
      pluralDisplayName: "Hibiki Charter Gates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: hibikiCharterGate,
    metadata: {
      apiName: "presentationPlan",
      displayName: "Presentation Plan",
      pluralDisplayName: "Presentation Plans",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "presentationId",
});

export const gateReceiptsLink = defineLink({
  apiName: "gate-receipts",
  one: {
    object: hibikiCharterGate,
    metadata: {
      apiName: "gateReceipts",
      displayName: "Hibiki Gate Receipt",
      pluralDisplayName: "Hibiki Gate Receipts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: hibikiGateReceipt,
    metadata: {
      apiName: "charterGate",
      displayName: "Hibiki Charter Gate",
      pluralDisplayName: "Hibiki Charter Gates",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "gateId",
});

// 4 ActionTypes (VALIDATE_ONLY -> VALIDATE_AND_EXECUTE)
export const evaluateHibikiCharterGates = defineCreateObjectAction({
  objectType: hibikiCharterGate,
  apiName: "evaluate-hibiki-charter-gates",
  displayName: "EvaluateHibikiCharterGates",
  description:
    "Evaluate and record a HibikiCharterGate enforcing H1-H8 structural gates, Green-Cross ADR-2608130100, and Credential Cards ADR-0093.",
  primaryKeyOption: "userInput",
  parameterConfiguration: {
    gateId: requiredStr(),
    presentationId: requiredStr(),
    actorId: requiredStr(),
    actorGlyph: requiredStr(),
    adrId: requiredStr(),
    gateCode: requiredChoice(HIBIKI_CHARTER_GATES),
    ruleSummary: requiredStr(),
    constFalseEnforced: requiredBool(),
    consentCardEnforced: requiredBool(),
    reviewedProvidersOnly: requiredBool(),
    passed: requiredBool(),
    greenCrossAdr: requiredStr(),
    credentialCardsAdr: requiredStr(),
    appIdentifier: requiredStr(),
    egressPermitted: requiredBool(),
    dryRunVerified: requiredBool(),
    executionMode: requiredChoice(EXECUTION_MODES),
    validationDigest: requiredStr(),
    status: requiredChoice(OPERATION_STATUSES),
    verifiedAt: requiredTs(),
  },
});

export const compilePresentationPlan = defineCreateObjectAction({
  objectType: presentationPlan,
  apiName: "compile-presentation-plan",
  displayName: "CompilePresentationPlan",
  description:
    "Compile a deterministic, charter-bounded R0 PresentationPlan from an OssekaiProposal while enforcing H1-H8 fail-closed.",
  primaryKeyOption: "userInput",
  parameterConfiguration: {
    presentationId: requiredStr(),
    sourceProposalId: requiredStr(),
    audience: requiredChoice(AUDIENCE_MODES),
    headline: requiredStr(),
    narrationScript: requiredStr(),
    musicBed: requiredChoice(MUSIC_BEDS),
    narrator: requiredStr(),
    blobMime: requiredStr(),
    linkUrl: requiredStr(),
    lang: requiredStr(),
    sceneCount: requiredInt(),
    consentScenePresent: requiredBool(),
    r0RenderGated: requiredBool(),
    verdict: requiredBool(),
    fullProposalNarration: requiredBool(),
    depictsPerson: requiredBool(),
    voiceClone: requiredBool(),
    engagementOptimized: requiredBool(),
    fakeUrgency: requiredBool(),
    manipulativeAudio: requiredBool(),
    externalGpuRender: requiredBool(),
    serverHeldKey: requiredBool(),
    egressPermitted: requiredBool(),
    dryRunVerified: requiredBool(),
    executionMode: requiredChoice(EXECUTION_MODES),
    validationDigest: requiredStr(),
    status: requiredChoice(OPERATION_STATUSES),
    verifiedAt: requiredTs(),
  },
});

export const approveConsentCard = defineCreateObjectAction({
  objectType: storyboardScene,
  apiName: "approve-consent-card",
  displayName: "ApproveConsentCard",
  description:
    "Approve and record the mandatory final consent/opt-out storyboard scene card for a PresentationPlan.",
  primaryKeyOption: "userInput",
  parameterConfiguration: {
    sceneId: requiredStr(),
    presentationId: requiredStr(),
    sceneOrder: requiredInt(),
    sceneName: requiredChoice(STORYBOARD_SCENE_NAMES),
    role: requiredStr(),
    text: requiredStr(),
    isConsentCard: requiredBool(),
    isFinalScene: requiredBool(),
    optOutLinkPresent: requiredBool(),
    egressPermitted: requiredBool(),
    dryRunVerified: requiredBool(),
    executionMode: requiredChoice(EXECUTION_MODES),
    validationDigest: requiredStr(),
    status: requiredChoice(OPERATION_STATUSES),
    verifiedAt: requiredTs(),
  },
});

export const recordHibikiGateReceipt = defineCreateObjectAction({
  objectType: hibikiGateReceipt,
  apiName: "record-hibiki-gate-receipt",
  displayName: "RecordHibikiGateReceipt",
  description:
    "Record an auditable HibikiGateReceipt attesting H1-H8 charter compliance, consent-card presence, R0 render gating, and deterministic SHA-256 digests.",
  primaryKeyOption: "userInput",
  parameterConfiguration: {
    receiptId: requiredStr(),
    gateId: requiredStr(),
    presentationId: requiredStr(),
    proposalId: requiredStr(),
    executionPlane: requiredChoice(EXECUTION_PLANES),
    consentDecision: requiredChoice(CONSENT_DECISIONS),
    consentCardVerified: requiredBool(),
    allEightGatesPassed: requiredBool(),
    r0RenderBlocked: requiredBool(),
    reviewedProvidersOnly: requiredBool(),
    lexiconSha256: requiredStr(),
    sdkTreeSha256: requiredStr(),
    sdkSha256: requiredStr(),
    egressPermitted: requiredBool(),
    dryRunVerified: requiredBool(),
    executionMode: requiredChoice(EXECUTION_MODES),
    validationDigest: requiredStr(),
    status: requiredChoice(OPERATION_STATUSES),
    verifiedAt: requiredTs(),
  },
});
