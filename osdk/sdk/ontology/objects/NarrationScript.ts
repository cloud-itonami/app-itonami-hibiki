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

export namespace NarrationScript {
  export type PropertyKeys =
    | 'boundedToExcerptAndAction'
    | 'charCount'
    | 'dryRunVerified'
    | 'egressPermitted'
    | 'executionMode'
    | 'fullProposalNarration'
    | 'lang'
    | 'maxChars'
    | 'narrator'
    | 'presentationId'
    | 'scriptId'
    | 'scriptText'
    | 'status'
    | 'validationDigest'
    | 'verifiedAt'
    | 'voiceClone';

  export interface Links {
    readonly presentationPlan: $SingleLinkAccessor<PresentationPlan>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BoundedToExcerptAndAction'
     */
    readonly boundedToExcerptAndAction: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CharCount'
     */
    readonly charCount: $PropType['integer'] | undefined;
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
     *   display name: 'FullProposalNarration'
     */
    readonly fullProposalNarration: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Lang'
     */
    readonly lang: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MaxChars'
     */
    readonly maxChars: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Narrator'
     */
    readonly narrator: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PresentationId'
     */
    readonly presentationId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScriptId'
     */
    readonly scriptId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ScriptText'
     */
    readonly scriptText: $PropType['string'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'VoiceClone'
     */
    readonly voiceClone: $PropType['boolean'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<NarrationScript, NarrationScript.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof NarrationScript.Props = keyof NarrationScript.Props,
  > = $Osdk.Instance<NarrationScript, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof NarrationScript.Props = keyof NarrationScript.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface NarrationScript extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'NarrationScript';
  primaryKeyApiName: 'scriptId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: NarrationScript.ObjectSet;
    props: NarrationScript.Props;
    linksType: NarrationScript.Links;
    strictProps: NarrationScript.StrictProps;
    requiredProps: 'scriptId';
    apiName: 'NarrationScript';
    description: "Spoken narration bounded to the proposal's <=280-char finding excerpt + proposed action with a neutral synthetic narrator (H2/H3).";
    displayName: 'Narration Script';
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
    primaryKeyApiName: 'scriptId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BoundedToExcerptAndAction'
       */
      boundedToExcerptAndAction: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CharCount'
       */
      charCount: $PropertyDef<'integer', 'nullable', 'single'>;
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
       *   display name: 'FullProposalNarration'
       */
      fullProposalNarration: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Lang'
       */
      lang: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MaxChars'
       */
      maxChars: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Narrator'
       */
      narrator: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PresentationId'
       */
      presentationId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScriptId'
       */
      scriptId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScriptText'
       */
      scriptText: $PropertyDef<'string', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'VoiceClone'
       */
      voiceClone: $PropertyDef<'boolean', 'nullable', 'single'>;
    };
    rid: 'ri.NarrationScript';
    status: 'ACTIVE';
    titleProperty: 'lang';
    type: 'object';
    visibility: undefined;
  };
}

export const NarrationScript = {
  type: 'object',
  apiName: 'NarrationScript',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'scriptId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.NarrationScript',
  },
} satisfies NarrationScript & { internalDoNotUseMetadata: { rid: string } } as NarrationScript;
