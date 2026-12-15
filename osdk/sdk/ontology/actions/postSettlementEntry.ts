import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace postSettlementEntry {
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
    isReversed: {
      displayName: 'IsReversed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    postedAmount: {
      displayName: 'PostedAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    postingTimestamp: {
      displayName: 'PostingTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    sourceIban: {
      displayName: 'SourceIban';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    targetIban: {
      displayName: 'TargetIban';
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
   * Posts an immutable ledger entry for a cleared transfer, enforcing governor policy limits before commit.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isReversed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly postedAmount: ActionParam.PrimitiveType<'double'>;

    readonly postingTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly sourceIban: ActionParam.PrimitiveType<'string'>;

    readonly targetIban: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Posts an immutable ledger entry for a cleared transfer, enforcing governor policy limits before commit.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: postSettlementEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<postSettlementEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Posts an immutable ledger entry for a cleared transfer, enforcing governor policy limits before commit.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [isReversed]
 * @param {ActionParam.PrimitiveType<"double">} postedAmount
 * @param {ActionParam.PrimitiveType<"timestamp">} [postingTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} sourceIban
 * @param {ActionParam.PrimitiveType<"string">} targetIban
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface postSettlementEntry extends ActionDefinition<postSettlementEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'postSettlementEntry';
    description: 'Posts an immutable ledger entry for a cleared transfer, enforcing governor policy limits before commit.';
    displayName: 'Post Settlement Entry';
    modifiedEntities: {
      SettlementPosting: {
        created: true;
        modified: false;
      };
    };
    parameters: postSettlementEntry.ParamsDefinition;
    rid: 'ri.action.post-settlement-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'post-settlement-entry';

    signatures: postSettlementEntry.Signatures;
  };
  apiName: 'postSettlementEntry';
  type: 'action';
  unsanitizedApiName: 'post-settlement-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const postSettlementEntry: postSettlementEntry = {
  apiName: 'postSettlementEntry',
  type: 'action',
  unsanitizedApiName: 'post-settlement-entry',
  osdkMetadata: $osdkMetadata,
};
