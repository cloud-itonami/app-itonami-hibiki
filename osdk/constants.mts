export const REPO_FULL_NAME = "cloud-itonami/app-itonami-hibiki" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-hibiki-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.hibikiossekaipresentation" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiHibiki" as const;
export const ONTOLOGY_DISPLAY_NAME = "Hibiki 響 — Ossekai Proposal Presentation Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for transforming ossekai proposals into narrated moving-image presentations with charter-gated clarity and resonance, ensuring consent visibility and ethical sound design." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "hibikiOssekaiPresentationToRepositoryAnchor",
    "fromObject": "OssekaiProposal",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "hibikiOssekaiPresentationToCanonicalParent",
    "fromObject": "OssekaiProposal",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 4 as const;
export const SDK_PACKAGE_NAME = "@itonami/hibiki-ossekai-presentation-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "OssekaiProposal": "entityId",
  "PresentationPlan": "entityId",
  "StoryboardScene": "entityId",
  "NarrationScript": "entityId",
  "SfxCue": "entityId",
  "HibikiCharterGate": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "approve-consent-card": {
    "objectType": "StoryboardScene",
    "primaryKey": "entityId"
  },
  "compile-presentation-plan": {
    "objectType": "PresentationPlan",
    "primaryKey": "entityId"
  },
  "evaluate-hibiki-charter-gates": {
    "objectType": "HibikiCharterGate",
    "primaryKey": "entityId"
  },
  "record-hibiki-gate-receipt": {
    "objectType": "NarrationScript",
    "primaryKey": "entityId"
  },
  "validate-only-admission": {
    "objectType": "PresentationPlan",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
