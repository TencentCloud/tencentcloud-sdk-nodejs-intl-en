/*
 * Copyright (c) 2018 Tencent. All Rights Reserved.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */
const models = require("./models");
const AbstractClient = require('../../common/abstract_client')
const DeleteSecretVersionResponse = models.DeleteSecretVersionResponse;
const RestoreSecretResponse = models.RestoreSecretResponse;
const UpdateDescriptionResponse = models.UpdateDescriptionResponse;
const DescribeSecretResponse = models.DescribeSecretResponse;
const DescribeSupportedProductsRequest = models.DescribeSupportedProductsRequest;
const GetSecretValueRequest = models.GetSecretValueRequest;
const DeleteSecretRequest = models.DeleteSecretRequest;
const CreateSecretRequest = models.CreateSecretRequest;
const RotateProductSecretRequest = models.RotateProductSecretRequest;
const CreateProductSecretRequest = models.CreateProductSecretRequest;
const GetSecretValueResponse = models.GetSecretValueResponse;
const GetRegionsResponse = models.GetRegionsResponse;
const DescribeSupportedProductsResponse = models.DescribeSupportedProductsResponse;
const DeleteSecretVersionRequest = models.DeleteSecretVersionRequest;
const SecretMetadata = models.SecretMetadata;
const ListSecretVersionIdsRequest = models.ListSecretVersionIdsRequest;
const DisableSecretResponse = models.DisableSecretResponse;
const CreateSSHKeyPairSecretResponse = models.CreateSSHKeyPairSecretResponse;
const UpdateRotationStatusResponse = models.UpdateRotationStatusResponse;
const CreateSecretResponse = models.CreateSecretResponse;
const GetRegionsRequest = models.GetRegionsRequest;
const UpdateSecretResponse = models.UpdateSecretResponse;
const DescribeRotationDetailRequest = models.DescribeRotationDetailRequest;
const Tag = models.Tag;
const ListSecretsRequest = models.ListSecretsRequest;
const UpdateDescriptionRequest = models.UpdateDescriptionRequest;
const EnableSecretResponse = models.EnableSecretResponse;
const CreateSSHKeyPairSecretRequest = models.CreateSSHKeyPairSecretRequest;
const UpdateRotationStatusRequest = models.UpdateRotationStatusRequest;
const UpdateSecretRequest = models.UpdateSecretRequest;
const DescribeAsyncRequestInfoResponse = models.DescribeAsyncRequestInfoResponse;
const RestoreSecretRequest = models.RestoreSecretRequest;
const RotateProductSecretResponse = models.RotateProductSecretResponse;
const CreateServiceResponse = models.CreateServiceResponse;
const VersionInfo = models.VersionInfo;
const CreateServiceRequest = models.CreateServiceRequest;
const TagFilter = models.TagFilter;
const PutSecretValueRequest = models.PutSecretValueRequest;
const PutSecretValueResponse = models.PutSecretValueResponse;
const DescribeRotationHistoryResponse = models.DescribeRotationHistoryResponse;
const GetSSHKeyPairValueRequest = models.GetSSHKeyPairValueRequest;
const DescribeAsyncRequestInfoRequest = models.DescribeAsyncRequestInfoRequest;
const GetServiceStatusResponse = models.GetServiceStatusResponse;
const DescribeRotationDetailResponse = models.DescribeRotationDetailResponse;
const EnableSecretRequest = models.EnableSecretRequest;
const ProductPrivilegeUnit = models.ProductPrivilegeUnit;
const DescribeRotationHistoryRequest = models.DescribeRotationHistoryRequest;
const GetSSHKeyPairValueResponse = models.GetSSHKeyPairValueResponse;
const DeleteSecretResponse = models.DeleteSecretResponse;
const DisableSecretRequest = models.DisableSecretRequest;
const CreateProductSecretResponse = models.CreateProductSecretResponse;
const ListSecretsResponse = models.ListSecretsResponse;
const DescribeSecretRequest = models.DescribeSecretRequest;
const SecretAccountInfo = models.SecretAccountInfo;
const GetServiceStatusRequest = models.GetServiceStatusRequest;
const ListSecretVersionIdsResponse = models.ListSecretVersionIdsResponse;


/**
 * ssm client
 * @class
 */
class SsmClient extends AbstractClient {

    constructor(credential, region, profile) {
        super("ssm.intl.tencentcloudapi.com", "2019-09-23", credential, region, profile);
    }
    
    /**
     * This API is used to activate the ssm service.
     * @param {CreateServiceRequest} req
     * @param {function(string, CreateServiceResponse):void} cb
     * @public
     */
    CreateService(req, cb) {
        let resp = new CreateServiceResponse();
        this.request("CreateService", req, resp, cb);
    }

    /**
     * This API is used to query the rotation history versions of a secret.
This API is only applicable to cloud product secrets.
     * @param {DescribeRotationHistoryRequest} req
     * @param {function(string, DescribeRotationHistoryResponse):void} cb
     * @public
     */
    DescribeRotationHistory(req, cb) {
        let resp = new DescribeRotationHistoryResponse();
        this.request("DescribeRotationHistory", req, resp, cb);
    }

    /**
     * This API is used to delete the specified secret. You can use the RecoveryWindowInDays parameter to specify immediate deletion or scheduled deletion. For a secret scheduled for deletion, its status will be PendingDelete before the deletion date arrives, and it can be restored by calling RestoreSecret. After the specified deletion date, it will be permanently deleted. You must first disable the secret by calling DisableSecret before you can delete it (or schedule its deletion).
     * @param {DeleteSecretRequest} req
     * @param {function(string, DeleteSecretResponse):void} cb
     * @public
     */
    DeleteSecret(req, cb) {
        let resp = new DeleteSecretResponse();
        this.request("DeleteSecret", req, resp, cb);
    }

    /**
     * This API is used to rotate a cloud product secret or a cloud API key pair secret.
This API is only applicable to cloud product secrets in the Enabled state or cloud API key pair secrets in the Enable state. It is not applicable to cloud product secrets or cloud API key pair secrets in other states, or to user-defined secrets.
     * @param {RotateProductSecretRequest} req
     * @param {function(string, RotateProductSecretResponse):void} cb
     * @public
     */
    RotateProductSecret(req, cb) {
        let resp = new RotateProductSecretResponse();
        this.request("RotateProductSecret", req, resp, cb);
    }

    /**
     * This API is used to update the content of a specified secret version, or to set or migrate the Stage_Current label of an existing version.
This API is used to update secret content. It supports custom secrets, and the new content is encrypted and overwrites the original content. Setting version labels supports custom secrets, cloud product secrets, and Redis/MongoDB secrets. Cloud product secrets and Redis/MongoDB secrets only support setting or migrating labels.
     * @param {UpdateSecretRequest} req
     * @param {function(string, UpdateSecretResponse):void} cb
     * @public
     */
    UpdateSecret(req, cb) {
        let resp = new UpdateSecretResponse();
        this.request("UpdateSecret", req, resp, cb);
    }

    /**
     * This API is used to obtain a detailed list of all credentials. You can specify filter fields, sorting methods, and so on.
     * @param {ListSecretsRequest} req
     * @param {function(string, ListSecretsResponse):void} cb
     * @public
     */
    ListSecrets(req, cb) {
        let resp = new ListSecretsResponse();
        this.request("ListSecrets", req, resp, cb);
    }

    /**
     * This API is used to create a secret for hosting an SSH key pair.
     * @param {CreateSSHKeyPairSecretRequest} req
     * @param {function(string, CreateSSHKeyPairSecretResponse):void} cb
     * @public
     */
    CreateSSHKeyPairSecret(req, cb) {
        let resp = new CreateSSHKeyPairSecretResponse();
        this.request("CreateSSHKeyPairSecret", req, resp, cb);
    }

    /**
     * This API is used to set the rotation policy for a cloud product secret. You can set:
Whether to enable rotation
Rotation period
Rotation start time
     * @param {UpdateRotationStatusRequest} req
     * @param {function(string, UpdateRotationStatusResponse):void} cb
     * @public
     */
    UpdateRotationStatus(req, cb) {
        let resp = new UpdateRotationStatusResponse();
        this.request("UpdateRotationStatus", req, resp, cb);
    }

    /**
     * This API is used to query the list of supported cloud products.
     * @param {DescribeSupportedProductsRequest} req
     * @param {function(string, DescribeSupportedProductsResponse):void} cb
     * @public
     */
    DescribeSupportedProducts(req, cb) {
        let resp = new DescribeSupportedProductsResponse();
        this.request("DescribeSupportedProducts", req, resp, cb);
    }

    /**
     * For a user-defined secret, this API is used to obtain the plaintext information of the secret by specifying the secret name and version.
For a cloud product secret such as a Mysql secret, this API is used to obtain the plaintext information of a historical rotated secret by specifying the secret name and historical version number. To obtain the plaintext of the secret version currently in use, set the version number to SSM_Current.
     * @param {GetSecretValueRequest} req
     * @param {function(string, GetSecretValueResponse):void} cb
     * @public
     */
    GetSecretValue(req, cb) {
        let resp = new GetSecretValueResponse();
        this.request("GetSecretValue", req, resp, cb);
    }

    /**
     * This API is used to query the execution result of an async task.
     * @param {DescribeAsyncRequestInfoRequest} req
     * @param {function(string, DescribeAsyncRequestInfoResponse):void} cb
     * @public
     */
    DescribeAsyncRequestInfo(req, cb) {
        let resp = new DescribeAsyncRequestInfoResponse();
        this.request("DescribeAsyncRequestInfo", req, resp, cb);
    }

    /**
     * This API is used to create a cloud product secret.
     * @param {CreateProductSecretRequest} req
     * @param {function(string, CreateProductSecretResponse):void} cb
     * @public
     */
    CreateProductSecret(req, cb) {
        let resp = new CreateProductSecretResponse();
        this.request("CreateProductSecret", req, resp, cb);
    }

    /**
     * This API is used to delete a specified custom secret version. The deletion takes effect immediately. A version bound to the Stage_Current label cannot be deleted. Migrate the label to another version through UpdateSecret first.
     * @param {DeleteSecretVersionRequest} req
     * @param {function(string, DeleteSecretVersionResponse):void} cb
     * @public
     */
    DeleteSecretVersion(req, cb) {
        let resp = new DeleteSecretVersionResponse();
        this.request("DeleteSecretVersion", req, resp, cb);
    }

    /**
     * This API is used to modify the description of a specified secret. Only secrets in the Enabled or Disabled state can be modified.
     * @param {UpdateDescriptionRequest} req
     * @param {function(string, UpdateDescriptionResponse):void} cb
     * @public
     */
    UpdateDescription(req, cb) {
        let resp = new UpdateDescriptionResponse();
        this.request("UpdateDescription", req, resp, cb);
    }

    /**
     * This API is used to create a version under a specified secret. Custom secrets are supported. If VersionId is not specified, the system generates a version number and returns it in the response. You can specify Stage_Current to bind a stage label to the new version.
A secret can contain up to 10 versions. You must specify either SecretBinary or SecretString, but not both.
     * @param {PutSecretValueRequest} req
     * @param {function(string, PutSecretValueResponse):void} cb
     * @public
     */
    PutSecretValue(req, cb) {
        let resp = new PutSecretValueResponse();
        this.request("PutSecretValue", req, resp, cb);
    }

    /**
     * This API is used to obtain the detailed attribute information of a credential.
     * @param {DescribeSecretRequest} req
     * @param {function(string, DescribeSecretResponse):void} cb
     * @public
     */
    DescribeSecret(req, cb) {
        let resp = new DescribeSecretResponse();
        this.request("DescribeSecret", req, resp, cb);
    }

    /**
     * This API is used to query the details of a secret rotation policy.
This API is only applicable to cloud product secrets.
     * @param {DescribeRotationDetailRequest} req
     * @param {function(string, DescribeRotationDetailResponse):void} cb
     * @public
     */
    DescribeRotationDetail(req, cb) {
        let resp = new DescribeRotationDetailResponse();
        this.request("DescribeRotationDetail", req, resp, cb);
    }

    /**
     * This API is used to obtain the plaintext information of an SSH key pair credential.
     * @param {GetSSHKeyPairValueRequest} req
     * @param {function(string, GetSSHKeyPairValueResponse):void} cb
     * @public
     */
    GetSSHKeyPairValue(req, cb) {
        let resp = new GetSSHKeyPairValueResponse();
        this.request("GetSSHKeyPairValue", req, resp, cb);
    }

    /**
     * This API is used to obtain the version list information of a specified secret.
     * @param {ListSecretVersionIdsRequest} req
     * @param {function(string, ListSecretVersionIdsResponse):void} cb
     * @public
     */
    ListSecretVersionIds(req, cb) {
        let resp = new ListSecretVersionIdsResponse();
        this.request("ListSecretVersionIds", req, resp, cb);
    }

    /**
     * This API is used to create a new secret encrypted and protected by KMS. You can create up to 1,000 secrets in each Region.
     * @param {CreateSecretRequest} req
     * @param {function(string, CreateSecretResponse):void} cb
     * @public
     */
    CreateSecret(req, cb) {
        let resp = new CreateSecretResponse();
        this.request("CreateSecret", req, resp, cb);
    }

    /**
     * This API is used to enable a secret and set its status to Enabled. You can obtain the plaintext of the secret by calling the GetSecretValue API. A secret in the PendingDelete state cannot be enabled directly. You need to restore it by calling the RestoreSecret API before enabling it.
     * @param {EnableSecretRequest} req
     * @param {function(string, EnableSecretResponse):void} cb
     * @public
     */
    EnableSecret(req, cb) {
        let resp = new EnableSecretResponse();
        this.request("EnableSecret", req, resp, cb);
    }

    /**
     * This API is used to restore a secret that is pending deletion (in the PendingDelete state) and cancel its scheduled deletion. A secret whose scheduled deletion is canceled will be in the Disabled state. To resume using it, enable the secret by calling the EnableSecret API.
     * @param {RestoreSecretRequest} req
     * @param {function(string, RestoreSecretResponse):void} cb
     * @public
     */
    RestoreSecret(req, cb) {
        let resp = new RestoreSecretResponse();
        this.request("RestoreSecret", req, resp, cb);
    }

    /**
     * This API is used to obtain the user's SecretsManager service activation status.
     * @param {GetServiceStatusRequest} req
     * @param {function(string, GetServiceStatusResponse):void} cb
     * @public
     */
    GetServiceStatus(req, cb) {
        let resp = new GetServiceStatusResponse();
        this.request("GetServiceStatus", req, resp, cb);
    }

    /**
     * Obtaining the List of Regions Displayed in the Console
     * @param {GetRegionsRequest} req
     * @param {function(string, GetRegionsResponse):void} cb
     * @public
     */
    GetRegions(req, cb) {
        let resp = new GetRegionsResponse();
        this.request("GetRegions", req, resp, cb);
    }

    /**
     * This API is used to disable a specified secret. After being disabled, the secret status is Disabled, and its plaintext cannot be obtained through the API.
     * @param {DisableSecretRequest} req
     * @param {function(string, DisableSecretResponse):void} cb
     * @public
     */
    DisableSecret(req, cb) {
        let resp = new DisableSecretResponse();
        this.request("DisableSecret", req, resp, cb);
    }


}
module.exports = SsmClient;
