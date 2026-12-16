<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-hibiki — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-hibiki-v1`
- **Display Name**: Hibiki 響 — Ossekai Proposal Presentation Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `hibikiOssekaiPresentationToRepositoryAnchor` -> `gov.RepositoryAnchor`, `hibikiOssekaiPresentationToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 4 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `OssekaiProposal` (PK: `entityId`) — A root-level proposal originating from an actor's ossekai act, containing finding, rationale, action, severity, and optional aggregate/link metadata.
- `PresentationPlan` (PK: `entityId`) — A pure/offline build plan (R0) that structures the storyboard, narration script, and SFX cues for a given proposal.
- `StoryboardScene` (PK: `entityId`) — An individual scene within a presentation plan's storyboard, ordered sequentially with the final scene always being the consent/opt-out card.
- `NarrationScript` (PK: `entityId`) — Neutral synthetic narration script associated with a presentation plan, designed for clarity and resonance without urgency manipulation.
- `SfxCue` (PK: `entityId`) — An individual sound effect or BGM cue within a presentation plan, governed by ethical sound design constraints.
- `HibikiCharterGate` (PK: `entityId`) — A governance gate derived from the Hibiki charter, evaluating whether a presentation plan passes ethical and clarity constraints.
