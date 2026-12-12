import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { OssekaiProposal } from './OssekaiProposal.js';
import type { StoryboardScene } from './StoryboardScene.js';
import type { NarrationScript } from './NarrationScript.js';
import type { SfxCue } from './SfxCue.js';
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

export namespace PresentationPlan {
  export type PropertyKeys =
    | 'audience'
    | 'blobMime'
    | 'consentScenePresent'
    | 'depictsPerson'
    | 'dryRunVerified'
    | 'egressPermitted'
    | 'engagementOptimized'
    | 'executionMode'
    | 'externalGpuRender'
    | 'fakeUrgency'
    | 'fullProposalNarration'
    | 'headline'
    | 'lang'
    | 'linkUrl'
    | 'manipulativeAudio'
    | 'musicBed'
    | 'narrationScript'
    | 'narrator'
    | 'presentationId'
    | 'r0RenderGated'
    | 'sceneCount'
    | 'serverHeldKey'
    | 'sourceProposalId'
    | 'status'
    | 'validationDigest'
    | 'verdict'
    | 'verifiedAt'
    | 'voiceClone';

  export interface Links {
    readonly charterGates: HibikiCharterGate.ObjectSet;
    readonly narrationScripts: NarrationScript.ObjectSet;
    readonly sfxCues: SfxCue.ObjectSet;
    readonly sourceProposal: $SingleLinkAccessor<OssekaiProposal>;
    readonly storyboardScenes: StoryboardScene.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'Audience'
     */
    readonly audience: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BlobMime'
     */
    readonly blobMime: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ConsentScenePresent'
     */
    readonly consentScenePresent: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DepictsPerson'
     */
    readonly depictsPerson: $PropType['boolean'] | undefined;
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
     *   display name: 'EngagementOptimized'
     */
    readonly engagementOptimized: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExternalGpuRender'
     */
    readonly externalGpuRender: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FakeUrgency'
     */
    readonly fakeUrgency: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FullProposalNarration'
     */
    readonly fullProposalNarration: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Headline'
     */
    readonly headline: $PropType['string'] | undefined;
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
     *   display name: 'ManipulativeAudio'
     */
    readonly manipulativeAudio: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MusicBed'
     */
    readonly musicBed: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NarrationScript'
     */
    readonly narrationScript: $PropType['string'] | undefined;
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
    readonly presentationId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'R0RenderGated'
     */
    readonly r0RenderGated: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SceneCount'
     */
    readonly sceneCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ServerHeldKey'
     */
    readonly serverHeldKey: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceProposalId'
     */
    readonly sourceProposalId: $PropType['string'] | undefined;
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
     *   display name: 'VoiceClone'
     */
    readonly voiceClone: $PropType['boolean'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<PresentationPlan, PresentationPlan.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PresentationPlan.Props = keyof PresentationPlan.Props,
  > = $Osdk.Instance<PresentationPlan, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PresentationPlan.Props = keyof PresentationPlan.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PresentationPlan extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PresentationPlan';
  primaryKeyApiName: 'presentationId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PresentationPlan.ObjectSet;
    props: PresentationPlan.Props;
    linksType: PresentationPlan.Links;
    strictProps: PresentationPlan.StrictProps;
    requiredProps: 'presentationId';
    apiName: 'PresentationPlan';
    description: 'Deterministic, charter-bounded R0 offline presentation plan derived from an OssekaiProposal (clarity + resonance, never compliance engineering).';
    displayName: 'Presentation Plan';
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
      charterGates: $ObjectMetadata.Link<HibikiCharterGate, true>;
      narrationScripts: $ObjectMetadata.Link<NarrationScript, true>;
      sfxCues: $ObjectMetadata.Link<SfxCue, true>;
      sourceProposal: $ObjectMetadata.Link<OssekaiProposal, false>;
      storyboardScenes: $ObjectMetadata.Link<StoryboardScene, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'presentationId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'Audience'
       */
      audience: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BlobMime'
       */
      blobMime: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConsentScenePresent'
       */
      consentScenePresent: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DepictsPerson'
       */
      depictsPerson: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'EngagementOptimized'
       */
      engagementOptimized: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExternalGpuRender'
       */
      externalGpuRender: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FakeUrgency'
       */
      fakeUrgency: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FullProposalNarration'
       */
      fullProposalNarration: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Headline'
       */
      headline: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'ManipulativeAudio'
       */
      manipulativeAudio: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MusicBed'
       */
      musicBed: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NarrationScript'
       */
      narrationScript: $PropertyDef<'string', 'nullable', 'single'>;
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
      presentationId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'R0RenderGated'
       */
      r0RenderGated: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SceneCount'
       */
      sceneCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ServerHeldKey'
       */
      serverHeldKey: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceProposalId'
       */
      sourceProposalId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'VoiceClone'
       */
      voiceClone: $PropertyDef<'boolean', 'nullable', 'single'>;
    };
    rid: 'ri.PresentationPlan';
    status: 'ACTIVE';
    titleProperty: 'headline';
    type: 'object';
    visibility: undefined;
  };
}

export const PresentationPlan = {
  type: 'object',
  apiName: 'PresentationPlan',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'presentationId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PresentationPlan',
  },
} satisfies PresentationPlan & { internalDoNotUseMetadata: { rid: string } } as PresentationPlan;
