import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveConsentCard {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isConsentCard: {
      displayName: 'IsConsentCard';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    isFinalScene: {
      displayName: 'IsFinalScene';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    optOutLinkPresent: {
      displayName: 'OptOutLinkPresent';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    presentationId: {
      displayName: 'PresentationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    role: {
      displayName: 'Role';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sceneId: {
      displayName: 'SceneId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sceneName: {
      displayName: 'SceneName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sceneOrder: {
      displayName: 'SceneOrder';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    text: {
      displayName: 'Text';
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
    verifiedAt: {
      displayName: 'VerifiedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
  };

  /**
   * Approve and record the mandatory final consent/opt-out storyboard scene card for a PresentationPlan.
   */
  export interface Params {
    readonly dryRunVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly isConsentCard: ActionParam.PrimitiveType<'boolean'>;

    readonly isFinalScene: ActionParam.PrimitiveType<'boolean'>;

    readonly optOutLinkPresent: ActionParam.PrimitiveType<'boolean'>;

    readonly presentationId: ActionParam.PrimitiveType<'string'>;

    readonly role: ActionParam.PrimitiveType<'string'>;

    readonly sceneId: ActionParam.PrimitiveType<'string'>;

    readonly sceneName: ActionParam.PrimitiveType<'string'>;

    readonly sceneOrder: ActionParam.PrimitiveType<'integer'>;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly text: ActionParam.PrimitiveType<'string'>;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verifiedAt: ActionParam.PrimitiveType<'timestamp'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Approve and record the mandatory final consent/opt-out storyboard scene card for a PresentationPlan.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveConsentCard.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveConsentCard.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Approve and record the mandatory final consent/opt-out storyboard scene card for a PresentationPlan.
 * @param {ActionParam.PrimitiveType<"boolean">} dryRunVerified
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"boolean">} isConsentCard
 * @param {ActionParam.PrimitiveType<"boolean">} isFinalScene
 * @param {ActionParam.PrimitiveType<"boolean">} optOutLinkPresent
 * @param {ActionParam.PrimitiveType<"string">} presentationId
 * @param {ActionParam.PrimitiveType<"string">} role
 * @param {ActionParam.PrimitiveType<"string">} sceneId
 * @param {ActionParam.PrimitiveType<"string">} sceneName
 * @param {ActionParam.PrimitiveType<"integer">} sceneOrder
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"string">} text
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} verifiedAt
 */
export interface approveConsentCard extends ActionDefinition<approveConsentCard.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveConsentCard';
    description: 'Approve and record the mandatory final consent/opt-out storyboard scene card for a PresentationPlan.';
    displayName: 'ApproveConsentCard';
    modifiedEntities: {
      StoryboardScene: {
        created: true;
        modified: false;
      };
    };
    parameters: approveConsentCard.ParamsDefinition;
    rid: 'ri.action.approve-consent-card';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-consent-card';

    signatures: approveConsentCard.Signatures;
  };
  apiName: 'approveConsentCard';
  type: 'action';
  unsanitizedApiName: 'approve-consent-card';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveConsentCard: approveConsentCard = {
  apiName: 'approveConsentCard',
  type: 'action',
  unsanitizedApiName: 'approve-consent-card',
  osdkMetadata: $osdkMetadata,
};
