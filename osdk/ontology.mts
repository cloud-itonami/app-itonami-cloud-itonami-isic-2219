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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-2219 under ADR-2608130100 and ADR-0093.",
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

export const objRubberPartBatch = defineObject({
  apiName: "RubberPartBatch",
  displayName: "Rubber Part Batch",
  pluralDisplayName: "Rubber Part Batchs",
  description: "A manufactured lot of molded or extruded rubber parts of one compound/spec, either electronics/consumer gasket-and-case or automotive rubber-component.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    batchCode: str(),
    compoundSpec: str(),
    productClass: str(),
    intakeTimestamp: ts(),
    isAutoEligible: bool(),
    quantity: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaterialSpecEvidence = defineObject({
  apiName: "MaterialSpecEvidence",
  displayName: "Material Spec Evidence",
  pluralDisplayName: "Material Spec Evidences",
  description: "Per-product-class material-spec evidence checklist verifying compound and raw-material conformance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    checklistStatus: str(),
    verifiedAt: ts(),
    evidenceCount: int(),
    isConformant: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDefectScreeningRecord = defineObject({
  apiName: "DefectScreeningRecord",
  displayName: "Defect Screening Record",
  pluralDisplayName: "Defect Screening Records",
  description: "End-of-line dimensional, porosity, and flash quality screening result for a batch.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    screeningResult: str(),
    dimensionalDeviation: dbl(),
    porosityScore: dbl(),
    flashWeightGrams: dbl(),
    screenedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCompressionSetTestMission = defineObject({
  apiName: "CompressionSetTestMission",
  displayName: "Compression Set Test Mission",
  pluralDisplayName: "Compression Set Test Missions",
  description: "Robot ASTM D395 compression-set-test verification mission for a batch.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    testStatus: str(),
    compressionSetPercent: dbl(),
    testDurationHours: int(),
    startedAt: ts(),
    robotId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRubberCompoundCertificate = defineObject({
  apiName: "RubberCompoundCertificate",
  displayName: "Rubber Compound Test Certificate",
  pluralDisplayName: "Rubber Compound Test Certificates",
  description: "Finalized Rubber Compound Test Certificate for a batch after all verification steps pass.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    certificateNumber: str(),
    issuedAt: ts(),
    isFinalized: bool(),
    expiryDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProductionPhase = defineObject({
  apiName: "ProductionPhase",
  displayName: "Production Phase",
  pluralDisplayName: "Production Phases",
  description: "A named phase in the rubber-part-batch production pipeline (intake, verify, screen, test, certify).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseName: str(),
    phaseOrder: int(),
    isCompleted: bool(),
    completedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBatchHasEvidence = defineLink({
  apiName: "batchHasEvidence",
  one: {
    object: objRubberPartBatch,
    metadata: {
      apiName: "evidenceRecords",
      displayName: "evidenceRecords",
      pluralDisplayName: "evidenceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaterialSpecEvidence,
    metadata: {
      apiName: "parentBatch",
      displayName: "parentBatch",
      pluralDisplayName: "parentBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBatchHasScreening = defineLink({
  apiName: "batchHasScreening",
  one: {
    object: objRubberPartBatch,
    metadata: {
      apiName: "screeningRecords",
      displayName: "screeningRecords",
      pluralDisplayName: "screeningRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDefectScreeningRecord,
    metadata: {
      apiName: "parentBatch",
      displayName: "parentBatch",
      pluralDisplayName: "parentBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBatchHasTestMission = defineLink({
  apiName: "batchHasTestMission",
  one: {
    object: objRubberPartBatch,
    metadata: {
      apiName: "testMissions",
      displayName: "testMissions",
      pluralDisplayName: "testMissions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCompressionSetTestMission,
    metadata: {
      apiName: "parentBatch",
      displayName: "parentBatch",
      pluralDisplayName: "parentBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBatchHasCertificate = defineLink({
  apiName: "batchHasCertificate",
  one: {
    object: objRubberPartBatch,
    metadata: {
      apiName: "certificates",
      displayName: "certificates",
      pluralDisplayName: "certificates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRubberCompoundCertificate,
    metadata: {
      apiName: "parentBatch",
      displayName: "parentBatch",
      pluralDisplayName: "parentBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBatchHasPhase = defineLink({
  apiName: "batchHasPhase",
  one: {
    object: objRubberPartBatch,
    metadata: {
      apiName: "phases",
      displayName: "phases",
      pluralDisplayName: "phases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionPhase,
    metadata: {
      apiName: "parentBatch",
      displayName: "parentBatch",
      pluralDisplayName: "parentBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionIntakeRubberPartBatch = defineCreateObjectAction({
  objectType: objRubberPartBatch,
  apiName: "intake-rubber-part-batch",
  displayName: "Intake Rubber Part Batch",
  description: "Register a new rubber-part-batch with directory patch normalization and phase-3 auto-eligibility check.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    batchCode: reqStr(),
    compoundSpec: reqStr(),
    productClass: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyMaterialSpecEvidence = defineCreateObjectAction({
  objectType: objMaterialSpecEvidence,
  apiName: "verify-material-spec-evidence",
  displayName: "Verify Material Spec Evidence",
  description: "Run per-product-class material-spec evidence checklist verification for a batch.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    checklistStatus: reqStr(),
    verifiedAt: reqTs(),
    evidenceCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScreenEndOfLineDefects = defineCreateObjectAction({
  objectType: objDefectScreeningRecord,
  apiName: "screen-end-of-line-defects",
  displayName: "Screen End-of-Line Defects",
  description: "Perform dimensional, porosity, and flash quality screening on a batch.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    screeningResult: reqStr(),
    dimensionalDeviation: reqDbl(),
    porosityScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLaunchCompressionSetTest = defineCreateObjectAction({
  objectType: objCompressionSetTestMission,
  apiName: "launch-compression-set-test",
  displayName: "Launch Compression Set Test",
  description: "Schedule and initiate a robot ASTM D395 compression-set-test verification mission.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    testStatus: reqStr(),
    compressionSetPercent: reqDbl(),
    testDurationHours: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueRubberCompoundCertificate = defineCreateObjectAction({
  objectType: objRubberCompoundCertificate,
  apiName: "issue-rubber-compound-certificate",
  displayName: "Issue Rubber Compound Certificate",
  description: "Finalize and issue a Rubber Compound Test Certificate after all verification steps pass.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    certificateNumber: reqStr(),
    issuedAt: reqTs(),
    isFinalized: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
