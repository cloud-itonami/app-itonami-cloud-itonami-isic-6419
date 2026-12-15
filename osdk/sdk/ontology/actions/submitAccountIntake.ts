import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitAccountIntake {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    applicantName: {
      displayName: 'ApplicantName';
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
    ibanNumber: {
      displayName: 'IbanNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    initialDepositAmount: {
      displayName: 'InitialDepositAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    isCorporateEntity: {
      displayName: 'IsCorporateEntity';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    submissionTimestamp: {
      displayName: 'SubmissionTimestamp';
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
   * Creates a new account intake record from the open-account form, validating IBAN checksum and identity fields.
   */
  export interface Params {
    readonly applicantName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ibanNumber: ActionParam.PrimitiveType<'string'>;

    readonly initialDepositAmount: ActionParam.PrimitiveType<'double'>;

    readonly isCorporateEntity?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly submissionTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new account intake record from the open-account form, validating IBAN checksum and identity fields.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitAccountIntake.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitAccountIntake.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new account intake record from the open-account form, validating IBAN checksum and identity fields.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} applicantName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} ibanNumber
 * @param {ActionParam.PrimitiveType<"double">} initialDepositAmount
 * @param {ActionParam.PrimitiveType<"boolean">} [isCorporateEntity]
 * @param {ActionParam.PrimitiveType<"timestamp">} [submissionTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitAccountIntake extends ActionDefinition<submitAccountIntake.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitAccountIntake';
    description: 'Creates a new account intake record from the open-account form, validating IBAN checksum and identity fields.';
    displayName: 'Submit Account Intake';
    modifiedEntities: {
      AccountIntakeRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: submitAccountIntake.ParamsDefinition;
    rid: 'ri.action.submit-account-intake';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-account-intake';

    signatures: submitAccountIntake.Signatures;
  };
  apiName: 'submitAccountIntake';
  type: 'action';
  unsanitizedApiName: 'submit-account-intake';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitAccountIntake: submitAccountIntake = {
  apiName: 'submitAccountIntake',
  type: 'action',
  unsanitizedApiName: 'submit-account-intake',
  osdkMetadata: $osdkMetadata,
};
