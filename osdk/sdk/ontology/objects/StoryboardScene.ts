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

export namespace StoryboardScene {
  export type PropertyKeys =
    | 'dryRunVerified'
    | 'egressPermitted'
    | 'executionMode'
    | 'isConsentCard'
    | 'isFinalScene'
    | 'optOutLinkPresent'
    | 'presentationId'
    | 'role'
    | 'sceneId'
    | 'sceneName'
    | 'sceneOrder'
    | 'status'
    | 'text'
    | 'validationDigest'
    | 'verifiedAt';

  export interface Links {
    readonly presentationPlan: $SingleLinkAccessor<PresentationPlan>;
  }

  export interface Props {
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
     *   display name: 'IsConsentCard'
     */
    readonly isConsentCard: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsFinalScene'
     */
    readonly isFinalScene: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OptOutLinkPresent'
     */
    readonly optOutLinkPresent: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PresentationId'
     */
    readonly presentationId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Role'
     */
    readonly role: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SceneId'
     */
    readonly sceneId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'SceneName'
     */
    readonly sceneName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SceneOrder'
     */
    readonly sceneOrder: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Status'
     */
    readonly status: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Text'
     */
    readonly text: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<StoryboardScene, StoryboardScene.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof StoryboardScene.Props = keyof StoryboardScene.Props,
  > = $Osdk.Instance<StoryboardScene, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof StoryboardScene.Props = keyof StoryboardScene.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface StoryboardScene extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'StoryboardScene';
  primaryKeyApiName: 'sceneId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: StoryboardScene.ObjectSet;
    props: StoryboardScene.Props;
    linksType: StoryboardScene.Links;
    strictProps: StoryboardScene.StrictProps;
    requiredProps: 'sceneId';
    apiName: 'StoryboardScene';
    description: 'Deterministic storyboard scene (context -> finding -> stakes -> proposed -> consent); the final scene is always the consent/opt-out card.';
    displayName: 'Storyboard Scene';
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
    primaryKeyApiName: 'sceneId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'IsConsentCard'
       */
      isConsentCard: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsFinalScene'
       */
      isFinalScene: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OptOutLinkPresent'
       */
      optOutLinkPresent: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PresentationId'
       */
      presentationId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Role'
       */
      role: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SceneId'
       */
      sceneId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SceneName'
       */
      sceneName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SceneOrder'
       */
      sceneOrder: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Status'
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Text'
       */
      text: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.StoryboardScene';
    status: 'ACTIVE';
    titleProperty: 'sceneName';
    type: 'object';
    visibility: undefined;
  };
}

export const StoryboardScene = {
  type: 'object',
  apiName: 'StoryboardScene',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'sceneId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.StoryboardScene',
  },
} satisfies StoryboardScene & { internalDoNotUseMetadata: { rid: string } } as StoryboardScene;
