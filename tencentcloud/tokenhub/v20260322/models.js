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
const AbstractModel = require("../../common/abstract_model");

/**
 * Token Plan API Key list item
 * @class
 */
class TokenPlanApiKeyListItem extends  AbstractModel {
    constructor(){
        super();

        /**
         * API Key ID.
         * @type {string || null}
         */
        this.ApiKeyId = null;

        /**
         * API Key secret key value (masking).
         * @type {string || null}
         */
        this.ApiKey = null;

        /**
         * API Key name.
         * @type {string || null}
         */
        this.Name = null;

        /**
         * Bundle ID
         * @type {string || null}
         */
        this.TeamId = null;

        /**
         * Account APP ID.
         * @type {string || null}
         */
        this.AppId = null;

        /**
         * Main account UIN. Maximum 128 characters.
         * @type {string || null}
         */
        this.Uin = null;

        /**
         * API Key available model list (JSON array string).
         * @type {string || null}
         */
        this.AllowedModels = null;

        /**
         * Whether the API Key is available. Values: enable (enable), disable (disable).
         * @type {string || null}
         */
        this.Status = null;

        /**
         * Reason for disabling the API Key. Value: NORMAL (normal, default value), QUOTA_EXHAUSTED (API Key quota package exhausted), ABNORMAL (abnormal, requires human intervention)
         * @type {string || null}
         */
        this.StopReason = null;

        /**
         * User-side switch. Valid values: enable, disable.
         * @type {string || null}
         */
        this.UseStatus = null;

        /**
         * Key version.
         * @type {number || null}
         */
        this.KeyVersion = null;

        /**
         * Last reset time (ISO 8601).
         * @type {string || null}
         */
        this.LastRotatedAt = null;

        /**
         * Creator. If it is created by a sub-account, this value is the sub-account UIN.
         * @type {string || null}
         */
        this.Creator = null;

        /**
         * Creation time.
         * @type {string || null}
         */
        this.CreatedAt = null;

        /**
         * Update time.
         * @type {string || null}
         */
        this.UpdatedAt = null;

        /**
         * API Key limit usage information
         * @type {SubPackageBalance || null}
         */
        this.Balance = null;

        /**
         * Package type. Values: enterprise (Enterprise Professional package), enterprise-auto (Enterprise Light package).
         * @type {string || null}
         */
        this.ProductType = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.ApiKeyId = 'ApiKeyId' in params ? params.ApiKeyId : null;
        this.ApiKey = 'ApiKey' in params ? params.ApiKey : null;
        this.Name = 'Name' in params ? params.Name : null;
        this.TeamId = 'TeamId' in params ? params.TeamId : null;
        this.AppId = 'AppId' in params ? params.AppId : null;
        this.Uin = 'Uin' in params ? params.Uin : null;
        this.AllowedModels = 'AllowedModels' in params ? params.AllowedModels : null;
        this.Status = 'Status' in params ? params.Status : null;
        this.StopReason = 'StopReason' in params ? params.StopReason : null;
        this.UseStatus = 'UseStatus' in params ? params.UseStatus : null;
        this.KeyVersion = 'KeyVersion' in params ? params.KeyVersion : null;
        this.LastRotatedAt = 'LastRotatedAt' in params ? params.LastRotatedAt : null;
        this.Creator = 'Creator' in params ? params.Creator : null;
        this.CreatedAt = 'CreatedAt' in params ? params.CreatedAt : null;
        this.UpdatedAt = 'UpdatedAt' in params ? params.UpdatedAt : null;

        if (params.Balance) {
            let obj = new SubPackageBalance();
            obj.deserialize(params.Balance)
            this.Balance = obj;
        }
        this.ProductType = 'ProductType' in params ? params.ProductType : null;

    }
}

/**
 * Bind a resource item
 * @class
 */
class BindingItem extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Resource ID (model ID or service ID).</p>
         * @type {string || null}
         */
        this.ResourceId = null;

        /**
         * <p>Resource type. Value: endpoint (inference service), model. It is recommended to bind endpoint. Binding model is about to go offline. API keys already bound to model are still usable, but the console will not show the model bound list.</p><p>Enumeration values:</p><ul><li>endpoint: bind to endpoint (default inference service or custom inference service)</li></ul>
         * @type {string || null}
         */
        this.ResourceType = null;

        /**
         * <p>Resource status</p>
         * @type {string || null}
         */
        this.Status = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.ResourceId = 'ResourceId' in params ? params.ResourceId : null;
        this.ResourceType = 'ResourceType' in params ? params.ResourceType : null;
        this.Status = 'Status' in params ? params.Status : null;

    }
}

/**
 * Batch create succeeded items
 * @class
 */
class CreateApiKeysResultItem extends  AbstractModel {
    constructor(){
        super();

        /**
         * APIKey ID.
         * @type {string || null}
         */
        this.ApiKeyId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.ApiKeyId = 'ApiKeyId' in params ? params.ApiKeyId : null;

    }
}

/**
 * DescribeTokenPlanApiKeyList response structure.
 * @class
 */
class DescribeTokenPlanApiKeyListResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * API Key list.
         * @type {Array.<TokenPlanApiKeyListItem> || null}
         */
        this.ApiKeySet = null;

        /**
         * Total number of API Keys.
         * @type {number || null}
         */
        this.TotalCount = null;

        /**
         * The unique request ID, generated by the server, will be returned for every request (if the request fails to reach the server for other reasons, the request will not obtain a RequestId). RequestId is required for locating a problem.
         * @type {string || null}
         */
        this.RequestId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }

        if (params.ApiKeySet) {
            this.ApiKeySet = new Array();
            for (let z in params.ApiKeySet) {
                let obj = new TokenPlanApiKeyListItem();
                obj.deserialize(params.ApiKeySet[z]);
                this.ApiKeySet.push(obj);
            }
        }
        this.TotalCount = 'TotalCount' in params ? params.TotalCount : null;
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Expected Token quota status
 * @class
 */
class QuotasDesired extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Quota cycle, required. Value: d (by day), m (by month), lifetime (total quota).</p>
         * @type {string || null}
         */
        this.CycleUnit = null;

        /**
         * <p>Single period limit (number of tokens), required, cannot be greater than 10 trillion. Use a string to avoid precision loss for large numbers. If the same dimension is different from the current one, it is deemed as an upgrade/downgrade.</p>
         * @type {string || null}
         */
        this.CycleCredits = null;

        /**
         * <p>Monthly quota start date. Selectable when CycleUnit=m, 1-31, default 1. For shorter months (for example, February), the downstream automatically uses the last day of the month. If a monthly quota package already exists, updating the monthly start date is deemed as a period window switch. The old package will be deleted and a new package added, and the cumulative quota will reset</p>
         * @type {number || null}
         */
        this.MonthStartDay = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.CycleUnit = 'CycleUnit' in params ? params.CycleUnit : null;
        this.CycleCredits = 'CycleCredits' in params ? params.CycleCredits : null;
        this.MonthStartDay = 'MonthStartDay' in params ? params.MonthStartDay : null;

    }
}

/**
 * DeleteGlossary response structure.
 * @class
 */
class DeleteGlossaryResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * The unique request ID, generated by the server, will be returned for every request (if the request fails to reach the server for other reasons, the request will not obtain a RequestId). RequestId is required for locating a problem.
         * @type {string || null}
         */
        this.RequestId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * DeleteGlossaryEntries response structure.
 * @class
 */
class DeleteGlossaryEntriesResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * The unique request ID, generated by the server, will be returned for every request (if the request fails to reach the server for other reasons, the request will not obtain a RequestId). RequestId is required for locating a problem.
         * @type {string || null}
         */
        this.RequestId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * RenewTokenPlanTeamOrder response structure.
 * @class
 */
class RenewTokenPlanTeamOrderResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * Tencent Cloud order ID. Used to associate all sub-orders under a renewal operation.
         * @type {string || null}
         */
        this.BigOrderId = null;

        /**
         * The unique request ID, generated by the server, will be returned for every request (if the request fails to reach the server for other reasons, the request will not obtain a RequestId). RequestId is required for locating a problem.
         * @type {string || null}
         */
        this.RequestId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.BigOrderId = 'BigOrderId' in params ? params.BigOrderId : null;
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Model icon information
 * @class
 */
class ModelImage extends  AbstractModel {
    constructor(){
        super();

        /**
         * Icon URL.
         * @type {string || null}
         */
        this.Url = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Url = 'Url' in params ? params.Url : null;

    }
}

/**
 * List of time series points within the usage time period (indexed by metric key). It is a JSON array in string form. The array length matches the response Timestamps, and null is used where there is no data point. The specific keys included are determined by the response MetricKeys.
 * @class
 */
class UsageSeries extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>[tokens / apikey_usage family] Total token amount within a time period in JSON string form, for example <code>&quot;[12,null,15]&quot;</code>.</p>
         * @type {string || null}
         */
        this.TotalToken = null;

        /**
         * <p>[tokens / apikey_usage family] Token input amount within a time period in JSON string form, for example <code>&quot;[7,null,9]&quot;</code>.</p>
         * @type {string || null}
         */
        this.InputTotalToken = null;

        /**
         * <p>[tokens / apikey_usage family] Output token amount within a time period in JSON string form, for example <code>&quot;[5,null,6]&quot;</code>.</p>
         * @type {string || null}
         */
        this.OutputTotalToken = null;

        /**
         * <p>[tokens / apikey_usage family] Read cache token amount within a time period in JSON string form, for example <code>&quot;[5,null,6]&quot;</code>.</p>
         * @type {string || null}
         */
        this.CacheTotalToken = null;

        /**
         * <p>Usage of search requests in JSON string form within a time period, for example, <code>&quot;[5,null,6]&quot;</code>.</p>
         * @type {string || null}
         */
        this.SearchRequestCount = null;

        /**
         * <p>Usage of search engine call count in JSON string form within a time period, for example, <code>&quot;[5,null,6]&quot;</code>.</p>
         * @type {string || null}
         */
        this.SearchCount = null;

        /**
         * <p>[apikey_usage family] Request count within a time period in JSON string form, for example <code>&quot;[12,null,15]&quot;</code>.</p>
         * @type {string || null}
         */
        this.RequestCount = null;

        /**
         * <p>[apikey_usage family] Failed requests within a time period in JSON string form, for example &quot;[12,null,15]&quot;.</p>
         * @type {string || null}
         */
        this.RequestFailCount = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.TotalToken = 'TotalToken' in params ? params.TotalToken : null;
        this.InputTotalToken = 'InputTotalToken' in params ? params.InputTotalToken : null;
        this.OutputTotalToken = 'OutputTotalToken' in params ? params.OutputTotalToken : null;
        this.CacheTotalToken = 'CacheTotalToken' in params ? params.CacheTotalToken : null;
        this.SearchRequestCount = 'SearchRequestCount' in params ? params.SearchRequestCount : null;
        this.SearchCount = 'SearchCount' in params ? params.SearchCount : null;
        this.RequestCount = 'RequestCount' in params ? params.RequestCount : null;
        this.RequestFailCount = 'RequestFailCount' in params ? params.RequestFailCount : null;

    }
}

/**
 * DescribeTokenPlanList response structure.
 * @class
 */
class DescribeTokenPlanListResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * List of package options.
         * @type {Array.<TokenPlanListItem> || null}
         */
        this.TokenPlanSet = null;

        /**
         * Total number of packages.
         * @type {number || null}
         */
        this.TotalCount = null;

        /**
         * The unique request ID, generated by the server, will be returned for every request (if the request fails to reach the server for other reasons, the request will not obtain a RequestId). RequestId is required for locating a problem.
         * @type {string || null}
         */
        this.RequestId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }

        if (params.TokenPlanSet) {
            this.TokenPlanSet = new Array();
            for (let z in params.TokenPlanSet) {
                let obj = new TokenPlanListItem();
                obj.deserialize(params.TokenPlanSet[z]);
                this.TokenPlanSet.push(obj);
            }
        }
        this.TotalCount = 'TotalCount' in params ? params.TotalCount : null;
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * DescribeModelEndpointList response structure.
 * @class
 */
class DescribeModelEndpointListResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Model access point list.</p>
         * @type {Array.<ModelEndpointView> || null}
         */
        this.ModelEndpointSet = null;

        /**
         * <p>Total number of qualified instances.</p>
         * @type {number || null}
         */
        this.TotalCount = null;

        /**
         * The unique request ID, generated by the server, will be returned for every request (if the request fails to reach the server for other reasons, the request will not obtain a RequestId). RequestId is required for locating a problem.
         * @type {string || null}
         */
        this.RequestId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }

        if (params.ModelEndpointSet) {
            this.ModelEndpointSet = new Array();
            for (let z in params.ModelEndpointSet) {
                let obj = new ModelEndpointView();
                obj.deserialize(params.ModelEndpointSet[z]);
                this.ModelEndpointSet.push(obj);
            }
        }
        this.TotalCount = 'TotalCount' in params ? params.TotalCount : null;
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * DeleteGlossaryEntries request structure.
 * @class
 */
class DeleteGlossaryEntriesRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * Termbase ID. You can obtain it through the DescribeGlossaries API.
         * @type {string || null}
         */
        this.GlossaryId = null;

        /**
         * Terminology entry list to be deleted. Up to 200 at a time.
         * @type {Array.<DeleteGlossaryEntryInput> || null}
         */
        this.Entries = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GlossaryId = 'GlossaryId' in params ? params.GlossaryId : null;

        if (params.Entries) {
            this.Entries = new Array();
            for (let z in params.Entries) {
                let obj = new DeleteGlossaryEntryInput();
                obj.deserialize(params.Entries[z]);
                this.Entries.push(obj);
            }
        }

    }
}

/**
 * CreateGlossaryEntries response structure.
 * @class
 */
class CreateGlossaryEntriesResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * Entry list of successfully created terminology.
         * @type {Array.<GlossaryEntryItem> || null}
         */
        this.Entries = null;

        /**
         * The unique request ID, generated by the server, will be returned for every request (if the request fails to reach the server for other reasons, the request will not obtain a RequestId). RequestId is required for locating a problem.
         * @type {string || null}
         */
        this.RequestId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }

        if (params.Entries) {
            this.Entries = new Array();
            for (let z in params.Entries) {
                let obj = new GlossaryEntryItem();
                obj.deserialize(params.Entries[z]);
                this.Entries.push(obj);
            }
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * CreateTokenPlanApiKeys response structure.
 * @class
 */
class CreateTokenPlanApiKeysResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>List of successfully created items.</p>
         * @type {Array.<CreateApiKeysResultItem> || null}
         */
        this.Items = null;

        /**
         * <p>Item list that failed to be created.</p>
         * @type {Array.<BatchCreateFailedItem> || null}
         */
        this.FailedItems = null;

        /**
         * The unique request ID, generated by the server, will be returned for every request (if the request fails to reach the server for other reasons, the request will not obtain a RequestId). RequestId is required for locating a problem.
         * @type {string || null}
         */
        this.RequestId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }

        if (params.Items) {
            this.Items = new Array();
            for (let z in params.Items) {
                let obj = new CreateApiKeysResultItem();
                obj.deserialize(params.Items[z]);
                this.Items.push(obj);
            }
        }

        if (params.FailedItems) {
            this.FailedItems = new Array();
            for (let z in params.FailedItems) {
                let obj = new BatchCreateFailedItem();
                obj.deserialize(params.FailedItems[z]);
                this.FailedItems.push(obj);
            }
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Model access information
 * @class
 */
class ModelAccessInfo extends  AbstractModel {
    constructor(){
        super();

        /**
         * List of regional availability for each site. If empty, it means no regional information is configured and the model is unavailable.
         * @type {Array.<ModelSiteRegion> || null}
         */
        this.ModelSiteRegions = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }

        if (params.ModelSiteRegions) {
            this.ModelSiteRegions = new Array();
            for (let z in params.ModelSiteRegions) {
                let obj = new ModelSiteRegion();
                obj.deserialize(params.ModelSiteRegions[z]);
                this.ModelSiteRegions.push(obj);
            }
        }

    }
}

/**
 * DescribeModelList response structure.
 * @class
 */
class DescribeModelListResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Model list.</p>
         * @type {Array.<Model> || null}
         */
        this.ModelSet = null;

        /**
         * <p>Total number of eligible models.</p>
         * @type {number || null}
         */
        this.TotalCount = null;

        /**
         * The unique request ID, generated by the server, will be returned for every request (if the request fails to reach the server for other reasons, the request will not obtain a RequestId). RequestId is required for locating a problem.
         * @type {string || null}
         */
        this.RequestId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }

        if (params.ModelSet) {
            this.ModelSet = new Array();
            for (let z in params.ModelSet) {
                let obj = new Model();
                obj.deserialize(params.ModelSet[z]);
                this.ModelSet.push(obj);
            }
        }
        this.TotalCount = 'TotalCount' in params ? params.TotalCount : null;
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * DescribeTokenPlanPersonalPackage response structure.
 * @class
 */
class DescribeTokenPlanPersonalPackageResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Product type.</p>
         * @type {string || null}
         */
        this.ProductType = null;

        /**
         * <p>Package status. Valid values: active, processing, failed, isolated, destroyed, used_up, stopped, unpurchased.</p>
         * @type {string || null}
         */
        this.PackageStatus = null;

        /**
         * <p>Billing resource ID</p>
         * @type {string || null}
         */
        this.ResourceId = null;

        /**
         * <p>Total quota.</p>
         * @type {string || null}
         */
        this.TotalCredits = null;

        /**
         * <p>Used quota.</p>
         * @type {string || null}
         */
        this.TotalUsed = null;

        /**
         * <p>Single period limit.</p>
         * @type {string || null}
         */
        this.CycleCredits = null;

        /**
         * <p>Total number of periods.</p>
         * @type {number || null}
         */
        this.TotalCycles = null;

        /**
         * <p>Serial number in the current cycle.</p>
         * @type {number || null}
         */
        this.CurrentCycle = null;

        /**
         * <p>Remaining cycles.</p>
         * @type {number || null}
         */
        this.RemainCycles = null;

        /**
         * <p>Package activation time in ISO 8601 format.</p>
         * @type {string || null}
         */
        this.StartTime = null;

        /**
         * <p>Package expiration time in ISO 8601 format.</p>
         * @type {string || null}
         */
        this.ExpireTime = null;

        /**
         * <p>Expiration date in the current cycle, in ISO 8601 format.</p>
         * @type {string || null}
         */
        this.PeriodEndDate = null;

        /**
         * <p>Auto-renewal flag. Value: 0 (not enabled), 1 (enabled).</p>
         * @type {number || null}
         */
        this.AutoRenewFlag = null;

        /**
         * <p>Number of output tokens</p><p>Unit: tokens</p>
         * @type {number || null}
         */
        this.OutputToken = null;

        /**
         * <p>Number of input tokens</p><p>Unit: token</p>
         * @type {number || null}
         */
        this.InputToken = null;

        /**
         * <p>Cache hit token count</p><p>Unit: token</p>
         * @type {number || null}
         */
        this.CacheToken = null;

        /**
         * The unique request ID, generated by the server, will be returned for every request (if the request fails to reach the server for other reasons, the request will not obtain a RequestId). RequestId is required for locating a problem.
         * @type {string || null}
         */
        this.RequestId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.ProductType = 'ProductType' in params ? params.ProductType : null;
        this.PackageStatus = 'PackageStatus' in params ? params.PackageStatus : null;
        this.ResourceId = 'ResourceId' in params ? params.ResourceId : null;
        this.TotalCredits = 'TotalCredits' in params ? params.TotalCredits : null;
        this.TotalUsed = 'TotalUsed' in params ? params.TotalUsed : null;
        this.CycleCredits = 'CycleCredits' in params ? params.CycleCredits : null;
        this.TotalCycles = 'TotalCycles' in params ? params.TotalCycles : null;
        this.CurrentCycle = 'CurrentCycle' in params ? params.CurrentCycle : null;
        this.RemainCycles = 'RemainCycles' in params ? params.RemainCycles : null;
        this.StartTime = 'StartTime' in params ? params.StartTime : null;
        this.ExpireTime = 'ExpireTime' in params ? params.ExpireTime : null;
        this.PeriodEndDate = 'PeriodEndDate' in params ? params.PeriodEndDate : null;
        this.AutoRenewFlag = 'AutoRenewFlag' in params ? params.AutoRenewFlag : null;
        this.OutputToken = 'OutputToken' in params ? params.OutputToken : null;
        this.InputToken = 'InputToken' in params ? params.InputToken : null;
        this.CacheToken = 'CacheToken' in params ? params.CacheToken : null;
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * DeleteEndpoint response structure.
 * @class
 */
class DeleteEndpointResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * The unique request ID, generated by the server, will be returned for every request (if the request fails to reach the server for other reasons, the request will not obtain a RequestId). RequestId is required for locating a problem.
         * @type {string || null}
         */
        this.RequestId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * CreateTokenPlanTeamOrderAndBuy request structure.
 * @class
 */
class CreateTokenPlanTeamOrderAndBuyRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Package type. Value: enterprise (enterprise edition professional package), enterprise-auto (enterprise edition lite package).</p>
         * @type {string || null}
         */
        this.ProductType = null;

        /**
         * <p>Package name. It can only contain Chinese, letters, digits, underscores, and hyphens. It must start with a Chinese character or a letter and end with a Chinese character, letter, or digit. The length should be 2-50 characters.</p>
         * @type {string || null}
         */
        this.TeamName = null;

        /**
         * <p>Purchase duration. Unit: Month. It must be greater than 0, supporting 1 to 12 months.</p>
         * @type {number || null}
         */
        this.TimeSpan = null;

        /**
         * <p>Specification of the purchased package. If the package type is enterprise, the measurement unit is point; if the package type is enterprise-auto, the measurement unit is tokens.</p>
         * @type {number || null}
         */
        this.CreditOrToken = null;

        /**
         * <p>Whether to enable auto-renewal. Not enabled by default.</p>
         * @type {boolean || null}
         */
        this.EnableAutoRenew = null;

        /**
         * <p>Existing package ID (if not empty, the renewal process is performed; if empty, a new purchase is performed)</p>
         * @type {string || null}
         */
        this.TeamId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.ProductType = 'ProductType' in params ? params.ProductType : null;
        this.TeamName = 'TeamName' in params ? params.TeamName : null;
        this.TimeSpan = 'TimeSpan' in params ? params.TimeSpan : null;
        this.CreditOrToken = 'CreditOrToken' in params ? params.CreditOrToken : null;
        this.EnableAutoRenew = 'EnableAutoRenew' in params ? params.EnableAutoRenew : null;
        this.TeamId = 'TeamId' in params ? params.TeamId : null;

    }
}

/**
 * DescribeModelCapabilityList request structure.
 * @class
 */
class DescribeModelCapabilityListRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>API source. Value: Model (model plaza), ApiKey (inference service). Default value: Model.</p>
         * @type {string || null}
         */
        this.Source = null;

        /**
         * <p>Model ID. If not passed, query all capabilities. If passed, query the capability of the specified model. You can obtain it through the DescribeModelList API.</p>
         * @type {string || null}
         */
        this.ModelId = null;

        /**
         * <p>Number of returned results. Default value: 20. Maximum value: 100.</p>
         * @type {number || null}
         */
        this.Limit = null;

        /**
         * <p>Offset. Default value: 0.</p>
         * @type {number || null}
         */
        this.Offset = null;

        /**
         * <p>Filter criteria list. Supported filter field: CapabilityName.</p>
         * @type {Array.<RequestFilter> || null}
         */
        this.Filters = null;

        /**
         * <p>Sorting criteria list.</p>
         * @type {Array.<RequestSort> || null}
         */
        this.Sorts = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Source = 'Source' in params ? params.Source : null;
        this.ModelId = 'ModelId' in params ? params.ModelId : null;
        this.Limit = 'Limit' in params ? params.Limit : null;
        this.Offset = 'Offset' in params ? params.Offset : null;

        if (params.Filters) {
            this.Filters = new Array();
            for (let z in params.Filters) {
                let obj = new RequestFilter();
                obj.deserialize(params.Filters[z]);
                this.Filters.push(obj);
            }
        }

        if (params.Sorts) {
            this.Sorts = new Array();
            for (let z in params.Sorts) {
                let obj = new RequestSort();
                obj.deserialize(params.Sorts[z]);
                this.Sorts.push(obj);
            }
        }

    }
}

/**
 * DeleteTokenPlanApiKey response structure.
 * @class
 */
class DeleteTokenPlanApiKeyResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * The unique request ID, generated by the server, will be returned for every request (if the request fails to reach the server for other reasons, the request will not obtain a RequestId). RequestId is required for locating a problem.
         * @type {string || null}
         */
        this.RequestId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Terminology entry details
 * @class
 */
class GlossaryEntryItem extends  AbstractModel {
    constructor(){
        super();

        /**
         * Terminology entry ID.
         * @type {string || null}
         */
        this.EntryId = null;

        /**
         * Terminology in the source language.
         * @type {string || null}
         */
        this.SourceTerm = null;

        /**
         * Terminology in the target language.
         * @type {string || null}
         */
        this.TargetTerm = null;

        /**
         * Update time. Unix timestamp (ms).
         * @type {number || null}
         */
        this.UpdatedAt = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.EntryId = 'EntryId' in params ? params.EntryId : null;
        this.SourceTerm = 'SourceTerm' in params ? params.SourceTerm : null;
        this.TargetTerm = 'TargetTerm' in params ? params.TargetTerm : null;
        this.UpdatedAt = 'UpdatedAt' in params ? params.UpdatedAt : null;

    }
}

/**
 * Token quota configuration item (used when creating an API key)
 * @class
 */
class QuotaCreateItem extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Quota cycle. Value: d (by day), m (by month), lifetime (total quota, no reset).</p>
         * @type {string || null}
         */
        this.CycleUnit = null;

        /**
         * <p>Dimensional current quota total amount (number of tokens) cannot be greater than 10 trillion. Use a string to avoid precision loss for large numbers.</p>
         * @type {string || null}
         */
        this.CycleCredits = null;

        /**
         * <p>Monthly quota start date. Selectable when CycleUnit is m. Value range: 1-31. Default: 1. For shorter months (for example, February), the downstream automatically uses the last day of the month.</p>
         * @type {number || null}
         */
        this.MonthStartDay = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.CycleUnit = 'CycleUnit' in params ? params.CycleUnit : null;
        this.CycleCredits = 'CycleCredits' in params ? params.CycleCredits : null;
        this.MonthStartDay = 'MonthStartDay' in params ? params.MonthStartDay : null;

    }
}

/**
 * ModifyGlossaryEntries response structure.
 * @class
 */
class ModifyGlossaryEntriesResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * List of terminology entries after modification.
         * @type {Array.<GlossaryEntryItem> || null}
         */
        this.Entries = null;

        /**
         * The unique request ID, generated by the server, will be returned for every request (if the request fails to reach the server for other reasons, the request will not obtain a RequestId). RequestId is required for locating a problem.
         * @type {string || null}
         */
        this.RequestId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }

        if (params.Entries) {
            this.Entries = new Array();
            for (let z in params.Entries) {
                let obj = new GlossaryEntryItem();
                obj.deserialize(params.Entries[z]);
                this.Entries.push(obj);
            }
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * DescribeTokenPlan response structure.
 * @class
 */
class DescribeTokenPlanResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * Package ID
         * @type {string || null}
         */
        this.TeamId = null;

        /**
         * Package name.
         * @type {string || null}
         */
        this.Name = null;

        /**
         * Root account APP ID.
         * @type {string || null}
         */
        this.AppId = null;

        /**
         * Main account UIN.
         * @type {string || null}
         */
        this.Uin = null;

        /**
         * Status. Valid values: enable, disable.
         * @type {string || null}
         */
        this.Status = null;

        /**
         * Disablement reason. Value: NORMAL, ISOLATED, FROZEN, EXHAUSTED, DESTROYED.
         * @type {string || null}
         */
        this.StopReason = null;

        /**
         * Maximum number of API Keys that can be created.
         * @type {number || null}
         */
        this.ApiKeyMax = null;

        /**
         * Cloud billing prepaid resource package ID.
         * @type {string || null}
         */
        this.PrepayResourceID = null;

        /**
         * Creator. Packages created by a sub-account show the sub-account UIN.
         * @type {string || null}
         */
        this.Creator = null;

        /**
         * Creation time.
         * @type {string || null}
         */
        this.CreatedAt = null;

        /**
         * Update time.
         * @type {string || null}
         */
        this.UpdatedAt = null;

        /**
         * Basic information of the package.
         * @type {TokenPlanPackageInfo || null}
         */
        this.PackageInfo = null;

        /**
         * Auto-renewal flag. Value: 0 (manual renewal), 1 (auto renewal), 2 (no automatic renewal). It is not returned if not bound to a prepaid resource.
         * @type {number || null}
         */
        this.AutoRenewFlag = null;

        /**
         * Current number of created API Keys.
         * @type {number || null}
         */
        this.ApiKeyCount = null;

        /**
         * Token usage details in the current cycle
         * @type {TokenSummary || null}
         */
        this.TokenSummary = null;

        /**
         * Package type. Values: enterprise (Enterprise Professional package), enterprise-auto (Enterprise Light package)
         * @type {string || null}
         */
        this.ProductType = null;

        /**
         * The unique request ID, generated by the server, will be returned for every request (if the request fails to reach the server for other reasons, the request will not obtain a RequestId). RequestId is required for locating a problem.
         * @type {string || null}
         */
        this.RequestId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.TeamId = 'TeamId' in params ? params.TeamId : null;
        this.Name = 'Name' in params ? params.Name : null;
        this.AppId = 'AppId' in params ? params.AppId : null;
        this.Uin = 'Uin' in params ? params.Uin : null;
        this.Status = 'Status' in params ? params.Status : null;
        this.StopReason = 'StopReason' in params ? params.StopReason : null;
        this.ApiKeyMax = 'ApiKeyMax' in params ? params.ApiKeyMax : null;
        this.PrepayResourceID = 'PrepayResourceID' in params ? params.PrepayResourceID : null;
        this.Creator = 'Creator' in params ? params.Creator : null;
        this.CreatedAt = 'CreatedAt' in params ? params.CreatedAt : null;
        this.UpdatedAt = 'UpdatedAt' in params ? params.UpdatedAt : null;

        if (params.PackageInfo) {
            let obj = new TokenPlanPackageInfo();
            obj.deserialize(params.PackageInfo)
            this.PackageInfo = obj;
        }
        this.AutoRenewFlag = 'AutoRenewFlag' in params ? params.AutoRenewFlag : null;
        this.ApiKeyCount = 'ApiKeyCount' in params ? params.ApiKeyCount : null;

        if (params.TokenSummary) {
            let obj = new TokenSummary();
            obj.deserialize(params.TokenSummary)
            this.TokenSummary = obj;
        }
        this.ProductType = 'ProductType' in params ? params.ProductType : null;
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * DescribeModelCapabilityList response structure.
 * @class
 */
class DescribeModelCapabilityListResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Ability list.</p>
         * @type {Array.<ModelCapability> || null}
         */
        this.CapabilitySet = null;

        /**
         * <p>Total number of eligible capacities.</p>
         * @type {number || null}
         */
        this.TotalCount = null;

        /**
         * The unique request ID, generated by the server, will be returned for every request (if the request fails to reach the server for other reasons, the request will not obtain a RequestId). RequestId is required for locating a problem.
         * @type {string || null}
         */
        this.RequestId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }

        if (params.CapabilitySet) {
            this.CapabilitySet = new Array();
            for (let z in params.CapabilitySet) {
                let obj = new ModelCapability();
                obj.deserialize(params.CapabilitySet[z]);
                this.CapabilitySet.push(obj);
            }
        }
        this.TotalCount = 'TotalCount' in params ? params.TotalCount : null;
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Inference service details.
 * @class
 */
class EndpointDetail extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Inference service ID.</p>
         * @type {string || null}
         */
        this.EndpointId = null;

        /**
         * <p>Affiliated enterprise Space ID.</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>Original inference service ID when unfolded across spaces; same as EndpointId when not unfolded.</p>
         * @type {string || null}
         */
        this.OriginEndpointId = null;

        /**
         * <p>Service name.</p>
         * @type {string || null}
         */
        this.EndpointName = null;

        /**
         * <p>Model name.</p>
         * @type {string || null}
         */
        this.ModelName = null;

        /**
         * <p>Model ID.</p>
         * @type {string || null}
         */
        this.ModelId = null;

        /**
         * <p>Status. Valid values: ACTIVE (in use), INACTIVE (stopping).</p>
         * @type {string || null}
         */
        this.Status = null;

        /**
         * <p>Service type. Parameter Value: TEXT_GENERATION (text generation), IMAGE_GENERATION (image generation), VIDEO_GENERATION (video generation).</p>
         * @type {string || null}
         */
        this.ServiceType = null;

        /**
         * <p>Billing mode. Value: FREE (FREE trial), TOKEN (billing by TOKEN)</p><p>Enumeration values:</p><ul><li>FREE: FREE trial</li><li>TOKEN: billing by TOKEN</li></ul>
         * @type {string || null}
         */
        this.ChargeType = null;

        /**
         * <p>Whether paid billing is enabled. true means the paid resource package is enabled, and false means use only the free quota.</p>
         * @type {boolean || null}
         */
        this.PaymentEnabled = null;

        /**
         * <p>Billing detail info, JSON format string. Different ChargeType corresponds to different JSON structures:</p><ul><li>Free quota info (may be included in all types): {&quot;FreeQuota&quot;: {&quot;TotalQuota&quot;: 200, &quot;UsedQuota&quot;: 56, &quot;UsagePercent&quot;: 28, &quot;ExpireTime&quot;: &quot;2026-06-15T00:00:00Z&quot;}}</li><li>TPM type additionally includes: {&quot;Tpm&quot;: {&quot;TpmInputLimit&quot;: 1000, &quot;TpmOutputLimit&quot;: 1000}}</li><li>Other types: reserved for expansion.</li></ul>
         * @type {string || null}
         */
        this.ChargeDetail = null;

        /**
         * <p>Stop reason. It is returned when the status is INACTIVE. Value: FREE_QUOTA_EXHAUSTED (free quota exhausted), NO_FREE_PACKAGE (no available free package), INSUFFICIENT_BALANCE (insufficient balance, format: INSUFFICIENT_BALANCE:&lt;resource ID to be paid&gt;), BILLING_ISOLATED (account arrears isolation), INTERNAL_ERROR (internal error). When the value is INSUFFICIENT_BALANCE, the TPM package resource ID to be paid is attached after the colon. The frontend can guide users to go to the corresponding order page to complete payment.</p>
         * @type {string || null}
         */
        this.StopReason = null;

        /**
         * <p>TPM (tokens per minute traffic throttling). If not set individually for the inference service, falls back to the default TPM value of the associated model.</p>
         * @type {number || null}
         */
        this.TPM = null;

        /**
         * <p>Automatic quota adjustment</p>
         * @type {number || null}
         */
        this.AutoAdjustQuota = null;

        /**
         * <p>RPM (traffic throttling by request count per minute). If no individual setting is configured for the inference service, the default RPM value of the associated model is used.</p>
         * @type {number || null}
         */
        this.RPM = null;

        /**
         * <p>Model status</p><p>Enumeration values:</p><ul><li>online: online</li><li>pre-offline: pre-offline</li><li>discontinued: stop new purchases</li><li>maintenance: maintenance</li><li>offline: offline</li></ul>
         * @type {string || null}
         */
        this.ModelStatus = null;

        /**
         * <p>Whether to participate in nighttime discounts. true means the access point participates in nighttime period discount pricing, and false means it does not.</p>
         * @type {boolean || null}
         */
        this.NightDiscountEnabled = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.EndpointId = 'EndpointId' in params ? params.EndpointId : null;
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.OriginEndpointId = 'OriginEndpointId' in params ? params.OriginEndpointId : null;
        this.EndpointName = 'EndpointName' in params ? params.EndpointName : null;
        this.ModelName = 'ModelName' in params ? params.ModelName : null;
        this.ModelId = 'ModelId' in params ? params.ModelId : null;
        this.Status = 'Status' in params ? params.Status : null;
        this.ServiceType = 'ServiceType' in params ? params.ServiceType : null;
        this.ChargeType = 'ChargeType' in params ? params.ChargeType : null;
        this.PaymentEnabled = 'PaymentEnabled' in params ? params.PaymentEnabled : null;
        this.ChargeDetail = 'ChargeDetail' in params ? params.ChargeDetail : null;
        this.StopReason = 'StopReason' in params ? params.StopReason : null;
        this.TPM = 'TPM' in params ? params.TPM : null;
        this.AutoAdjustQuota = 'AutoAdjustQuota' in params ? params.AutoAdjustQuota : null;
        this.RPM = 'RPM' in params ? params.RPM : null;
        this.ModelStatus = 'ModelStatus' in params ? params.ModelStatus : null;
        this.NightDiscountEnabled = 'NightDiscountEnabled' in params ? params.NightDiscountEnabled : null;

    }
}

/**
 * DescribeModelList request structure.
 * @class
 */
class DescribeModelListRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Model ID list. Supports up to 10, duplicates not supported.</p>
         * @type {Array.<string> || null}
         */
        this.ModelIds = null;

        /**
         * <p>Model name list. A maximum of 10, duplicates not supported.</p>
         * @type {Array.<string> || null}
         */
        this.ModelNames = null;

        /**
         * <p>Model type list, filter models of the specified type. A maximum of 10, no support for duplicates. Values: Text, Vision, Multimodal, Speech, Embedding.</p>
         * @type {Array.<string> || null}
         */
        this.ModelTypes = null;

        /**
         * <p>Model tag</p>
         * @type {Array.<string> || null}
         */
        this.Tags = null;

        /**
         * <p>Number of returned results. Default value: 20. Maximum value: 100.</p>
         * @type {number || null}
         */
        this.Limit = null;

        /**
         * <p>Offset. Default value: 0.</p>
         * @type {number || null}
         */
        this.Offset = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.ModelIds = 'ModelIds' in params ? params.ModelIds : null;
        this.ModelNames = 'ModelNames' in params ? params.ModelNames : null;
        this.ModelTypes = 'ModelTypes' in params ? params.ModelTypes : null;
        this.Tags = 'Tags' in params ? params.Tags : null;
        this.Limit = 'Limit' in params ? params.Limit : null;
        this.Offset = 'Offset' in params ? params.Offset : null;

    }
}

/**
 * DescribeTokenPlanApiKeySecret response structure.
 * @class
 */
class DescribeTokenPlanApiKeySecretResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * APIKey ID.
         * @type {string || null}
         */
        this.ApiKeyId = null;

        /**
         * APIKey key value (plaintext). Keep it safe.
         * @type {string || null}
         */
        this.ApiKey = null;

        /**
         * The unique request ID, generated by the server, will be returned for every request (if the request fails to reach the server for other reasons, the request will not obtain a RequestId). RequestId is required for locating a problem.
         * @type {string || null}
         */
        this.RequestId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.ApiKeyId = 'ApiKeyId' in params ? params.ApiKeyId : null;
        this.ApiKey = 'ApiKey' in params ? params.ApiKey : null;
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Create a terminology entry
 * @class
 */
class GlossaryEntryInput extends  AbstractModel {
    constructor(){
        super();

        /**
         * Terminology of the source language. Maximum length: 1000 characters.
         * @type {string || null}
         */
        this.SourceTerm = null;

        /**
         * Terminology of the target language. Maximum length: 1000 characters.
         * @type {string || null}
         */
        this.TargetTerm = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.SourceTerm = 'SourceTerm' in params ? params.SourceTerm : null;
        this.TargetTerm = 'TargetTerm' in params ? params.TargetTerm : null;

    }
}

/**
 * ModifyTokenPlanApiKeySecret response structure.
 * @class
 */
class ModifyTokenPlanApiKeySecretResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * API Key ID.
         * @type {string || null}
         */
        this.ApiKeyId = null;

        /**
         * Key version after resetting.
         * @type {number || null}
         */
        this.KeyVersion = null;

        /**
         * The unique request ID, generated by the server, will be returned for every request (if the request fails to reach the server for other reasons, the request will not obtain a RequestId). RequestId is required for locating a problem.
         * @type {string || null}
         */
        this.RequestId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.ApiKeyId = 'ApiKeyId' in params ? params.ApiKeyId : null;
        this.KeyVersion = 'KeyVersion' in params ? params.KeyVersion : null;
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Delete a terminology entry
 * @class
 */
class DeleteGlossaryEntryInput extends  AbstractModel {
    constructor(){
        super();

        /**
         * Term entry ID. You can obtain it through the DescribeGlossaryEntries API.
         * @type {string || null}
         */
        this.EntryId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.EntryId = 'EntryId' in params ? params.EntryId : null;

    }
}

/**
 * Token quota information
 * @class
 */
class QuotaInfo extends  AbstractModel {
    constructor(){
        super();

        /**
         * Quota package ID.
         * @type {string || null}
         */
        this.PkgId = null;

        /**
         * Quota package status. Value: 1 (normal), 3 (exhausted), 4 (terminated).
         * @type {number || null}
         */
        this.Status = null;

        /**
         * Quota cycle. Value: d (by day), m (by month), lifetime (total quota, no reset).
         * @type {string || null}
         */
        this.CycleUnit = null;

        /**
         * Dimensional quota for the current period (total number of tokens). Use a string to avoid precision loss for large numbers.
         * @type {string || null}
         */
        this.CycleCredits = null;

        /**
         * Used amount in the current period for the dimension (number of tokens). Use a string to avoid precision loss for large numbers.
         * @type {string || null}
         */
        this.CycleUsed = null;

        /**
         * Quota effective start time.
         * @type {string || null}
         */
        this.StartTime = null;

        /**
         * Quota expiration time.
         * @type {string || null}
         */
        this.ExpireTime = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.PkgId = 'PkgId' in params ? params.PkgId : null;
        this.Status = 'Status' in params ? params.Status : null;
        this.CycleUnit = 'CycleUnit' in params ? params.CycleUnit : null;
        this.CycleCredits = 'CycleCredits' in params ? params.CycleCredits : null;
        this.CycleUsed = 'CycleUsed' in params ? params.CycleUsed : null;
        this.StartTime = 'StartTime' in params ? params.StartTime : null;
        this.ExpireTime = 'ExpireTime' in params ? params.ExpireTime : null;

    }
}

/**
 * DescribeApiKeyList response structure.
 * @class
 */
class DescribeApiKeyListResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * API key list.
         * @type {Array.<ApiKeyDetail> || null}
         */
        this.ApiKeySet = null;

        /**
         * Total number of eligible API keys.
         * @type {number || null}
         */
        this.TotalCount = null;

        /**
         * The unique request ID, generated by the server, will be returned for every request (if the request fails to reach the server for other reasons, the request will not obtain a RequestId). RequestId is required for locating a problem.
         * @type {string || null}
         */
        this.RequestId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }

        if (params.ApiKeySet) {
            this.ApiKeySet = new Array();
            for (let z in params.ApiKeySet) {
                let obj = new ApiKeyDetail();
                obj.deserialize(params.ApiKeySet[z]);
                this.ApiKeySet.push(obj);
            }
        }
        this.TotalCount = 'TotalCount' in params ? params.TotalCount : null;
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * ModifyApiKeyInfo response structure.
 * @class
 */
class ModifyApiKeyInfoResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * The unique request ID, generated by the server, will be returned for every request (if the request fails to reach the server for other reasons, the request will not obtain a RequestId). RequestId is required for locating a problem.
         * @type {string || null}
         */
        this.RequestId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * DeleteGlossary request structure.
 * @class
 */
class DeleteGlossaryRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * Termbase ID. You can obtain it through the DescribeGlossaries API.
         * @type {string || null}
         */
        this.GlossaryId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GlossaryId = 'GlossaryId' in params ? params.GlossaryId : null;

    }
}

/**
 * DescribeGlossaryEntries request structure.
 * @class
 */
class DescribeGlossaryEntriesRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * Termbase ID. You can obtain it through the DescribeGlossaries API.
         * @type {string || null}
         */
        this.GlossaryId = null;

        /**
         * Page number. Default value: 1.
         * @type {number || null}
         */
        this.Page = null;

        /**
         * Size per page. Default value: 20. Maximum value: 200.
         * @type {number || null}
         */
        this.PageSize = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GlossaryId = 'GlossaryId' in params ? params.GlossaryId : null;
        this.Page = 'Page' in params ? params.Page : null;
        this.PageSize = 'PageSize' in params ? params.PageSize : null;

    }
}

/**
 * ModifyApiKeyBindings response structure.
 * @class
 */
class ModifyApiKeyBindingsResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * The unique request ID, generated by the server, will be returned for every request (if the request fails to reach the server for other reasons, the request will not obtain a RequestId). RequestId is required for locating a problem.
         * @type {string || null}
         */
        this.RequestId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * DescribeTokenPlanApiKey request structure.
 * @class
 */
class DescribeTokenPlanApiKeyRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * API Key ID. You can obtain it through the DescribeTokenPlanApiKeyList API.
         * @type {string || null}
         */
        this.ApiKeyId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.ApiKeyId = 'ApiKeyId' in params ? params.ApiKeyId : null;

    }
}

/**
 * DeleteApiKey response structure.
 * @class
 */
class DeleteApiKeyResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * The unique request ID, generated by the server, will be returned for every request (if the request fails to reach the server for other reasons, the request will not obtain a RequestId). RequestId is required for locating a problem.
         * @type {string || null}
         */
        this.RequestId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Modify a terminology entry
 * @class
 */
class ModifyGlossaryEntryInput extends  AbstractModel {
    constructor(){
        super();

        /**
         * Term entry ID. You can obtain it through the DescribeGlossaryEntries API.
         * @type {string || null}
         */
        this.EntryId = null;

        /**
         * Terminology of the source language. Maximum length: 1000 characters. If not specified, it remains unchanged.
         * @type {string || null}
         */
        this.SourceTerm = null;

        /**
         * Terminology of the target language. Maximum length: 1000 characters. If not passed, it remains unchanged.
         * @type {string || null}
         */
        this.TargetTerm = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.EntryId = 'EntryId' in params ? params.EntryId : null;
        this.SourceTerm = 'SourceTerm' in params ? params.SourceTerm : null;
        this.TargetTerm = 'TargetTerm' in params ? params.TargetTerm : null;

    }
}

/**
 * ModifyApiKeyBindings request structure.
 * @class
 */
class ModifyApiKeyBindingsRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * API Key ID.
         * @type {string || null}
         */
        this.ApiKeyId = null;

        /**
         * Platform type. Value: maas.
         * @type {string || null}
         */
        this.Platform = null;

        /**
         * Binding type. Valid values: all (all models and access points), model_all_endpoint_custom (all models + custom access points), model_custom_endpoint_all (custom models + all access points), model_custom_endpoint_custom (custom models + custom access points).
         * @type {string || null}
         */
        this.BindType = null;

        /**
         * List of models or service bindings of the API key after modification
         * @type {Array.<BindingItem> || null}
         */
        this.Bindings = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.ApiKeyId = 'ApiKeyId' in params ? params.ApiKeyId : null;
        this.Platform = 'Platform' in params ? params.Platform : null;
        this.BindType = 'BindType' in params ? params.BindType : null;

        if (params.Bindings) {
            this.Bindings = new Array();
            for (let z in params.Bindings) {
                let obj = new BindingItem();
                obj.deserialize(params.Bindings[z]);
                this.Bindings.push(obj);
            }
        }

    }
}

/**
 * DescribeTokenPlanApiKeyList request structure.
 * @class
 */
class DescribeTokenPlanApiKeyListRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * Package ID. You can obtain it through the DescribeTokenPlanList API.
         * @type {string || null}
         */
        this.TeamId = null;

        /**
         * Offset of paginated query. Default value: 0.
         * @type {number || null}
         */
        this.Offset = null;

        /**
         * Number of results returned by paging query. Default value: 20. Maximum value: 100.
         * @type {number || null}
         */
        this.Limit = null;

        /**
         * Paginate the list of query filter criteria. Supported filter fields: ApiKeyId (API Key ID), Name (API Key name), Status (whether the API Key is available), StopReason (reason for disabling the API Key), UseStatus (API Key user-side switch).
         * @type {Array.<RequestFilter> || null}
         */
        this.Filters = null;

        /**
         * Paginate the list of sorting criteria. Supported sorting fields: CreatedAt (creation time) and UpdatedAt (update time). By default, results are sorted by CreatedAt in descending order.
         * @type {Array.<RequestSort> || null}
         */
        this.Sorts = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.TeamId = 'TeamId' in params ? params.TeamId : null;
        this.Offset = 'Offset' in params ? params.Offset : null;
        this.Limit = 'Limit' in params ? params.Limit : null;

        if (params.Filters) {
            this.Filters = new Array();
            for (let z in params.Filters) {
                let obj = new RequestFilter();
                obj.deserialize(params.Filters[z]);
                this.Filters.push(obj);
            }
        }

        if (params.Sorts) {
            this.Sorts = new Array();
            for (let z in params.Sorts) {
                let obj = new RequestSort();
                obj.deserialize(params.Sorts[z]);
                this.Sorts.push(obj);
            }
        }

    }
}

/**
 * DescribeGlossaries request structure.
 * @class
 */
class DescribeGlossariesRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * Number of returned results. Default value: 20. Maximum value: 100.
         * @type {number || null}
         */
        this.Limit = null;

        /**
         * Offset. Default value: 0.
         * @type {number || null}
         */
        this.Offset = null;

        /**
         * Filter criteria list. Supported filter fields: GlossaryId (Termbase ID), Name (name), Source (source language code), Target (target language code).
         * @type {Array.<RequestFilter> || null}
         */
        this.Filters = null;

        /**
         * List of sorting criteria. Supported sorting fields: CreatedTime (creation time) and UpdatedTime (update time).
         * @type {Array.<RequestSort> || null}
         */
        this.Sorts = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Limit = 'Limit' in params ? params.Limit : null;
        this.Offset = 'Offset' in params ? params.Offset : null;

        if (params.Filters) {
            this.Filters = new Array();
            for (let z in params.Filters) {
                let obj = new RequestFilter();
                obj.deserialize(params.Filters[z]);
                this.Filters.push(obj);
            }
        }

        if (params.Sorts) {
            this.Sorts = new Array();
            for (let z in params.Sorts) {
                let obj = new RequestSort();
                obj.deserialize(params.Sorts[z]);
                this.Sorts.push(obj);
            }
        }

    }
}

/**
 * DescribeTokenPlanApiKeyUsageDetail request structure.
 * @class
 */
class DescribeTokenPlanApiKeyUsageDetailRequest extends  AbstractModel {
    constructor(){
        super();

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }

    }
}

/**
 * DescribeGlossaryEntries response structure.
 * @class
 */
class DescribeGlossaryEntriesResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * Terminology entry list.
         * @type {Array.<GlossaryEntryItem> || null}
         */
        this.Entries = null;

        /**
         * Total number of eligible terminology entries.
         * @type {number || null}
         */
        this.Total = null;

        /**
         * Current page.
         * @type {number || null}
         */
        this.Page = null;

        /**
         * Size per page.
         * @type {number || null}
         */
        this.PageSize = null;

        /**
         * The unique request ID, generated by the server, will be returned for every request (if the request fails to reach the server for other reasons, the request will not obtain a RequestId). RequestId is required for locating a problem.
         * @type {string || null}
         */
        this.RequestId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }

        if (params.Entries) {
            this.Entries = new Array();
            for (let z in params.Entries) {
                let obj = new GlossaryEntryItem();
                obj.deserialize(params.Entries[z]);
                this.Entries.push(obj);
            }
        }
        this.Total = 'Total' in params ? params.Total : null;
        this.Page = 'Page' in params ? params.Page : null;
        this.PageSize = 'PageSize' in params ? params.PageSize : null;
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * API key details
 * @class
 */
class ApiKeyDetail extends  AbstractModel {
    constructor(){
        super();

        /**
         * API Key ID.
         * @type {string || null}
         */
        this.ApiKeyId = null;

        /**
         * Name
         * @type {string || null}
         */
        this.Name = null;

        /**
         * API key value. The API returns a masked value.
         * @type {string || null}
         */
        this.ApiKey = null;

        /**
         * Remarks.
         * @type {string || null}
         */
        this.Remark = null;

        /**
         * Platform type. Currently supported value: maas
         * @type {string || null}
         */
        this.Platform = null;

        /**
         * Root account.
         * @type {string || null}
         */
        this.Uin = null;

        /**
         * Sub-account.
         * @type {string || null}
         */
        this.SubUin = null;

        /**
         * Status. Valid values: enable, disable.
         * @type {string || null}
         */
        this.Status = null;

        /**
         * Binding type. Valid values: all (all models and services), model_all_endpoint_custom (all models + custom services), model_custom_endpoint_all (custom models + all services), model_custom_endpoint_custom (custom models + custom services).
         * @type {string || null}
         */
        this.BindType = null;

        /**
         * Creation time. Format: YYYY-MM-DD HH:mm:ss.
         * @type {string || null}
         */
        this.CreateTime = null;

        /**
         * Update time. Format: YYYY-MM-DD HH:mm:ss.
         * @type {string || null}
         */
        this.UpdateTime = null;

        /**
         * Application ID.
         * @type {string || null}
         */
        this.AppId = null;

        /**
         * Whether it is editable. true means editable, false means non-editable.
         * @type {boolean || null}
         */
        this.Editable = null;

        /**
         * List of bound resources. Distinguishes between endpoint and model types.
         * @type {Array.<BindingItem> || null}
         */
        this.BindingItems = null;

        /**
         * IP allowlist. IPv4 and CIDR formats are supported. An empty array indicates no IP restriction.
         * @type {Array.<string> || null}
         */
        this.IpWhitelist = null;

        /**
         * When Platform is maas, this field is empty.
         * @type {string || null}
         */
        this.Creator = null;

        /**
         * Token quota information in multiple dimensions. This field is not returned if no quota is configured.
         * @type {Array.<QuotaInfo> || null}
         */
        this.QuotaSet = null;

        /**
         * Token quota status. An empty string means no quota package is configured. `active` means configured and currently available. `inactive` means configured but quota exhausted.
         * @type {string || null}
         */
        this.QuotaStatus = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.ApiKeyId = 'ApiKeyId' in params ? params.ApiKeyId : null;
        this.Name = 'Name' in params ? params.Name : null;
        this.ApiKey = 'ApiKey' in params ? params.ApiKey : null;
        this.Remark = 'Remark' in params ? params.Remark : null;
        this.Platform = 'Platform' in params ? params.Platform : null;
        this.Uin = 'Uin' in params ? params.Uin : null;
        this.SubUin = 'SubUin' in params ? params.SubUin : null;
        this.Status = 'Status' in params ? params.Status : null;
        this.BindType = 'BindType' in params ? params.BindType : null;
        this.CreateTime = 'CreateTime' in params ? params.CreateTime : null;
        this.UpdateTime = 'UpdateTime' in params ? params.UpdateTime : null;
        this.AppId = 'AppId' in params ? params.AppId : null;
        this.Editable = 'Editable' in params ? params.Editable : null;

        if (params.BindingItems) {
            this.BindingItems = new Array();
            for (let z in params.BindingItems) {
                let obj = new BindingItem();
                obj.deserialize(params.BindingItems[z]);
                this.BindingItems.push(obj);
            }
        }
        this.IpWhitelist = 'IpWhitelist' in params ? params.IpWhitelist : null;
        this.Creator = 'Creator' in params ? params.Creator : null;

        if (params.QuotaSet) {
            this.QuotaSet = new Array();
            for (let z in params.QuotaSet) {
                let obj = new QuotaInfo();
                obj.deserialize(params.QuotaSet[z]);
                this.QuotaSet.push(obj);
            }
        }
        this.QuotaStatus = 'QuotaStatus' in params ? params.QuotaStatus : null;

    }
}

/**
 * API Key limit and usage information
 * @class
 */
class SubPackageBalance extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Exclusive limit. Measurement units are as follows:</p><ul><li>If the package type is professional, the measurement unit is point;</li><li>If the package type is enterprise-auto, the measurement unit is token.</li></ul>
         * @type {string || null}
         */
        this.ExclusiveQuota = null;

        /**
         * <p>Used amount of the dedicated limit. The measurement units are as follows:</p><ul><li>If the package type is professional, the measurement unit is point;</li><li>If the package type is lite, the measurement unit is token.</li></ul>
         * @type {string || null}
         */
        this.ExclusiveUsed = null;

        /**
         * <p>Remaining exclusive quota. Units are as follows:</p><ul><li>For the Professional package type, the unit is points;</li><li>For the Light package type, the unit is tokens.</li></ul>
         * @type {string || null}
         */
        this.ExclusiveRemain = null;

        /**
         * <p>Shared quota limit. -1 means unlimited. Measurement units are as follows:</p><ul><li>If the package type is professional, the measurement unit is point;</li><li>If the package type is enterprise-auto, the measurement unit is token.</li></ul>
         * @type {string || null}
         */
        this.SharedQuota = null;

        /**
         * <p>Used amount of the shared quota. The measurement units are as follows:</p><ul><li>If the package type is professional, the measurement unit is point;</li><li>If the package type is lite, the measurement unit is token.</li></ul>
         * @type {string || null}
         */
        this.SharedUsed = null;

        /**
         * <p>Remaining shared quota. Units are as follows:</p><ul><li>For the Professional package type, the unit is points;</li><li>For the Light package type, the unit is tokens.</li></ul>
         * @type {string || null}
         */
        this.SharedRemain = null;

        /**
         * <p>Total used capacity in the current cycle: exclusive_used + shared_used + overflow_used</p>
         * @type {string || null}
         */
        this.TotalUsed = null;

        /**
         * <p>API Key quota package status. Value: 0 (normal), 1 (exhausted).</p>
         * @type {number || null}
         */
        this.Status = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.ExclusiveQuota = 'ExclusiveQuota' in params ? params.ExclusiveQuota : null;
        this.ExclusiveUsed = 'ExclusiveUsed' in params ? params.ExclusiveUsed : null;
        this.ExclusiveRemain = 'ExclusiveRemain' in params ? params.ExclusiveRemain : null;
        this.SharedQuota = 'SharedQuota' in params ? params.SharedQuota : null;
        this.SharedUsed = 'SharedUsed' in params ? params.SharedUsed : null;
        this.SharedRemain = 'SharedRemain' in params ? params.SharedRemain : null;
        this.TotalUsed = 'TotalUsed' in params ? params.TotalUsed : null;
        this.Status = 'Status' in params ? params.Status : null;

    }
}

/**
 * DeleteApiKey request structure.
 * @class
 */
class DeleteApiKeyRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>API Key ID.</p>
         * @type {string || null}
         */
        this.ApiKeyId = null;

        /**
         * <p>Platform type. Value: maas.</p>
         * @type {string || null}
         */
        this.Platform = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.ApiKeyId = 'ApiKeyId' in params ? params.ApiKeyId : null;
        this.Platform = 'Platform' in params ? params.Platform : null;

    }
}

/**
 * UpgradeTokenPlanTeamOrder response structure.
 * @class
 */
class UpgradeTokenPlanTeamOrderResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * Tencent Cloud order ID. Used to associate all sub-orders under an upgrade operation.
         * @type {string || null}
         */
        this.BigOrderId = null;

        /**
         * The unique request ID, generated by the server, will be returned for every request (if the request fails to reach the server for other reasons, the request will not obtain a RequestId). RequestId is required for locating a problem.
         * @type {string || null}
         */
        this.RequestId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.BigOrderId = 'BigOrderId' in params ? params.BigOrderId : null;
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Main limit package info
 * @class
 */
class TokenPlanPackageInfo extends  AbstractModel {
    constructor(){
        super();

        /**
         * Total quota. The unit varies by package type: credits (Enterprise Edition Professional), tokens (Enterprise Edition auto).
         * @type {string || null}
         */
        this.TotalQuota = null;

        /**
         * Total used quota. The unit varies by package type: credits (enterprise edition professional package), tokens (enterprise edition auto package)
         * @type {string || null}
         */
        this.TotalUsed = null;

        /**
         * Total number of periods.
         * @type {number || null}
         */
        this.TotalCycles = null;

        /**
         * Period unit. Value: month
         * @type {string || null}
         */
        this.CycleUnit = null;

        /**
         * Package effective time.
         * @type {string || null}
         */
        this.StartTime = null;

        /**
         * Package expiration time.
         * @type {string || null}
         */
        this.ExpireTime = null;

        /**
         * Allocated quota for dedicated pool. The unit varies by package type: credits (enterprise edition professional package), tokens (enterprise edition auto package)
         * @type {string || null}
         */
        this.ExclusiveAllocated = null;

        /**
         * Used credit of the dedicated pool. The unit varies based on the package type: credits for the enterprise professional package, and tokens for the enterprise auto package.
         * @type {string || null}
         */
        this.ExclusiveUsed = null;

        /**
         * Total shared pool quota. The measurement unit varies based on the package type: credits (enterprise edition professional package), tokens (enterprise edition auto package).
         * @type {string || null}
         */
        this.SharedPool = null;

        /**
         * Shared used credit. The unit varies by package type: credits (enterprise edition professional package), tokens (enterprise edition auto package)
         * @type {string || null}
         */
        this.SharedUsed = null;

        /**
         * Current quota. The unit is determined by the package type: credits for the Enterprise Professional package and tokens for the Enterprise auto package.
         * @type {string || null}
         */
        this.CycleQuota = null;

        /**
         * Current cycle.
         * @type {number || null}
         */
        this.CurrentCycle = null;

        /**
         * Remaining cycle.
         * @type {number || null}
         */
        this.RemainCycles = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.TotalQuota = 'TotalQuota' in params ? params.TotalQuota : null;
        this.TotalUsed = 'TotalUsed' in params ? params.TotalUsed : null;
        this.TotalCycles = 'TotalCycles' in params ? params.TotalCycles : null;
        this.CycleUnit = 'CycleUnit' in params ? params.CycleUnit : null;
        this.StartTime = 'StartTime' in params ? params.StartTime : null;
        this.ExpireTime = 'ExpireTime' in params ? params.ExpireTime : null;
        this.ExclusiveAllocated = 'ExclusiveAllocated' in params ? params.ExclusiveAllocated : null;
        this.ExclusiveUsed = 'ExclusiveUsed' in params ? params.ExclusiveUsed : null;
        this.SharedPool = 'SharedPool' in params ? params.SharedPool : null;
        this.SharedUsed = 'SharedUsed' in params ? params.SharedUsed : null;
        this.CycleQuota = 'CycleQuota' in params ? params.CycleQuota : null;
        this.CurrentCycle = 'CurrentCycle' in params ? params.CurrentCycle : null;
        this.RemainCycles = 'RemainCycles' in params ? params.RemainCycles : null;

    }
}

/**
 * Statistics aggregated value within a time period. The actual return value is based on `MetricKeys`. See the top-level `MetricKeys` field in the response.
 * @class
 */
class UsageStats extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>[tokens / apikey_usage family] Total tokens within a time period.</p>
         * @type {number || null}
         */
        this.TotalToken = null;

        /**
         * <p>[tokens / apikey_usage family] Total input tokens within a time period.</p>
         * @type {number || null}
         */
        this.InputTotalToken = null;

        /**
         * <p>[tokens / apikey_usage family] Total output tokens within a time period.</p>
         * @type {number || null}
         */
        this.OutputTotalToken = null;

        /**
         * <p>[tokens / apikey_usage family] Cumulative read cache tokens within a time period (cache hit part). Note: CacheTotalToken is a subset of InputTotalToken (included).</p>
         * @type {number || null}
         */
        this.CacheTotalToken = null;

        /**
         * <p>Cumulative online search requests within a time period [search family]</p>
         * @type {number || null}
         */
        this.SearchRequestCount = null;

        /**
         * <p>Cumulative search engine call count within a time period</p>
         * @type {number || null}
         */
        this.SearchCount = null;

        /**
         * <p>Cumulative request count within a time period [apikey_usage family]</p>
         * @type {number || null}
         */
        this.RequestCount = null;

        /**
         * <p>Cumulative failed requests within a time period [apikey_usage family]</p>
         * @type {number || null}
         */
        this.RequestFailCount = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.TotalToken = 'TotalToken' in params ? params.TotalToken : null;
        this.InputTotalToken = 'InputTotalToken' in params ? params.InputTotalToken : null;
        this.OutputTotalToken = 'OutputTotalToken' in params ? params.OutputTotalToken : null;
        this.CacheTotalToken = 'CacheTotalToken' in params ? params.CacheTotalToken : null;
        this.SearchRequestCount = 'SearchRequestCount' in params ? params.SearchRequestCount : null;
        this.SearchCount = 'SearchCount' in params ? params.SearchCount : null;
        this.RequestCount = 'RequestCount' in params ? params.RequestCount : null;
        this.RequestFailCount = 'RequestFailCount' in params ? params.RequestFailCount : null;

    }
}

/**
 * DescribeUsageRankList response structure.
 * @class
 */
class DescribeUsageRankListResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Statistical dimension of the backfill request.</p>
         * @type {string || null}
         */
        this.Dimension = null;

        /**
         * <p>Metrics family of the backfill request: The value is the same as the input parameter MetricType (tokens / search / apikey_usage)</p><p>Enumeration values:</p><ul><li>tokens: tokens</li></ul>
         * @type {string || null}
         */
        this.MetricType = null;

        /**
         * <p>List of metric keys actually included in Stats / Series / PageStats / TotalStats in this response, case-sensitive by MetricType:<br>tokens=[TotalToken, InputTotalToken, OutputTotalToken, CacheTotalToken]<br>search=[SearchRequestCount,SearchCount]<br>apikey_usage=[TotalToken, InputTotalToken, OutputTotalToken, CacheTotalToken, RequestCount, RequestFailCount]</p>
         * @type {Array.<string> || null}
         */
        this.MetricKeys = null;

        /**
         * <p>View (data source)</p>
         * @type {string || null}
         */
        this.ViewName = null;

        /**
         * <p>Statistical granularity (in seconds) of the backfill request. It is 0 when ShowAll=true.</p>
         * @type {number || null}
         */
        this.Period = null;

        /**
         * <p>Backfill the start time of the request.</p>
         * @type {string || null}
         */
        this.StartTime = null;

        /**
         * <p>End time of the backfill request.</p>
         * @type {string || null}
         */
        this.EndTime = null;

        /**
         * <p>Total number of objects.</p>
         * @type {number || null}
         */
        this.Total = null;

        /**
         * <p>Backfill the pagination starting point of the request. It is 0 when ShowAll=true.</p>
         * @type {number || null}
         */
        this.Offset = null;

        /**
         * <p>Page size. It is always 10. When ShowAll=true, it is Total.</p>
         * @type {number || null}
         */
        this.Limit = null;

        /**
         * <p>Timestamp sequence corresponding to the Series array (Unix seconds). Empty array when ShowAll=true.</p>
         * @type {Array.<number> || null}
         */
        this.Timestamps = null;

        /**
         * <p>Object ranking list, sorted by SortKey in descending order. When ShowAll=false, it shows 10 objects on the current page (including Series); when ShowAll=true, it shows all objects (excluding Series, for CSV export).</p>
         * @type {Array.<UsageRankItem> || null}
         */
        this.TopList = null;

        /**
         * <p>Pagination statistics result</p>
         * @type {UsageStats || null}
         */
        this.PageStats = null;

        /**
         * <p>Total statistics result</p>
         * @type {UsageStats || null}
         */
        this.TotalStats = null;

        /**
         * <p>Sorting index key</p>
         * @type {string || null}
         */
        this.SortKey = null;

        /**
         * The unique request ID, generated by the server, will be returned for every request (if the request fails to reach the server for other reasons, the request will not obtain a RequestId). RequestId is required for locating a problem.
         * @type {string || null}
         */
        this.RequestId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Dimension = 'Dimension' in params ? params.Dimension : null;
        this.MetricType = 'MetricType' in params ? params.MetricType : null;
        this.MetricKeys = 'MetricKeys' in params ? params.MetricKeys : null;
        this.ViewName = 'ViewName' in params ? params.ViewName : null;
        this.Period = 'Period' in params ? params.Period : null;
        this.StartTime = 'StartTime' in params ? params.StartTime : null;
        this.EndTime = 'EndTime' in params ? params.EndTime : null;
        this.Total = 'Total' in params ? params.Total : null;
        this.Offset = 'Offset' in params ? params.Offset : null;
        this.Limit = 'Limit' in params ? params.Limit : null;
        this.Timestamps = 'Timestamps' in params ? params.Timestamps : null;

        if (params.TopList) {
            this.TopList = new Array();
            for (let z in params.TopList) {
                let obj = new UsageRankItem();
                obj.deserialize(params.TopList[z]);
                this.TopList.push(obj);
            }
        }

        if (params.PageStats) {
            let obj = new UsageStats();
            obj.deserialize(params.PageStats)
            this.PageStats = obj;
        }

        if (params.TotalStats) {
            let obj = new UsageStats();
            obj.deserialize(params.TotalStats)
            this.TotalStats = obj;
        }
        this.SortKey = 'SortKey' in params ? params.SortKey : null;
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * DescribeModelQuota response structure.
 * @class
 */
class DescribeModelQuotaResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Model ID.</p>
         * @type {string || null}
         */
        this.ModelId = null;

        /**
         * <p>TPM limit (Tokens Per Minute). This field will not be returned if the model has no quota configured.</p>
         * @type {number || null}
         */
        this.TPMLimit = null;

        /**
         * <p>RPM limit (Request Per Minute). This field will not be returned if the model has no quota configured.</p>
         * @type {number || null}
         */
        this.RPMLimit = null;

        /**
         * <p>TPM assurance package input quota</p>
         * @type {number || null}
         */
        this.TPMInputQuotaLimit = null;

        /**
         * <p>TPM assurance package output quota</p>
         * @type {number || null}
         */
        this.TPMOutputQuotaLimit = null;

        /**
         * <p>TPM reserved input quota</p>
         * @type {number || null}
         */
        this.TPMInputReserveLimit = null;

        /**
         * <p>TPM reservation output quota</p>
         * @type {number || null}
         */
        this.TPMOutputReserveLimit = null;

        /**
         * <p>TPM reservation postpaid input quota</p>
         * @type {number || null}
         */
        this.TPMInputReservePostPaidLimit = null;

        /**
         * <p>TPM reservation postpaid output quota</p>
         * @type {number || null}
         */
        this.TPMOutputReservePostPaidLimit = null;

        /**
         * The unique request ID, generated by the server, will be returned for every request (if the request fails to reach the server for other reasons, the request will not obtain a RequestId). RequestId is required for locating a problem.
         * @type {string || null}
         */
        this.RequestId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.ModelId = 'ModelId' in params ? params.ModelId : null;
        this.TPMLimit = 'TPMLimit' in params ? params.TPMLimit : null;
        this.RPMLimit = 'RPMLimit' in params ? params.RPMLimit : null;
        this.TPMInputQuotaLimit = 'TPMInputQuotaLimit' in params ? params.TPMInputQuotaLimit : null;
        this.TPMOutputQuotaLimit = 'TPMOutputQuotaLimit' in params ? params.TPMOutputQuotaLimit : null;
        this.TPMInputReserveLimit = 'TPMInputReserveLimit' in params ? params.TPMInputReserveLimit : null;
        this.TPMOutputReserveLimit = 'TPMOutputReserveLimit' in params ? params.TPMOutputReserveLimit : null;
        this.TPMInputReservePostPaidLimit = 'TPMInputReservePostPaidLimit' in params ? params.TPMInputReservePostPaidLimit : null;
        this.TPMOutputReservePostPaidLimit = 'TPMOutputReservePostPaidLimit' in params ? params.TPMOutputReservePostPaidLimit : null;
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * DescribeTokenPlanApiKeySecret request structure.
 * @class
 */
class DescribeTokenPlanApiKeySecretRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * API Key ID. You can obtain it through the DescribeTokenPlanApiKeyList API.
         * @type {string || null}
         */
        this.ApiKeyId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.ApiKeyId = 'ApiKeyId' in params ? params.ApiKeyId : null;

    }
}

/**
 * DescribeModelQuota request structure.
 * @class
 */
class DescribeModelQuotaRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Model ID. You can obtain it through DescribeModelList.</p>
         * @type {string || null}
         */
        this.ModelId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.ModelId = 'ModelId' in params ? params.ModelId : null;

    }
}

/**
 * Billing information of the model
 * @class
 */
class ModelChargingInfo extends  AbstractModel {
    constructor(){
        super();

        /**
         * Billing type. Valid values: Uniform (unified billing), Tiered (tiered billing).
         * @type {string || null}
         */
        this.Type = null;

        /**
         * Billing item name. For tiered billing, it indicates the interval flag. For unified billing, it is empty.
         * @type {string || null}
         */
        this.Name = null;

        /**
         * Billing scenario, used to distinguish billing for different features of the same product.
         * @type {string || null}
         */
        this.Scenario = null;

        /**
         * Billing entry list. The sequence is the frontend display order.
         * @type {Array.<ModelChargingItem> || null}
         */
        this.ChargingItems = null;

        /**
         * Billing unit. Values: TOKEN, COUNT, CREDIT, PICTURE.
         * @type {string || null}
         */
        this.ChargeUnit = null;

        /**
         * Billing reference link.
         * @type {string || null}
         */
        this.Reference = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Type = 'Type' in params ? params.Type : null;
        this.Name = 'Name' in params ? params.Name : null;
        this.Scenario = 'Scenario' in params ? params.Scenario : null;

        if (params.ChargingItems) {
            this.ChargingItems = new Array();
            for (let z in params.ChargingItems) {
                let obj = new ModelChargingItem();
                obj.deserialize(params.ChargingItems[z]);
                this.ChargingItems.push(obj);
            }
        }
        this.ChargeUnit = 'ChargeUnit' in params ? params.ChargeUnit : null;
        this.Reference = 'Reference' in params ? params.Reference : null;

    }
}

/**
 * ModifyApiKeyStatus request structure.
 * @class
 */
class ModifyApiKeyStatusRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>API Key ID.</p>
         * @type {string || null}
         */
        this.ApiKeyId = null;

        /**
         * <p>Platform type. Value: maas.</p>
         * @type {string || null}
         */
        this.Platform = null;

        /**
         * <p>Status. Valid values: enable, disable.</p>
         * @type {string || null}
         */
        this.Status = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.ApiKeyId = 'ApiKeyId' in params ? params.ApiKeyId : null;
        this.Platform = 'Platform' in params ? params.Platform : null;
        this.Status = 'Status' in params ? params.Status : null;

    }
}

/**
 * DescribeTokenPlan request structure.
 * @class
 */
class DescribeTokenPlanRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * Package ID. You can obtain it through the DescribeTokenPlanList API.
         * @type {string || null}
         */
        this.TeamId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.TeamId = 'TeamId' in params ? params.TeamId : null;

    }
}

/**
 * Termbase description
 * @class
 */
class GlossaryItem extends  AbstractModel {
    constructor(){
        super();

        /**
         * Termbase ID.
         * @type {string || null}
         */
        this.GlossaryId = null;

        /**
         * Termbase name.
         * @type {string || null}
         */
        this.Name = null;

        /**
         * Terminology repository description.
         * @type {string || null}
         */
        this.Description = null;

        /**
         * Source language code.
         * @type {string || null}
         */
        this.Source = null;

        /**
         * Target language code.
         * @type {string || null}
         */
        this.Target = null;

        /**
         * Creation time.
         * @type {string || null}
         */
        this.CreatedTime = null;

        /**
         * Update time.
         * @type {string || null}
         */
        this.UpdatedTime = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GlossaryId = 'GlossaryId' in params ? params.GlossaryId : null;
        this.Name = 'Name' in params ? params.Name : null;
        this.Description = 'Description' in params ? params.Description : null;
        this.Source = 'Source' in params ? params.Source : null;
        this.Target = 'Target' in params ? params.Target : null;
        this.CreatedTime = 'CreatedTime' in params ? params.CreatedTime : null;
        this.UpdatedTime = 'UpdatedTime' in params ? params.UpdatedTime : null;

    }
}

/**
 * Model information
 * @class
 */
class Model extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Model name.</p>
         * @type {string || null}
         */
        this.ModelName = null;

        /**
         * <p>Model ID.</p>
         * @type {string || null}
         */
        this.ModelId = null;

        /**
         * <p>Model id alias list</p>
         * @type {Array.<string> || null}
         */
        this.ExtraModelIds = null;

        /**
         * <p>Model display name.</p>
         * @type {string || null}
         */
        this.DisplayName = null;

        /**
         * <p>Model description.</p>
         * @type {string || null}
         */
        this.Description = null;

        /**
         * <p>Model overview.</p>
         * @type {string || null}
         */
        this.Summary = null;

        /**
         * <p>Model type. Parameter values: Text, Vision, Multimodal, Speech, Embedding.</p><p>Enumeration values:</p><ul><li>Text: language model</li><li>Vision: vision model</li><li>Multimodal: multimodal model</li></ul>
         * @type {string || null}
         */
        this.ModelType = null;

        /**
         * <p>Model brand.</p>
         * @type {string || null}
         */
        this.Brand = null;

        /**
         * <p>Model icon.</p>
         * @type {ModelImage || null}
         */
        this.ModelImage = null;

        /**
         * <p>Model provider.</p>
         * @type {string || null}
         */
        this.Provider = null;

        /**
         * <p>Model provider details of markdown native content</p>
         * @type {string || null}
         */
        this.ProviderIntroduction = null;

        /**
         * <p>Model status. Value: online, offline.</p><p>Enumeration values:</p><ul><li>online: online</li><li>pre-offline: pre-offline</li><li>discontinued: stop new purchases</li><li>maintenance: maintaining</li></ul>
         * @type {string || null}
         */
        this.Status = null;

        /**
         * <p>Tag list.</p>
         * @type {Array.<string> || null}
         */
        this.Tags = null;

        /**
         * <p>Billing information list.</p>
         * @type {Array.<ModelChargingInfo> || null}
         */
        this.ModelChargingInfo = null;

        /**
         * <p>Model specification.</p>
         * @type {ModelSpec || null}
         */
        this.ModelSpec = null;

        /**
         * <p>Release time.</p>
         * @type {string || null}
         */
        this.ReleaseAt = null;

        /**
         * <p>Recommended sequence. A smaller value indicates a higher position.</p>
         * @type {number || null}
         */
        this.RecommendWeight = null;

        /**
         * <p>Model access information, including the availability configuration of the model in each site and region. If empty, it means no regional information is configured and the model is unavailable.</p>
         * @type {ModelAccessInfo || null}
         */
        this.ModelAccessInfo = null;

        /**
         * <p>Trial package information.</p>
         * @type {ModelFreeTrialInfo || null}
         */
        this.FreeTrialInfo = null;

        /**
         * <p>Model decommissioning time. When Status=pre-offline, the model decommissioning time will be configured.</p>
         * @type {string || null}
         */
        this.OfflineAt = null;

        /**
         * <p>Cessation of purchase time</p>
         * @type {string || null}
         */
        this.DiscontinuedAt = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.ModelName = 'ModelName' in params ? params.ModelName : null;
        this.ModelId = 'ModelId' in params ? params.ModelId : null;
        this.ExtraModelIds = 'ExtraModelIds' in params ? params.ExtraModelIds : null;
        this.DisplayName = 'DisplayName' in params ? params.DisplayName : null;
        this.Description = 'Description' in params ? params.Description : null;
        this.Summary = 'Summary' in params ? params.Summary : null;
        this.ModelType = 'ModelType' in params ? params.ModelType : null;
        this.Brand = 'Brand' in params ? params.Brand : null;

        if (params.ModelImage) {
            let obj = new ModelImage();
            obj.deserialize(params.ModelImage)
            this.ModelImage = obj;
        }
        this.Provider = 'Provider' in params ? params.Provider : null;
        this.ProviderIntroduction = 'ProviderIntroduction' in params ? params.ProviderIntroduction : null;
        this.Status = 'Status' in params ? params.Status : null;
        this.Tags = 'Tags' in params ? params.Tags : null;

        if (params.ModelChargingInfo) {
            this.ModelChargingInfo = new Array();
            for (let z in params.ModelChargingInfo) {
                let obj = new ModelChargingInfo();
                obj.deserialize(params.ModelChargingInfo[z]);
                this.ModelChargingInfo.push(obj);
            }
        }

        if (params.ModelSpec) {
            let obj = new ModelSpec();
            obj.deserialize(params.ModelSpec)
            this.ModelSpec = obj;
        }
        this.ReleaseAt = 'ReleaseAt' in params ? params.ReleaseAt : null;
        this.RecommendWeight = 'RecommendWeight' in params ? params.RecommendWeight : null;

        if (params.ModelAccessInfo) {
            let obj = new ModelAccessInfo();
            obj.deserialize(params.ModelAccessInfo)
            this.ModelAccessInfo = obj;
        }

        if (params.FreeTrialInfo) {
            let obj = new ModelFreeTrialInfo();
            obj.deserialize(params.FreeTrialInfo)
            this.FreeTrialInfo = obj;
        }
        this.OfflineAt = 'OfflineAt' in params ? params.OfflineAt : null;
        this.DiscontinuedAt = 'DiscontinuedAt' in params ? params.DiscontinuedAt : null;

    }
}

/**
 * ModifyTokenPlanApiKey response structure.
 * @class
 */
class ModifyTokenPlanApiKeyResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * The unique request ID, generated by the server, will be returned for every request (if the request fails to reach the server for other reasons, the request will not obtain a RequestId). RequestId is required for locating a problem.
         * @type {string || null}
         */
        this.RequestId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * DescribeApiKeyList request structure.
 * @class
 */
class DescribeApiKeyListRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * Platform type. Currently supported value: maas.
         * @type {string || null}
         */
        this.Platform = null;

        /**
         * Number of returned results. Default value: 20. Maximum value: 100.
         * @type {number || null}
         */
        this.Limit = null;

        /**
         * Offset. Default value: 0.
         * @type {number || null}
         */
        this.Offset = null;

        /**
         * Filter criteria list. Supported filter fields: apikeyId (API Key ID), apiKeyName (name), platform (platform type), status (status), bindType (binding type).
         * @type {Array.<RequestFilter> || null}
         */
        this.Filters = null;

        /**
         * List of sorting conditions. Supported sorting fields: apiKeyName.
         * @type {Array.<RequestSort> || null}
         */
        this.Sorts = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Platform = 'Platform' in params ? params.Platform : null;
        this.Limit = 'Limit' in params ? params.Limit : null;
        this.Offset = 'Offset' in params ? params.Offset : null;

        if (params.Filters) {
            this.Filters = new Array();
            for (let z in params.Filters) {
                let obj = new RequestFilter();
                obj.deserialize(params.Filters[z]);
                this.Filters.push(obj);
            }
        }

        if (params.Sorts) {
            this.Sorts = new Array();
            for (let z in params.Sorts) {
                let obj = new RequestSort();
                obj.deserialize(params.Sorts[z]);
                this.Sorts.push(obj);
            }
        }

    }
}

/**
 * UpgradeTokenPlanTeamOrder request structure.
 * @class
 */
class UpgradeTokenPlanTeamOrderRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * Package ID. You can obtain it through the DescribeTokenPlanList API.
         * @type {string || null}
         */
        this.TeamId = null;

        /**
         * Limit of the new specification after upgrade. For the enterprise package type, it refers to the point limit. For the enterprise-auto package type, it refers to the Token count. Must be greater than the current limit.
         * @type {number || null}
         */
        this.NewCreditOrToken = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.TeamId = 'TeamId' in params ? params.TeamId : null;
        this.NewCreditOrToken = 'NewCreditOrToken' in params ? params.NewCreditOrToken : null;

    }
}

/**
 * Overview information of model access points
 * @class
 */
class ModelEndpointView extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Inference service ID. The default gateway creation ID is identical to the model ID; console custom inference services start with ep-.</p>
         * @type {string || null}
         */
        this.EndpointId = null;

        /**
         * <p>Inference service name. It is the same as ModelId when inactive.</p>
         * @type {string || null}
         */
        this.EndpointName = null;

        /**
         * <p>Model ID.</p>
         * @type {string || null}
         */
        this.ModelId = null;

        /**
         * <p>Model id alias list</p>
         * @type {Array.<string> || null}
         */
        this.ExtraModelIds = null;

        /**
         * <p>Model name.</p>
         * @type {string || null}
         */
        this.ModelName = null;

        /**
         * <p>Status. Valid values: ACTIVE (running), INACTIVE (stopped).</p>
         * @type {string || null}
         */
        this.Status = null;

        /**
         * <p>Model status</p><p>Enumeration values:</p><ul><li>online: online</li><li>pre-offline: pre-offline</li><li>discontinued: stop new purchases</li><li>maintenance: maintaining</li><li>offline: offline</li></ul>
         * @type {string || null}
         */
        this.ModelStatus = null;

        /**
         * <p>Model billing unit (model dimension attribute, different from billing mode ChargeType). Values: TOKEN, COUNT, CREDIT, PICTURE. Empty when inactive.</p>
         * @type {string || null}
         */
        this.ModelChargeUnit = null;

        /**
         * <p>Service type. Fixed as TEXT_GENERATION (text generation).</p>
         * @type {string || null}
         */
        this.ServiceType = null;

        /**
         * <p>Billing mode. Parameter Value: FREE (FREE trial), TOKEN (billing by TOKEN). Empty when inactive.</p>
         * @type {string || null}
         */
        this.ChargeType = null;

        /**
         * <p>Whether postpaid mode is enabled. true means enabled, and false means not enabled. false when inactive.</p>
         * @type {boolean || null}
         */
        this.PaymentEnabled = null;

        /**
         * <p>Billing detailed information, JSON format string, including free quota amount and other information. Empty when inactive.</p>
         * @type {string || null}
         */
        this.ChargeDetail = null;

        /**
         * <p>Stop reason. Returned when the status is INACTIVE. Values: FREE_QUOTA_EXHAUSTED (free quota exhausted), NO_FREE_PACKAGE (no available free package), INSUFFICIENT_BALANCE (insufficient balance), BILLING_ISOLATED (account arrears isolation), INTERNAL_ERROR (internal error).</p>
         * @type {string || null}
         */
        this.StopReason = null;

        /**
         * <p>rpm limit of the inference service. If not set, it is shown based on the model-dimensional rpm limit.</p>
         * @type {number || null}
         */
        this.RPM = null;

        /**
         * <p>tpm limit of the inference service. If not set, it is shown based on the model dimension tpm limit.</p>
         * @type {number || null}
         */
        this.TPM = null;

        /**
         * <p>Model icon.</p>
         * @type {ModelImage || null}
         */
        this.ModelImage = null;

        /**
         * <p>Model decommissioning time. When Status=pre-offline, the model decommissioning time will be configured.</p>
         * @type {string || null}
         */
        this.OfflineAt = null;

        /**
         * <p>Cessation of purchase time</p>
         * @type {string || null}
         */
        this.DiscontinuedAt = null;

        /**
         * <p>Whether to participate in nighttime discounts. true means the access point participates in nighttime period discount pricing, and false means it does not.</p>
         * @type {boolean || null}
         */
        this.NightDiscountEnabled = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.EndpointId = 'EndpointId' in params ? params.EndpointId : null;
        this.EndpointName = 'EndpointName' in params ? params.EndpointName : null;
        this.ModelId = 'ModelId' in params ? params.ModelId : null;
        this.ExtraModelIds = 'ExtraModelIds' in params ? params.ExtraModelIds : null;
        this.ModelName = 'ModelName' in params ? params.ModelName : null;
        this.Status = 'Status' in params ? params.Status : null;
        this.ModelStatus = 'ModelStatus' in params ? params.ModelStatus : null;
        this.ModelChargeUnit = 'ModelChargeUnit' in params ? params.ModelChargeUnit : null;
        this.ServiceType = 'ServiceType' in params ? params.ServiceType : null;
        this.ChargeType = 'ChargeType' in params ? params.ChargeType : null;
        this.PaymentEnabled = 'PaymentEnabled' in params ? params.PaymentEnabled : null;
        this.ChargeDetail = 'ChargeDetail' in params ? params.ChargeDetail : null;
        this.StopReason = 'StopReason' in params ? params.StopReason : null;
        this.RPM = 'RPM' in params ? params.RPM : null;
        this.TPM = 'TPM' in params ? params.TPM : null;

        if (params.ModelImage) {
            let obj = new ModelImage();
            obj.deserialize(params.ModelImage)
            this.ModelImage = obj;
        }
        this.OfflineAt = 'OfflineAt' in params ? params.OfflineAt : null;
        this.DiscontinuedAt = 'DiscontinuedAt' in params ? params.DiscontinuedAt : null;
        this.NightDiscountEnabled = 'NightDiscountEnabled' in params ? params.NightDiscountEnabled : null;

    }
}

/**
 * Billing item for Token aggregation
 * @class
 */
class TokenSummaryBillingItem extends  AbstractModel {
    constructor(){
        super();

        /**
         * Billing item. Values: input (input Token), output (output Token), cache (cache Token), call_count (call count).
         * @type {string || null}
         */
        this.BillingItem = null;

        /**
         * Aggregated raw usage of this billing item during a period. Unit: tokens.
         * @type {number || null}
         */
        this.TotalQty = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.BillingItem = 'BillingItem' in params ? params.BillingItem : null;
        this.TotalQty = 'TotalQty' in params ? params.TotalQty : null;

    }
}

/**
 * DescribeTokenPlanApiKeyUsageDetail response structure.
 * @class
 */
class DescribeTokenPlanApiKeyUsageDetailResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * The unique request ID, generated by the server, will be returned for every request (if the request fails to reach the server for other reasons, the request will not obtain a RequestId). RequestId is required for locating a problem.
         * @type {string || null}
         */
        this.RequestId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * ModifyApiKeyInfo request structure.
 * @class
 */
class ModifyApiKeyInfoRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>API Key ID.</p>
         * @type {string || null}
         */
        this.ApiKeyId = null;

        /**
         * <p>Platform type. Value: maas.</p>
         * @type {string || null}
         */
        this.Platform = null;

        /**
         * <p>API key name. Maximum 128 characters. Not passing it means no modification.</p>
         * @type {string || null}
         */
        this.ApiKeyName = null;

        /**
         * <p>Remarks.</p>
         * @type {string || null}
         */
        this.Remark = null;

        /**
         * <p>IP allowlist. Supports IPv4 (for example, 1.2.3.4) and CIDR (for example, 10.0.0.0/24) formats. IPv6 is not currently supported. Up to 50 entries, duplicates not supported. Pass an empty array to clear the allowlist (no IP limit). If not passed, no modification is made.</p>
         * @type {Array.<string> || null}
         */
        this.IpWhitelist = null;

        /**
         * <p>[To modify the quota, the QuotaDesired parameter is recommended] Desired state of Token quota. Optional. If not passed, no modification is made. Passing an empty array means clearing. It is mutually exclusive with the Quotas (Token quota configuration) field and cannot be passed at the same time.</p>
         * @type {Array.<QuotasDesired> || null}
         */
        this.QuotasDesired = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.ApiKeyId = 'ApiKeyId' in params ? params.ApiKeyId : null;
        this.Platform = 'Platform' in params ? params.Platform : null;
        this.ApiKeyName = 'ApiKeyName' in params ? params.ApiKeyName : null;
        this.Remark = 'Remark' in params ? params.Remark : null;
        this.IpWhitelist = 'IpWhitelist' in params ? params.IpWhitelist : null;

        if (params.QuotasDesired) {
            this.QuotasDesired = new Array();
            for (let z in params.QuotasDesired) {
                let obj = new QuotasDesired();
                obj.deserialize(params.QuotasDesired[z]);
                this.QuotasDesired.push(obj);
            }
        }

    }
}

/**
 * Token Plan package option
 * @class
 */
class TokenPlanListItem extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Package ID.</p>
         * @type {string || null}
         */
        this.TeamId = null;

        /**
         * <p>Package type. Values: enterprise (Enterprise Professional package), enterprise-auto (Enterprise Light package)</p>
         * @type {string || null}
         */
        this.ProductType = null;

        /**
         * <p>Package name. Maximum 128 characters.</p>
         * @type {string || null}
         */
        this.Name = null;

        /**
         * <p>Account APP ID.</p>
         * @type {string || null}
         */
        this.AppId = null;

        /**
         * <p>Main account UIN.</p>
         * @type {string || null}
         */
        this.Uin = null;

        /**
         * <p>Package status. Valid values: enable, disable.</p>
         * @type {string || null}
         */
        this.Status = null;

        /**
         * <p>Reason for package disablement. Value: NORMAL, ISOLATED, FROZEN, EXHAUSTED, DESTROYED</p>
         * @type {string || null}
         */
        this.StopReason = null;

        /**
         * <p>Maximum number of API Keys that can be created.</p>
         * @type {number || null}
         */
        this.ApiKeyMax = null;

        /**
         * <p>Number of API Keys currently created</p>
         * @type {number || null}
         */
        this.ApiKeyCount = null;

        /**
         * <p>Cloud billing prepaid resource package ID.</p>
         * @type {string || null}
         */
        this.PrepayResourceID = null;

        /**
         * <p>Creator. If the package is created by a sub-account, this value is the sub-account UIN.</p>
         * @type {string || null}
         */
        this.Creator = null;

        /**
         * <p>Creation time.</p>
         * @type {string || null}
         */
        this.CreatedAt = null;

        /**
         * <p>Update time.</p>
         * @type {string || null}
         */
        this.UpdatedAt = null;

        /**
         * <p>Basic information of the package.</p>
         * @type {TokenPlanPackageInfo || null}
         */
        this.PackageInfo = null;

        /**
         * <p>Whether to enable auto-renewal. Value: 0 (not enabled), 1 (enabled)</p>
         * @type {number || null}
         */
        this.AutoRenewFlag = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.TeamId = 'TeamId' in params ? params.TeamId : null;
        this.ProductType = 'ProductType' in params ? params.ProductType : null;
        this.Name = 'Name' in params ? params.Name : null;
        this.AppId = 'AppId' in params ? params.AppId : null;
        this.Uin = 'Uin' in params ? params.Uin : null;
        this.Status = 'Status' in params ? params.Status : null;
        this.StopReason = 'StopReason' in params ? params.StopReason : null;
        this.ApiKeyMax = 'ApiKeyMax' in params ? params.ApiKeyMax : null;
        this.ApiKeyCount = 'ApiKeyCount' in params ? params.ApiKeyCount : null;
        this.PrepayResourceID = 'PrepayResourceID' in params ? params.PrepayResourceID : null;
        this.Creator = 'Creator' in params ? params.Creator : null;
        this.CreatedAt = 'CreatedAt' in params ? params.CreatedAt : null;
        this.UpdatedAt = 'UpdatedAt' in params ? params.UpdatedAt : null;

        if (params.PackageInfo) {
            let obj = new TokenPlanPackageInfo();
            obj.deserialize(params.PackageInfo)
            this.PackageInfo = obj;
        }
        this.AutoRenewFlag = 'AutoRenewFlag' in params ? params.AutoRenewFlag : null;

    }
}

/**
 * DescribeTokenPlanPersonalPackage request structure.
 * @class
 */
class DescribeTokenPlanPersonalPackageRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Product type. Parameter values: personal (personal edition), personal-hunyuan (personal edition Hunyuan).</p>
         * @type {string || null}
         */
        this.ProductType = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.ProductType = 'ProductType' in params ? params.ProductType : null;

    }
}

/**
 * DescribeApiKey request structure.
 * @class
 */
class DescribeApiKeyRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * Platform type. Currently supported value: maas
         * @type {string || null}
         */
        this.Platform = null;

        /**
         * API Key ID. Either this or ApiKey must be imported, with ApiKeyId prioritized.
         * @type {string || null}
         */
        this.ApiKeyId = null;

        /**
         * API key plaintext. Either this parameter or ApiKeyId must be passed in.
         * @type {string || null}
         */
        this.ApiKey = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Platform = 'Platform' in params ? params.Platform : null;
        this.ApiKeyId = 'ApiKeyId' in params ? params.ApiKeyId : null;
        this.ApiKey = 'ApiKey' in params ? params.ApiKey : null;

    }
}

/**
 * DescribeUsageRankList request structure.
 * @class
 */
class DescribeUsageRankListRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Statistical dimension. Values: apikey (statistics by APIKey), endpoint (statistics by access point), model (statistics by model).</p>
         * @type {string || null}
         */
        this.Dimension = null;

        /**
         * <p>Start time (inclusive interval), in RFC3339 format.</p>
         * @type {string || null}
         */
        this.StartTime = null;

        /**
         * <p>End time (open interval) in RFC3339 format. The maximum span from StartTime is 90 days.</p>
         * @type {string || null}
         */
        this.EndTime = null;

        /**
         * <p>Metric family switch field.</p><ul><li>tokens (default): Token consumption (statistics=sum), supports Dimension = apikey/endpoint/model</li><li>search: Online search call count (statistics=sum), only supports Dimension = model</li><li>apikey_usage: APIKey anchored usage statistics (unfolded by model or access point under an APIKey) (statistics=sum), supports Dimension = endpoint/model</li><li>Other values return InvalidParameter.</li></ul>
         * @type {string || null}
         */
        this.MetricType = null;

        /**
         * <p>Anchor object, used to narrow down the statistical scope "within which specific object". Required when MetricType is apikey_usage.<br>For whether/how to use Anchor for each MetricType, see the MetricType field description.</p>
         * @type {string || null}
         */
        this.Anchor = null;

        /**
         * <p>Dimension filtering value. An empty string indicates querying all objects; a non-empty string indicates querying only the specified single object (for example, a designated APIKey ID). Maximum 256 characters.</p>
         * @type {string || null}
         */
        this.Target = null;

        /**
         * <p>Statistical granularity (seconds). Value: 60, 300, 3600, 86400. Must not be less than the lower limit corresponding to the span: span ≤ 1 day → 60; 1–5 days → 300; 5–10 days → 3600; &gt; 10 days → 86400. Used only when ShowAll=false.</p>
         * @type {number || null}
         */
        this.Period = null;

        /**
         * <p>Pagination starting point, starting from 0, default 0. Ignore timing when ShowAll=true. Page size fixed as 10.</p>
         * @type {number || null}
         */
        this.Offset = null;

        /**
         * <p>Whether to return full result.</p><ul><li>false (default): Return TopList in pages by Offset (10 items per page). Each object contains <br>Series time series points for drawing curves.</li><li>true: Ignore Offset and return the full object list without Series (CSV export scenario).</li></ul>
         * @type {boolean || null}
         */
        this.ShowAll = null;

        /**
         * <p>Sorting index key (selectable). For specific values, see MetricKeys in the response. If empty, sort in descending order by <code>MetricKeys[0]</code> (TotalToken for tokens/apikey_usage family, SearchRequestCount for search family). Illegal value returns InvalidParameter.</p>
         * @type {string || null}
         */
        this.SortKey = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Dimension = 'Dimension' in params ? params.Dimension : null;
        this.StartTime = 'StartTime' in params ? params.StartTime : null;
        this.EndTime = 'EndTime' in params ? params.EndTime : null;
        this.MetricType = 'MetricType' in params ? params.MetricType : null;
        this.Anchor = 'Anchor' in params ? params.Anchor : null;
        this.Target = 'Target' in params ? params.Target : null;
        this.Period = 'Period' in params ? params.Period : null;
        this.Offset = 'Offset' in params ? params.Offset : null;
        this.ShowAll = 'ShowAll' in params ? params.ShowAll : null;
        this.SortKey = 'SortKey' in params ? params.SortKey : null;

    }
}

/**
 * CreateGlossaryEntries request structure.
 * @class
 */
class CreateGlossaryEntriesRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * Termbase ID. You can obtain it through the DescribeGlossaries API.
         * @type {string || null}
         */
        this.GlossaryId = null;

        /**
         * Terminology entry list. Up to 100 at a time.
         * @type {Array.<GlossaryEntryInput> || null}
         */
        this.Entries = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GlossaryId = 'GlossaryId' in params ? params.GlossaryId : null;

        if (params.Entries) {
            this.Entries = new Array();
            for (let z in params.Entries) {
                let obj = new GlossaryEntryInput();
                obj.deserialize(params.Entries[z]);
                this.Entries.push(obj);
            }
        }

    }
}

/**
 * DescribeGlossaries response structure.
 * @class
 */
class DescribeGlossariesResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * Terminology repository list.
         * @type {Array.<GlossaryItem> || null}
         */
        this.Items = null;

        /**
         * Total number of eligible terminology databases.
         * @type {number || null}
         */
        this.TotalCount = null;

        /**
         * Current page.
         * @type {number || null}
         */
        this.Current = null;

        /**
         * Size per page.
         * @type {number || null}
         */
        this.PageSize = null;

        /**
         * The unique request ID, generated by the server, will be returned for every request (if the request fails to reach the server for other reasons, the request will not obtain a RequestId). RequestId is required for locating a problem.
         * @type {string || null}
         */
        this.RequestId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }

        if (params.Items) {
            this.Items = new Array();
            for (let z in params.Items) {
                let obj = new GlossaryItem();
                obj.deserialize(params.Items[z]);
                this.Items.push(obj);
            }
        }
        this.TotalCount = 'TotalCount' in params ? params.TotalCount : null;
        this.Current = 'Current' in params ? params.Current : null;
        this.PageSize = 'PageSize' in params ? params.PageSize : null;
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Batch create failed items
 * @class
 */
class BatchCreateFailedItem extends  AbstractModel {
    constructor(){
        super();

        /**
         * Serial number of the failed item (starting from 1, corresponding to the suffix number).
         * @type {number || null}
         */
        this.Index = null;

        /**
         * Name of the failed item.
         * @type {string || null}
         */
        this.Name = null;

        /**
         * Failure reason.
         * @type {string || null}
         */
        this.Reason = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Index = 'Index' in params ? params.Index : null;
        this.Name = 'Name' in params ? params.Name : null;
        this.Reason = 'Reason' in params ? params.Reason : null;

    }
}

/**
 * CreateApiKey response structure.
 * @class
 */
class CreateApiKeyResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>apikey id</p>
         * @type {string || null}
         */
        this.ApiKeyId = null;

        /**
         * The unique request ID, generated by the server, will be returned for every request (if the request fails to reach the server for other reasons, the request will not obtain a RequestId). RequestId is required for locating a problem.
         * @type {string || null}
         */
        this.RequestId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.ApiKeyId = 'ApiKeyId' in params ? params.ApiKeyId : null;
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Model specification information
 * @class
 */
class ModelSpec extends  AbstractModel {
    constructor(){
        super();

        /**
         * Tokens processed Per Minute.
         * @type {string || null}
         */
        this.TPM = null;

        /**
         * Queries Per Minute.
         * @type {string || null}
         */
        this.QPM = null;

        /**
         * Maximum input Token length.
         * @type {string || null}
         */
        this.MaxInputToken = null;

        /**
         * Maximum output Token length.
         * @type {string || null}
         */
        this.MaxOutputToken = null;

        /**
         * Context window length.
         * @type {string || null}
         */
        this.ContextLength = null;

        /**
         * Number of concurrencies.
         * @type {string || null}
         */
        this.Concurrency = null;

        /**
         * Input requirement description.
         * @type {string || null}
         */
        this.InputDescription = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.TPM = 'TPM' in params ? params.TPM : null;
        this.QPM = 'QPM' in params ? params.QPM : null;
        this.MaxInputToken = 'MaxInputToken' in params ? params.MaxInputToken : null;
        this.MaxOutputToken = 'MaxOutputToken' in params ? params.MaxOutputToken : null;
        this.ContextLength = 'ContextLength' in params ? params.ContextLength : null;
        this.Concurrency = 'Concurrency' in params ? params.Concurrency : null;
        this.InputDescription = 'InputDescription' in params ? params.InputDescription : null;

    }
}

/**
 * DescribeEndpoint request structure.
 * @class
 */
class DescribeEndpointRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Inference service ID. You can obtain it through the DescribeEndpointList API.</p>
         * @type {string || null}
         */
        this.EndpointId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.EndpointId = 'EndpointId' in params ? params.EndpointId : null;

    }
}

/**
 * Main package Token summary
 * @class
 */
class TokenSummary extends  AbstractModel {
    constructor(){
        super();

        /**
         * Package serial number of the current billing cycle
         * @type {number || null}
         */
        this.CycleSeq = null;

        /**
         * Package billing cycle start time (RFC3339)
         * @type {string || null}
         */
        this.CycleStartTime = null;

        /**
         * Package billing cycle end time (RFC3339)
         * @type {string || null}
         */
        this.CycleEndTime = null;

        /**
         * Summary list of tokens grouped by billing item
         * @type {Array.<TokenSummaryBillingItem> || null}
         */
        this.BillingItems = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.CycleSeq = 'CycleSeq' in params ? params.CycleSeq : null;
        this.CycleStartTime = 'CycleStartTime' in params ? params.CycleStartTime : null;
        this.CycleEndTime = 'CycleEndTime' in params ? params.CycleEndTime : null;

        if (params.BillingItems) {
            this.BillingItems = new Array();
            for (let z in params.BillingItems) {
                let obj = new TokenSummaryBillingItem();
                obj.deserialize(params.BillingItems[z]);
                this.BillingItems.push(obj);
            }
        }

    }
}

/**
 * DescribeEndpoint response structure.
 * @class
 */
class DescribeEndpointResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Inference service detail.</p>
         * @type {EndpointDetail || null}
         */
        this.Endpoint = null;

        /**
         * The unique request ID, generated by the server, will be returned for every request (if the request fails to reach the server for other reasons, the request will not obtain a RequestId). RequestId is required for locating a problem.
         * @type {string || null}
         */
        this.RequestId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }

        if (params.Endpoint) {
            let obj = new EndpointDetail();
            obj.deserialize(params.Endpoint)
            this.Endpoint = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * CreateTokenPlanApiKeys request structure.
 * @class
 */
class CreateTokenPlanApiKeysRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Package ID. You can obtain it through the DescribeTokenPlanList API.</p>
         * @type {string || null}
         */
        this.TeamId = null;

        /**
         * <p>API key name, up to 128 characters. If the number of API keys created exceeds 1, the actual name format is {ApiKeyName}-{serial number} (for example, mykey-1, mykey-2).</p>
         * @type {string || null}
         */
        this.ApiKeyName = null;

        /**
         * <p>Number of creations. Value range: 1–10.</p>
         * @type {number || null}
         */
        this.Count = null;

        /**
         * <p>List of available models. If the package type is the enterprise edition professional package, this field is required. You can specify a Model or pass in "all". "all" means all models supported by the package are available for use. To specify specific models, pass in Model IDs. "all" and specific Model IDs cannot be specified at the same time. If the package type is the enterprise edition lite package, this field will be force overwritten to ["auto"] regardless of whether it is provided and what value is passed in.</p>
         * @type {Array.<string> || null}
         */
        this.AllowedModels = null;

        /**
         * <p>Exclusive reserved quota. If not passed in, the value is `0`, which means no exclusive reserved quota is assigned to the API Key. Measurement units are as follows:</p><ul><li>If the package type is professional, the unit is point;</li><li>If the package type is lite, the unit is token.</li></ul>
         * @type {number || null}
         */
        this.ExclusiveQuota = null;

        /**
         * <p>Total credit limit. -1 means unlimited. It must be -1 or greater than or equal to the current ExclusiveQuota of the API Key. If not passed, no upper limit is set. The units are as follows:</p><ul><li>For the professional package type, the unit is points;</li><li>For the lite package type, the unit is tokens.</li></ul>
         * @type {number || null}
         */
        this.TotalQuota = null;

        /**
         * <p>TPM (Tokens Per Minute) limit. If not passed, the plan-level TPM is used. Must be >= 0 and <= the package TPM.</p>
         * @type {number || null}
         */
        this.TPM = null;

        /**
         * <p>IP allowlist. Supports IPv4 single address (for example, 1.2.3.4) and IPv4 CIDR (for example, 10.0.0.0/24) formats. Up to 50 entries, duplicates not allowed; IPv6 and IP range are not supported. If not passed or an empty array is passed, no restriction is applied. During batch creation, all APIKeys share the same allowlist.</p>
         * @type {Array.<string> || null}
         */
        this.IpWhitelist = null;

        /**
         * <p>Whether to enable excess pay-as-you-go billing. The default value is false. Once enabled, if the APIKey usage reaches the total credit limit and the used model has pay-as-you-go billing enabled, it will automatically switch to pay-as-you-go billing mode. This part will be billed additionally based on the pay-as-you-go price of the used model. If not enabled, calls will report an error after the usage reaches the limit.</p>
         * @type {boolean || null}
         */
        this.OverageEnabled = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.TeamId = 'TeamId' in params ? params.TeamId : null;
        this.ApiKeyName = 'ApiKeyName' in params ? params.ApiKeyName : null;
        this.Count = 'Count' in params ? params.Count : null;
        this.AllowedModels = 'AllowedModels' in params ? params.AllowedModels : null;
        this.ExclusiveQuota = 'ExclusiveQuota' in params ? params.ExclusiveQuota : null;
        this.TotalQuota = 'TotalQuota' in params ? params.TotalQuota : null;
        this.TPM = 'TPM' in params ? params.TPM : null;
        this.IpWhitelist = 'IpWhitelist' in params ? params.IpWhitelist : null;
        this.OverageEnabled = 'OverageEnabled' in params ? params.OverageEnabled : null;

    }
}

/**
 * DeleteTokenPlanApiKey request structure.
 * @class
 */
class DeleteTokenPlanApiKeyRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * API Key ID. You can obtain it through the DescribeTokenPlanApiKeyList API.
         * @type {string || null}
         */
        this.ApiKeyId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.ApiKeyId = 'ApiKeyId' in params ? params.ApiKeyId : null;

    }
}

/**
 * Billing entry
 * @class
 */
class ModelChargingItem extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Price dimension flag. Values: Input, Output, Cache, Thinking, BatchInput, BatchOutput, BatchCache, ImageInput, ImageOutput, Search.</p>
         * @type {string || null}
         */
        this.PriceName = null;

        /**
         * 
         * @type {string || null}
         */
        this.DisplayName = null;

        /**
         * <p>Price value.</p>
         * @type {string || null}
         */
        this.Price = null;

        /**
         * <p>Price unit. The backend directly provides text in the current language (for example, CNY/million tokens, CNY/image, points/time).</p>
         * @type {string || null}
         */
        this.PriceUnit = null;

        /**
         * <p>Peak price. Being empty indicates no peak pricing</p>
         * @type {string || null}
         */
        this.PeakPrice = null;

        /**
         * <p>Specifications description. For example, vision/speech models have values (such as with reference video 540P, image-to-video first frame 720P, action control 1080P, audio - unspecified timbre). Other models are empty.</p>
         * @type {string || null}
         */
        this.Specification = null;

        /**
         * <p>Token amount description. For example, vision/speech models have a value (such as 62,500 Tokens for the first second, and 15,625 Tokens per second subsequently), while other models are empty.</p>
         * @type {string || null}
         */
        this.Usage = null;

        /**
         * <p>Reference/estimated charge description. For example, vision/speech models have values (such as 0.625 CNY for the first second, 0.15625 CNY for each subsequent second). Other models are empty.</p>
         * @type {string || null}
         */
        this.ReferencePrice = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.PriceName = 'PriceName' in params ? params.PriceName : null;
        this.DisplayName = 'DisplayName' in params ? params.DisplayName : null;
        this.Price = 'Price' in params ? params.Price : null;
        this.PriceUnit = 'PriceUnit' in params ? params.PriceUnit : null;
        this.PeakPrice = 'PeakPrice' in params ? params.PeakPrice : null;
        this.Specification = 'Specification' in params ? params.Specification : null;
        this.Usage = 'Usage' in params ? params.Usage : null;
        this.ReferencePrice = 'ReferencePrice' in params ? params.ReferencePrice : null;

    }
}

/**
 * DescribeModelEndpointList request structure.
 * @class
 */
class DescribeModelEndpointListRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Offset, starts from 0. Default value: 0.</p>
         * @type {number || null}
         */
        this.Offset = null;

        /**
         * <p>Number of results per page. Default value: 20. Maximum value: 100.</p>
         * @type {number || null}
         */
        this.Limit = null;

        /**
         * <p>Filter criteria list. Supported filter fields: Status (status, parameter value ACTIVE/INACTIVE), ChargeType (billing mode, parameter value FREE/TOKEN), RequestSource (create source, parameter value MC/GW), ModelName (model name), ModelId (model ID), PaymentEnabled (whether postpaid mode is enabled, parameter value true/false).</p>
         * @type {Array.<RequestFilter> || null}
         */
        this.Filters = null;

        /**
         * <p>List of sorting conditions. Supported sorting fields: CreatedTime, UpdatedTime. The default sorting rule is used when not specified.</p>
         * @type {Array.<RequestSort> || null}
         */
        this.Sorts = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Offset = 'Offset' in params ? params.Offset : null;
        this.Limit = 'Limit' in params ? params.Limit : null;

        if (params.Filters) {
            this.Filters = new Array();
            for (let z in params.Filters) {
                let obj = new RequestFilter();
                obj.deserialize(params.Filters[z]);
                this.Filters.push(obj);
            }
        }

        if (params.Sorts) {
            this.Sorts = new Array();
            for (let z in params.Sorts) {
                let obj = new RequestSort();
                obj.deserialize(params.Sorts[z]);
                this.Sorts.push(obj);
            }
        }

    }
}

/**
 * DescribeTokenPlanApiKey response structure.
 * @class
 */
class DescribeTokenPlanApiKeyResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * API Key details.
         * @type {TokenPlanApiKeyInfo || null}
         */
        this.ApiKey = null;

        /**
         * API Key limit and usage information.
         * @type {SubPackageBalance || null}
         */
        this.Balance = null;

        /**
         * The unique request ID, generated by the server, will be returned for every request (if the request fails to reach the server for other reasons, the request will not obtain a RequestId). RequestId is required for locating a problem.
         * @type {string || null}
         */
        this.RequestId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }

        if (params.ApiKey) {
            let obj = new TokenPlanApiKeyInfo();
            obj.deserialize(params.ApiKey)
            this.ApiKey = obj;
        }

        if (params.Balance) {
            let obj = new SubPackageBalance();
            obj.deserialize(params.Balance)
            this.Balance = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * DescribeTokenPlanList request structure.
 * @class
 */
class DescribeTokenPlanListRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * Offset of paginated query. Default value: 0.
         * @type {number || null}
         */
        this.Offset = null;

        /**
         * Number of results returned by paging query. Default value: 20. Maximum value: 100.
         * @type {number || null}
         */
        this.Limit = null;

        /**
         * Paginate the query filter criteria list. Supported filter fields: TeamId (Package ID), Name (package name), StopReason (disable reason), ProductType (package type).
         * @type {Array.<RequestFilter> || null}
         */
        this.Filters = null;

        /**
         * List of sorting criteria. Supported sorting fields: CreatedAt (creation time) and UpdatedAt (update time). By default, results are sorted by CreatedAt in descending order.
         * @type {Array.<RequestSort> || null}
         */
        this.Sorts = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Offset = 'Offset' in params ? params.Offset : null;
        this.Limit = 'Limit' in params ? params.Limit : null;

        if (params.Filters) {
            this.Filters = new Array();
            for (let z in params.Filters) {
                let obj = new RequestFilter();
                obj.deserialize(params.Filters[z]);
                this.Filters.push(obj);
            }
        }

        if (params.Sorts) {
            this.Sorts = new Array();
            for (let z in params.Sorts) {
                let obj = new RequestSort();
                obj.deserialize(params.Sorts[z]);
                this.Sorts.push(obj);
            }
        }

    }
}

/**
 * Model experience package information
 * @class
 */
class ModelFreeTrialInfo extends  AbstractModel {
    constructor(){
        super();

        /**
         * Recommended sequence. A smaller value indicates a higher position. If empty, the default model weight is used.
         * @type {number || null}
         */
        this.RecommendWeight = null;

        /**
         * Experience package capacity.
         * @type {number || null}
         */
        this.CapacitySize = null;

        /**
         * Capacity unit. Value: token.
         * @type {string || null}
         */
        this.Unit = null;

        /**
         * Validity period in days (for example, 90 days). Being empty indicates no deadline.
         * @type {number || null}
         */
        this.ValidityDays = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.RecommendWeight = 'RecommendWeight' in params ? params.RecommendWeight : null;
        this.CapacitySize = 'CapacitySize' in params ? params.CapacitySize : null;
        this.Unit = 'Unit' in params ? params.Unit : null;
        this.ValidityDays = 'ValidityDays' in params ? params.ValidityDays : null;

    }
}

/**
 * Token Plan API Key details
 * @class
 */
class TokenPlanApiKeyInfo extends  AbstractModel {
    constructor(){
        super();

        /**
         * API Key ID.
         * @type {string || null}
         */
        this.ApiKeyId = null;

        /**
         * API Key secret key value (masked).
         * @type {string || null}
         */
        this.ApiKey = null;

        /**
         * API Key name.
         * @type {string || null}
         */
        this.Name = null;

        /**
         * Bundle ID.
         * @type {string || null}
         */
        this.TeamId = null;

        /**
         * Account APP ID.
         * @type {string || null}
         */
        this.AppId = null;

        /**
         * Main account UIN.
         * @type {string || null}
         */
        this.Uin = null;

        /**
         * API Key available model list (JSON array string).
         * @type {string || null}
         */
        this.AllowedModels = null;

        /**
         * Whether the API Key is available. Values: enable (enable), disable (disable).
         * @type {string || null}
         */
        this.Status = null;

        /**
         * Reason for disabling the API Key. Valid values: NORMAL (normal, default value), QUOTA_EXHAUSTED (API Key quota package exhausted), ABNORMAL (exception, human intervention required)
         * @type {string || null}
         */
        this.StopReason = null;

        /**
         * User-side switch. Valid values: enable, disable.
         * @type {string || null}
         */
        this.UseStatus = null;

        /**
         * Key version.
         * @type {number || null}
         */
        this.KeyVersion = null;

        /**
         * Last reset time (ISO 8601).
         * @type {string || null}
         */
        this.LastRotatedAt = null;

        /**
         * Creator. If it is created by a sub-account, this value is the sub-account UIN.
         * @type {string || null}
         */
        this.Creator = null;

        /**
         * Creation time.
         * @type {string || null}
         */
        this.CreatedAt = null;

        /**
         * Update time.
         * @type {string || null}
         */
        this.UpdatedAt = null;

        /**
         * TPM limit (Tokens Per Minute).
         * @type {number || null}
         */
        this.TPM = null;

        /**
         * Package type. Values: enterprise (Enterprise Professional package), enterprise-auto (Enterprise Light package)
         * @type {string || null}
         */
        this.ProductType = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.ApiKeyId = 'ApiKeyId' in params ? params.ApiKeyId : null;
        this.ApiKey = 'ApiKey' in params ? params.ApiKey : null;
        this.Name = 'Name' in params ? params.Name : null;
        this.TeamId = 'TeamId' in params ? params.TeamId : null;
        this.AppId = 'AppId' in params ? params.AppId : null;
        this.Uin = 'Uin' in params ? params.Uin : null;
        this.AllowedModels = 'AllowedModels' in params ? params.AllowedModels : null;
        this.Status = 'Status' in params ? params.Status : null;
        this.StopReason = 'StopReason' in params ? params.StopReason : null;
        this.UseStatus = 'UseStatus' in params ? params.UseStatus : null;
        this.KeyVersion = 'KeyVersion' in params ? params.KeyVersion : null;
        this.LastRotatedAt = 'LastRotatedAt' in params ? params.LastRotatedAt : null;
        this.Creator = 'Creator' in params ? params.Creator : null;
        this.CreatedAt = 'CreatedAt' in params ? params.CreatedAt : null;
        this.UpdatedAt = 'UpdatedAt' in params ? params.UpdatedAt : null;
        this.TPM = 'TPM' in params ? params.TPM : null;
        this.ProductType = 'ProductType' in params ? params.ProductType : null;

    }
}

/**
 * ModifyTokenPlanApiKey request structure.
 * @class
 */
class ModifyTokenPlanApiKeyRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>API Key ID.</p>
         * @type {string || null}
         */
        this.ApiKeyId = null;

        /**
         * <p>List of available models. If not provided, no modification is made.</p><ul><li><p>If the package type is the enterprise edition professional package:<br>1) Pass in "all": use all models supported by the package.<br>2) Pass in a Model ID: specify a specific model. "all" and specific Model IDs cannot be specified at the same time.</p></li><li><p>If the package type is the enterprise edition lite package, this parameter is not allowed.</p></li></ul>
         * @type {Array.<string> || null}
         */
        this.AllowedModels = null;

        /**
         * <p>Exclusive limit. If not passed, no modification will be made. Measurement units:</p><ul><li>If the package type is professional, the measurement unit is point;</li><li>If the package type is enterprise-auto, the measurement unit is token.</li></ul>
         * @type {number || null}
         */
        this.ExclusiveQuota = null;

        /**
         * <p>Total credit limit. -1 means unlimited. It must be -1 or greater than or equal to the current ExclusiveQuota of the API Key. If not passed, no modification is made. Measurement units are as follows:</p><ul><li>If the package type is professional, the measurement unit is point;</li><li>If the package type is enterprise-auto, the measurement unit is token.</li></ul>
         * @type {number || null}
         */
        this.TotalQuota = null;

        /**
         * <p>Whether to enable the API Key. Values: enable (enable), disable (disable). If not passed, no modification is made.</p>
         * @type {string || null}
         */
        this.UseStatus = null;

        /**
         * <p>TPM (Tokens Per Minute) limit. If not passed, no modification will be made. Must be >= 0 and <= the package TPM.</p>
         * @type {number || null}
         */
        this.TPM = null;

        /**
         * <p>IP allowlist. If not passed, no modification is made. An empty array means clearing (no IP restriction). A non-empty array means overwriting. IPv4 single addresses (for example, 1.2.3.4) and IPv4 CIDR (for example, 10.0.0.0/24) formats are supported, with up to 50 entries. The name must be unique. IPv6 and IP ranges are not supported.</p>
         * @type {Array.<string> || null}
         */
        this.IpWhitelist = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.ApiKeyId = 'ApiKeyId' in params ? params.ApiKeyId : null;
        this.AllowedModels = 'AllowedModels' in params ? params.AllowedModels : null;
        this.ExclusiveQuota = 'ExclusiveQuota' in params ? params.ExclusiveQuota : null;
        this.TotalQuota = 'TotalQuota' in params ? params.TotalQuota : null;
        this.UseStatus = 'UseStatus' in params ? params.UseStatus : null;
        this.TPM = 'TPM' in params ? params.TPM : null;
        this.IpWhitelist = 'IpWhitelist' in params ? params.IpWhitelist : null;

    }
}

/**
 * CreateGlossary request structure.
 * @class
 */
class CreateGlossaryRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * Terminology library name. Maximum 50 characters.
         * @type {string || null}
         */
        this.Name = null;

        /**
         * Source language code. Maximum 16 characters. For example: zh (Chinese), en (English).
         * @type {string || null}
         */
        this.Source = null;

        /**
         * Code of the target language. Maximum 16 characters. For example: zh (Chinese), en (English).
         * @type {string || null}
         */
        this.Target = null;

        /**
         * Terminology repository description. Maximum length: 255 characters.
         * @type {string || null}
         */
        this.Description = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Name = 'Name' in params ? params.Name : null;
        this.Source = 'Source' in params ? params.Source : null;
        this.Target = 'Target' in params ? params.Target : null;
        this.Description = 'Description' in params ? params.Description : null;

    }
}

/**
 * Usage item of an individual object in the ranking list, including the object identifier, statistical values within a time period (Stats), and a list of time series points within a time period (Series, returned only when ShowAll=false).
 * @class
 */
class UsageRankItem extends  AbstractModel {
    constructor(){
        super();

        /**
         * Global ranking (starting from 1). In pagination scenarios, this is still the position in the full sorting order, not the serial number within the page.
         * @type {number || null}
         */
        this.Rank = null;

        /**
         * Object identifier. The apikey dimension is the APIKey ID; the endpoint dimension is the access point; the model dimension is the model name.
         * @type {string || null}
         */
        this.Key = null;

        /**
         * Display name of the object. In the apikey dimension, return the APIKey name (deleted APIKeys retain their original names);
Key whose endpoint and model dimensions are equal.
         * @type {string || null}
         */
        this.Name = null;

        /**
         * Statistical value within a time period
         * @type {UsageStats || null}
         */
        this.Stats = null;

        /**
         * List of time series points within a time period
         * @type {UsageSeries || null}
         */
        this.Series = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Rank = 'Rank' in params ? params.Rank : null;
        this.Key = 'Key' in params ? params.Key : null;
        this.Name = 'Name' in params ? params.Name : null;

        if (params.Stats) {
            let obj = new UsageStats();
            obj.deserialize(params.Stats)
            this.Stats = obj;
        }

        if (params.Series) {
            let obj = new UsageSeries();
            obj.deserialize(params.Series)
            this.Series = obj;
        }

    }
}

/**
 * CreateGlossary response structure.
 * @class
 */
class CreateGlossaryResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * Termbase ID.
         * @type {string || null}
         */
        this.GlossaryId = null;

        /**
         * Termbase name.
         * @type {string || null}
         */
        this.Name = null;

        /**
         * Creation time. Unix timestamp (ms).
         * @type {number || null}
         */
        this.CreatedAt = null;

        /**
         * The unique request ID, generated by the server, will be returned for every request (if the request fails to reach the server for other reasons, the request will not obtain a RequestId). RequestId is required for locating a problem.
         * @type {string || null}
         */
        this.RequestId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GlossaryId = 'GlossaryId' in params ? params.GlossaryId : null;
        this.Name = 'Name' in params ? params.Name : null;
        this.CreatedAt = 'CreatedAt' in params ? params.CreatedAt : null;
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * ModifyGlossaryEntries request structure.
 * @class
 */
class ModifyGlossaryEntriesRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * Termbase ID. You can obtain it through the DescribeGlossaries API.
         * @type {string || null}
         */
        this.GlossaryId = null;

        /**
         * Terminology entry list. Up to 200 at a time.
         * @type {Array.<ModifyGlossaryEntryInput> || null}
         */
        this.Entries = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GlossaryId = 'GlossaryId' in params ? params.GlossaryId : null;

        if (params.Entries) {
            this.Entries = new Array();
            for (let z in params.Entries) {
                let obj = new ModifyGlossaryEntryInput();
                obj.deserialize(params.Entries[z]);
                this.Entries.push(obj);
            }
        }

    }
}

/**
 * DeleteEndpoint request structure.
 * @class
 */
class DeleteEndpointRequest extends  AbstractModel {
    constructor(){
        super();

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }

    }
}

/**
 * RenewTokenPlanTeamOrder request structure.
 * @class
 */
class RenewTokenPlanTeamOrderRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * Package ID. You can obtain it through the DescribeTokenPlanList API.
         * @type {string || null}
         */
        this.TeamId = null;

        /**
         * Renewal duration. Unit: month. Must be greater than 0.
         * @type {number || null}
         */
        this.TimeSpan = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.TeamId = 'TeamId' in params ? params.TeamId : null;
        this.TimeSpan = 'TimeSpan' in params ? params.TimeSpan : null;

    }
}

/**
 * Site and regional information of the online model
 * @class
 */
class ModelSiteRegion extends  AbstractModel {
    constructor(){
        super();

        /**
         * Site identifier. Values: domestic (domestic site), international (international site).
         * @type {string || null}
         */
        this.Site = null;

        /**
         * List of available regions under this site, following Tencent Cloud standard region codes (for example, ap-guangzhou, ap-beijing, ap-singapore, na-siliconvalley). An empty array means no available regions for this site.
         * @type {Array.<string> || null}
         */
        this.Regions = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Site = 'Site' in params ? params.Site : null;
        this.Regions = 'Regions' in params ? params.Regions : null;

    }
}

/**
 * Model capability information
 * @class
 */
class ModelCapability extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Capability flag.</p><p>Enumeration values:</p><ul><li>DeepThink: Deep thinking</li><li>StructOutput: Structured output</li><li>WebSearch: Online search</li><li>FunctionCall: Function Calling</li><li>InputText: Text input</li><li>InputImage: Image input</li><li>InputVideo: Video input</li><li>InputAudio: Audio input</li><li>Input3DModelFile: 3D model file input</li><li>InputFile: File input</li><li>OutputText: Text output</li><li>OutputImage: Image output</li><li>OutputVideo: Video output</li><li>OutputAudio: Audio output</li><li>Output3DModelFile: 3D model file output</li><li>CompletionsAPI: Completions API</li><li>AnthropicAPI: Anthropic API</li><li>ResponsesAPI: Response API</li></ul>
         * @type {string || null}
         */
        this.CapabilityName = null;

        /**
         * <p>Capacity value.</p><p>Enumeration values:</p><ul><li>true: support</li></ul>
         * @type {string || null}
         */
        this.CapabilityValue = null;

        /**
         * <p>Capacity display name.</p>
         * @type {string || null}
         */
        this.DisplayName = null;

        /**
         * <p>Capability description.</p>
         * @type {string || null}
         */
        this.Description = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.CapabilityName = 'CapabilityName' in params ? params.CapabilityName : null;
        this.CapabilityValue = 'CapabilityValue' in params ? params.CapabilityValue : null;
        this.DisplayName = 'DisplayName' in params ? params.DisplayName : null;
        this.Description = 'Description' in params ? params.Description : null;

    }
}

/**
 * DescribeApiKey response structure.
 * @class
 */
class DescribeApiKeyResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * API Key ID.
         * @type {string || null}
         */
        this.ApiKeyId = null;

        /**
         * Name
         * @type {string || null}
         */
        this.Name = null;

        /**
         * API key value (plaintext).
         * @type {string || null}
         */
        this.ApiKey = null;

        /**
         * Remarks.
         * @type {string || null}
         */
        this.Remark = null;

        /**
         * Platform type. Enumerated values: maas
         * @type {string || null}
         */
        this.Platform = null;

        /**
         * Root account.
         * @type {string || null}
         */
        this.Uin = null;

        /**
         * Sub-account.
         * @type {string || null}
         */
        this.SubUin = null;

        /**
         * Status. Valid values: enable, disable.
         * @type {string || null}
         */
        this.Status = null;

        /**
         * Binding type. Valid values: all (all models and access points), model_all_endpoint_custom (all models + custom access points), model_custom_endpoint_all (custom models + all access points), model_custom_endpoint_custom (custom models + custom access points).
         * @type {string || null}
         */
        this.BindType = null;

        /**
         * Creation time. Format: YYYY-MM-DD HH:mm:ss.
         * @type {string || null}
         */
        this.CreateTime = null;

        /**
         * Update time. Format: YYYY-MM-DD HH:mm:ss.
         * @type {string || null}
         */
        this.UpdateTime = null;

        /**
         * Application ID.
         * @type {string || null}
         */
        this.AppId = null;

        /**
         * Whether it is editable. true means editable, false means non-editable.
         * @type {boolean || null}
         */
        this.Editable = null;

        /**
         * List of bound resources. Distinguishes between endpoint and model types.
         * @type {Array.<BindingItem> || null}
         */
        this.BindingItems = null;

        /**
         * IP allowlist. IPv4 and CIDR formats are supported. An empty array indicates no IP restriction.
         * @type {Array.<string> || null}
         */
        this.IpWhitelist = null;

        /**
         * This field is empty when Platform is maas.
         * @type {string || null}
         */
        this.Creator = null;

        /**
         * Token quota multidimensional information. This field is not returned if no quota is configured.
         * @type {Array.<QuotaInfo> || null}
         */
        this.QuotaSet = null;

        /**
         * Token quota status. An empty string means no quota package is configured. `active` means configured and currently available. `inactive` means configured but quota exhausted.
         * @type {string || null}
         */
        this.QuotaStatus = null;

        /**
         * The unique request ID, generated by the server, will be returned for every request (if the request fails to reach the server for other reasons, the request will not obtain a RequestId). RequestId is required for locating a problem.
         * @type {string || null}
         */
        this.RequestId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.ApiKeyId = 'ApiKeyId' in params ? params.ApiKeyId : null;
        this.Name = 'Name' in params ? params.Name : null;
        this.ApiKey = 'ApiKey' in params ? params.ApiKey : null;
        this.Remark = 'Remark' in params ? params.Remark : null;
        this.Platform = 'Platform' in params ? params.Platform : null;
        this.Uin = 'Uin' in params ? params.Uin : null;
        this.SubUin = 'SubUin' in params ? params.SubUin : null;
        this.Status = 'Status' in params ? params.Status : null;
        this.BindType = 'BindType' in params ? params.BindType : null;
        this.CreateTime = 'CreateTime' in params ? params.CreateTime : null;
        this.UpdateTime = 'UpdateTime' in params ? params.UpdateTime : null;
        this.AppId = 'AppId' in params ? params.AppId : null;
        this.Editable = 'Editable' in params ? params.Editable : null;

        if (params.BindingItems) {
            this.BindingItems = new Array();
            for (let z in params.BindingItems) {
                let obj = new BindingItem();
                obj.deserialize(params.BindingItems[z]);
                this.BindingItems.push(obj);
            }
        }
        this.IpWhitelist = 'IpWhitelist' in params ? params.IpWhitelist : null;
        this.Creator = 'Creator' in params ? params.Creator : null;

        if (params.QuotaSet) {
            this.QuotaSet = new Array();
            for (let z in params.QuotaSet) {
                let obj = new QuotaInfo();
                obj.deserialize(params.QuotaSet[z]);
                this.QuotaSet.push(obj);
            }
        }
        this.QuotaStatus = 'QuotaStatus' in params ? params.QuotaStatus : null;
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * ModifyApiKeyStatus response structure.
 * @class
 */
class ModifyApiKeyStatusResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * The unique request ID, generated by the server, will be returned for every request (if the request fails to reach the server for other reasons, the request will not obtain a RequestId). RequestId is required for locating a problem.
         * @type {string || null}
         */
        this.RequestId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * CreateTokenPlanTeamOrderAndBuy response structure.
 * @class
 */
class CreateTokenPlanTeamOrderAndBuyResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Tencent Cloud order ID. Used to associate all sub-orders under a purchase operation.</p>
         * @type {string || null}
         */
        this.BigOrderId = null;

        /**
         * The unique request ID, generated by the server, will be returned for every request (if the request fails to reach the server for other reasons, the request will not obtain a RequestId). RequestId is required for locating a problem.
         * @type {string || null}
         */
        this.RequestId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.BigOrderId = 'BigOrderId' in params ? params.BigOrderId : null;
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Filter criteria
 * @class
 */
class RequestFilter extends  AbstractModel {
    constructor(){
        super();

        /**
         * Filter field name.
         * @type {string || null}
         */
        this.Name = null;

        /**
         * Filter operator. Values: EXACT (exact match), FUZZY (fuzzy matching), NOT (exclusion).
         * @type {string || null}
         */
        this.Op = null;

        /**
         * Filter value list. A maximum of 10 supported.
         * @type {Array.<string> || null}
         */
        this.Values = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Name = 'Name' in params ? params.Name : null;
        this.Op = 'Op' in params ? params.Op : null;
        this.Values = 'Values' in params ? params.Values : null;

    }
}

/**
 * ModifyTokenPlanApiKeySecret request structure.
 * @class
 */
class ModifyTokenPlanApiKeySecretRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * API Key ID. You can obtain it through the DescribeTokenPlanApiKeyList API.
         * @type {string || null}
         */
        this.ApiKeyId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.ApiKeyId = 'ApiKeyId' in params ? params.ApiKeyId : null;

    }
}

/**
 * Sort criteria
 * @class
 */
class RequestSort extends  AbstractModel {
    constructor(){
        super();

        /**
         * Sorting field name.
         * @type {string || null}
         */
        this.Name = null;

        /**
         * Sorting order. Value: `ASC` (ascending) or `DESC` (descending).
         * @type {string || null}
         */
        this.Order = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Name = 'Name' in params ? params.Name : null;
        this.Order = 'Order' in params ? params.Order : null;

    }
}

/**
 * CreateApiKey request structure.
 * @class
 */
class CreateApiKeyRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>API key name. It cannot be modified after creation.</p>
         * @type {string || null}
         */
        this.ApiKeyName = null;

        /**
         * <p>Platform type. Value: maas</p>
         * @type {string || null}
         */
        this.Platform = null;

        /**
         * <p>Binding type. Value: all (all models and access points), model_custom_endpoint_custom (custom model + custom access point).</p><p>Enumeration values:</p><ul><li>all: All models and access points</li><li>model_custom_endpoint_custom: Custom model + custom access point</li></ul>
         * @type {string || null}
         */
        this.BindType = null;

        /**
         * <p>Remark information.</p>
         * @type {string || null}
         */
        this.Remark = null;

        /**
         * <p>Initial status. Valid values: enable, disable. Default if not passed: enable.</p>
         * @type {string || null}
         */
        this.Status = null;

        /**
         * <p>Resource bound list (mix of model and endpoint). Each item requires explicitly specifying ResourceType. Leave it empty when BindType is all; required when BindType is model_custom_endpoint_custom.</p>
         * @type {Array.<BindingItem> || null}
         */
        this.Bindings = null;

        /**
         * <p>IP allowlist. Supports IPv4 (for example, 1.2.3.4) and CIDR (for example, 10.0.0.0/24) formats. IPv6 is not currently supported. Up to 50 entries, duplicates not supported. Passing no value or an empty array indicates no IP restriction.</p>
         * @type {Array.<string> || null}
         */
        this.IpWhitelist = null;

        /**
         * <p>Token quota configuration dimension list. Optional. If not passed, quota is disabled.</p>
         * @type {Array.<QuotaCreateItem> || null}
         */
        this.Quotas = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.ApiKeyName = 'ApiKeyName' in params ? params.ApiKeyName : null;
        this.Platform = 'Platform' in params ? params.Platform : null;
        this.BindType = 'BindType' in params ? params.BindType : null;
        this.Remark = 'Remark' in params ? params.Remark : null;
        this.Status = 'Status' in params ? params.Status : null;

        if (params.Bindings) {
            this.Bindings = new Array();
            for (let z in params.Bindings) {
                let obj = new BindingItem();
                obj.deserialize(params.Bindings[z]);
                this.Bindings.push(obj);
            }
        }
        this.IpWhitelist = 'IpWhitelist' in params ? params.IpWhitelist : null;

        if (params.Quotas) {
            this.Quotas = new Array();
            for (let z in params.Quotas) {
                let obj = new QuotaCreateItem();
                obj.deserialize(params.Quotas[z]);
                this.Quotas.push(obj);
            }
        }

    }
}

module.exports = {
    TokenPlanApiKeyListItem: TokenPlanApiKeyListItem,
    BindingItem: BindingItem,
    CreateApiKeysResultItem: CreateApiKeysResultItem,
    DescribeTokenPlanApiKeyListResponse: DescribeTokenPlanApiKeyListResponse,
    QuotasDesired: QuotasDesired,
    DeleteGlossaryResponse: DeleteGlossaryResponse,
    DeleteGlossaryEntriesResponse: DeleteGlossaryEntriesResponse,
    RenewTokenPlanTeamOrderResponse: RenewTokenPlanTeamOrderResponse,
    ModelImage: ModelImage,
    UsageSeries: UsageSeries,
    DescribeTokenPlanListResponse: DescribeTokenPlanListResponse,
    DescribeModelEndpointListResponse: DescribeModelEndpointListResponse,
    DeleteGlossaryEntriesRequest: DeleteGlossaryEntriesRequest,
    CreateGlossaryEntriesResponse: CreateGlossaryEntriesResponse,
    CreateTokenPlanApiKeysResponse: CreateTokenPlanApiKeysResponse,
    ModelAccessInfo: ModelAccessInfo,
    DescribeModelListResponse: DescribeModelListResponse,
    DescribeTokenPlanPersonalPackageResponse: DescribeTokenPlanPersonalPackageResponse,
    DeleteEndpointResponse: DeleteEndpointResponse,
    CreateTokenPlanTeamOrderAndBuyRequest: CreateTokenPlanTeamOrderAndBuyRequest,
    DescribeModelCapabilityListRequest: DescribeModelCapabilityListRequest,
    DeleteTokenPlanApiKeyResponse: DeleteTokenPlanApiKeyResponse,
    GlossaryEntryItem: GlossaryEntryItem,
    QuotaCreateItem: QuotaCreateItem,
    ModifyGlossaryEntriesResponse: ModifyGlossaryEntriesResponse,
    DescribeTokenPlanResponse: DescribeTokenPlanResponse,
    DescribeModelCapabilityListResponse: DescribeModelCapabilityListResponse,
    EndpointDetail: EndpointDetail,
    DescribeModelListRequest: DescribeModelListRequest,
    DescribeTokenPlanApiKeySecretResponse: DescribeTokenPlanApiKeySecretResponse,
    GlossaryEntryInput: GlossaryEntryInput,
    ModifyTokenPlanApiKeySecretResponse: ModifyTokenPlanApiKeySecretResponse,
    DeleteGlossaryEntryInput: DeleteGlossaryEntryInput,
    QuotaInfo: QuotaInfo,
    DescribeApiKeyListResponse: DescribeApiKeyListResponse,
    ModifyApiKeyInfoResponse: ModifyApiKeyInfoResponse,
    DeleteGlossaryRequest: DeleteGlossaryRequest,
    DescribeGlossaryEntriesRequest: DescribeGlossaryEntriesRequest,
    ModifyApiKeyBindingsResponse: ModifyApiKeyBindingsResponse,
    DescribeTokenPlanApiKeyRequest: DescribeTokenPlanApiKeyRequest,
    DeleteApiKeyResponse: DeleteApiKeyResponse,
    ModifyGlossaryEntryInput: ModifyGlossaryEntryInput,
    ModifyApiKeyBindingsRequest: ModifyApiKeyBindingsRequest,
    DescribeTokenPlanApiKeyListRequest: DescribeTokenPlanApiKeyListRequest,
    DescribeGlossariesRequest: DescribeGlossariesRequest,
    DescribeTokenPlanApiKeyUsageDetailRequest: DescribeTokenPlanApiKeyUsageDetailRequest,
    DescribeGlossaryEntriesResponse: DescribeGlossaryEntriesResponse,
    ApiKeyDetail: ApiKeyDetail,
    SubPackageBalance: SubPackageBalance,
    DeleteApiKeyRequest: DeleteApiKeyRequest,
    UpgradeTokenPlanTeamOrderResponse: UpgradeTokenPlanTeamOrderResponse,
    TokenPlanPackageInfo: TokenPlanPackageInfo,
    UsageStats: UsageStats,
    DescribeUsageRankListResponse: DescribeUsageRankListResponse,
    DescribeModelQuotaResponse: DescribeModelQuotaResponse,
    DescribeTokenPlanApiKeySecretRequest: DescribeTokenPlanApiKeySecretRequest,
    DescribeModelQuotaRequest: DescribeModelQuotaRequest,
    ModelChargingInfo: ModelChargingInfo,
    ModifyApiKeyStatusRequest: ModifyApiKeyStatusRequest,
    DescribeTokenPlanRequest: DescribeTokenPlanRequest,
    GlossaryItem: GlossaryItem,
    Model: Model,
    ModifyTokenPlanApiKeyResponse: ModifyTokenPlanApiKeyResponse,
    DescribeApiKeyListRequest: DescribeApiKeyListRequest,
    UpgradeTokenPlanTeamOrderRequest: UpgradeTokenPlanTeamOrderRequest,
    ModelEndpointView: ModelEndpointView,
    TokenSummaryBillingItem: TokenSummaryBillingItem,
    DescribeTokenPlanApiKeyUsageDetailResponse: DescribeTokenPlanApiKeyUsageDetailResponse,
    ModifyApiKeyInfoRequest: ModifyApiKeyInfoRequest,
    TokenPlanListItem: TokenPlanListItem,
    DescribeTokenPlanPersonalPackageRequest: DescribeTokenPlanPersonalPackageRequest,
    DescribeApiKeyRequest: DescribeApiKeyRequest,
    DescribeUsageRankListRequest: DescribeUsageRankListRequest,
    CreateGlossaryEntriesRequest: CreateGlossaryEntriesRequest,
    DescribeGlossariesResponse: DescribeGlossariesResponse,
    BatchCreateFailedItem: BatchCreateFailedItem,
    CreateApiKeyResponse: CreateApiKeyResponse,
    ModelSpec: ModelSpec,
    DescribeEndpointRequest: DescribeEndpointRequest,
    TokenSummary: TokenSummary,
    DescribeEndpointResponse: DescribeEndpointResponse,
    CreateTokenPlanApiKeysRequest: CreateTokenPlanApiKeysRequest,
    DeleteTokenPlanApiKeyRequest: DeleteTokenPlanApiKeyRequest,
    ModelChargingItem: ModelChargingItem,
    DescribeModelEndpointListRequest: DescribeModelEndpointListRequest,
    DescribeTokenPlanApiKeyResponse: DescribeTokenPlanApiKeyResponse,
    DescribeTokenPlanListRequest: DescribeTokenPlanListRequest,
    ModelFreeTrialInfo: ModelFreeTrialInfo,
    TokenPlanApiKeyInfo: TokenPlanApiKeyInfo,
    ModifyTokenPlanApiKeyRequest: ModifyTokenPlanApiKeyRequest,
    CreateGlossaryRequest: CreateGlossaryRequest,
    UsageRankItem: UsageRankItem,
    CreateGlossaryResponse: CreateGlossaryResponse,
    ModifyGlossaryEntriesRequest: ModifyGlossaryEntriesRequest,
    DeleteEndpointRequest: DeleteEndpointRequest,
    RenewTokenPlanTeamOrderRequest: RenewTokenPlanTeamOrderRequest,
    ModelSiteRegion: ModelSiteRegion,
    ModelCapability: ModelCapability,
    DescribeApiKeyResponse: DescribeApiKeyResponse,
    ModifyApiKeyStatusResponse: ModifyApiKeyStatusResponse,
    CreateTokenPlanTeamOrderAndBuyResponse: CreateTokenPlanTeamOrderAndBuyResponse,
    RequestFilter: RequestFilter,
    ModifyTokenPlanApiKeySecretRequest: ModifyTokenPlanApiKeySecretRequest,
    RequestSort: RequestSort,
    CreateApiKeyRequest: CreateApiKeyRequest,

}
