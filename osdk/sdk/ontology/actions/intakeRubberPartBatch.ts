import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace intakeRubberPartBatch {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batchCode: {
      displayName: 'BatchCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    compoundSpec: {
      displayName: 'CompoundSpec';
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
    intakeTimestamp: {
      displayName: 'IntakeTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    isAutoEligible: {
      displayName: 'IsAutoEligible';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    productClass: {
      displayName: 'ProductClass';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    quantity: {
      displayName: 'Quantity';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Register a new rubber-part-batch with directory patch normalization and phase-3 auto-eligibility check.
   */
  export interface Params {
    readonly batchCode: ActionParam.PrimitiveType<'string'>;

    readonly compoundSpec: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly intakeTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly isAutoEligible?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly productClass: ActionParam.PrimitiveType<'string'>;

    readonly quantity?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new rubber-part-batch with directory patch normalization and phase-3 auto-eligibility check.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: intakeRubberPartBatch.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<intakeRubberPartBatch.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a new rubber-part-batch with directory patch normalization and phase-3 auto-eligibility check.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} batchCode
 * @param {ActionParam.PrimitiveType<"string">} compoundSpec
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [intakeTimestamp]
 * @param {ActionParam.PrimitiveType<"boolean">} [isAutoEligible]
 * @param {ActionParam.PrimitiveType<"string">} productClass
 * @param {ActionParam.PrimitiveType<"integer">} [quantity]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface intakeRubberPartBatch extends ActionDefinition<intakeRubberPartBatch.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'intakeRubberPartBatch';
    description: 'Register a new rubber-part-batch with directory patch normalization and phase-3 auto-eligibility check.';
    displayName: 'Intake Rubber Part Batch';
    modifiedEntities: {
      RubberPartBatch: {
        created: true;
        modified: false;
      };
    };
    parameters: intakeRubberPartBatch.ParamsDefinition;
    rid: 'ri.action.intake-rubber-part-batch';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'intake-rubber-part-batch';

    signatures: intakeRubberPartBatch.Signatures;
  };
  apiName: 'intakeRubberPartBatch';
  type: 'action';
  unsanitizedApiName: 'intake-rubber-part-batch';
  osdkMetadata: typeof $osdkMetadata;
}

export const intakeRubberPartBatch: intakeRubberPartBatch = {
  apiName: 'intakeRubberPartBatch',
  type: 'action',
  unsanitizedApiName: 'intake-rubber-part-batch',
  osdkMetadata: $osdkMetadata,
};
