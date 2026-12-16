import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objOssekaiProposal = defineObject({
  apiName: "OssekaiProposal",
  displayName: "御節介提案",
  pluralDisplayName: "御節介提案s",
  description: "A root-level proposal originating from an actor's ossekai act, containing finding, rationale, action, severity, and optional aggregate/link metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    finding: str(),
    why: str(),
    action: str(),
    severity: str(),
    aggregate: bool(),
    linkUrl: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPresentationPlan = defineObject({
  apiName: "PresentationPlan",
  displayName: "映像計画",
  pluralDisplayName: "映像計画s",
  description: "A pure/offline build plan (R0) that structures the storyboard, narration script, and SFX cues for a given proposal.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    proposalId: str(),
    audienceMode: str(),
    musicBed: str(),
    operationStatus: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStoryboardScene = defineObject({
  apiName: "StoryboardScene",
  displayName: "絵コンテ場面",
  pluralDisplayName: "絵コンテ場面s",
  description: "An individual scene within a presentation plan's storyboard, ordered sequentially with the final scene always being the consent/opt-out card.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    planId: str(),
    sceneName: str(),
    sequenceOrder: int(),
    isConsentCard: bool(),
    durationMs: int(),
    visualDescription: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objNarrationScript = defineObject({
  apiName: "NarrationScript",
  displayName: "音声台本",
  pluralDisplayName: "音声台本s",
  description: "Neutral synthetic narration script associated with a presentation plan, designed for clarity and resonance without urgency manipulation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    planId: str(),
    fullText: str(),
    voiceProfile: str(),
    toneConstraint: str(),
    exitVisibility: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSfxCue = defineObject({
  apiName: "SfxCue",
  displayName: "効果音キュー",
  pluralDisplayName: "効果音キューs",
  description: "An individual sound effect or BGM cue within a presentation plan, governed by ethical sound design constraints.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    planId: str(),
    cueType: str(),
    assetRef: str(),
    weaponized: bool(),
    startMs: int(),
    volumeDb: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHibikiCharterGate = defineObject({
  apiName: "HibikiCharterGate",
  displayName: "響憲章ゲート",
  pluralDisplayName: "響憲章ゲートs",
  description: "A governance gate derived from the Hibiki charter, evaluating whether a presentation plan passes ethical and clarity constraints.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gateName: str(),
    planId: str(),
    passed: bool(),
    evaluationDetail: str(),
    evaluatedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProposalHasPlan = defineLink({
  apiName: "proposalHasPlan",
  one: {
    object: objOssekaiProposal,
    metadata: {
      apiName: "presentationPlans",
      displayName: "presentationPlans",
      pluralDisplayName: "presentationPlans",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPresentationPlan,
    metadata: {
      apiName: "originatingProposal",
      displayName: "originatingProposal",
      pluralDisplayName: "originatingProposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPlanContainsScene = defineLink({
  apiName: "planContainsScene",
  one: {
    object: objPresentationPlan,
    metadata: {
      apiName: "storyboardScenes",
      displayName: "storyboardScenes",
      pluralDisplayName: "storyboardScenes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStoryboardScene,
    metadata: {
      apiName: "parentPlan",
      displayName: "parentPlan",
      pluralDisplayName: "parentPlan",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPlanHasNarration = defineLink({
  apiName: "planHasNarration",
  one: {
    object: objPresentationPlan,
    metadata: {
      apiName: "narrationScripts",
      displayName: "narrationScripts",
      pluralDisplayName: "narrationScripts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objNarrationScript,
    metadata: {
      apiName: "parentPlan",
      displayName: "parentPlan",
      pluralDisplayName: "parentPlan",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPlanHasSfxCue = defineLink({
  apiName: "planHasSfxCue",
  one: {
    object: objPresentationPlan,
    metadata: {
      apiName: "sfxCues",
      displayName: "sfxCues",
      pluralDisplayName: "sfxCues",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSfxCue,
    metadata: {
      apiName: "parentPlan",
      displayName: "parentPlan",
      pluralDisplayName: "parentPlan",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPlanEvaluatedByGate = defineLink({
  apiName: "planEvaluatedByGate",
  one: {
    object: objPresentationPlan,
    metadata: {
      apiName: "charterGates",
      displayName: "charterGates",
      pluralDisplayName: "charterGates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHibikiCharterGate,
    metadata: {
      apiName: "evaluatedPlan",
      displayName: "evaluatedPlan",
      pluralDisplayName: "evaluatedPlan",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "hibikiOssekaiPresentationToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "hibikiOssekaiPresentationGovernedRecords",
      displayName: "hibikiOssekaiPresentationGovernedRecords",
      pluralDisplayName: "hibikiOssekaiPresentationGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOssekaiProposal,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "hibikiOssekaiPresentationToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "hibikiOssekaiPresentationDomainItems",
      displayName: "hibikiOssekaiPresentationDomainItems",
      pluralDisplayName: "hibikiOssekaiPresentationDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOssekaiProposal,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionApproveConsentCard = defineCreateObjectAction({
  objectType: objStoryboardScene,
  apiName: "approve-consent-card",
  displayName: "承認同意カード",
  description: "Approves the final consent/opt-out storyboard scene, verifying it meets the mandatory visibility requirement.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    planId: reqStr(),
    sceneName: reqStr(),
    sequenceOrder: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompilePresentationPlan = defineCreateObjectAction({
  objectType: objPresentationPlan,
  apiName: "compile-presentation-plan",
  displayName: "映像計画コンパイル",
  description: "Compiles storyboard scenes, narration script, and SFX cues into a validated presentation plan artifact.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    proposalId: reqStr(),
    audienceMode: reqStr(),
    musicBed: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateHibikiCharterGates = defineCreateObjectAction({
  objectType: objHibikiCharterGate,
  apiName: "evaluate-hibiki-charter-gates",
  displayName: "響憲章ゲート評価",
  description: "Evaluates all charter gates against a presentation plan to determine ethical compliance.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    gateName: reqStr(),
    planId: reqStr(),
    passed: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordHibikiGateReceipt = defineCreateObjectAction({
  objectType: objNarrationScript,
  apiName: "record-hibiki-gate-receipt",
  displayName: "ゲート受領書記録",
  description: "Records an immutable receipt of charter gate evaluation outcomes for auditability.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    planId: reqStr(),
    fullText: reqStr(),
    voiceProfile: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateOnlyAdmission = defineCreateObjectAction({
  objectType: objPresentationPlan,
  apiName: "validate-only-admission",
  displayName: "検証のみ承認",
  description: "Admits a presentation plan in VALIDATE_ONLY mode, binding the validation digest without enabling execution.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    proposalId: reqStr(),
    audienceMode: reqStr(),
    musicBed: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
