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

export namespace SfxCue {
  export type PropertyKeys =
    | 'allowlistedPurpose'
    | 'atScene'
    | 'cueId'
    | 'dryRunVerified'
    | 'egressPermitted'
    | 'executionMode'
    | 'loudnessLufs'
    | 'manipulativeAudio'
    | 'presentationId'
    | 'purpose'
    | 'status'
    | 'validationDigest'
    | 'verifiedAt';

  export interface Links {
    readonly presentationPlan: $SingleLinkAccessor<PresentationPlan>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AllowlistedPurpose'
     */
    readonly allowlistedPurpose: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AtScene'
     */
    readonly atScene: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CueId'
     */
    readonly cueId: $PropType['string'];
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
     *   display name: 'LoudnessLufs'
     */
    readonly loudnessLufs: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ManipulativeAudio'
     */
    readonly manipulativeAudio: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PresentationId'
     */
    readonly presentationId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Purpose'
     */
    readonly purpose: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<SfxCue, SfxCue.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SfxCue.Props = keyof SfxCue.Props,
  > = $Osdk.Instance<SfxCue, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SfxCue.Props = keyof SfxCue.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SfxCue extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SfxCue';
  primaryKeyApiName: 'cueId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SfxCue.ObjectSet;
    props: SfxCue.Props;
    linksType: SfxCue.Links;
    strictProps: SfxCue.StrictProps;
    requiredProps: 'cueId';
    apiName: 'SfxCue';
    description: 'Loudness-normalized audio cue restricted to allowlisted purposes (scene-transition, emphasis, ambient-bed); manipulative audio is unrepresentable (H4/H8).';
    displayName: 'SFX Cue';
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
      presentationPlan: $ObjectMetadata.Link<PresentationPlan, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'cueId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AllowlistedPurpose'
       */
      allowlistedPurpose: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AtScene'
       */
      atScene: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CueId'
       */
      cueId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'LoudnessLufs'
       */
      loudnessLufs: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ManipulativeAudio'
       */
      manipulativeAudio: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PresentationId'
       */
      presentationId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Purpose'
       */
      purpose: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.SfxCue';
    status: 'ACTIVE';
    titleProperty: 'purpose';
    type: 'object';
    visibility: undefined;
  };
}

export const SfxCue = {
  type: 'object',
  apiName: 'SfxCue',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'cueId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SfxCue',
  },
} satisfies SfxCue & { internalDoNotUseMetadata: { rid: string } } as SfxCue;
