import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runComplianceAssessment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assessmentTimestamp: {
      displayName: 'AssessmentTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    isApproved: {
      displayName: 'IsApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    riskRating: {
      displayName: 'RiskRating';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    screeningScore: {
      displayName: 'ScreeningScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Executes the DMN transfer-eligibility decision table against an intake record to produce a risk rating and approval decision.
   */
  export interface Params {
    readonly assessmentTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly riskRating: ActionParam.PrimitiveType<'string'>;

    readonly screeningScore: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Executes the DMN transfer-eligibility decision table against an intake record to produce a risk rating and approval decision.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runComplianceAssessment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runComplianceAssessment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Executes the DMN transfer-eligibility decision table against an intake record to produce a risk rating and approval decision.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} assessmentTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isApproved]
 * @param {ActionParam.PrimitiveType<"string">} riskRating
 * @param {ActionParam.PrimitiveType<"double">} screeningScore
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface runComplianceAssessment extends ActionDefinition<runComplianceAssessment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runComplianceAssessment';
    description: 'Executes the DMN transfer-eligibility decision table against an intake record to produce a risk rating and approval decision.';
    displayName: 'Run Compliance Assessment';
    modifiedEntities: {
      ComplianceAssessment: {
        created: true;
        modified: false;
      };
    };
    parameters: runComplianceAssessment.ParamsDefinition;
    rid: 'ri.action.run-compliance-assessment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-compliance-assessment';

    signatures: runComplianceAssessment.Signatures;
  };
  apiName: 'runComplianceAssessment';
  type: 'action';
  unsanitizedApiName: 'run-compliance-assessment';
  osdkMetadata: typeof $osdkMetadata;
}

export const runComplianceAssessment: runComplianceAssessment = {
  apiName: 'runComplianceAssessment',
  type: 'action',
  unsanitizedApiName: 'run-compliance-assessment',
  osdkMetadata: $osdkMetadata,
};
