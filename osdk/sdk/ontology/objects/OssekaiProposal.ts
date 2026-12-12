import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { PresentationPlan } from './PresentationPlan.js';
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

export namespace OssekaiProposal {
  export type PropertyKeys =
    | 'action'
    | 'aggregateDefault'
    | 'dryRunVerified'
    | 'egressPermitted'
    | 'executionMode'
    | 'finding'
    | 'lang'
    | 'linkUrl'
    | 'proposalId'
    | 'severity'
    | 'status'
    | 'validationDigest'
    | 'verdict'
    | 'verifiedAt'
    | 'why';

  export interface Links {
    readonly presentationPlans: PresentationPlan.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'Action'
     */
    readonly action: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AggregateDefault'
     */
    readonly aggregateDefault: $PropType['boolean'] | undefined;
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
     *   display name: 'Finding'
     */
    readonly finding: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Lang'
     */
    readonly lang: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LinkUrl'
     */
    readonly linkUrl: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProposalId'
     */
    readonly proposalId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'Severity'
     */
    readonly severity: $PropType['string'] | undefined;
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
     *   display name: 'Verdict'
     */
    readonly verdict: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VerifiedAt'
     */
    readonly verifiedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Why'
     */
    readonly why: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<OssekaiProposal, OssekaiProposal.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof OssekaiProposal.Props = keyof OssekaiProposal.Props,
  > = $Osdk.Instance<OssekaiProposal, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof OssekaiProposal.Props = keyof OssekaiProposal.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface OssekaiProposal extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'OssekaiProposal';
  primaryKeyApiName: 'proposalId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: OssekaiProposal.ObjectSet;
    props: OssekaiProposal.Props;
    linksType: OssekaiProposal.Links;
    strictProps: OssekaiProposal.StrictProps;
    requiredProps: 'proposalId';
    apiName: 'OssekaiProposal';
    description: 'Upstream ossekai 御節介 proposal carried into Hibiki R0 offline presentation planning (never a truth verdict or first-person claim).';
    displayName: 'Ossekai Proposal';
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
      presentationPlans: $ObjectMetadata.Link<PresentationPlan, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'proposalId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'Action'
       */
      action: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AggregateDefault'
       */
      aggregateDefault: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'Finding'
       */
      finding: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Lang'
       */
      lang: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LinkUrl'
       */
      linkUrl: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProposalId'
       */
      proposalId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Severity'
       */
      severity: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'Verdict'
       */
      verdict: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VerifiedAt'
       */
      verifiedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Why'
       */
      why: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.OssekaiProposal';
    status: 'ACTIVE';
    titleProperty: 'finding';
    type: 'object';
    visibility: undefined;
  };
}

export const OssekaiProposal = {
  type: 'object',
  apiName: 'OssekaiProposal',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'proposalId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.OssekaiProposal',
  },
} satisfies OssekaiProposal & { internalDoNotUseMetadata: { rid: string } } as OssekaiProposal;
