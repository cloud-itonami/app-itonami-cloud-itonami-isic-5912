export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-5912" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-591-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.motionpicturepostproduction" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic5912" as const;
export const ONTOLOGY_DISPLAY_NAME = "Post-Production Coordination Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for motion-picture, video and television post-production back-office operations (editing, VFX, sound mixing, color grading) under ISIC Rev.4 class 5912, with a three-check Governor e" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/motion-picture-post-production-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProductionProject": "entityId",
  "ProductionOperation": "entityId",
  "GovernorDecision": "entityId",
  "ContentConcern": "entityId",
  "DeliverySchedule": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "log-production-record": {
    "objectType": "ProductionOperation",
    "primaryKey": "entityId"
  },
  "schedule-production-operation": {
    "objectType": "ProductionOperation",
    "primaryKey": "entityId"
  },
  "coordinate-delivery": {
    "objectType": "DeliverySchedule",
    "primaryKey": "entityId"
  },
  "flag-content-concern": {
    "objectType": "ContentConcern",
    "primaryKey": "entityId"
  },
  "governor-decide": {
    "objectType": "GovernorDecision",
    "primaryKey": "entityId"
  },
  "record-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
