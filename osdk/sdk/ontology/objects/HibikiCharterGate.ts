import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { PresentationPlan } from './PresentationPlan.js';
import type { HibikiGateReceipt } from './HibikiGateReceipt.js';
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

export namespace HibikiCharterGate {
  export type PropertyKeys =
    | 'actorGlyph'
    | 'actorId'
    | 'adrId'
    | 'appIdentifier'
    | 'consentCardEnforced'
    | 'constFalseEnforced'
    | 'credentialCardsAdr'
    | 'dryRunVerified'
    | 'egressPermitted'
    | 'executionMode'
    | 'gateCode'
    | 'gateId'
    | 'greenCrossAdr'
    | 'passed'
    | 'presentationId'
    | 'reviewedProvidersOnly'
    | 'ruleSummary'
    | 'status'
    | 'validationDigest'
    | 'verifiedAt';

  export interface Links {
    readonly gateReceipts: HibikiGateReceipt.ObjectSet;
    readonly presentationPlan: $SingleLinkAccessor<PresentationPlan>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ActorGlyph'
     */
    readonly actorGlyph: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ActorId'
     */
    readonly actorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AdrId'
     */
    readonly adrId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AppIdentifier'
     */
    readonly appIdentifier: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ConsentCardEnforced'
     */
    readonly consentCardEnforced: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ConstFalseEnforced'
     */
    readonly constFalseEnforced: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CredentialCardsAdr'
     */
    readonly credentialCardsAdr: $PropType['string'] | undefined;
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
     *   display name: 'GateCode'
     */
    readonly gateCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GateId'
     */
    readonly gateId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'GreenCrossAdr'
     */
    readonly greenCrossAdr: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Passed'
     */
    readonly passed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PresentationId'
     */
    readonly presentationId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReviewedProvidersOnly'
     */
    readonly reviewedProvidersOnly: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RuleSummary'
     */
    readonly ruleSummary: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<HibikiCharterGate, HibikiCharterGate.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof HibikiCharterGate.Props = keyof HibikiCharterGate.Props,
  > = $Osdk.Instance<HibikiCharterGate, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof HibikiCharterGate.Props = keyof HibikiCharterGate.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface HibikiCharterGate extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'HibikiCharterGate';
  primaryKeyApiName: 'gateId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: HibikiCharterGate.ObjectSet;
    props: HibikiCharterGate.Props;
    linksType: HibikiCharterGate.Links;
    strictProps: HibikiCharterGate.StrictProps;
    requiredProps: 'gateId';
    apiName: 'HibikiCharterGate';
    description: 'Structural charter gate evaluation (H1-H8 from ADR-2606241600) pinned jointly by lex/presentation.edn and runtime validation under Green-Cross (ADR-2608130100) and Credential Cards (ADR-0093).';
    displayName: 'Hibiki Charter Gate';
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
      gateReceipts: $ObjectMetadata.Link<HibikiGateReceipt, true>;
      presentationPlan: $ObjectMetadata.Link<PresentationPlan, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'gateId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ActorGlyph'
       */
      actorGlyph: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ActorId'
       */
      actorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AdrId'
       */
      adrId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AppIdentifier'
       */
      appIdentifier: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConsentCardEnforced'
       */
      consentCardEnforced: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConstFalseEnforced'
       */
      constFalseEnforced: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CredentialCardsAdr'
       */
      credentialCardsAdr: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'GateCode'
       */
      gateCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GateId'
       */
      gateId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GreenCrossAdr'
       */
      greenCrossAdr: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Passed'
       */
      passed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PresentationId'
       */
      presentationId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReviewedProvidersOnly'
       */
      reviewedProvidersOnly: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RuleSummary'
       */
      ruleSummary: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.HibikiCharterGate';
    status: 'ACTIVE';
    titleProperty: 'gateCode';
    type: 'object';
    visibility: undefined;
  };
}

export const HibikiCharterGate = {
  type: 'object',
  apiName: 'HibikiCharterGate',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'gateId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.HibikiCharterGate',
  },
} satisfies HibikiCharterGate & { internalDoNotUseMetadata: { rid: string } } as HibikiCharterGate;
