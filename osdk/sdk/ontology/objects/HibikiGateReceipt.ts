import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { HibikiCharterGate } from './HibikiCharterGate.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace HibikiGateReceipt {
  export type PropertyKeys =
    | 'allEightGatesPassed'
    | 'consentCardVerified'
    | 'consentDecision'
    | 'dryRunVerified'
    | 'egressPermitted'
    | 'executionMode'
    | 'executionPlane'
    | 'gateId'
    | 'lexiconSha256'
    | 'presentationId'
    | 'proposalId'
    | 'r0RenderBlocked'
    | 'receiptId'
    | 'reviewedProvidersOnly'
    | 'sdkSha256'
    | 'sdkTreeSha256'
    | 'status'
    | 'validationDigest'
    | 'verifiedAt';

  export interface Links {
    readonly charterGate: $SingleLinkAccessor<HibikiCharterGate>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AllEightGatesPassed'
     */
    readonly allEightGatesPassed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ConsentCardVerified'
     */
    readonly consentCardVerified: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ConsentDecision'
     */
    readonly consentDecision: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DryRunVerified'
     */
    readonly dryRunVerified: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionPlane'
     */
    readonly executionPlane: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GateId'
     */
    readonly gateId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LexiconSha256'
     */
    readonly lexiconSha256: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PresentationId'
     */
    readonly presentationId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProposalId'
     */
    readonly proposalId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'R0RenderBlocked'
     */
    readonly r0RenderBlocked: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReceiptId'
     */
    readonly receiptId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ReviewedProvidersOnly'
     */
    readonly reviewedProvidersOnly: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SdkSha256'
     */
    readonly sdkSha256: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SdkTreeSha256'
     */
    readonly sdkTreeSha256: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Status'
     */
    readonly status: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VerifiedAt'
     */
    readonly verifiedAt: $PropType['timestamp'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<HibikiGateReceipt, HibikiGateReceipt.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof HibikiGateReceipt.Props = keyof HibikiGateReceipt.Props,
  > = $Osdk.Instance<HibikiGateReceipt, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof HibikiGateReceipt.Props = keyof HibikiGateReceipt.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface HibikiGateReceipt extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'HibikiGateReceipt';
  primaryKeyApiName: 'receiptId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: HibikiGateReceipt.ObjectSet;
    props: HibikiGateReceipt.Props;
    linksType: HibikiGateReceipt.Links;
    strictProps: HibikiGateReceipt.StrictProps;
    requiredProps: 'receiptId';
    apiName: 'HibikiGateReceipt';
    description: 'Auditable receipt recording H1-H8 charter compliance, consent-card verification, R0 render blocking, Green-Cross fail-closed posture, and deterministic SHA-256 hashes.';
    displayName: 'Hibiki Gate Receipt';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      HibikiGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      HibikiGovernedArtifact: {};
    };
    links: {
      charterGate: $ObjectMetadata.Link<HibikiCharterGate, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'receiptId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AllEightGatesPassed'
       */
      allEightGatesPassed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConsentCardVerified'
       */
      consentCardVerified: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConsentDecision'
       */
      consentDecision: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DryRunVerified'
       */
      dryRunVerified: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionPlane'
       */
      executionPlane: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GateId'
       */
      gateId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LexiconSha256'
       */
      lexiconSha256: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PresentationId'
       */
      presentationId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProposalId'
       */
      proposalId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'R0RenderBlocked'
       */
      r0RenderBlocked: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReceiptId'
       */
      receiptId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReviewedProvidersOnly'
       */
      reviewedProvidersOnly: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SdkSha256'
       */
      sdkSha256: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SdkTreeSha256'
       */
      sdkTreeSha256: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Status'
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VerifiedAt'
       */
      verifiedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
    };
    rid: 'ri.HibikiGateReceipt';
    status: 'ACTIVE';
    titleProperty: 'gateId';
    type: 'object';
    visibility: undefined;
  };
}

export const HibikiGateReceipt = {
  type: 'object',
  apiName: 'HibikiGateReceipt',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'receiptId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.HibikiGateReceipt',
  },
} satisfies HibikiGateReceipt & { internalDoNotUseMetadata: { rid: string } } as HibikiGateReceipt;
