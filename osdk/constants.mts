export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-assoc-9411-gbr-cbi" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-assoc-94-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.gbrcbiindustryrulecatalog" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiAssoc9411GbrCb" as const;
export const ONTOLOGY_DISPLAY_NAME = "CBI Industry Self-Regulatory Rule Catalog" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the CBI (Confederation of British Industry) industry self-regulatory rule catalog aligned to ISIC 9411, tracking verbatim source spans, date precision, and compliance facts across the UK" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/gbr-cbi-industry-rule-catalog-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "IndustryRuleCatalogEntry": "entityId",
  "NationalAssociation": "entityId",
  "SourceDocument": "entityId",
  "ComplianceFact": "entityId",
  "AuditLedgerRecord": "entityId",
  "CampaignEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "verify-catalog-entry": {
    "objectType": "IndustryRuleCatalogEntry",
    "primaryKey": "entityId"
  },
  "promote-compliance-fact": {
    "objectType": "ComplianceFact",
    "primaryKey": "entityId"
  },
  "record-audit-event": {
    "objectType": "AuditLedgerRecord",
    "primaryKey": "entityId"
  },
  "open-campaign-entry": {
    "objectType": "CampaignEntry",
    "primaryKey": "entityId"
  },
  "link-source-document": {
    "objectType": "SourceDocument",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
