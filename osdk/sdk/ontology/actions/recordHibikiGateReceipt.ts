import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordHibikiGateReceipt {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    allEightGatesPassed: {
      displayName: 'AllEightGatesPassed';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    consentCardVerified: {
      displayName: 'ConsentCardVerified';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    consentDecision: {
      displayName: 'ConsentDecision';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionPlane: {
      displayName: 'ExecutionPlane';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    gateId: {
      displayName: 'GateId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lexiconSha256: {
      displayName: 'LexiconSha256';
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
    proposalId: {
      displayName: 'ProposalId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    r0RenderBlocked: {
      displayName: 'R0RenderBlocked';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    receiptId: {
      displayName: 'ReceiptId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reviewedProvidersOnly: {
      displayName: 'ReviewedProvidersOnly';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    sdkSha256: {
      displayName: 'SdkSha256';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sdkTreeSha256: {
      displayName: 'SdkTreeSha256';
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
    verifiedAt: {
      displayName: 'VerifiedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
  };

  /**
   * Record an auditable HibikiGateReceipt attesting H1-H8 charter compliance, consent-card presence, R0 render gating, and deterministic SHA-256 digests.
   */
  export interface Params {
    readonly allEightGatesPassed: ActionParam.PrimitiveType<'boolean'>;

    readonly consentCardVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly consentDecision: ActionParam.PrimitiveType<'string'>;

    readonly dryRunVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly executionPlane: ActionParam.PrimitiveType<'string'>;

    readonly gateId: ActionParam.PrimitiveType<'string'>;

    readonly lexiconSha256: ActionParam.PrimitiveType<'string'>;

    readonly presentationId: ActionParam.PrimitiveType<'string'>;

    readonly proposalId: ActionParam.PrimitiveType<'string'>;

    readonly r0RenderBlocked: ActionParam.PrimitiveType<'boolean'>;

    readonly receiptId: ActionParam.PrimitiveType<'string'>;

    readonly reviewedProvidersOnly: ActionParam.PrimitiveType<'boolean'>;

    readonly sdkSha256: ActionParam.PrimitiveType<'string'>;

    readonly sdkTreeSha256: ActionParam.PrimitiveType<'string'>;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verifiedAt: ActionParam.PrimitiveType<'timestamp'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record an auditable HibikiGateReceipt attesting H1-H8 charter compliance, consent-card presence, R0 render gating, and deterministic SHA-256 digests.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordHibikiGateReceipt.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordHibikiGateReceipt.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record an auditable HibikiGateReceipt attesting H1-H8 charter compliance, consent-card presence, R0 render gating, and deterministic SHA-256 digests.
 * @param {ActionParam.PrimitiveType<"boolean">} allEightGatesPassed
 * @param {ActionParam.PrimitiveType<"boolean">} consentCardVerified
 * @param {ActionParam.PrimitiveType<"string">} consentDecision
 * @param {ActionParam.PrimitiveType<"boolean">} dryRunVerified
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} executionPlane
 * @param {ActionParam.PrimitiveType<"string">} gateId
 * @param {ActionParam.PrimitiveType<"string">} lexiconSha256
 * @param {ActionParam.PrimitiveType<"string">} presentationId
 * @param {ActionParam.PrimitiveType<"string">} proposalId
 * @param {ActionParam.PrimitiveType<"boolean">} r0RenderBlocked
 * @param {ActionParam.PrimitiveType<"string">} receiptId
 * @param {ActionParam.PrimitiveType<"boolean">} reviewedProvidersOnly
 * @param {ActionParam.PrimitiveType<"string">} sdkSha256
 * @param {ActionParam.PrimitiveType<"string">} sdkTreeSha256
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} verifiedAt
 */
export interface recordHibikiGateReceipt extends ActionDefinition<recordHibikiGateReceipt.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordHibikiGateReceipt';
    description: 'Record an auditable HibikiGateReceipt attesting H1-H8 charter compliance, consent-card presence, R0 render gating, and deterministic SHA-256 digests.';
    displayName: 'RecordHibikiGateReceipt';
    modifiedEntities: {
      HibikiGateReceipt: {
        created: true;
        modified: false;
      };
    };
    parameters: recordHibikiGateReceipt.ParamsDefinition;
    rid: 'ri.action.record-hibiki-gate-receipt';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-hibiki-gate-receipt';

    signatures: recordHibikiGateReceipt.Signatures;
  };
  apiName: 'recordHibikiGateReceipt';
  type: 'action';
  unsanitizedApiName: 'record-hibiki-gate-receipt';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordHibikiGateReceipt: recordHibikiGateReceipt = {
  apiName: 'recordHibikiGateReceipt',
  type: 'action',
  unsanitizedApiName: 'record-hibiki-gate-receipt',
  osdkMetadata: $osdkMetadata,
};
