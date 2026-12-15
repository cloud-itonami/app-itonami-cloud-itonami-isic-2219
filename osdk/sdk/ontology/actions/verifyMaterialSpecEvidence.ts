import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyMaterialSpecEvidence {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    checklistStatus: {
      displayName: 'ChecklistStatus';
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
    evidenceCount: {
      displayName: 'EvidenceCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    isConformant: {
      displayName: 'IsConformant';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    verifiedAt: {
      displayName: 'VerifiedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
  };

  /**
   * Run per-product-class material-spec evidence checklist verification for a batch.
   */
  export interface Params {
    readonly checklistStatus: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly evidenceCount: ActionParam.PrimitiveType<'integer'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isConformant?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verifiedAt: ActionParam.PrimitiveType<'timestamp'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Run per-product-class material-spec evidence checklist verification for a batch.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyMaterialSpecEvidence.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyMaterialSpecEvidence.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Run per-product-class material-spec evidence checklist verification for a batch.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} checklistStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"integer">} evidenceCount
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isConformant]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} verifiedAt
 */
export interface verifyMaterialSpecEvidence extends ActionDefinition<verifyMaterialSpecEvidence.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyMaterialSpecEvidence';
    description: 'Run per-product-class material-spec evidence checklist verification for a batch.';
    displayName: 'Verify Material Spec Evidence';
    modifiedEntities: {
      MaterialSpecEvidence: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyMaterialSpecEvidence.ParamsDefinition;
    rid: 'ri.action.verify-material-spec-evidence';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-material-spec-evidence';

    signatures: verifyMaterialSpecEvidence.Signatures;
  };
  apiName: 'verifyMaterialSpecEvidence';
  type: 'action';
  unsanitizedApiName: 'verify-material-spec-evidence';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyMaterialSpecEvidence: verifyMaterialSpecEvidence = {
  apiName: 'verifyMaterialSpecEvidence',
  type: 'action',
  unsanitizedApiName: 'verify-material-spec-evidence',
  osdkMetadata: $osdkMetadata,
};
