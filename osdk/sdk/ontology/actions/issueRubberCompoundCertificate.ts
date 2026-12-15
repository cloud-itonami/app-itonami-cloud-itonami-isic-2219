import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace issueRubberCompoundCertificate {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    certificateNumber: {
      displayName: 'CertificateNumber';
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
    expiryDate: {
      displayName: 'ExpiryDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isFinalized: {
      displayName: 'IsFinalized';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    issuedAt: {
      displayName: 'IssuedAt';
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
   * Finalize and issue a Rubber Compound Test Certificate after all verification steps pass.
   */
  export interface Params {
    readonly certificateNumber: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expiryDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFinalized: ActionParam.PrimitiveType<'boolean'>;

    readonly issuedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Finalize and issue a Rubber Compound Test Certificate after all verification steps pass.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: issueRubberCompoundCertificate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<issueRubberCompoundCertificate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Finalize and issue a Rubber Compound Test Certificate after all verification steps pass.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} certificateNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [expiryDate]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isFinalized
 * @param {ActionParam.PrimitiveType<"timestamp">} issuedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface issueRubberCompoundCertificate extends ActionDefinition<issueRubberCompoundCertificate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'issueRubberCompoundCertificate';
    description: 'Finalize and issue a Rubber Compound Test Certificate after all verification steps pass.';
    displayName: 'Issue Rubber Compound Certificate';
    modifiedEntities: {
      RubberCompoundCertificate: {
        created: true;
        modified: false;
      };
    };
    parameters: issueRubberCompoundCertificate.ParamsDefinition;
    rid: 'ri.action.issue-rubber-compound-certificate';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'issue-rubber-compound-certificate';

    signatures: issueRubberCompoundCertificate.Signatures;
  };
  apiName: 'issueRubberCompoundCertificate';
  type: 'action';
  unsanitizedApiName: 'issue-rubber-compound-certificate';
  osdkMetadata: typeof $osdkMetadata;
}

export const issueRubberCompoundCertificate: issueRubberCompoundCertificate = {
  apiName: 'issueRubberCompoundCertificate',
  type: 'action',
  unsanitizedApiName: 'issue-rubber-compound-certificate',
  osdkMetadata: $osdkMetadata,
};
