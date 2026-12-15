export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-2219" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-221-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.rubberproductsmanufacture" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic2219" as const;
export const ONTOLOGY_DISPLAY_NAME = "Rubber Products Manufacturing Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 2219 rubber-part-batch intake, material-spec verification, defect screening, compression-set-test verification, and Rubber Compound Test Certificate issuance." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/rubber-products-manufacture-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RubberPartBatch": "entityId",
  "MaterialSpecEvidence": "entityId",
  "DefectScreeningRecord": "entityId",
  "CompressionSetTestMission": "entityId",
  "RubberCompoundCertificate": "entityId",
  "ProductionPhase": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "intake-rubber-part-batch": {
    "objectType": "RubberPartBatch",
    "primaryKey": "entityId"
  },
  "verify-material-spec-evidence": {
    "objectType": "MaterialSpecEvidence",
    "primaryKey": "entityId"
  },
  "screen-end-of-line-defects": {
    "objectType": "DefectScreeningRecord",
    "primaryKey": "entityId"
  },
  "launch-compression-set-test": {
    "objectType": "CompressionSetTestMission",
    "primaryKey": "entityId"
  },
  "issue-rubber-compound-certificate": {
    "objectType": "RubberCompoundCertificate",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
