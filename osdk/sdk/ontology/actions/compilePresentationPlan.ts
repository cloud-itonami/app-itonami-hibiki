import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace compilePresentationPlan {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    audience: {
      displayName: 'Audience';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    blobMime: {
      displayName: 'BlobMime';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    consentScenePresent: {
      displayName: 'ConsentScenePresent';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    depictsPerson: {
      displayName: 'DepictsPerson';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    dryRunVerified: {
      displayName: 'DryRunVerified';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    engagementOptimized: {
      displayName: 'EngagementOptimized';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    externalGpuRender: {
      displayName: 'ExternalGpuRender';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    fakeUrgency: {
      displayName: 'FakeUrgency';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    fullProposalNarration: {
      displayName: 'FullProposalNarration';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    headline: {
      displayName: 'Headline';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lang: {
      displayName: 'Lang';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    linkUrl: {
      displayName: 'LinkUrl';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    manipulativeAudio: {
      displayName: 'ManipulativeAudio';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    musicBed: {
      displayName: 'MusicBed';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    narrationScript: {
      displayName: 'NarrationScript';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    narrator: {
      displayName: 'Narrator';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    presentationId: {
      displayName: 'PresentationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    r0RenderGated: {
      displayName: 'R0RenderGated';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    sceneCount: {
      displayName: 'SceneCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    serverHeldKey: {
      displayName: 'ServerHeldKey';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    sourceProposalId: {
      displayName: 'SourceProposalId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    verdict: {
      displayName: 'Verdict';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    verifiedAt: {
      displayName: 'VerifiedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    voiceClone: {
      displayName: 'VoiceClone';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
  };

  /**
   * Compile a deterministic, charter-bounded R0 PresentationPlan from an OssekaiProposal while enforcing H1-H8 fail-closed.
   */
  export interface Params {
    readonly audience: ActionParam.PrimitiveType<'string'>;

    readonly blobMime: ActionParam.PrimitiveType<'string'>;

    readonly consentScenePresent: ActionParam.PrimitiveType<'boolean'>;

    readonly depictsPerson: ActionParam.PrimitiveType<'boolean'>;

    readonly dryRunVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly engagementOptimized: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly externalGpuRender: ActionParam.PrimitiveType<'boolean'>;

    readonly fakeUrgency: ActionParam.PrimitiveType<'boolean'>;

    readonly fullProposalNarration: ActionParam.PrimitiveType<'boolean'>;

    readonly headline: ActionParam.PrimitiveType<'string'>;

    readonly lang: ActionParam.PrimitiveType<'string'>;

    readonly linkUrl: ActionParam.PrimitiveType<'string'>;

    readonly manipulativeAudio: ActionParam.PrimitiveType<'boolean'>;

    readonly musicBed: ActionParam.PrimitiveType<'string'>;

    readonly narrationScript: ActionParam.PrimitiveType<'string'>;

    readonly narrator: ActionParam.PrimitiveType<'string'>;

    readonly presentationId: ActionParam.PrimitiveType<'string'>;

    readonly r0RenderGated: ActionParam.PrimitiveType<'boolean'>;

    readonly sceneCount: ActionParam.PrimitiveType<'integer'>;

    readonly serverHeldKey: ActionParam.PrimitiveType<'boolean'>;

    readonly sourceProposalId: ActionParam.PrimitiveType<'string'>;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verdict: ActionParam.PrimitiveType<'boolean'>;

    readonly verifiedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly voiceClone: ActionParam.PrimitiveType<'boolean'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Compile a deterministic, charter-bounded R0 PresentationPlan from an OssekaiProposal while enforcing H1-H8 fail-closed.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: compilePresentationPlan.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<compilePresentationPlan.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Compile a deterministic, charter-bounded R0 PresentationPlan from an OssekaiProposal while enforcing H1-H8 fail-closed.
 * @param {ActionParam.PrimitiveType<"string">} audience
 * @param {ActionParam.PrimitiveType<"string">} blobMime
 * @param {ActionParam.PrimitiveType<"boolean">} consentScenePresent
 * @param {ActionParam.PrimitiveType<"boolean">} depictsPerson
 * @param {ActionParam.PrimitiveType<"boolean">} dryRunVerified
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"boolean">} engagementOptimized
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"boolean">} externalGpuRender
 * @param {ActionParam.PrimitiveType<"boolean">} fakeUrgency
 * @param {ActionParam.PrimitiveType<"boolean">} fullProposalNarration
 * @param {ActionParam.PrimitiveType<"string">} headline
 * @param {ActionParam.PrimitiveType<"string">} lang
 * @param {ActionParam.PrimitiveType<"string">} linkUrl
 * @param {ActionParam.PrimitiveType<"boolean">} manipulativeAudio
 * @param {ActionParam.PrimitiveType<"string">} musicBed
 * @param {ActionParam.PrimitiveType<"string">} narrationScript
 * @param {ActionParam.PrimitiveType<"string">} narrator
 * @param {ActionParam.PrimitiveType<"string">} presentationId
 * @param {ActionParam.PrimitiveType<"boolean">} r0RenderGated
 * @param {ActionParam.PrimitiveType<"integer">} sceneCount
 * @param {ActionParam.PrimitiveType<"boolean">} serverHeldKey
 * @param {ActionParam.PrimitiveType<"string">} sourceProposalId
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"boolean">} verdict
 * @param {ActionParam.PrimitiveType<"timestamp">} verifiedAt
 * @param {ActionParam.PrimitiveType<"boolean">} voiceClone
 */
export interface compilePresentationPlan extends ActionDefinition<compilePresentationPlan.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'compilePresentationPlan';
    description: 'Compile a deterministic, charter-bounded R0 PresentationPlan from an OssekaiProposal while enforcing H1-H8 fail-closed.';
    displayName: 'CompilePresentationPlan';
    modifiedEntities: {
      PresentationPlan: {
        created: true;
        modified: false;
      };
    };
    parameters: compilePresentationPlan.ParamsDefinition;
    rid: 'ri.action.compile-presentation-plan';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'compile-presentation-plan';

    signatures: compilePresentationPlan.Signatures;
  };
  apiName: 'compilePresentationPlan';
  type: 'action';
  unsanitizedApiName: 'compile-presentation-plan';
  osdkMetadata: typeof $osdkMetadata;
}

export const compilePresentationPlan: compilePresentationPlan = {
  apiName: 'compilePresentationPlan',
  type: 'action',
  unsanitizedApiName: 'compile-presentation-plan',
  osdkMetadata: $osdkMetadata,
};
