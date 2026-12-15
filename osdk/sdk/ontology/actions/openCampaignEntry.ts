import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace openCampaignEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    associationSlug: {
      displayName: 'AssociationSlug';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    campaignTick: {
      displayName: 'CampaignTick';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    countryCode: {
      displayName: 'CountryCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isComplete: {
      displayName: 'IsComplete';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    openedAt: {
      displayName: 'OpenedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Creates a new campaign entry for a national association at the next sequential tick in the 16-country major-economy campaign.
   */
  export interface Params {
    readonly associationSlug: ActionParam.PrimitiveType<'string'>;

    readonly campaignTick: ActionParam.PrimitiveType<'integer'>;

    readonly countryCode: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isComplete?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly openedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new campaign entry for a national association at the next sequential tick in the 16-country major-economy campaign.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: openCampaignEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<openCampaignEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new campaign entry for a national association at the next sequential tick in the 16-country major-economy campaign.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} associationSlug
 * @param {ActionParam.PrimitiveType<"integer">} campaignTick
 * @param {ActionParam.PrimitiveType<"string">} countryCode
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isComplete]
 * @param {ActionParam.PrimitiveType<"timestamp">} [openedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface openCampaignEntry extends ActionDefinition<openCampaignEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'openCampaignEntry';
    description: 'Creates a new campaign entry for a national association at the next sequential tick in the 16-country major-economy campaign.';
    displayName: 'Open Campaign Entry';
    modifiedEntities: {
      CampaignEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: openCampaignEntry.ParamsDefinition;
    rid: 'ri.action.open-campaign-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'open-campaign-entry';

    signatures: openCampaignEntry.Signatures;
  };
  apiName: 'openCampaignEntry';
  type: 'action';
  unsanitizedApiName: 'open-campaign-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const openCampaignEntry: openCampaignEntry = {
  apiName: 'openCampaignEntry',
  type: 'action',
  unsanitizedApiName: 'open-campaign-entry',
  osdkMetadata: $osdkMetadata,
};
