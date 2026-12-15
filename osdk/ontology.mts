import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-assoc-9411-gbr-cbi under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objIndustryRuleCatalogEntry = defineObject({
  apiName: "IndustryRuleCatalogEntry",
  displayName: "Industry Rule Catalog Entry",
  pluralDisplayName: "Industry Rule Catalog Entrys",
  description: "A single verified industry self-regulatory rule entry within the CBI catalog, each carrying a verbatim source span, source article reference, and date precision.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ruleTitle: str(),
    sourceQuote: str(),
    sourceArticle: str(),
    datePrecision: str(),
    isVerified: bool(),
    lastVerifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objNationalAssociation = defineObject({
  apiName: "NationalAssociation",
  displayName: "National Industry Association",
  pluralDisplayName: "National Industry Associations",
  description: "A national employers or professional membership organization aligned to ISIC 9411, such as CBI (GBR), Medef (FRA), or BDI (DEU).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    associationName: str(),
    iso3166Code: str(),
    isicCode: str(),
    entryCount: int(),
    campaignTick: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSourceDocument = defineObject({
  apiName: "SourceDocument",
  displayName: "Source Document",
  pluralDisplayName: "Source Documents",
  description: "A document or publication from which verbatim spans are extracted to support catalog entries.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    documentTitle: str(),
    publicationDate: ts(),
    documentUrl: str(),
    isPrimarySource: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceFact = defineObject({
  apiName: "ComplianceFact",
  displayName: "Compliance Fact",
  pluralDisplayName: "Compliance Facts",
  description: "A discrete compliance fact derived from a catalog entry, used in the cloud-itonami compliance-fact federation for regulatory transparency.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    factStatement: str(),
    confidenceScore: dbl(),
    factCategory: str(),
    isFederated: bool(),
    adrReference: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerRecord = defineObject({
  apiName: "AuditLedgerRecord",
  displayName: "Audit Ledger Record",
  pluralDisplayName: "Audit Ledger Records",
  description: "An immutable audit trail record capturing verification, mutation, or federation events for catalog entries and compliance facts.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventType: str(),
    eventTimestamp: ts(),
    actorId: str(),
    payloadHash: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCampaignEntry = defineObject({
  apiName: "CampaignEntry",
  displayName: "Campaign Entry",
  pluralDisplayName: "Campaign Entrys",
  description: "An entry in the 16-country major-economy campaign tracking the systematic expansion of the compliance-fact catalog across national associations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    campaignTick: int(),
    countryCode: str(),
    associationSlug: str(),
    isComplete: bool(),
    openedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAssociationHasCatalogEntry = defineLink({
  apiName: "associationHasCatalogEntry",
  one: {
    object: objNationalAssociation,
    metadata: {
      apiName: "catalogEntries",
      displayName: "catalogEntries",
      pluralDisplayName: "catalogEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIndustryRuleCatalogEntry,
    metadata: {
      apiName: "association",
      displayName: "association",
      pluralDisplayName: "association",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCatalogEntryCitesSource = defineLink({
  apiName: "catalogEntryCitesSource",
  one: {
    object: objIndustryRuleCatalogEntry,
    metadata: {
      apiName: "citedSources",
      displayName: "citedSources",
      pluralDisplayName: "citedSources",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSourceDocument,
    metadata: {
      apiName: "citingEntry",
      displayName: "citingEntry",
      pluralDisplayName: "citingEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCatalogEntryYieldsFact = defineLink({
  apiName: "catalogEntryYieldsFact",
  one: {
    object: objIndustryRuleCatalogEntry,
    metadata: {
      apiName: "derivedFacts",
      displayName: "derivedFacts",
      pluralDisplayName: "derivedFacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceFact,
    metadata: {
      apiName: "sourceEntry",
      displayName: "sourceEntry",
      pluralDisplayName: "sourceEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkComplianceFactHasAuditTrail = defineLink({
  apiName: "complianceFactHasAuditTrail",
  one: {
    object: objComplianceFact,
    metadata: {
      apiName: "auditRecords",
      displayName: "auditRecords",
      pluralDisplayName: "auditRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerRecord,
    metadata: {
      apiName: "auditedFact",
      displayName: "auditedFact",
      pluralDisplayName: "auditedFact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCampaignEntryCoversAssociation = defineLink({
  apiName: "campaignEntryCoversAssociation",
  one: {
    object: objCampaignEntry,
    metadata: {
      apiName: "coveredAssociations",
      displayName: "coveredAssociations",
      pluralDisplayName: "coveredAssociations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objNationalAssociation,
    metadata: {
      apiName: "campaignEntry",
      displayName: "campaignEntry",
      pluralDisplayName: "campaignEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionVerifyCatalogEntry = defineCreateObjectAction({
  objectType: objIndustryRuleCatalogEntry,
  apiName: "verify-catalog-entry",
  displayName: "Verify Catalog Entry",
  description: "Marks a catalog entry as individually verified against its source span, updating the isVerified flag and lastVerifiedAt timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ruleTitle: reqStr(),
    sourceQuote: reqStr(),
    sourceArticle: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPromoteComplianceFact = defineCreateObjectAction({
  objectType: objComplianceFact,
  apiName: "promote-compliance-fact",
  displayName: "Promote Compliance Fact to Federation",
  description: "Sets the isFederated flag to true and records the ADR reference, making the fact available in the cloud-itonami compliance-fact federation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    factStatement: reqStr(),
    confidenceScore: reqDbl(),
    factCategory: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordAuditEvent = defineCreateObjectAction({
  objectType: objAuditLedgerRecord,
  apiName: "record-audit-event",
  displayName: "Record Audit Event",
  description: "Appends an immutable audit ledger record capturing a verification, mutation, or federation event with payload hash for integrity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventType: reqStr(),
    eventTimestamp: reqTs(),
    actorId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionOpenCampaignEntry = defineCreateObjectAction({
  objectType: objCampaignEntry,
  apiName: "open-campaign-entry",
  displayName: "Open Campaign Entry",
  description: "Creates a new campaign entry for a national association at the next sequential tick in the 16-country major-economy campaign.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    campaignTick: reqInt(),
    countryCode: reqStr(),
    associationSlug: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLinkSourceDocument = defineCreateObjectAction({
  objectType: objSourceDocument,
  apiName: "link-source-document",
  displayName: "Link Source Document to Entry",
  description: "Establishes a citation link between a source document and an industry rule catalog entry, recording the verbatim span and page reference.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    documentTitle: reqStr(),
    publicationDate: reqTs(),
    documentUrl: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
