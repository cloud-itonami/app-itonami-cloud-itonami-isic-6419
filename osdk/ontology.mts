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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-6419 under ADR-2608130100 and ADR-0093.",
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

export const objAccountIntakeRecord = defineObject({
  apiName: "AccountIntakeRecord",
  displayName: "Account Intake Record",
  pluralDisplayName: "Account Intake Records",
  description: "Represents a new account application submitted through the open-account BPMN process, capturing depositor identity and initial deposit details.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    applicantName: str(),
    ibanNumber: str(),
    initialDepositAmount: dbl(),
    submissionTimestamp: ts(),
    isCorporateEntity: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceAssessment = defineObject({
  apiName: "ComplianceAssessment",
  displayName: "AML/KYC Compliance Assessment",
  pluralDisplayName: "AML/KYC Compliance Assessments",
  description: "Tracks the outcome of anti-money-laundering and know-your-customer screening for a given account intake.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    riskRating: str(),
    screeningScore: dbl(),
    assessmentTimestamp: ts(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSanctionsScreeningResult = defineObject({
  apiName: "SanctionsScreeningResult",
  displayName: "Sanctions Screening Result",
  pluralDisplayName: "Sanctions Screening Results",
  description: "Records the outcome of OFAC/EU/UN sanctions list screening against a party involved in a monetary intermediation operation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    screenedPartyName: str(),
    matchCount: int(),
    screeningTimestamp: ts(),
    isCleared: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSettlementPosting = defineObject({
  apiName: "SettlementPosting",
  displayName: "Settlement Posting",
  pluralDisplayName: "Settlement Postings",
  description: "An immutable ledger entry recording a monetary transfer or deposit posting within the community banking system.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceIban: str(),
    targetIban: str(),
    postedAmount: dbl(),
    postingTimestamp: ts(),
    isReversed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInterbankMessage = defineObject({
  apiName: "InterbankMessage",
  displayName: "Interbank Message",
  pluralDisplayName: "Interbank Messages",
  description: "A SWIFT/CX-format message dispatched for interbank settlement between monetary intermediation institutions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    messageType: str(),
    dispatchTimestamp: ts(),
    isAcknowledged: bool(),
    amountInMinorUnits: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorPolicy = defineObject({
  apiName: "GovernorPolicy",
  displayName: "Governor Policy",
  pluralDisplayName: "Governor Policys",
  description: "A governance rule managed by the monetary-intermediation-governor that constrains or authorizes operations within the ontology.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyName: str(),
    maxTransferAmount: dbl(),
    isActive: bool(),
    effectiveTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHasComplianceAssessment = defineLink({
  apiName: "hasComplianceAssessment",
  one: {
    object: objAccountIntakeRecord,
    metadata: {
      apiName: "intakeRecords",
      displayName: "intakeRecords",
      pluralDisplayName: "intakeRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceAssessment,
    metadata: {
      apiName: "complianceAssessments",
      displayName: "complianceAssessments",
      pluralDisplayName: "complianceAssessments",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTriggersSanctionsScreening = defineLink({
  apiName: "triggersSanctionsScreening",
  one: {
    object: objComplianceAssessment,
    metadata: {
      apiName: "screeningResults",
      displayName: "screeningResults",
      pluralDisplayName: "screeningResults",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSanctionsScreeningResult,
    metadata: {
      apiName: "complianceAssessment",
      displayName: "complianceAssessment",
      pluralDisplayName: "complianceAssessment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProducesSettlementPosting = defineLink({
  apiName: "producesSettlementPosting",
  one: {
    object: objSanctionsScreeningResult,
    metadata: {
      apiName: "settlementPostings",
      displayName: "settlementPostings",
      pluralDisplayName: "settlementPostings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSettlementPosting,
    metadata: {
      apiName: "sanctionsScreeningResult",
      displayName: "sanctionsScreeningResult",
      pluralDisplayName: "sanctionsScreeningResult",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDispatchesInterbankMessage = defineLink({
  apiName: "dispatchesInterbankMessage",
  one: {
    object: objSettlementPosting,
    metadata: {
      apiName: "interbankMessages",
      displayName: "interbankMessages",
      pluralDisplayName: "interbankMessages",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInterbankMessage,
    metadata: {
      apiName: "settlementPosting",
      displayName: "settlementPosting",
      pluralDisplayName: "settlementPosting",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernedbyPolicy = defineLink({
  apiName: "governedbyPolicy",
  one: {
    object: objSettlementPosting,
    metadata: {
      apiName: "governedPostings",
      displayName: "governedPostings",
      pluralDisplayName: "governedPostings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorPolicy,
    metadata: {
      apiName: "governingPolicy",
      displayName: "governingPolicy",
      pluralDisplayName: "governingPolicy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSubmitAccountIntake = defineCreateObjectAction({
  objectType: objAccountIntakeRecord,
  apiName: "submit-account-intake",
  displayName: "Submit Account Intake",
  description: "Creates a new account intake record from the open-account form, validating IBAN checksum and identity fields.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    applicantName: reqStr(),
    ibanNumber: reqStr(),
    initialDepositAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunComplianceAssessment = defineCreateObjectAction({
  objectType: objComplianceAssessment,
  apiName: "run-compliance-assessment",
  displayName: "Run Compliance Assessment",
  description: "Executes the DMN transfer-eligibility decision table against an intake record to produce a risk rating and approval decision.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    riskRating: reqStr(),
    screeningScore: reqDbl(),
    assessmentTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteSanctionsScreening = defineCreateObjectAction({
  objectType: objSanctionsScreeningResult,
  apiName: "execute-sanctions-screening",
  displayName: "Execute Sanctions Screening",
  description: "Screens the applicant and counterparty against OFAC, EU, and UN sanctions lists and records match results.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    screenedPartyName: reqStr(),
    matchCount: reqInt(),
    screeningTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPostSettlementEntry = defineCreateObjectAction({
  objectType: objSettlementPosting,
  apiName: "post-settlement-entry",
  displayName: "Post Settlement Entry",
  description: "Posts an immutable ledger entry for a cleared transfer, enforcing governor policy limits before commit.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceIban: reqStr(),
    targetIban: reqStr(),
    postedAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchInterbankMessage = defineCreateObjectAction({
  objectType: objInterbankMessage,
  apiName: "dispatch-interbank-message",
  displayName: "Dispatch Interbank Message",
  description: "Formats and dispatches a SWIFT/CX message for interbank settlement of a posted transfer.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    messageType: reqStr(),
    dispatchTimestamp: reqTs(),
    isAcknowledged: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateGovernorPolicy = defineCreateObjectAction({
  objectType: objGovernorPolicy,
  apiName: "activate-governor-policy",
  displayName: "Activate Governor Policy",
  description: "Enables or updates a governance policy to constrain settlement limits and transfer eligibility rules.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    policyName: reqStr(),
    maxTransferAmount: reqDbl(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
