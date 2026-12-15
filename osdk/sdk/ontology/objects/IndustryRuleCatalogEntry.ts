import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { NationalAssociation } from './NationalAssociation.js';
import type { SourceDocument } from './SourceDocument.js';
import type { ComplianceFact } from './ComplianceFact.js';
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

export namespace IndustryRuleCatalogEntry {
  export type PropertyKeys =
    | 'createdAt'
    | 'datePrecision'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isVerified'
    | 'lastVerifiedAt'
    | 'ruleTitle'
    | 'sourceArticle'
    | 'sourceQuote'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly association: $SingleLinkAccessor<NationalAssociation>;
    readonly citedSources: SourceDocument.ObjectSet;
    readonly derivedFacts: ComplianceFact.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DatePrecision'
     */
    readonly datePrecision: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsVerified'
     */
    readonly isVerified: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastVerifiedAt'
     */
    readonly lastVerifiedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RuleTitle'
     */
    readonly ruleTitle: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceArticle'
     */
    readonly sourceArticle: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceQuote'
     */
    readonly sourceQuote: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<IndustryRuleCatalogEntry, IndustryRuleCatalogEntry.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof IndustryRuleCatalogEntry.Props = keyof IndustryRuleCatalogEntry.Props,
  > = $Osdk.Instance<IndustryRuleCatalogEntry, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof IndustryRuleCatalogEntry.Props = keyof IndustryRuleCatalogEntry.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface IndustryRuleCatalogEntry extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'IndustryRuleCatalogEntry';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: IndustryRuleCatalogEntry.ObjectSet;
    props: IndustryRuleCatalogEntry.Props;
    linksType: IndustryRuleCatalogEntry.Links;
    strictProps: IndustryRuleCatalogEntry.StrictProps;
    requiredProps: 'entityId';
    apiName: 'IndustryRuleCatalogEntry';
    description: 'A single verified industry self-regulatory rule entry within the CBI catalog, each carrying a verbatim source span, source article reference, and date precision.';
    displayName: 'Industry Rule Catalog Entry';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      association: $ObjectMetadata.Link<NationalAssociation, false>;
      citedSources: $ObjectMetadata.Link<SourceDocument, true>;
      derivedFacts: $ObjectMetadata.Link<ComplianceFact, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DatePrecision'
       */
      datePrecision: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsVerified'
       */
      isVerified: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastVerifiedAt'
       */
      lastVerifiedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RuleTitle'
       */
      ruleTitle: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceArticle'
       */
      sourceArticle: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceQuote'
       */
      sourceQuote: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.IndustryRuleCatalogEntry';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const IndustryRuleCatalogEntry = {
  type: 'object',
  apiName: 'IndustryRuleCatalogEntry',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.IndustryRuleCatalogEntry',
  },
} satisfies IndustryRuleCatalogEntry & { internalDoNotUseMetadata: { rid: string } } as IndustryRuleCatalogEntry;
