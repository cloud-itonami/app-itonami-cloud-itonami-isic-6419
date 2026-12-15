import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace executeSanctionsScreening {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    isCleared: {
      displayName: 'IsCleared';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    matchCount: {
      displayName: 'MatchCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    screenedPartyName: {
      displayName: 'ScreenedPartyName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    screeningTimestamp: {
      displayName: 'ScreeningTimestamp';
      multiplicity: false;
      nullable: false;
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
   * Screens the applicant and counterparty against OFAC, EU, and UN sanctions lists and records match results.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCleared?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly matchCount: ActionParam.PrimitiveType<'integer'>;

    readonly screenedPartyName: ActionParam.PrimitiveType<'string'>;

    readonly screeningTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Screens the applicant and counterparty against OFAC, EU, and UN sanctions lists and records match results.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: executeSanctionsScreening.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<executeSanctionsScreening.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Screens the applicant and counterparty against OFAC, EU, and UN sanctions lists and records match results.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCleared]
 * @param {ActionParam.PrimitiveType<"integer">} matchCount
 * @param {ActionParam.PrimitiveType<"string">} screenedPartyName
 * @param {ActionParam.PrimitiveType<"timestamp">} screeningTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface executeSanctionsScreening extends ActionDefinition<executeSanctionsScreening.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'executeSanctionsScreening';
    description: 'Screens the applicant and counterparty against OFAC, EU, and UN sanctions lists and records match results.';
    displayName: 'Execute Sanctions Screening';
    modifiedEntities: {
      SanctionsScreeningResult: {
        created: true;
        modified: false;
      };
    };
    parameters: executeSanctionsScreening.ParamsDefinition;
    rid: 'ri.action.execute-sanctions-screening';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'execute-sanctions-screening';

    signatures: executeSanctionsScreening.Signatures;
  };
  apiName: 'executeSanctionsScreening';
  type: 'action';
  unsanitizedApiName: 'execute-sanctions-screening';
  osdkMetadata: typeof $osdkMetadata;
}

export const executeSanctionsScreening: executeSanctionsScreening = {
  apiName: 'executeSanctionsScreening',
  type: 'action',
  unsanitizedApiName: 'execute-sanctions-screening',
  osdkMetadata: $osdkMetadata,
};
