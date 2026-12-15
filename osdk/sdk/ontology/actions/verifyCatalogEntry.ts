import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyCatalogEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    datePrecision: {
      displayName: 'DatePrecision';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastVerifiedAt: {
      displayName: 'LastVerifiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ruleTitle: {
      displayName: 'RuleTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceArticle: {
      displayName: 'SourceArticle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceQuote: {
      displayName: 'SourceQuote';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Marks a catalog entry as individually verified against its source span, updating the isVerified flag and lastVerifiedAt timestamp.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly datePrecision?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastVerifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ruleTitle: ActionParam.PrimitiveType<'string'>;

    readonly sourceArticle: ActionParam.PrimitiveType<'string'>;

    readonly sourceQuote: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a catalog entry as individually verified against its source span, updating the isVerified flag and lastVerifiedAt timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyCatalogEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyCatalogEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a catalog entry as individually verified against its source span, updating the isVerified flag and lastVerifiedAt timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [datePrecision]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastVerifiedAt]
 * @param {ActionParam.PrimitiveType<"string">} ruleTitle
 * @param {ActionParam.PrimitiveType<"string">} sourceArticle
 * @param {ActionParam.PrimitiveType<"string">} sourceQuote
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyCatalogEntry extends ActionDefinition<verifyCatalogEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyCatalogEntry';
    description: 'Marks a catalog entry as individually verified against its source span, updating the isVerified flag and lastVerifiedAt timestamp.';
    displayName: 'Verify Catalog Entry';
    modifiedEntities: {
      IndustryRuleCatalogEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyCatalogEntry.ParamsDefinition;
    rid: 'ri.action.verify-catalog-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-catalog-entry';

    signatures: verifyCatalogEntry.Signatures;
  };
  apiName: 'verifyCatalogEntry';
  type: 'action';
  unsanitizedApiName: 'verify-catalog-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyCatalogEntry: verifyCatalogEntry = {
  apiName: 'verifyCatalogEntry',
  type: 'action',
  unsanitizedApiName: 'verify-catalog-entry',
  osdkMetadata: $osdkMetadata,
};
