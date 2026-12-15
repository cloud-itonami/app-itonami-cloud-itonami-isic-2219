import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace screenEndOfLineDefects {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dimensionalDeviation: {
      displayName: 'DimensionalDeviation';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    flashWeightGrams: {
      displayName: 'FlashWeightGrams';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    porosityScore: {
      displayName: 'PorosityScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    screenedAt: {
      displayName: 'ScreenedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    screeningResult: {
      displayName: 'ScreeningResult';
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
   * Perform dimensional, porosity, and flash quality screening on a batch.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dimensionalDeviation: ActionParam.PrimitiveType<'double'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly flashWeightGrams?: ActionParam.PrimitiveType<'double'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly porosityScore: ActionParam.PrimitiveType<'double'>;

    readonly screenedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly screeningResult: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Perform dimensional, porosity, and flash quality screening on a batch.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: screenEndOfLineDefects.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<screenEndOfLineDefects.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Perform dimensional, porosity, and flash quality screening on a batch.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} dimensionalDeviation
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} [flashWeightGrams]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} porosityScore
 * @param {ActionParam.PrimitiveType<"timestamp">} [screenedAt]
 * @param {ActionParam.PrimitiveType<"string">} screeningResult
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface screenEndOfLineDefects extends ActionDefinition<screenEndOfLineDefects.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'screenEndOfLineDefects';
    description: 'Perform dimensional, porosity, and flash quality screening on a batch.';
    displayName: 'Screen End-of-Line Defects';
    modifiedEntities: {
      DefectScreeningRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: screenEndOfLineDefects.ParamsDefinition;
    rid: 'ri.action.screen-end-of-line-defects';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'screen-end-of-line-defects';

    signatures: screenEndOfLineDefects.Signatures;
  };
  apiName: 'screenEndOfLineDefects';
  type: 'action';
  unsanitizedApiName: 'screen-end-of-line-defects';
  osdkMetadata: typeof $osdkMetadata;
}

export const screenEndOfLineDefects: screenEndOfLineDefects = {
  apiName: 'screenEndOfLineDefects',
  type: 'action',
  unsanitizedApiName: 'screen-end-of-line-defects',
  osdkMetadata: $osdkMetadata,
};
