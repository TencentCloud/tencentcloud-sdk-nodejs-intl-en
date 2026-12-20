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
const TokenPlanApiKeyListItem = models.TokenPlanApiKeyListItem;
const BindingItem = models.BindingItem;
const CreateApiKeysResultItem = models.CreateApiKeysResultItem;
const DescribeTokenPlanApiKeyListResponse = models.DescribeTokenPlanApiKeyListResponse;
const QuotasDesired = models.QuotasDesired;
const DeleteGlossaryResponse = models.DeleteGlossaryResponse;
const DeleteGlossaryEntriesResponse = models.DeleteGlossaryEntriesResponse;
const RenewTokenPlanTeamOrderResponse = models.RenewTokenPlanTeamOrderResponse;
const ModelImage = models.ModelImage;
const UsageSeries = models.UsageSeries;
const DescribeTokenPlanListResponse = models.DescribeTokenPlanListResponse;
const DescribeModelEndpointListResponse = models.DescribeModelEndpointListResponse;
const DeleteGlossaryEntriesRequest = models.DeleteGlossaryEntriesRequest;
const CreateGlossaryEntriesResponse = models.CreateGlossaryEntriesResponse;
const CreateTokenPlanApiKeysResponse = models.CreateTokenPlanApiKeysResponse;
const ModelAccessInfo = models.ModelAccessInfo;
const DescribeModelListResponse = models.DescribeModelListResponse;
const DescribeTokenPlanPersonalPackageResponse = models.DescribeTokenPlanPersonalPackageResponse;
const DeleteEndpointResponse = models.DeleteEndpointResponse;
const CreateTokenPlanTeamOrderAndBuyRequest = models.CreateTokenPlanTeamOrderAndBuyRequest;
const DescribeModelCapabilityListRequest = models.DescribeModelCapabilityListRequest;
const DeleteTokenPlanApiKeyResponse = models.DeleteTokenPlanApiKeyResponse;
const GlossaryEntryItem = models.GlossaryEntryItem;
const QuotaCreateItem = models.QuotaCreateItem;
const ModifyGlossaryEntriesResponse = models.ModifyGlossaryEntriesResponse;
const DescribeTokenPlanResponse = models.DescribeTokenPlanResponse;
const DescribeModelCapabilityListResponse = models.DescribeModelCapabilityListResponse;
const EndpointDetail = models.EndpointDetail;
const DescribeModelListRequest = models.DescribeModelListRequest;
const DescribeTokenPlanApiKeySecretResponse = models.DescribeTokenPlanApiKeySecretResponse;
const GlossaryEntryInput = models.GlossaryEntryInput;
const ModifyTokenPlanApiKeySecretResponse = models.ModifyTokenPlanApiKeySecretResponse;
const DeleteGlossaryEntryInput = models.DeleteGlossaryEntryInput;
const QuotaInfo = models.QuotaInfo;
const DescribeApiKeyListResponse = models.DescribeApiKeyListResponse;
const ModifyApiKeyInfoResponse = models.ModifyApiKeyInfoResponse;
const DeleteGlossaryRequest = models.DeleteGlossaryRequest;
const DescribeGlossaryEntriesRequest = models.DescribeGlossaryEntriesRequest;
const ModifyApiKeyBindingsResponse = models.ModifyApiKeyBindingsResponse;
const DescribeTokenPlanApiKeyRequest = models.DescribeTokenPlanApiKeyRequest;
const DeleteApiKeyResponse = models.DeleteApiKeyResponse;
const ModifyGlossaryEntryInput = models.ModifyGlossaryEntryInput;
const ModifyApiKeyBindingsRequest = models.ModifyApiKeyBindingsRequest;
const DescribeTokenPlanApiKeyListRequest = models.DescribeTokenPlanApiKeyListRequest;
const DescribeGlossariesRequest = models.DescribeGlossariesRequest;
const DescribeTokenPlanApiKeyUsageDetailRequest = models.DescribeTokenPlanApiKeyUsageDetailRequest;
const DescribeGlossaryEntriesResponse = models.DescribeGlossaryEntriesResponse;
const ApiKeyDetail = models.ApiKeyDetail;
const SubPackageBalance = models.SubPackageBalance;
const DeleteApiKeyRequest = models.DeleteApiKeyRequest;
const UpgradeTokenPlanTeamOrderResponse = models.UpgradeTokenPlanTeamOrderResponse;
const TokenPlanPackageInfo = models.TokenPlanPackageInfo;
const UsageStats = models.UsageStats;
const DescribeUsageRankListResponse = models.DescribeUsageRankListResponse;
const DescribeModelQuotaResponse = models.DescribeModelQuotaResponse;
const DescribeTokenPlanApiKeySecretRequest = models.DescribeTokenPlanApiKeySecretRequest;
const DescribeModelQuotaRequest = models.DescribeModelQuotaRequest;
const ModelChargingInfo = models.ModelChargingInfo;
const ModifyApiKeyStatusRequest = models.ModifyApiKeyStatusRequest;
const DescribeTokenPlanRequest = models.DescribeTokenPlanRequest;
const GlossaryItem = models.GlossaryItem;
const Model = models.Model;
const ModifyTokenPlanApiKeyResponse = models.ModifyTokenPlanApiKeyResponse;
const DescribeApiKeyListRequest = models.DescribeApiKeyListRequest;
const UpgradeTokenPlanTeamOrderRequest = models.UpgradeTokenPlanTeamOrderRequest;
const ModelEndpointView = models.ModelEndpointView;
const TokenSummaryBillingItem = models.TokenSummaryBillingItem;
const DescribeTokenPlanApiKeyUsageDetailResponse = models.DescribeTokenPlanApiKeyUsageDetailResponse;
const ModifyApiKeyInfoRequest = models.ModifyApiKeyInfoRequest;
const TokenPlanListItem = models.TokenPlanListItem;
const DescribeTokenPlanPersonalPackageRequest = models.DescribeTokenPlanPersonalPackageRequest;
const DescribeApiKeyRequest = models.DescribeApiKeyRequest;
const DescribeUsageRankListRequest = models.DescribeUsageRankListRequest;
const CreateGlossaryEntriesRequest = models.CreateGlossaryEntriesRequest;
const DescribeGlossariesResponse = models.DescribeGlossariesResponse;
const BatchCreateFailedItem = models.BatchCreateFailedItem;
const CreateApiKeyResponse = models.CreateApiKeyResponse;
const ModelSpec = models.ModelSpec;
const DescribeEndpointRequest = models.DescribeEndpointRequest;
const TokenSummary = models.TokenSummary;
const DescribeEndpointResponse = models.DescribeEndpointResponse;
const CreateTokenPlanApiKeysRequest = models.CreateTokenPlanApiKeysRequest;
const DeleteTokenPlanApiKeyRequest = models.DeleteTokenPlanApiKeyRequest;
const ModelChargingItem = models.ModelChargingItem;
const DescribeModelEndpointListRequest = models.DescribeModelEndpointListRequest;
const DescribeTokenPlanApiKeyResponse = models.DescribeTokenPlanApiKeyResponse;
const DescribeTokenPlanListRequest = models.DescribeTokenPlanListRequest;
const ModelFreeTrialInfo = models.ModelFreeTrialInfo;
const TokenPlanApiKeyInfo = models.TokenPlanApiKeyInfo;
const ModifyTokenPlanApiKeyRequest = models.ModifyTokenPlanApiKeyRequest;
const CreateGlossaryRequest = models.CreateGlossaryRequest;
const UsageRankItem = models.UsageRankItem;
const CreateGlossaryResponse = models.CreateGlossaryResponse;
const ModifyGlossaryEntriesRequest = models.ModifyGlossaryEntriesRequest;
const DeleteEndpointRequest = models.DeleteEndpointRequest;
const RenewTokenPlanTeamOrderRequest = models.RenewTokenPlanTeamOrderRequest;
const ModelSiteRegion = models.ModelSiteRegion;
const ModelCapability = models.ModelCapability;
const DescribeApiKeyResponse = models.DescribeApiKeyResponse;
const ModifyApiKeyStatusResponse = models.ModifyApiKeyStatusResponse;
const CreateTokenPlanTeamOrderAndBuyResponse = models.CreateTokenPlanTeamOrderAndBuyResponse;
const RequestFilter = models.RequestFilter;
const ModifyTokenPlanApiKeySecretRequest = models.ModifyTokenPlanApiKeySecretRequest;
const RequestSort = models.RequestSort;
const CreateApiKeyRequest = models.CreateApiKeyRequest;


/**
 * tokenhub client
 * @class
 */
class TokenhubClient extends AbstractClient {

    constructor(credential, region, profile) {
        super("tokenhub.intl.tencentcloudapi.com", "2026-03-22", credential, region, profile);
    }
    
    /**
     * This API is used to query the model access point list.

Display an overview of access points for all online text type models based on the model, support conditional filtering by status, billing mode, and Create Source, and use Offset/Limit for pagination.
     * @param {DescribeModelEndpointListRequest} req
     * @param {function(string, DescribeModelEndpointListResponse):void} cb
     * @public
     */
    DescribeModelEndpointList(req, cb) {
        let resp = new DescribeModelEndpointListResponse();
        this.request("DescribeModelEndpointList", req, resp, cb);
    }

    /**
     * Renew a package.

Initiate a renewal order for an existing Token Plan package and complete payment. Return the order ID and associated sub-orders and resource information upon success.
     * @param {RenewTokenPlanTeamOrderRequest} req
     * @param {function(string, RenewTokenPlanTeamOrderResponse):void} cb
     * @public
     */
    RenewTokenPlanTeamOrder(req, cb) {
        let resp = new RenewTokenPlanTeamOrderResponse();
        this.request("RenewTokenPlanTeamOrder", req, resp, cb);
    }

    /**
     * Purchase a package (reactivating an expired package renewal is also implemented through this API, and the expired package teamId is required. Note: after the renewal is successful, the total cycle count (TotalCycles) of the package will include historical cycles. The actual effective cycle of the package is based on the effective time (StartTime) and expiration time (ExpireTime)).

Initiate an order for a TokenPlan package and complete payment. Return the order ID and associated sub-orders and resource information upon success.
     * @param {CreateTokenPlanTeamOrderAndBuyRequest} req
     * @param {function(string, CreateTokenPlanTeamOrderAndBuyResponse):void} cb
     * @public
     */
    CreateTokenPlanTeamOrderAndBuy(req, cb) {
        let resp = new CreateTokenPlanTeamOrderAndBuyResponse();
        this.request("CreateTokenPlanTeamOrderAndBuy", req, resp, cb);
    }

    /**
     * Query the API key list.

This API is used to check the current user's API key list with masking display of key values. Pagination, filtering, and sorting are supported.
     * @param {DescribeApiKeyListRequest} req
     * @param {function(string, DescribeApiKeyListResponse):void} cb
     * @public
     */
    DescribeApiKeyList(req, cb) {
        let resp = new DescribeApiKeyListResponse();
        this.request("DescribeApiKeyList", req, resp, cb);
    }

    /**
     * Queries the model list.

Support filtering by model ID, model name, and other conditions, with pagination and sorting.
     * @param {DescribeModelListRequest} req
     * @param {function(string, DescribeModelListResponse):void} cb
     * @public
     */
    DescribeModelList(req, cb) {
        let resp = new DescribeModelListResponse();
        this.request("DescribeModelList", req, resp, cb);
    }

    /**
     * Query TokenPlan APIKey details.

Return the complete APIKey information (including the plaintext key) and the remaining quota of the sub-quota package.
     * @param {DescribeTokenPlanApiKeyRequest} req
     * @param {function(string, DescribeTokenPlanApiKeyResponse):void} cb
     * @public
     */
    DescribeTokenPlanApiKey(req, cb) {
        let resp = new DescribeTokenPlanApiKeyResponse();
        this.request("DescribeTokenPlanApiKey", req, resp, cb);
    }

    /**
     * This API is used to create TokenPlan API keys in batches.

Import a name prefix and quantity to automatically generate names in the `{Api Key Name}-{serial number}` format (for example, aaa-1, aaa-2). Duplicate names are allowed. Partial success is supported for up to 100 entries.
     * @param {CreateTokenPlanApiKeysRequest} req
     * @param {function(string, CreateTokenPlanApiKeysResponse):void} cb
     * @public
     */
    CreateTokenPlanApiKeys(req, cb) {
        let resp = new CreateTokenPlanApiKeysResponse();
        this.request("CreateTokenPlanApiKeys", req, resp, cb);
    }

    /**
     * Query the list of Token Plan API keys.

Returns the API key list under a specified package. Keys are masked. Root accounts can view all keys, while sub-accounts can only view keys created by themselves.
     * @param {DescribeTokenPlanApiKeyListRequest} req
     * @param {function(string, DescribeTokenPlanApiKeyListResponse):void} cb
     * @public
     */
    DescribeTokenPlanApiKeyList(req, cb) {
        let resp = new DescribeTokenPlanApiKeyListResponse();
        this.request("DescribeTokenPlanApiKeyList", req, resp, cb);
    }

    /**
     * Batch create terminology entries.

Batch create terminology entries in a specified termbase. Up to 100 entries can be created at a time.
A termbase can contain up to 10,000 term pairs by default.
     * @param {CreateGlossaryEntriesRequest} req
     * @param {function(string, CreateGlossaryEntriesResponse):void} cb
     * @public
     */
    CreateGlossaryEntries(req, cb) {
        let resp = new CreateGlossaryEntriesResponse();
        this.request("CreateGlossaryEntries", req, resp, cb);
    }

    /**
     * Query the API call details of TokenPlan APIKey.

This API is used to query call details under a package from CLS log service, filter by team_id, and support cursor-based pagination.
     * @param {DescribeTokenPlanApiKeyUsageDetailRequest} req
     * @param {function(string, DescribeTokenPlanApiKeyUsageDetailResponse):void} cb
     * @public
     */
    DescribeTokenPlanApiKeyUsageDetail(req, cb) {
        let resp = new DescribeTokenPlanApiKeyUsageDetailResponse();
        this.request("DescribeTokenPlanApiKeyUsageDetail", req, resp, cb);
    }

    /**
     * Query the terminology repository list.

Query the termbase list under this application. Pagination, filtering, and sorting are supported.
     * @param {DescribeGlossariesRequest} req
     * @param {function(string, DescribeGlossariesResponse):void} cb
     * @public
     */
    DescribeGlossaries(req, cb) {
        let resp = new DescribeGlossariesResponse();
        this.request("DescribeGlossaries", req, resp, cb);
    }

    /**
     * Query the TPM and QPM quota upper limits of a specified model.
     * @param {DescribeModelQuotaRequest} req
     * @param {function(string, DescribeModelQuotaResponse):void} cb
     * @public
     */
    DescribeModelQuota(req, cb) {
        let resp = new DescribeModelQuotaResponse();
        this.request("DescribeModelQuota", req, resp, cb);
    }

    /**
     * Update API key information.

This API is used to update the remark information, IP allowlist, and Token quota of an API key. To modify the quota, the QuotaDesired parameter is recommended. If all optional parameters are not passed, no modification is made.
     * @param {ModifyApiKeyInfoRequest} req
     * @param {function(string, ModifyApiKeyInfoResponse):void} cb
     * @public
     */
    ModifyApiKeyInfo(req, cb) {
        let resp = new ModifyApiKeyInfoResponse();
        this.request("ModifyApiKeyInfo", req, resp, cb);
    }

    /**
     * Query the terminology entry list.

Query specified terminology entries in a termbase. Pagination is supported.
     * @param {DescribeGlossaryEntriesRequest} req
     * @param {function(string, DescribeGlossaryEntriesResponse):void} cb
     * @public
     */
    DescribeGlossaryEntries(req, cb) {
        let resp = new DescribeGlossaryEntriesResponse();
        this.request("DescribeGlossaryEntries", req, resp, cb);
    }

    /**
     * Query the usage ranking list.

Metric type
- `tokens` (default): Token usage statistics. Supports Dimension = apikey / endpoint / model.
Returned metrics: TotalToken (total) / InputTotalToken (input) / OutputTotalToken (output) / CacheTotalToken (read cache).
- `search`: Online search usage statistics. Supports Dimension = apikey / endpoint / model.
Returns metrics: SearchRequestCount (search request count) / SearchCount (search engine call count).
- `apikey_usage`: APIKey anchored usage statistics (unfolded by model or access point under an APIKey). Supports Dimension = endpoint / model.
Returned metrics: TotalToken (total tokens) / InputTotalToken (input tokens) / OutputTotalToken (output tokens) / CacheTotalToken (read cache) / RequestCount (request count) / SuccessCount (number of successes).

content
-The MetricType field is used to switch metric families, and the response echoes back MetricType and MetricKeys.
-TotalStats: The aggregated value of all objects within the time window.
-PageStats: The aggregated value of the entire segment of objects on the current page.
- TopList: A list of objects sorted by MetricKeys[0] in descending order, including the aggregated value for the entire period and the curve at each time point.
     * @param {DescribeUsageRankListRequest} req
     * @param {function(string, DescribeUsageRankListResponse):void} cb
     * @public
     */
    DescribeUsageRankList(req, cb) {
        let resp = new DescribeUsageRankListResponse();
        this.request("DescribeUsageRankList", req, resp, cb);
    }

    /**
     * Query the details of a personal edition plan.

Queries the status, limit, and renewal information of the personal edition Token Plan package for a specified product type.
     * @param {DescribeTokenPlanPersonalPackageRequest} req
     * @param {function(string, DescribeTokenPlanPersonalPackageResponse):void} cb
     * @public
     */
    DescribeTokenPlanPersonalPackage(req, cb) {
        let resp = new DescribeTokenPlanPersonalPackageResponse();
        this.request("DescribeTokenPlanPersonalPackage", req, resp, cb);
    }

    /**
     * Delete terminology entries in batches.

Delete terminology entries in batches under a specified termbase. Delete up to 200 entries at a time. If the termbase does not exist or is not within this application, a ResourceNotFound error is returned.
     * @param {DeleteGlossaryEntriesRequest} req
     * @param {function(string, DeleteGlossaryEntriesResponse):void} cb
     * @public
     */
    DeleteGlossaryEntries(req, cb) {
        let resp = new DeleteGlossaryEntriesResponse();
        this.request("DeleteGlossaryEntries", req, resp, cb);
    }

    /**
     * Update the enable or disable status of an API key.
     * @param {ModifyApiKeyStatusRequest} req
     * @param {function(string, ModifyApiKeyStatusResponse):void} cb
     * @public
     */
    ModifyApiKeyStatus(req, cb) {
        let resp = new ModifyApiKeyStatusResponse();
        this.request("ModifyApiKeyStatus", req, resp, cb);
    }

    /**
     * Update API key binding.

Update the binding relationship and binding type of an API key. When BindType is all, Bindings must be empty. When BindType includes custom, Bindings is the bound list.
     * @param {ModifyApiKeyBindingsRequest} req
     * @param {function(string, ModifyApiKeyBindingsResponse):void} cb
     * @public
     */
    ModifyApiKeyBindings(req, cb) {
        let resp = new ModifyApiKeyBindingsResponse();
        this.request("ModifyApiKeyBindings", req, resp, cb);
    }

    /**
     * Upgrade the package.

Initiate an upgrade order for an existing Token Plan package and complete payment to expand point or token limits. Return the order ID and associated sub-orders and resource information upon success. The new limit must be greater than the current limit.
     * @param {UpgradeTokenPlanTeamOrderRequest} req
     * @param {function(string, UpgradeTokenPlanTeamOrderResponse):void} cb
     * @public
     */
    UpgradeTokenPlanTeamOrder(req, cb) {
        let resp = new UpgradeTokenPlanTeamOrderResponse();
        this.request("UpgradeTokenPlanTeamOrder", req, resp, cb);
    }

    /**
     * Create an API key.

Create an API key. The API Key ID will be returned upon success. Specify the platform type, binding method, and initial status.
     * @param {CreateApiKeyRequest} req
     * @param {function(string, CreateApiKeyResponse):void} cb
     * @public
     */
    CreateApiKey(req, cb) {
        let resp = new CreateApiKeyResponse();
        this.request("CreateApiKey", req, resp, cb);
    }

    /**
     * This API is used to create a termbase. A single user can create up to 50 termbases by default.

Create a new translation termbase in this application to map terms from a custom source language to a target language. Return the termbase ID upon success. You can use this ID to carry out other management operations on terminology entries.
     * @param {CreateGlossaryRequest} req
     * @param {function(string, CreateGlossaryResponse):void} cb
     * @public
     */
    CreateGlossary(req, cb) {
        let resp = new CreateGlossaryResponse();
        this.request("CreateGlossary", req, resp, cb);
    }

    /**
     * Delete a termbase.

Deletes a specified Termbase and all its terminology entries. The deletion is idempotent and returns success for a non-existing Termbase. After calling the API, if the corresponding Termbase cannot be queried through the DescribeGlossaries API, it indicates successful deletion.
     * @param {DeleteGlossaryRequest} req
     * @param {function(string, DeleteGlossaryResponse):void} cb
     * @public
     */
    DeleteGlossary(req, cb) {
        let resp = new DeleteGlossaryResponse();
        this.request("DeleteGlossary", req, resp, cb);
    }

    /**
     * Queries the model capability list.

This API is used to query the ability list of all models or a specified model with pagination.
     * @param {DescribeModelCapabilityListRequest} req
     * @param {function(string, DescribeModelCapabilityListResponse):void} cb
     * @public
     */
    DescribeModelCapabilityList(req, cb) {
        let resp = new DescribeModelCapabilityListResponse();
        this.request("DescribeModelCapabilityList", req, resp, cb);
    }

    /**
     * Query inference service details.

This API is used to query detailed information of an inference service by its ID, including billing information, free quota, and API call address.
     * @param {DescribeEndpointRequest} req
     * @param {function(string, DescribeEndpointResponse):void} cb
     * @public
     */
    DescribeEndpoint(req, cb) {
        let resp = new DescribeEndpointResponse();
        this.request("DescribeEndpoint", req, resp, cb);
    }

    /**
     * Reset the TokenPlan APIKey.

Regenerate the key value. The key version increments and the old key expires immediately. The API Key ID remains unchanged. After resetting, the new key can be queried through DescribeTokenPlanApiKeySecret.
     * @param {ModifyTokenPlanApiKeySecretRequest} req
     * @param {function(string, ModifyTokenPlanApiKeySecretResponse):void} cb
     * @public
     */
    ModifyTokenPlanApiKeySecret(req, cb) {
        let resp = new ModifyTokenPlanApiKeySecretResponse();
        this.request("ModifyTokenPlanApiKeySecret", req, resp, cb);
    }

    /**
     * This API is used to delete an inference service.

This API is used to delete a specified reasoning server endpoint. This operation is irreversible. After calling the API, if the corresponding endpoint cannot be queried through the DescribeEndpoint API, it indicates successful deletion.
     * @param {DeleteEndpointRequest} req
     * @param {function(string, DeleteEndpointResponse):void} cb
     * @public
     */
    DeleteEndpoint(req, cb) {
        let resp = new DeleteEndpointResponse();
        this.request("DeleteEndpoint", req, resp, cb);
    }

    /**
     * Query the TokenPlan package details.

Return the package basic info and the remaining quota of the package.
     * @param {DescribeTokenPlanRequest} req
     * @param {function(string, DescribeTokenPlanResponse):void} cb
     * @public
     */
    DescribeTokenPlan(req, cb) {
        let resp = new DescribeTokenPlanResponse();
        this.request("DescribeTokenPlan", req, resp, cb);
    }

    /**
     * Modify the TokenPlan APIKey configuration (gateway focus field).

After modification, automatically notify the gateway to update the cache and sync the limit center.
     * @param {ModifyTokenPlanApiKeyRequest} req
     * @param {function(string, ModifyTokenPlanApiKeyResponse):void} cb
     * @public
     */
    ModifyTokenPlanApiKey(req, cb) {
        let resp = new ModifyTokenPlanApiKeyResponse();
        this.request("ModifyTokenPlanApiKey", req, resp, cb);
    }

    /**
     * Batch modify terminology entries.

Batch modify terminology entries in a specified termbase. Up to 200 entries can be modified at a time.
     * @param {ModifyGlossaryEntriesRequest} req
     * @param {function(string, ModifyGlossaryEntriesResponse):void} cb
     * @public
     */
    ModifyGlossaryEntries(req, cb) {
        let resp = new ModifyGlossaryEntriesResponse();
        this.request("ModifyGlossaryEntries", req, resp, cb);
    }

    /**
     * Query the list of TokenPlan package options.

Supports pagination, filtering, and sorting. Root accounts can view all packages, while sub-accounts can only view packages created by themselves. Returned results include the main limit package details associated with each package in the limit center.
     * @param {DescribeTokenPlanListRequest} req
     * @param {function(string, DescribeTokenPlanListResponse):void} cb
     * @public
     */
    DescribeTokenPlanList(req, cb) {
        let resp = new DescribeTokenPlanListResponse();
        this.request("DescribeTokenPlanList", req, resp, cb);
    }

    /**
     * This API is used to query the details of an API key by API Key ID or key value and return the plaintext key. You need to import at least one of ApiKeyId and ApiKey, preferentially use ApiKeyId.
     * @param {DescribeApiKeyRequest} req
     * @param {function(string, DescribeApiKeyResponse):void} cb
     * @public
     */
    DescribeApiKey(req, cb) {
        let resp = new DescribeApiKeyResponse();
        this.request("DescribeApiKey", req, resp, cb);
    }

    /**
     * Delete the TokenPlan API key.

Simultaneously delete the limit center sub-limit package and notify the Notification Gateway to purge cache.
     * @param {DeleteTokenPlanApiKeyRequest} req
     * @param {function(string, DeleteTokenPlanApiKeyResponse):void} cb
     * @public
     */
    DeleteTokenPlanApiKey(req, cb) {
        let resp = new DeleteTokenPlanApiKeyResponse();
        this.request("DeleteTokenPlanApiKey", req, resp, cb);
    }

    /**
     * Delete the specified API key and clean up associated model binding relationships.
     * @param {DeleteApiKeyRequest} req
     * @param {function(string, DeleteApiKeyResponse):void} cb
     * @public
     */
    DeleteApiKey(req, cb) {
        let resp = new DeleteApiKeyResponse();
        this.request("DeleteApiKey", req, resp, cb);
    }

    /**
     * Query the TokenPlan APIKey (plaintext).

Return the plaintext key value of the designated APIKey. Keep it safe.
     * @param {DescribeTokenPlanApiKeySecretRequest} req
     * @param {function(string, DescribeTokenPlanApiKeySecretResponse):void} cb
     * @public
     */
    DescribeTokenPlanApiKeySecret(req, cb) {
        let resp = new DescribeTokenPlanApiKeySecretResponse();
        this.request("DescribeTokenPlanApiKeySecret", req, resp, cb);
    }


}
module.exports = TokenhubClient;
