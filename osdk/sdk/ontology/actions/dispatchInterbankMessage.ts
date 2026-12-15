import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchInterbankMessage {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    amountInMinorUnits: {
      displayName: 'AmountInMinorUnits';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dispatchTimestamp: {
      displayName: 'DispatchTimestamp';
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
    isAcknowledged: {
      displayName: 'IsAcknowledged';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    messageType: {
      displayName: 'MessageType';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Formats and dispatches a SWIFT/CX message for interbank settlement of a posted transfer.
   */
  export interface Params {
    readonly amountInMinorUnits?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dispatchTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAcknowledged: ActionParam.PrimitiveType<'boolean'>;

    readonly messageType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Formats and dispatches a SWIFT/CX message for interbank settlement of a posted transfer.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchInterbankMessage.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchInterbankMessage.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Formats and dispatches a SWIFT/CX message for interbank settlement of a posted transfer.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [amountInMinorUnits]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} dispatchTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isAcknowledged
 * @param {ActionParam.PrimitiveType<"string">} messageType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface dispatchInterbankMessage extends ActionDefinition<dispatchInterbankMessage.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchInterbankMessage';
    description: 'Formats and dispatches a SWIFT/CX message for interbank settlement of a posted transfer.';
    displayName: 'Dispatch Interbank Message';
    modifiedEntities: {
      InterbankMessage: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchInterbankMessage.ParamsDefinition;
    rid: 'ri.action.dispatch-interbank-message';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-interbank-message';

    signatures: dispatchInterbankMessage.Signatures;
  };
  apiName: 'dispatchInterbankMessage';
  type: 'action';
  unsanitizedApiName: 'dispatch-interbank-message';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchInterbankMessage: dispatchInterbankMessage = {
  apiName: 'dispatchInterbankMessage',
  type: 'action',
  unsanitizedApiName: 'dispatch-interbank-message',
  osdkMetadata: $osdkMetadata,
};
