import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

import type {
  InterfaceDefinition as $InterfaceDefinition,
  InterfaceMetadata as $InterfaceMetadata,
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export type OsdkObjectLinks$HibikiGovernedArtifact = {};

export namespace HibikiGovernedArtifact {
  export type PropertyKeys = 'egressPermitted' | 'executionMode' | 'status' | 'validationDigest';

  export interface Props {
    /**
     *   display name: 'Egress Permitted',
     *
     *   description: Green-Cross ADR-2608130100 egress flag; defaults to false (fail-closed).
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   display name: 'Execution Mode',
     *
     *   description: Palantir OSDK governed execution mode (VALIDATE_ONLY or VALIDATE_AND_EXECUTE).
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   display name: 'Governance Status',
     *
     *   description: Fail-closed OSDK governance status.
     */
    readonly status: $PropType['string'] | undefined;
    /**
     *   display name: 'Validation Digest',
     *
     *   description: Canonical SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<HibikiGovernedArtifact, HibikiGovernedArtifact.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof HibikiGovernedArtifact.Props = keyof HibikiGovernedArtifact.Props,
  > = $Osdk.Instance<HibikiGovernedArtifact, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof HibikiGovernedArtifact.Props = keyof HibikiGovernedArtifact.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface HibikiGovernedArtifact extends $InterfaceDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'interface';
  apiName: 'HibikiGovernedArtifact';
  __DefinitionMetadata?: {
    objectSet: HibikiGovernedArtifact.ObjectSet;
    props: HibikiGovernedArtifact.Props;
    linksType: OsdkObjectLinks$HibikiGovernedArtifact;
    strictProps: HibikiGovernedArtifact.StrictProps;
    apiName: 'HibikiGovernedArtifact';
    description: 'Common interface for cloud-itonami/app-itonami-hibiki (Hibiki 響) objects governed under charter gates H1-H8 (ADR-2606241600), Green-Cross (ADR-2608130100), and Credential Cards (ADR-0093).';
    displayName: 'Hibiki Governed Artifact';
    implementedBy: [];
    implements: [];
    links: {};
    properties: {
      /**
       *   display name: 'Egress Permitted',
       *
       *   description: Green-Cross ADR-2608130100 egress flag; defaults to false (fail-closed).
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   display name: 'Execution Mode',
       *
       *   description: Palantir OSDK governed execution mode (VALIDATE_ONLY or VALIDATE_AND_EXECUTE).
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   display name: 'Governance Status',
       *
       *   description: Fail-closed OSDK governance status.
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   display name: 'Validation Digest',
       *
       *   description: Canonical SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.interface.HibikiGovernedArtifact';
    type: 'interface';
  };
}

export const HibikiGovernedArtifact = {
  type: 'interface',
  apiName: 'HibikiGovernedArtifact',
  osdkMetadata: $osdkMetadata,
  internalDoNotUseMetadata: {
    rid: 'ri.interface.HibikiGovernedArtifact',
  },
} satisfies HibikiGovernedArtifact & { internalDoNotUseMetadata: { rid: string } } as HibikiGovernedArtifact;
