export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-6419" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-641-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.communitymonetaryintermediation" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic6419" as const;
export const ONTOLOGY_DISPLAY_NAME = "Community Monetary Intermediation Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 6419 monetary intermediation actors covering account intake, AML/KYC compliance, sanctions screening, settlement posting, and interbank-message dispatch." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/community-monetary-intermediation-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "AccountIntakeRecord": "entityId",
  "ComplianceAssessment": "entityId",
  "SanctionsScreeningResult": "entityId",
  "SettlementPosting": "entityId",
  "InterbankMessage": "entityId",
  "GovernorPolicy": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "submit-account-intake": {
    "objectType": "AccountIntakeRecord",
    "primaryKey": "entityId"
  },
  "run-compliance-assessment": {
    "objectType": "ComplianceAssessment",
    "primaryKey": "entityId"
  },
  "execute-sanctions-screening": {
    "objectType": "SanctionsScreeningResult",
    "primaryKey": "entityId"
  },
  "post-settlement-entry": {
    "objectType": "SettlementPosting",
    "primaryKey": "entityId"
  },
  "dispatch-interbank-message": {
    "objectType": "InterbankMessage",
    "primaryKey": "entityId"
  },
  "activate-governor-policy": {
    "objectType": "GovernorPolicy",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
