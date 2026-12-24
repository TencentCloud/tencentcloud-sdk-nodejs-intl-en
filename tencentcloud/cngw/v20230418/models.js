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
 * CreateOrModifyCloudNativeAPIGatewayIPRestriction request structure.
 * @class
 */
class CreateOrModifyCloudNativeAPIGatewayIPRestrictionRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * cidr｜ip
         * @type {Array.<string> || null}
         */
        this.AddressList = null;

        /**
         * Whether to enable the plugin.
         * @type {boolean || null}
         */
        this.Enabled = null;

        /**
         * Gateway ID.
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * Access control type. Valid values: whiteList and blackList.
         * @type {string || null}
         */
        this.RestrictionType = null;

        /**
         * id of the route or service.
         * @type {string || null}
         */
        this.SourceId = null;

        /**
         * Type of the resource bound to the access control plugin: route|service.
         * @type {string || null}
         */
        this.SourceType = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.AddressList = 'AddressList' in params ? params.AddressList : null;
        this.Enabled = 'Enabled' in params ? params.Enabled : null;
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.RestrictionType = 'RestrictionType' in params ? params.RestrictionType : null;
        this.SourceId = 'SourceId' in params ? params.SourceId : null;
        this.SourceType = 'SourceType' in params ? params.SourceType : null;

    }
}

/**
 * Runtime projection of custom security guardrails to Kong Route.
 * @class
 */
class CustomGuardrailPolicyBinding extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Business resource type.</p>
         * @type {string || null}
         */
        this.ResourceType = null;

        /**
         * <p>Business resource ID.</p>
         * @type {string || null}
         */
        this.ResourceId = null;

        /**
         * <p>Business resource name.</p>
         * @type {string || null}
         */
        this.ResourceName = null;

        /**
         * <p>Resource access path.</p>
         * @type {string || null}
         */
        this.Path = null;

        /**
         * <p>Data plane parsing protocol.</p>
         * @type {string || null}
         */
        this.Protocol = null;

        /**
         * <p>Underlying Kong Route ID.</p>
         * @type {string || null}
         */
        this.RouteId = null;

        /**
         * <p>ID of the cngw-ai-custom-guardrail plugin instance bound to the Route. This field may not exist if the plugin is not projected, disabled, or fails to synchronize.</p>
         * @type {string || null}
         */
        this.PluginId = null;

        /**
         * <p>Synchronization status. pending: pending synchronization. synced: this configuration synchronization is completed. partial: some resources failed. failed: failed. This field needs to be used together with FailedResources/SyncError. synced does not mean that end-to-end service verification is completed for all data plane instances.</p>
         * @type {string || null}
         */
        this.SyncStatus = null;

        /**
         * <p>Summary of the last synchronization error.</p>
         * @type {string || null}
         */
        this.SyncError = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.ResourceType = 'ResourceType' in params ? params.ResourceType : null;
        this.ResourceId = 'ResourceId' in params ? params.ResourceId : null;
        this.ResourceName = 'ResourceName' in params ? params.ResourceName : null;
        this.Path = 'Path' in params ? params.Path : null;
        this.Protocol = 'Protocol' in params ? params.Protocol : null;
        this.RouteId = 'RouteId' in params ? params.RouteId : null;
        this.PluginId = 'PluginId' in params ? params.PluginId : null;
        this.SyncStatus = 'SyncStatus' in params ? params.SyncStatus : null;
        this.SyncError = 'SyncError' in params ? params.SyncError : null;

    }
}

/**
 * Exact cache redis configuration.
 * @class
 */
class AIGWRedisConfig extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Host</p>
         * @type {string || null}
         */
        this.Host = null;

        /**
         * <p>Port.</p>
         * @type {number || null}
         */
        this.Port = null;

        /**
         * <p>Username.</p>
         * @type {string || null}
         */
        this.Username = null;

        /**
         * <p>Password.</p>
         * @type {string || null}
         */
        this.Password = null;

        /**
         * <p>Redis configuration ID.</p>
         * @type {string || null}
         */
        this.RedisConfigId = null;

        /**
         * <p>Redis deployment type, such as standalone or cluster.</p>
         * @type {string || null}
         */
        this.Type = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Host = 'Host' in params ? params.Host : null;
        this.Port = 'Port' in params ? params.Port : null;
        this.Username = 'Username' in params ? params.Username : null;
        this.Password = 'Password' in params ? params.Password : null;
        this.RedisConfigId = 'RedisConfigId' in params ? params.RedisConfigId : null;
        this.Type = 'Type' in params ? params.Type : null;

    }
}

/**
 * Business resources that can be bound to custom guardrails.
 * @class
 */
class CustomGuardrailBindableResource extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Business resource type.</p>
         * @type {string || null}
         */
        this.ResourceType = null;

        /**
         * <p>Business resource ID.</p>
         * @type {string || null}
         */
        this.ResourceId = null;

        /**
         * <p>Business resource name.</p>
         * @type {string || null}
         */
        this.ResourceName = null;

        /**
         * <p>Business resource access path.</p>
         * @type {string || null}
         */
        this.Path = null;

        /**
         * <p>Data plane parsing protocol.</p>
         * @type {string || null}
         */
        this.Protocol = null;

        /**
         * <p>All Kong Route IDs corresponding to the business resource. This field is only used for association/troubleshooting. When creating Scope.Resources, still enter the business ResourceId.</p>
         * @type {Array.<string> || null}
         */
        this.RouteIds = null;

        /**
         * <p>Indicates whether any corresponding Route is occupied by other custom guardrail policies. When querying, pass PolicyId to exclude self-occupancy.</p>
         * @type {boolean || null}
         */
        this.Occupied = null;

        /**
         * <p>Readable names and IDs of the occupying policies, in the format of policy name (policy ID), separated by commas. If the name is unavailable, the ID is used instead. Do not parse the policy primary key from this display field.</p>
         * @type {string || null}
         */
        this.OccupiedBy = null;

        /**
         * <p>Indicates whether the resource can currently be resolved as a supported binding target. This field is independent of Occupied. When selecting, ensure both Supported=true and Occupied=false.</p>
         * @type {boolean || null}
         */
        this.Supported = null;

        /**
         * <p>Reason why binding is not supported.</p>
         * @type {string || null}
         */
        this.UnsupportedReason = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.ResourceType = 'ResourceType' in params ? params.ResourceType : null;
        this.ResourceId = 'ResourceId' in params ? params.ResourceId : null;
        this.ResourceName = 'ResourceName' in params ? params.ResourceName : null;
        this.Path = 'Path' in params ? params.Path : null;
        this.Protocol = 'Protocol' in params ? params.Protocol : null;
        this.RouteIds = 'RouteIds' in params ? params.RouteIds : null;
        this.Occupied = 'Occupied' in params ? params.Occupied : null;
        this.OccupiedBy = 'OccupiedBy' in params ? params.OccupiedBy : null;
        this.Supported = 'Supported' in params ? params.Supported : null;
        this.UnsupportedReason = 'UnsupportedReason' in params ? params.UnsupportedReason : null;

    }
}

/**
 * DescribeAIGWLLMModelBillingCatalogs response structure.
 * @class
 */
class DescribeAIGWLLMModelBillingCatalogsResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Query result of the model billing catalog.</p>
         * @type {AIGWLLMModelBillingCatalogsResult || null}
         */
        this.Result = null;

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

        if (params.Result) {
            let obj = new AIGWLLMModelBillingCatalogsResult();
            obj.deserialize(params.Result)
            this.Result = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * AI gateway intent routing configuration
 * @class
 */
class AIGWIntentRoute extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>ID of the intent recognition model.</p>
         * @type {string || null}
         */
        this.IntentModelServiceId = null;

        /**
         * <p>Confidence.</p>
         * @type {number || null}
         */
        this.ConfidenceThreshold = null;

        /**
         * <p>Default service ID.</p>
         * @type {string || null}
         */
        this.DefaultModelServiceId = null;

        /**
         * <p>Rule.</p>
         * @type {Array.<AIGWIntentRouteRule> || null}
         */
        this.Rules = null;

        /**
         * <p>Standard model name corresponding to the default routing target DefaultModelServiceId. An empty value indicates that it is not configured. It can be configured only for TIONE model services. A non-empty value can contain up to 256 bytes and supports Chinese characters, English letters, digits, underscores, and hyphens. It must start with a Chinese character, English letter, or digit. Different model APIs within the same gateway cannot use the same standard model name. If the same model service is configured in multiple places within the same model API, the standard model name must be consistent.</p>
         * @type {string || null}
         */
        this.DefaultStandardModelName = null;

        /**
         * <p>Standard model name corresponding to IntentModelServiceId that performs intent recognition. An empty value indicates that it is not configured. It can be configured only for TIONE model services. A non-empty value can contain up to 256 bytes and supports Chinese characters, English letters, digits, underscores, and hyphens. It must start with a Chinese character, English letter, or digit. Different model APIs within the same gateway cannot use the same standard model name. If the same model service is configured in multiple places within the same model API, the standard model name must be consistent.</p>
         * @type {string || null}
         */
        this.IntentStandardModelName = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.IntentModelServiceId = 'IntentModelServiceId' in params ? params.IntentModelServiceId : null;
        this.ConfidenceThreshold = 'ConfidenceThreshold' in params ? params.ConfidenceThreshold : null;
        this.DefaultModelServiceId = 'DefaultModelServiceId' in params ? params.DefaultModelServiceId : null;

        if (params.Rules) {
            this.Rules = new Array();
            for (let z in params.Rules) {
                let obj = new AIGWIntentRouteRule();
                obj.deserialize(params.Rules[z]);
                this.Rules.push(obj);
            }
        }
        this.DefaultStandardModelName = 'DefaultStandardModelName' in params ? params.DefaultStandardModelName : null;
        this.IntentStandardModelName = 'IntentStandardModelName' in params ? params.IntentStandardModelName : null;

    }
}

/**
 * Time window when ScopeType is ALL/MAG.
 * @class
 */
class AIGWTimeWindowConfig extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Whether to enable the time window. false indicates that the time is not limited.</p>
         * @type {boolean || null}
         */
        this.Enabled = null;

        /**
         * <p>Time window rules within the same mount point. The time window is valid if any rule is met. A maximum of 3 rules is supported.</p>
         * @type {Array.<AIGWTimeWindowRule> || null}
         */
        this.Rules = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Enabled = 'Enabled' in params ? params.Enabled : null;

        if (params.Rules) {
            this.Rules = new Array();
            for (let z in params.Rules) {
                let obj = new AIGWTimeWindowRule();
                obj.deserialize(params.Rules[z]);
                this.Rules.push(obj);
            }
        }

    }
}

/**
 * AI gateway Basic Auth credential material configuration
 * @class
 */
class AIGWBasicCredentialConfig extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Password.</p>
         * @type {string || null}
         */
        this.Password = null;

        /**
         * <p>Username.</p>
         * @type {string || null}
         */
        this.Username = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Password = 'Password' in params ? params.Password : null;
        this.Username = 'Username' in params ? params.Username : null;

    }
}

/**
 * AI gateway MCP Server OAuth2 signature verification configuration
 * @class
 */
class AIGWGatewayVerifyOAuthConfig extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Token verification method.</p><p>Valid values:</p><ul><li>JWTJWKS: JWTJWKS</li><li>Introspection: Introspection</li></ul><p>After switching the method, fields specific to the other method do not take effect.</p>
         * @type {string || null}
         */
        this.VerifyMethod = null;

        /**
         * <p>Token issuer, used to verify iss. Required when VerifyMethod=JWTJWKS.</p>
         * @type {string || null}
         */
        this.Issuer = null;

        /**
         * <p>JWKS URL.</p><p>Input restrictions: required when VerifyMethod=JWTJWKS.</p>
         * @type {string || null}
         */
        this.JwksUri = null;

        /**
         * <p>Verifies aud.</p>
         * @type {string || null}
         */
        this.Audience = null;

        /**
         * <p>JWKS cache duration in seconds. Default value: 3600. Must be greater than 0.</p><p>Default value: 3600</p>
         * @type {number || null}
         */
        this.JwksCacheTtl = null;

        /**
         * <p>Token introspection endpoint.</p><p>Input restrictions: required when VerifyMethod=Introspection.</p>
         * @type {string || null}
         */
        this.IntrospectionEndpoint = null;

        /**
         * <p>Client ID used to call the introspection endpoint.</p><p>Input restrictions: required when VerifyMethod=Introspection.</p>
         * @type {string || null}
         */
        this.IntrospectionClientId = null;

        /**
         * <p>Client Secret used to call the introspection endpoint.</p><p>Input restrictions: required when VerifyMethod=Introspection.</p><p>Encrypted for storage. Masked in queries regardless of the Enable status.</p>
         * @type {string || null}
         */
        this.IntrospectionClientSecret = null;

        /**
         * <p>Introspection result cache duration in seconds.</p><p>Default value: 60</p><p>0 indicates no caching.</p>
         * @type {number || null}
         */
        this.IntrospectionCacheTtl = null;

        /**
         * <p>Comma-separated scope allowlist. The token must match one of the scopes; otherwise, 401 is returned.</p>
         * @type {string || null}
         */
        this.ScopeWhitelist = null;

        /**
         * <p>Header name from which the caller token is read.</p><p>Default value: Authorization</p>
         * @type {string || null}
         */
        this.TokenHeader = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.VerifyMethod = 'VerifyMethod' in params ? params.VerifyMethod : null;
        this.Issuer = 'Issuer' in params ? params.Issuer : null;
        this.JwksUri = 'JwksUri' in params ? params.JwksUri : null;
        this.Audience = 'Audience' in params ? params.Audience : null;
        this.JwksCacheTtl = 'JwksCacheTtl' in params ? params.JwksCacheTtl : null;
        this.IntrospectionEndpoint = 'IntrospectionEndpoint' in params ? params.IntrospectionEndpoint : null;
        this.IntrospectionClientId = 'IntrospectionClientId' in params ? params.IntrospectionClientId : null;
        this.IntrospectionClientSecret = 'IntrospectionClientSecret' in params ? params.IntrospectionClientSecret : null;
        this.IntrospectionCacheTtl = 'IntrospectionCacheTtl' in params ? params.IntrospectionCacheTtl : null;
        this.ScopeWhitelist = 'ScopeWhitelist' in params ? params.ScopeWhitelist : null;
        this.TokenHeader = 'TokenHeader' in params ? params.TokenHeader : null;

    }
}

/**
 * Brief information of the consumer group in the AI Gateway.
 * @class
 */
class AIGWConsumerGroupBrief extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Consumer group name.</p>
         * @type {string || null}
         */
        this.Name = null;

        /**
         * <p>Consumer group Id.</p>
         * @type {string || null}
         */
        this.ConsumerGroupId = null;

        /**
         * <p>Current display path of the consumer group (organization node). Optional. When the gateway version is 3.9.8 or later, TokenUsageList is populated from the current directory of Kong CP to display the location of the group to which the consumer directly belongs. A deterministic path is used for multiple parent nodes. This parameter can be omitted for earlier versions, when no path is available, or for APIs that do not populate this metadata. The frontend falls back to Name when this parameter is absent.</p>
         * @type {string || null}
         */
        this.ConsumerGroupPath = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Name = 'Name' in params ? params.Name : null;
        this.ConsumerGroupId = 'ConsumerGroupId' in params ? params.ConsumerGroupId : null;
        this.ConsumerGroupPath = 'ConsumerGroupPath' in params ? params.ConsumerGroupPath : null;

    }
}

/**
 * DescribeCloudNativeAPIGatewayLLMTokenUsageStatistics request structure.
 * @class
 */
class DescribeCloudNativeAPIGatewayLLMTokenUsageStatisticsRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Gateway instance ID.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>Query start timestamp.</p><p>Unit: seconds</p>
         * @type {number || null}
         */
        this.StartTime = null;

        /**
         * <p>Query end timestamp.</p><p>Unit: seconds</p>
         * @type {number || null}
         */
        this.EndTime = null;

        /**
         * <p>Aggregation dimension. Valid values:</p><ul><li>SecretKey: Secret key</li><li>Model: Model</li><li>ModelAPI: Model API</li><li>ModelService: Model service</li><li>Consumer: Consumer</li><li>ConsumerGroup: Consumer group (organization node)</li></ul><p>When the gateway version is 3.9.8 or later, ConsumerGroup indicates the consumer group (organization node), and the query is performed based on the organization to which the consumer belonged at the time of the request, including the node itself and all its descendants. Only CLS is supported. In earlier versions, ConsumerGroup retains the original consumer group query. OrganizationNode has been removed, and InvalidParameterValue is returned if it is passed in.</p><p>Optional. If not specified, the original summary and TopConsumers are retained. If specified, TopConsumers is [].</p>
         * @type {string || null}
         */
        this.Dimension = null;

        /**
         * <p>Query filter conditions.</p>
         * @type {Array.<Filter> || null}
         */
        this.Filters = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.StartTime = 'StartTime' in params ? params.StartTime : null;
        this.EndTime = 'EndTime' in params ? params.EndTime : null;
        this.Dimension = 'Dimension' in params ? params.Dimension : null;

        if (params.Filters) {
            this.Filters = new Array();
            for (let z in params.Filters) {
                let obj = new Filter();
                obj.deserialize(params.Filters[z]);
                this.Filters.push(obj);
            }
        }

    }
}

/**
 * RemoveCloudNativeAPIGatewayConsumerGroupAuth response structure.
 * @class
 */
class RemoveCloudNativeAPIGatewayConsumerGroupAuthResponse extends  AbstractModel {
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
 * AI gateway Rerank scenario maximum document count limit configuration
 * @class
 */
class AIGWRerankMaxDocumentsConfig extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Enable the maximum document count limit.</p>
         * @type {boolean || null}
         */
        this.EnableMaxDocuments = null;

        /**
         * <p>Maximum document count limit for the Rerank scenario.</p>
         * @type {number || null}
         */
        this.MaxDocumentValue = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.EnableMaxDocuments = 'EnableMaxDocuments' in params ? params.EnableMaxDocuments : null;
        this.MaxDocumentValue = 'MaxDocumentValue' in params ? params.MaxDocumentValue : null;

    }
}

/**
 * Database tool configuration
 * @class
 */
class AIGWMCPToolDBConfig extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Parameterized SQL template.</p>
         * @type {string || null}
         */
        this.SqlTemplate = null;

        /**
         * <p>Executor parameter definition.</p>
         * @type {Array.<AIGWMCPToolDBParam> || null}
         */
        this.Params = null;

        /**
         * <p>Database name parsed from the template.</p>
         * @type {string || null}
         */
        this.Database = null;

        /**
         * <p>Table name parsed from the template.</p>
         * @type {string || null}
         */
        this.Table = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.SqlTemplate = 'SqlTemplate' in params ? params.SqlTemplate : null;

        if (params.Params) {
            this.Params = new Array();
            for (let z in params.Params) {
                let obj = new AIGWMCPToolDBParam();
                obj.deserialize(params.Params[z]);
                this.Params.push(obj);
            }
        }
        this.Database = 'Database' in params ? params.Database : null;
        this.Table = 'Table' in params ? params.Table : null;

    }
}

/**
 * Key/Value structure.
 * @class
 */
class KeyValue extends  AbstractModel {
    constructor(){
        super();

        /**
         * Key of the condition.
         * @type {string || null}
         */
        this.Key = null;

        /**
         * Value of the condition.
         * @type {string || null}
         */
        this.Value = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Key = 'Key' in params ? params.Key : null;
        this.Value = 'Value' in params ? params.Value : null;

    }
}

/**
 * Model API cache configuration
 * @class
 */
class AIGWLLMCacheConfig extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Gateway instance ID.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>Resource type.</p><p>Enumeration values:</p><ul><li>ModelAPI: model API</li></ul>
         * @type {string || null}
         */
        this.ResourceType = null;

        /**
         * <p>Resource ID.</p>
         * @type {string || null}
         */
        this.ResourceId = null;

        /**
         * <p>Resource name.</p>
         * @type {string || null}
         */
        this.ResourceName = null;

        /**
         * <p>Whether to enable.</p>
         * @type {boolean || null}
         */
        this.Enable = null;

        /**
         * <p>Precise cache configuration.</p>
         * @type {AIGWExactCacheConfig || null}
         */
        this.ExactCache = null;

        /**
         * <p>Semantic cache configuration.</p>
         * @type {AIGWSemanticCacheConfig || null}
         */
        this.SemanticCache = null;

        /**
         * <p>Enable cache isolation.</p>
         * @type {boolean || null}
         */
        this.EnableCacheIsolation = null;

        /**
         * <p>Cache isolation dimension.</p>
         * @type {string || null}
         */
        this.CacheIsolationDimension = null;

        /**
         * <p>Cache only successful requests.</p>
         * @type {boolean || null}
         */
        this.CacheOnlySuccess = null;

        /**
         * <p>Cache header identifier.</p>
         * @type {boolean || null}
         */
        this.CacheHeaderIndicator = null;

        /**
         * <p>List of cache types.</p>
         * @type {Array.<string> || null}
         */
        this.CacheTypes = null;

        /**
         * <p>Creation time.</p><p>Format: yyyy-MM-dd HH-mm-ss.</p>
         * @type {string || null}
         */
        this.CreateTime = null;

        /**
         * <p>Modification time.</p><p>Format: yyyy-MM-dd HH-mm-ss.</p>
         * @type {string || null}
         */
        this.ModifyTime = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.ResourceType = 'ResourceType' in params ? params.ResourceType : null;
        this.ResourceId = 'ResourceId' in params ? params.ResourceId : null;
        this.ResourceName = 'ResourceName' in params ? params.ResourceName : null;
        this.Enable = 'Enable' in params ? params.Enable : null;

        if (params.ExactCache) {
            let obj = new AIGWExactCacheConfig();
            obj.deserialize(params.ExactCache)
            this.ExactCache = obj;
        }

        if (params.SemanticCache) {
            let obj = new AIGWSemanticCacheConfig();
            obj.deserialize(params.SemanticCache)
            this.SemanticCache = obj;
        }
        this.EnableCacheIsolation = 'EnableCacheIsolation' in params ? params.EnableCacheIsolation : null;
        this.CacheIsolationDimension = 'CacheIsolationDimension' in params ? params.CacheIsolationDimension : null;
        this.CacheOnlySuccess = 'CacheOnlySuccess' in params ? params.CacheOnlySuccess : null;
        this.CacheHeaderIndicator = 'CacheHeaderIndicator' in params ? params.CacheHeaderIndicator : null;
        this.CacheTypes = 'CacheTypes' in params ? params.CacheTypes : null;
        this.CreateTime = 'CreateTime' in params ? params.CreateTime : null;
        this.ModifyTime = 'ModifyTime' in params ? params.ModifyTime : null;

    }
}

/**
 * List of AI data sources.
 * @class
 */
class CNAPIGwAIServiceSourceList extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>MCP service list.</p>
         * @type {Array.<CNAPIGwAIServiceSource> || null}
         */
        this.DataList = null;

        /**
         * <p>Total.</p>
         * @type {number || null}
         */
        this.TotalCount = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }

        if (params.DataList) {
            this.DataList = new Array();
            for (let z in params.DataList) {
                let obj = new CNAPIGwAIServiceSource();
                obj.deserialize(params.DataList[z]);
                this.DataList.push(obj);
            }
        }
        this.TotalCount = 'TotalCount' in params ? params.TotalCount : null;

    }
}

/**
 * AI Gateway ACL grant principal (shared structure for Consumer/ConsumerGroup), used to return the Id + Name in the response, reducing multiple frontend query calls.
 * @class
 */
class AIGWACLSubject extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Authorization principal ID.</p>
         * @type {string || null}
         */
        this.Id = null;

        /**
         * <p>Authorization principal name.</p>
         * @type {string || null}
         */
        this.Name = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Id = 'Id' in params ? params.Id : null;
        this.Name = 'Name' in params ? params.Name : null;

    }
}

/**
 * Database mapping configuration
 * @class
 */
class AIGWDBMappingConfig extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Mapping mode.</p><p>Enumeration values:</p><ul><li>table: table-level</li><li>database: database-level</li></ul>
         * @type {string || null}
         */
        this.Mode = null;

        /**
         * <p>Database service source ID.</p>
         * @type {string || null}
         */
        this.SourceId = null;

        /**
         * <p>Bound database name.</p>
         * @type {string || null}
         */
        this.Database = null;

        /**
         * <p>Source display name.</p>
         * @type {string || null}
         */
        this.SourceName = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Mode = 'Mode' in params ? params.Mode : null;
        this.SourceId = 'SourceId' in params ? params.SourceId : null;
        this.Database = 'Database' in params ? params.Database : null;
        this.SourceName = 'SourceName' in params ? params.SourceName : null;

    }
}

/**
 * CreateCloudNativeAPIGatewayMCPRoute request structure.
 * @class
 */
class CreateCloudNativeAPIGatewayMCPRouteRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Gateway ID.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>MCP Server ID</p>
         * @type {string || null}
         */
        this.ServerId = null;

        /**
         * <p>Description.</p>
         * @type {string || null}
         */
        this.Description = null;

        /**
         * <p>Header matching rule.</p>
         * @type {Array.<AIGWHeaderRule> || null}
         */
        this.HeaderMatch = null;

        /**
         * <p>http method</p>
         * @type {Array.<string> || null}
         */
        this.Methods = null;

        /**
         * <p>Route name.</p>
         * @type {string || null}
         */
        this.Name = null;

        /**
         * <p>Path.</p>
         * @type {string || null}
         */
        this.Path = null;

        /**
         * <p>Path matching rule.</p><p>Enumeration values:</p><ul><li>Exact</li><li>Prefix</li><li>Regex</li></ul>
         * @type {string || null}
         */
        this.PathMatchType = null;

        /**
         * <p>route priority.</p>
         * @type {number || null}
         */
        this.Priority = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.ServerId = 'ServerId' in params ? params.ServerId : null;
        this.Description = 'Description' in params ? params.Description : null;

        if (params.HeaderMatch) {
            this.HeaderMatch = new Array();
            for (let z in params.HeaderMatch) {
                let obj = new AIGWHeaderRule();
                obj.deserialize(params.HeaderMatch[z]);
                this.HeaderMatch.push(obj);
            }
        }
        this.Methods = 'Methods' in params ? params.Methods : null;
        this.Name = 'Name' in params ? params.Name : null;
        this.Path = 'Path' in params ? params.Path : null;
        this.PathMatchType = 'PathMatchType' in params ? params.PathMatchType : null;
        this.Priority = 'Priority' in params ? params.Priority : null;

    }
}

/**
 * ModifyCloudNativeAPIGatewayLLMModelService request structure.
 * @class
 */
class ModifyCloudNativeAPIGatewayLLMModelServiceRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Gateway ID.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>ModelService ID, which is a globally unique identifier.</p>
         * @type {string || null}
         */
        this.ModelServiceId = null;

        /**
         * <p>Modifies the service name, which contains 2 to 50 characters, including Chinese characters, English letters, digits, and underscores.</p>
         * @type {string || null}
         */
        this.Name = null;

        /**
         * <p>Modifies the default model. This parameter is required when the model selection method is `Specify`.</p>
         * @type {string || null}
         */
        this.DefaultModel = null;

        /**
         * <p>Modifies the model selection method. Options: Specify (specified model), and PassThrough (pass-through request model).</p>
         * @type {string || null}
         */
        this.ModelSelector = null;

        /**
         * <p>Modifies whether to enable model downgrade. This parameter is required when the model selection method is `Specify`.</p>
         * @type {boolean || null}
         */
        this.EnableModelFallback = null;

        /**
         * <p>Modifies the fallback model rule that can be configured. This field is required when EnableSpecifyModelFallback is set to true.</p>
         * @type {CloudNativeAPIGatewayLLMModelFallbackRule || null}
         */
        this.ModelFallbackRule = null;

        /**
         * <p>Modifies whether to enable model parameter validation and validate the model parameter passed by the client. This field is required when the model selection mode is PassThrough.</p>
         * @type {boolean || null}
         */
        this.EnableModelParamCheck = null;

        /**
         * <p>Modifies the model validation information. This field is required when EnableModelParamCheck is set to true.</p>
         * @type {CloudNativeAPIGatewayLLMModelParamCheckInfo || null}
         */
        this.ModelParamCheckRule = null;

        /**
         * <p>Modifies the description.</p>
         * @type {string || null}
         */
        this.Description = null;

        /**
         * <p>Modifies the model service endpoint.</p>
         * @type {string || null}
         */
        this.UpstreamURL = null;

        /**
         * <p>Connection timeout period. Value range: [1, 3600000]. Unit: Milliseconds. Default value: 10000.</p>
         * @type {number || null}
         */
        this.ConnectTimeout = null;

        /**
         * <p>Write timeout period. Value range: [1, 3600000]. Unit: Milliseconds. Default value: 60000.</p>
         * @type {number || null}
         */
        this.WriteTimeout = null;

        /**
         * <p>Read timeout period. Value range: [1, 3600000]. Unit: Milliseconds. Default value: 60000.</p>
         * @type {number || null}
         */
        this.ReadTimeout = null;

        /**
         * <p>Number of retries. Value range: [0, 5]. Unit: count. Default value: 0.</p>
         * @type {number || null}
         */
        this.Retries = null;

        /**
         * <p>Path concatenation mode. Valid values: FixedPath: fixed path; AutoConcat: automatic concatenation.</p>
         * @type {string || null}
         */
        this.UpstreamUrlMode = null;

        /**
         * <p>SNI</p>
         * @type {string || null}
         */
        this.SNI = null;

        /**
         * <p>Model service-level quota limit (RPM/TPM). Requires gateway version 3.9.4 or later.</p>
         * @type {AIGWLLMQuotaLimit || null}
         */
        this.QuotaLimit = null;

        /**
         * <p>Tag.</p>
         * @type {Array.<string> || null}
         */
        this.Tags = null;

        /**
         * <p>Parameter rewrite rule.</p>
         * @type {Array.<AIGWModelRewriteRule> || null}
         */
        this.ModelRewriteRules = null;

        /**
         * <p>External service source ID.</p>
         * @type {string || null}
         */
        this.ExternalInstanceId = null;

        /**
         * <p>Other parameters.</p>
         * @type {Array.<KeyValue> || null}
         */
        this.ExtParams = null;

        /**
         * <p>Key rotation switch.</p>
         * @type {boolean || null}
         */
        this.KeyRotationEnabled = null;

        /**
         * <p>Key rotation period. Unit: Days.</p>
         * @type {number || null}
         */
        this.KeyRotationPeriodDays = null;

        /**
         * <p>Source service ID.</p>
         * @type {string || null}
         */
        this.SourceId = null;

        /**
         * <p>Namespace.</p>
         * @type {string || null}
         */
        this.Namespace = null;

        /**
         * <p>Service name.</p>
         * @type {string || null}
         */
        this.ServiceName = null;

        /**
         * <p>Protocol type, such as OpenAI and Custom.</p>
         * @type {string || null}
         */
        this.Protocol = null;

        /**
         * <p>Custom provider name.</p>
         * @type {string || null}
         */
        this.CustomProviderName = null;

        /**
         * <p>Custom model provider ID.</p>
         * @type {string || null}
         */
        this.CustomProviderId = null;

        /**
         * <p>CLB configuration.</p>
         * @type {AIGWLoadBalanceConfig || null}
         */
        this.LoadBalanceConfig = null;

        /**
         * <p>Intelligent CLB configuration.</p>
         * @type {AIGWSmartBalanceConfig || null}
         */
        this.SmartBalance = null;

        /**
         * <p>Content length limit configuration.</p>
         * @type {AIGWLengthLimitConfig || null}
         */
        this.LengthLimitConfig = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.ModelServiceId = 'ModelServiceId' in params ? params.ModelServiceId : null;
        this.Name = 'Name' in params ? params.Name : null;
        this.DefaultModel = 'DefaultModel' in params ? params.DefaultModel : null;
        this.ModelSelector = 'ModelSelector' in params ? params.ModelSelector : null;
        this.EnableModelFallback = 'EnableModelFallback' in params ? params.EnableModelFallback : null;

        if (params.ModelFallbackRule) {
            let obj = new CloudNativeAPIGatewayLLMModelFallbackRule();
            obj.deserialize(params.ModelFallbackRule)
            this.ModelFallbackRule = obj;
        }
        this.EnableModelParamCheck = 'EnableModelParamCheck' in params ? params.EnableModelParamCheck : null;

        if (params.ModelParamCheckRule) {
            let obj = new CloudNativeAPIGatewayLLMModelParamCheckInfo();
            obj.deserialize(params.ModelParamCheckRule)
            this.ModelParamCheckRule = obj;
        }
        this.Description = 'Description' in params ? params.Description : null;
        this.UpstreamURL = 'UpstreamURL' in params ? params.UpstreamURL : null;
        this.ConnectTimeout = 'ConnectTimeout' in params ? params.ConnectTimeout : null;
        this.WriteTimeout = 'WriteTimeout' in params ? params.WriteTimeout : null;
        this.ReadTimeout = 'ReadTimeout' in params ? params.ReadTimeout : null;
        this.Retries = 'Retries' in params ? params.Retries : null;
        this.UpstreamUrlMode = 'UpstreamUrlMode' in params ? params.UpstreamUrlMode : null;
        this.SNI = 'SNI' in params ? params.SNI : null;

        if (params.QuotaLimit) {
            let obj = new AIGWLLMQuotaLimit();
            obj.deserialize(params.QuotaLimit)
            this.QuotaLimit = obj;
        }
        this.Tags = 'Tags' in params ? params.Tags : null;

        if (params.ModelRewriteRules) {
            this.ModelRewriteRules = new Array();
            for (let z in params.ModelRewriteRules) {
                let obj = new AIGWModelRewriteRule();
                obj.deserialize(params.ModelRewriteRules[z]);
                this.ModelRewriteRules.push(obj);
            }
        }
        this.ExternalInstanceId = 'ExternalInstanceId' in params ? params.ExternalInstanceId : null;

        if (params.ExtParams) {
            this.ExtParams = new Array();
            for (let z in params.ExtParams) {
                let obj = new KeyValue();
                obj.deserialize(params.ExtParams[z]);
                this.ExtParams.push(obj);
            }
        }
        this.KeyRotationEnabled = 'KeyRotationEnabled' in params ? params.KeyRotationEnabled : null;
        this.KeyRotationPeriodDays = 'KeyRotationPeriodDays' in params ? params.KeyRotationPeriodDays : null;
        this.SourceId = 'SourceId' in params ? params.SourceId : null;
        this.Namespace = 'Namespace' in params ? params.Namespace : null;
        this.ServiceName = 'ServiceName' in params ? params.ServiceName : null;
        this.Protocol = 'Protocol' in params ? params.Protocol : null;
        this.CustomProviderName = 'CustomProviderName' in params ? params.CustomProviderName : null;
        this.CustomProviderId = 'CustomProviderId' in params ? params.CustomProviderId : null;

        if (params.LoadBalanceConfig) {
            let obj = new AIGWLoadBalanceConfig();
            obj.deserialize(params.LoadBalanceConfig)
            this.LoadBalanceConfig = obj;
        }

        if (params.SmartBalance) {
            let obj = new AIGWSmartBalanceConfig();
            obj.deserialize(params.SmartBalance)
            this.SmartBalance = obj;
        }

        if (params.LengthLimitConfig) {
            let obj = new AIGWLengthLimitConfig();
            obj.deserialize(params.LengthLimitConfig)
            this.LengthLimitConfig = obj;
        }

    }
}

/**
 * ModifyCloudNativeAPIGatewayMCPServer request structure.
 * @class
 */
class ModifyCloudNativeAPIGatewayMCPServerRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Instance ID.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>Display name.</p>
         * @type {string || null}
         */
        this.DisplayName = null;

        /**
         * <p>Service id.</p>
         * @type {string || null}
         */
        this.ServerId = null;

        /**
         * <p>Backend type.</p><p>Enumeration values:</p><ul><li>MCPRegistry: MCP registry</li><li>Registry: Common registry</li><li>HostIP: Domain name or ip</li><li>VirtualMCPServer: Virtual MCP server</li><li>DNS: Private domain name</li><li>Kubernetes: Kubernetes service</li><li>Database: Database</li></ul>
         * @type {string || null}
         */
        this.UpstreamType = null;

        /**
         * <p>Timeout period, in milliseconds. Maximum value: 60000.</p>
         * @type {number || null}
         */
        this.Timeout = null;

        /**
         * <p>Number of retries. Maximum value: 3.</p>
         * @type {number || null}
         */
        this.RetryCount = null;

        /**
         * <p>Registry source information.</p>
         * @type {AIGWMCPUpstreamInfo || null}
         */
        this.UpstreamInfo = null;

        /**
         * <p>Session configuration.</p>
         * @type {AIGWMCPSessionConfig || null}
         */
        this.SessionConfig = null;

        /**
         * <p>Description.</p>
         * @type {string || null}
         */
        this.Description = null;

        /**
         * <p>Whether to enable health check.</p>
         * @type {boolean || null}
         */
        this.EnableHealthCheck = null;

        /**
         * <p>Health check configuration.</p>
         * @type {AIGWHealthCheckSetting || null}
         */
        this.HealthCheck = null;

        /**
         * <p>Whether to enable the feature of retaining the original Host.</p>
         * @type {boolean || null}
         */
        this.PreserveHost = null;

        /**
         * <p>Log configuration.</p>
         * @type {AIGWLogConfig || null}
         */
        this.LogConfig = null;

        /**
         * <p>Service-level parameter rewriting configuration.</p>
         * @type {AIGWMCPServerParamRewriteConfig || null}
         */
        this.ParamRewriteConfig = null;

        /**
         * <p>Response format of the Rest2MCP service.</p><p>Enumeration values:</p><ul><li>application/json: json format</li><li>text/event-stream: Streaming transmission</li></ul>
         * @type {string || null}
         */
        this.ResponseContentType = null;

        /**
         * <p>Database mapping configuration.</p>
         * @type {AIGWDBMappingConfig || null}
         */
        this.MappingConfig = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.DisplayName = 'DisplayName' in params ? params.DisplayName : null;
        this.ServerId = 'ServerId' in params ? params.ServerId : null;
        this.UpstreamType = 'UpstreamType' in params ? params.UpstreamType : null;
        this.Timeout = 'Timeout' in params ? params.Timeout : null;
        this.RetryCount = 'RetryCount' in params ? params.RetryCount : null;

        if (params.UpstreamInfo) {
            let obj = new AIGWMCPUpstreamInfo();
            obj.deserialize(params.UpstreamInfo)
            this.UpstreamInfo = obj;
        }

        if (params.SessionConfig) {
            let obj = new AIGWMCPSessionConfig();
            obj.deserialize(params.SessionConfig)
            this.SessionConfig = obj;
        }
        this.Description = 'Description' in params ? params.Description : null;
        this.EnableHealthCheck = 'EnableHealthCheck' in params ? params.EnableHealthCheck : null;

        if (params.HealthCheck) {
            let obj = new AIGWHealthCheckSetting();
            obj.deserialize(params.HealthCheck)
            this.HealthCheck = obj;
        }
        this.PreserveHost = 'PreserveHost' in params ? params.PreserveHost : null;

        if (params.LogConfig) {
            let obj = new AIGWLogConfig();
            obj.deserialize(params.LogConfig)
            this.LogConfig = obj;
        }

        if (params.ParamRewriteConfig) {
            let obj = new AIGWMCPServerParamRewriteConfig();
            obj.deserialize(params.ParamRewriteConfig)
            this.ParamRewriteConfig = obj;
        }
        this.ResponseContentType = 'ResponseContentType' in params ? params.ResponseContentType : null;

        if (params.MappingConfig) {
            let obj = new AIGWDBMappingConfig();
            obj.deserialize(params.MappingConfig)
            this.MappingConfig = obj;
        }

    }
}

/**
 * MCP Server list.
 * @class
 */
class AIGWMCPServerList extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Total.</p>
         * @type {number || null}
         */
        this.TotalCount = null;

        /**
         * <p>mcp server data list.</p>
         * @type {Array.<AIGWMCPServer> || null}
         */
        this.DataList = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.TotalCount = 'TotalCount' in params ? params.TotalCount : null;

        if (params.DataList) {
            this.DataList = new Array();
            for (let z in params.DataList) {
                let obj = new AIGWMCPServer();
                obj.deserialize(params.DataList[z]);
                this.DataList.push(obj);
            }
        }

    }
}

/**
 * AI gateway JWT credential material configuration
 * @class
 */
class AIGWJWTCredentialConfig extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Signature algorithm. Valid values: HS256, HS384, HS512, RS256, RS384, RS512, ES256, ES384, and ES512.</p>
         * @type {string || null}
         */
        this.Algorithm = null;

        /**
         * <p>JWT consumer identifier, iss claim.</p>
         * @type {string || null}
         */
        this.Key = null;

        /**
         * <p>Public key in PEM format for RS/ES. Required only when Algorithm is RS256/RS384/RS512/ES256/ES384/ES512. Leave empty for HS*.</p>
         * @type {string || null}
         */
        this.RSAPublicKey = null;

        /**
         * <p>HS symmetric key. Required only when Algorithm is HS256/HS384/HS512. Leave empty for RS/ES*.</p>
         * @type {string || null}
         */
        this.Secret = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Algorithm = 'Algorithm' in params ? params.Algorithm : null;
        this.Key = 'Key' in params ? params.Key : null;
        this.RSAPublicKey = 'RSAPublicKey' in params ? params.RSAPublicKey : null;
        this.Secret = 'Secret' in params ? params.Secret : null;

    }
}

/**
 * DescribeCloudNativeAPIGatewayLLMModelPriceList request structure.
 * @class
 */
class DescribeCloudNativeAPIGatewayLLMModelPriceListRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Gateway instance ID.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * Filtering criteria. Name supports Provider, PriceType, PriceUnit, CustomProviderName, CustomProviderId, and SceneType. SceneType is used only for classification and does not change the unique identity of a price.
         * @type {Array.<Filter> || null}
         */
        this.Filters = null;

        /**
         * <p>Fuzzy search by keyword for model service/model provider.</p>
         * @type {string || null}
         */
        this.Keyword = null;

        /**
         * <p>Pagination query limit.</p>
         * @type {number || null}
         */
        this.Limit = null;

        /**
         * <p>Pagination query offset.</p>
         * @type {number || null}
         */
        this.Offset = null;

        /**
         * Indicates whether to return only unit prices to which official prices can be applied. Optional, with no default value set. An explicitly passed value takes precedence over the legacy spelling OnlyAppliableOfficialPrice, including false.
         * @type {boolean || null}
         */
        this.OnlyApplicableOfficialPrice = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;

        if (params.Filters) {
            this.Filters = new Array();
            for (let z in params.Filters) {
                let obj = new Filter();
                obj.deserialize(params.Filters[z]);
                this.Filters.push(obj);
            }
        }
        this.Keyword = 'Keyword' in params ? params.Keyword : null;
        this.Limit = 'Limit' in params ? params.Limit : null;
        this.Offset = 'Offset' in params ? params.Offset : null;
        this.OnlyApplicableOfficialPrice = 'OnlyApplicableOfficialPrice' in params ? params.OnlyApplicableOfficialPrice : null;

    }
}

/**
 * DescribeCloudNativeAPIGatewayLLMCacheOverview request structure.
 * @class
 */
class DescribeCloudNativeAPIGatewayLLMCacheOverviewRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Gateway instance.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;

    }
}

/**
 * OIDC authentication plugin configuration on the resource side.
 * @class
 */
class AIGWOIDCAuthPluginConfig extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Target audience.</p>
         * @type {string || null}
         */
        this.Audience = null;

        /**
         * <p>Whether it is BearerOnly.</p><p>Currently, it can only be true.</p>
         * @type {boolean || null}
         */
        this.BearerOnly = null;

        /**
         * <p>Authorization scope.</p>
         * @type {Array.<string> || null}
         */
        this.Scopes = null;

        /**
         * <p>Consumer identifier.</p>
         * @type {string || null}
         */
        this.ConsumerClaim = null;

        /**
         * <p>Authentication realm.</p>
         * @type {string || null}
         */
        this.Realm = null;

        /**
         * <p>Timeout period.</p>
         * @type {number || null}
         */
        this.Timeout = null;

        /**
         * <p>Token endpoint authentication method.</p><p>Valid values:</p><ul><li>client_secret_post: client_secret_post</li><li>client_secret_basic: client_secret_basic</li><li>private_key_jwt: private_key_jwt</li></ul>
         * @type {string || null}
         */
        this.TokenEndpointAuthMethod = null;

        /**
         * <p>Token introspection endpoint.</p>
         * @type {string || null}
         */
        this.IntrospectionEndpoint = null;

        /**
         * <p>Token introspection endpoint authentication method.</p><p>Valid values:</p><ul><li>client_secret_basic: client_secret_basic</li><li>client_secret_post: client_secret_post</li></ul>
         * @type {string || null}
         */
        this.IntrospectionEndpointAuthMethod = null;

        /**
         * <p>Issuer URL.</p>
         * @type {string || null}
         */
        this.IssuerURL = null;

        /**
         * <p>Client ID.</p>
         * @type {string || null}
         */
        this.ClientId = null;

        /**
         * <p>Client secret.</p>
         * @type {string || null}
         */
        this.ClientSecret = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Audience = 'Audience' in params ? params.Audience : null;
        this.BearerOnly = 'BearerOnly' in params ? params.BearerOnly : null;
        this.Scopes = 'Scopes' in params ? params.Scopes : null;
        this.ConsumerClaim = 'ConsumerClaim' in params ? params.ConsumerClaim : null;
        this.Realm = 'Realm' in params ? params.Realm : null;
        this.Timeout = 'Timeout' in params ? params.Timeout : null;
        this.TokenEndpointAuthMethod = 'TokenEndpointAuthMethod' in params ? params.TokenEndpointAuthMethod : null;
        this.IntrospectionEndpoint = 'IntrospectionEndpoint' in params ? params.IntrospectionEndpoint : null;
        this.IntrospectionEndpointAuthMethod = 'IntrospectionEndpointAuthMethod' in params ? params.IntrospectionEndpointAuthMethod : null;
        this.IssuerURL = 'IssuerURL' in params ? params.IssuerURL : null;
        this.ClientId = 'ClientId' in params ? params.ClientId : null;
        this.ClientSecret = 'ClientSecret' in params ? params.ClientSecret : null;

    }
}

/**
 * ModifyCloudNativeAPIGatewayMCPTool request structure.
 * @class
 */
class ModifyCloudNativeAPIGatewayMCPToolRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Gateway instance id.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>MCPserverId</p>
         * @type {string || null}
         */
        this.ServerId = null;

        /**
         * <p>Tool id.</p>
         * @type {string || null}
         */
        this.ToolId = null;

        /**
         * <p>Tool name.</p>
         * @type {string || null}
         */
        this.Name = null;

        /**
         * <p>Path.</p>
         * @type {string || null}
         */
        this.Path = null;

        /**
         * <p>Message format.</p>
         * @type {string || null}
         */
        this.ContentType = null;

        /**
         * <p>Request method.</p><p>Enumeration values:</p><ul><li>GET</li><li>PUT</li><li>POST</li><li>DELETE</li><li>PATCH</li></ul>
         * @type {string || null}
         */
        this.Method = null;

        /**
         * <p>Display.</p>
         * @type {string || null}
         */
        this.DisplayName = null;

        /**
         * <p>Input parameters.</p>
         * @type {Array.<CNAPIGwMCPToolParam> || null}
         */
        this.InputParams = null;

        /**
         * <p>Description.</p>
         * @type {string || null}
         */
        this.Description = null;

        /**
         * <p>tool version.</p>
         * @type {string || null}
         */
        this.ToolVersion = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.ServerId = 'ServerId' in params ? params.ServerId : null;
        this.ToolId = 'ToolId' in params ? params.ToolId : null;
        this.Name = 'Name' in params ? params.Name : null;
        this.Path = 'Path' in params ? params.Path : null;
        this.ContentType = 'ContentType' in params ? params.ContentType : null;
        this.Method = 'Method' in params ? params.Method : null;
        this.DisplayName = 'DisplayName' in params ? params.DisplayName : null;

        if (params.InputParams) {
            this.InputParams = new Array();
            for (let z in params.InputParams) {
                let obj = new CNAPIGwMCPToolParam();
                obj.deserialize(params.InputParams[z]);
                this.InputParams.push(obj);
            }
        }
        this.Description = 'Description' in params ? params.Description : null;
        this.ToolVersion = 'ToolVersion' in params ? params.ToolVersion : null;

    }
}

/**
 * Filtering conditions for the custom guardrail policy list.
 * @class
 */
class CustomGuardrailPolicyFilter extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Filter fields: Enabled, Direction, HandleAction, BindType, and SyncStatus. Names are case-sensitive. Direction uses input/output/both.</p>
         * @type {string || null}
         */
        this.Name = null;

        /**
         * <p>At least one string value. Within the same filter item, multiple values are ORed; different filter items are ANDed. For example, the value of Enabled is the string "true", not a boolean.</p>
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
        this.Values = 'Values' in params ? params.Values : null;

    }
}

/**
 * CreateCloudNativeAPIGatewayLLMModelAPI request structure.
 * @class
 */
class CreateCloudNativeAPIGatewayLLMModelAPIRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Gateway ID.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>Model API name, containing up to 60 characters. It must be unique within the same gateway.</p>
         * @type {string || null}
         */
        this.Name = null;

        /**
         * <p>Business scenario.</p><p>Valid values:</p><ul><li>Chat: Chat</li><li>Image: Image (requires gateway version 3.9.3 or later)</li></ul>
         * @type {string || null}
         */
        this.SceneType = null;

        /**
         * <p>Request protocol (lowercase). Currently, only the following is supported:</p><ul><li>openai</li></ul>
         * @type {string || null}
         */
        this.RequestProtocol = null;

        /**
         * <p>List of associated ModelService IDs, 1 to 10 items.</p><p>Note: The field name is recommended to be changed to ModelServiceIds, and is currently retained for compatibility.</p>
         * @type {Array.<string> || null}
         */
        this.ListModelServiceId = null;

        /**
         * <p>Route list, containing at least 1 route. Each route includes Kong route attributes such as Methods, Paths, and Hosts.</p>
         * @type {Array.<DefaultKongRoute> || null}
         */
        this.RouteList = null;

        /**
         * <p>Unified prefix path (optional). For example, /v1/openai.</p>
         * @type {string || null}
         */
        this.BasePath = null;

        /**
         * <p>Model API description, containing up to 200 characters.</p>
         * @type {string || null}
         */
        this.Description = null;

        /**
         * Multi-model service routing policy. AUTO intelligent compression is controlled by AutoRouteConfig.CompressionEnabled. Route modification is a full replacement, and if this switch is not passed, intelligent compression is considered disabled.
         * @type {CloudNativeAPIGatewayLLMModelServiceRoute || null}
         */
        this.ModelServiceRoute = null;

        /**
         * <p>Header route matching rule. Currently, only Operator=exact is supported.</p>
         * @type {Array.<AIGWKVMatch> || null}
         */
        this.MatchHeaders = null;

        /**
         * <p>Whether to enable cross-service Fallback. If enabled, CrossServiceFallbackConfig is required.</p>
         * @type {boolean || null}
         */
        this.EnableCrossServiceFallback = null;

        /**
         * <p>Cross-service Fallback configuration. Required when EnableCrossServiceFallback=true.</p>
         * @type {AIGWCrossServiceFallbackConfig || null}
         */
        this.CrossServiceFallbackConfig = null;

        /**
         * <p>Tag filtering policy. Requires gateway version 3.9.4 or later.</p>
         * @type {AIGWTagFilter || null}
         */
        this.TagFilter = null;

        /**
         * <p>Log output configuration (request/response payloads are written to LLM Log). Requires gateway version 3.9.4 or later.</p>
         * @type {AIGWLogConfig || null}
         */
        this.LogConfig = null;

        /**
         * <p>Advanced configuration for the maximum document count in the Rerank scenario.</p>
         * @type {AIGWRerankMaxDocumentsConfig || null}
         */
        this.MaxDocumentsConfig = null;

        /**
         * Sensitive information routing configuration. PolicyIds can select up to 10 unique content security policies that are enabled and whose effective scope covers this model API.
         * @type {AIGWSensitiveWordRoute || null}
         */
        this.SensitiveWordRoute = null;

        /**
         * <p>Request priority scheduling configuration.</p>
         * @type {AIGWPriorityScheduleConfig || null}
         */
        this.PriorityScheduleConfig = null;

        /**
         * <p>Entry routing configuration for selecting a model API based on the top-level model field in the request body. Passing an object enables this feature, and ModelNames must be a non-empty list. If not passed, this feature is disabled. It is used only for supported POST routes in the Chat scenario: /v1/chat/completions and /v1/responses of the openai protocol, or /v1/messages of the anthropic protocol. For public cloud, gateway version 3.9.8 or later is required. For TCS, version 3.9.6 or later is required.</p>
         * @type {AIGWModelNameRoute || null}
         */
        this.ModelNameRoute = null;

        /**
         * <p>Top-level standard model name of a single-model API. It can be set only when ListModelServiceId contains one model service and ModelServiceRoute is not configured. In multi-model scenarios, configure it in the corresponding route or fallback entry. It can be configured only for TIONE model services. A non-empty value can contain up to 256 bytes and supports Chinese characters, English letters, digits, underscores, and hyphens. It must start with a Chinese character, English letter, or digit. Different model APIs within the same gateway cannot use the same standard model name. If the same model service is configured in multiple places within the same model API, the standard model name must be consistent.</p>
         * @type {string || null}
         */
        this.StandardModelName = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.Name = 'Name' in params ? params.Name : null;
        this.SceneType = 'SceneType' in params ? params.SceneType : null;
        this.RequestProtocol = 'RequestProtocol' in params ? params.RequestProtocol : null;
        this.ListModelServiceId = 'ListModelServiceId' in params ? params.ListModelServiceId : null;

        if (params.RouteList) {
            this.RouteList = new Array();
            for (let z in params.RouteList) {
                let obj = new DefaultKongRoute();
                obj.deserialize(params.RouteList[z]);
                this.RouteList.push(obj);
            }
        }
        this.BasePath = 'BasePath' in params ? params.BasePath : null;
        this.Description = 'Description' in params ? params.Description : null;

        if (params.ModelServiceRoute) {
            let obj = new CloudNativeAPIGatewayLLMModelServiceRoute();
            obj.deserialize(params.ModelServiceRoute)
            this.ModelServiceRoute = obj;
        }

        if (params.MatchHeaders) {
            this.MatchHeaders = new Array();
            for (let z in params.MatchHeaders) {
                let obj = new AIGWKVMatch();
                obj.deserialize(params.MatchHeaders[z]);
                this.MatchHeaders.push(obj);
            }
        }
        this.EnableCrossServiceFallback = 'EnableCrossServiceFallback' in params ? params.EnableCrossServiceFallback : null;

        if (params.CrossServiceFallbackConfig) {
            let obj = new AIGWCrossServiceFallbackConfig();
            obj.deserialize(params.CrossServiceFallbackConfig)
            this.CrossServiceFallbackConfig = obj;
        }

        if (params.TagFilter) {
            let obj = new AIGWTagFilter();
            obj.deserialize(params.TagFilter)
            this.TagFilter = obj;
        }

        if (params.LogConfig) {
            let obj = new AIGWLogConfig();
            obj.deserialize(params.LogConfig)
            this.LogConfig = obj;
        }

        if (params.MaxDocumentsConfig) {
            let obj = new AIGWRerankMaxDocumentsConfig();
            obj.deserialize(params.MaxDocumentsConfig)
            this.MaxDocumentsConfig = obj;
        }

        if (params.SensitiveWordRoute) {
            let obj = new AIGWSensitiveWordRoute();
            obj.deserialize(params.SensitiveWordRoute)
            this.SensitiveWordRoute = obj;
        }

        if (params.PriorityScheduleConfig) {
            let obj = new AIGWPriorityScheduleConfig();
            obj.deserialize(params.PriorityScheduleConfig)
            this.PriorityScheduleConfig = obj;
        }

        if (params.ModelNameRoute) {
            let obj = new AIGWModelNameRoute();
            obj.deserialize(params.ModelNameRoute)
            this.ModelNameRoute = obj;
        }
        this.StandardModelName = 'StandardModelName' in params ? params.StandardModelName : null;

    }
}

/**
 * DescribeAIGWCustomGuardrailCapabilities response structure.
 * @class
 */
class DescribeAIGWCustomGuardrailCapabilitiesResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>API business result, located in Response.Result of the complete TencentCloud API response. Even if Success is present, it must be determined separately. Response.RequestId is the identifier of this TencentCloud API request.</p>
         * @type {DescribeAIGWCustomGuardrailCapabilitiesResult || null}
         */
        this.Result = null;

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

        if (params.Result) {
            let obj = new DescribeAIGWCustomGuardrailCapabilitiesResult();
            obj.deserialize(params.Result)
            this.Result = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Returns the list of kong services and routes.
 * @class
 */
class KongServiceWithRoutes extends  AbstractModel {
    constructor(){
        super();

        /**
         * List of services and routes.
         * @type {Array.<KongServiceRoute> || null}
         */
        this.ServiceList = null;

        /**
         * Total number.
         * @type {number || null}
         */
        this.TotalCount = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }

        if (params.ServiceList) {
            this.ServiceList = new Array();
            for (let z in params.ServiceList) {
                let obj = new KongServiceRoute();
                obj.deserialize(params.ServiceList[z]);
                this.ServiceList.push(obj);
            }
        }
        this.TotalCount = 'TotalCount' in params ? params.TotalCount : null;

    }
}

/**
 * CreateCloudNativeAPIGatewayConsumer request structure.
 * @class
 */
class CreateCloudNativeAPIGatewayConsumerRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Gateway instance id.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>Consumer name, up to 60 characters. It must be unique within the same gateway.</p>
         * @type {string || null}
         */
        this.Name = null;

        /**
         * <p>Priority.</p><p>Enumeration values:</p><ul><li>High: High priority</li><li>Medium: Medium priority</li><li>Low: Low priority</li></ul>
         * @type {string || null}
         */
        this.Priority = null;

        /**
         * <p>Consumer description, up to 200 characters.</p>
         * @type {string || null}
         */
        this.Description = null;

        /**
         * <p>Call business source. Valid values: Legacy and CustomOrganization. If omitted or an empty string, Legacy is used. Legacy retains the original behavior. CustomOrganization is used for custom organization structures. This field does not replace authentication, does not change resource ownership, and does not override RequestSource. The source is stored in the request content of the operation record.</p>
         * @type {string || null}
         */
        this.OperationSource = null;

        /**
         * <p>Only CustomOrganization uses Active or Disabled. The default value is Active. Legacy does not add status behavior.</p>
         * @type {string || null}
         */
        this.Status = null;

        /**
         * <p>Key association method. Select one of the three enumeration values. If not specified, the legacy logic is used (equivalent to None or Existing, depending on whether SecretKeyId is specified).</p><p>Valid values:</p><ul><li>Existing: Select an existing key</li><li>AutoGenerate: Automatically generate and associate a key</li><li>None: Do not associate a key for now</li></ul><p>Default value: None</p>
         * @type {string || null}
         */
        this.SecretBindType = null;

        /**
         * <p>Parameter body for automatically generating a key. Required only when SecretBindType=&quot;AutoGenerate&quot;. Do not include it in other branches, otherwise InvalidParameterValue.CreateError is returned.</p>
         * @type {AutoSecretKey || null}
         */
        this.AutoSecretKey = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.Name = 'Name' in params ? params.Name : null;
        this.Priority = 'Priority' in params ? params.Priority : null;
        this.Description = 'Description' in params ? params.Description : null;
        this.OperationSource = 'OperationSource' in params ? params.OperationSource : null;
        this.Status = 'Status' in params ? params.Status : null;
        this.SecretBindType = 'SecretBindType' in params ? params.SecretBindType : null;

        if (params.AutoSecretKey) {
            let obj = new AutoSecretKey();
            obj.deserialize(params.AutoSecretKey)
            this.AutoSecretKey = obj;
        }

    }
}

/**
 * LLM ModelAPI.
 * @class
 */
class CloudNativeAPIGatewayLLMModelAPI extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>ModelAPI ID.</p>
         * @type {string || null}
         */
        this.Id = null;

        /**
         * <p>Creation time.</p>
         * @type {string || null}
         */
        this.CreateTime = null;

        /**
         * <p>Modification time.</p>
         * @type {string || null}
         */
        this.ModifyTime = null;

        /**
         * <p>Unique identifier name of the AI gateway LLM model API. Format: 2 to 50 characters, supporting letters, digits, and underscores.</p>
         * @type {string || null}
         */
        this.Name = null;

        /**
         * <p>Specifies the business scenario to be selected. Valid value: Chat.</p>
         * @type {string || null}
         */
        this.SceneType = null;

        /**
         * <p>Request protocol corresponding to the business scenario. Valid value: OpenAI (Currently, only OpenAI is supported).</p>
         * @type {string || null}
         */
        this.RequestProtocol = null;

        /**
         * <p>List of routes.</p>
         * @type {Array.<DefaultKongRoute> || null}
         */
        this.RouteList = null;

        /**
         * <p>Specifies the unified prefix for the API. Format: It starts with a slash (/) and can contain letters, digits, and hyphens.</p>
         * @type {string || null}
         */
        this.BasePath = null;

        /**
         * <p>Path simplification.<br>When enabled: client request path -> remove Base Path -> the backend receives a simplified path.<br>When disabled: client request path -> passed to the backend in full.</p>
         * @type {boolean || null}
         */
        this.StripPath = null;

        /**
         * <p>Description of the ModelAPI.</p>
         * @type {string || null}
         */
        this.Description = null;

        /**
         * <p>ModelService ID.</p>
         * @type {string || null}
         */
        this.ModelServiceId = null;

        /**
         * <p>ModelService name.</p>
         * @type {string || null}
         */
        this.ModelServiceName = null;

        /**
         * <p>ModelService routing policy (how to route to the ModelService).</p>
         * @type {CloudNativeAPIGatewayLLMModelServiceRoute || null}
         */
        this.ModelServiceRoute = null;

        /**
         * <p>HTTP request header matching rule, used to route to different ModelServices based on request headers.</p>
         * @type {Array.<AIGWKVMatch> || null}
         */
        this.MatchHeaders = null;

        /**
         * <p>Whether to enable cross-service fallback.</p>
         * @type {boolean || null}
         */
        this.EnableCrossServiceFallback = null;

        /**
         * <p>Cross-service fallback configuration details.</p>
         * @type {AIGWCrossServiceFallbackConfig || null}
         */
        this.CrossServiceFallbackConfig = null;

        /**
         * <p>Whether to display the ModelAPI.</p>
         * @type {boolean || null}
         */
        this.DescribeCloudNativeAPIGatewayLLMModelAPI = null;

        /**
         * <p>Tag.</p>
         * @type {AIGWTagFilter || null}
         */
        this.TagFilter = null;

        /**
         * <p>Log display-related switches.</p>
         * @type {AIGWLogConfig || null}
         */
        this.LogConfig = null;

        /**
         * <p>Log data masking rule.</p>
         * @type {AIGWLogDesensitizeConfig || null}
         */
        this.LogDesensitizeConfig = null;

        /**
         * <p>Forwarding data masking rule.</p>
         * @type {AIGWForwardDesensitizeConfig || null}
         */
        this.ForwardDesensitizeConfig = null;

        /**
         * <p>Upper limit of rerank documents.</p>
         * @type {AIGWRerankMaxDocumentsConfig || null}
         */
        this.MaxDocumentsConfig = null;

        /**
         * <p>Sensitive word routing configuration.</p>
         * @type {AIGWSensitiveWordRoute || null}
         */
        this.SensitiveWordRoute = null;

        /**
         * <p>Consumer group model scope.</p>
         * @type {Array.<AIGWAuthModelScopeItem> || null}
         */
        this.ConsumerGroupModelScopes = null;

        /**
         * <p>Model scope inherited by the consumer.</p>
         * @type {AIGWConsumerModelScope || null}
         */
        this.ConsumerInheritModelScope = null;

        /**
         * <p>Consumer model scope.</p>
         * @type {Array.<AIGWAuthModelScopeItem> || null}
         */
        this.ConsumerDirectModelScopes = null;

        /**
         * <p>Consumer key model scope.</p>
         * @type {Array.<AIGWAuthModelScopeItem> || null}
         */
        this.SecretKeyModelScopes = null;

        /**
         * <p>Request priority configuration.</p>
         * @type {AIGWPriorityScheduleConfig || null}
         */
        this.PriorityScheduleConfig = null;

        /**
         * <p>Whether the ModelAPI supports debugging in Playground.</p>
         * @type {boolean || null}
         */
        this.PlaygroundAvailable = null;

        /**
         * <p>Entry model name routing rule currently configured for the model API. It matches the name or alias in ModelNames based on the top-level model field in the request body. If not configured, this entry routing rule is not enabled.</p>
         * @type {AIGWModelNameRoute || null}
         */
        this.ModelNameRoute = null;

        /**
         * <p>Top-level standard model name currently configured for the single-model API. It applies only to the associated TIONE model service. If empty, it is not configured. In multi-model scenarios, the standard model name is returned in each route or fallback entry.</p>
         * @type {string || null}
         */
        this.StandardModelName = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Id = 'Id' in params ? params.Id : null;
        this.CreateTime = 'CreateTime' in params ? params.CreateTime : null;
        this.ModifyTime = 'ModifyTime' in params ? params.ModifyTime : null;
        this.Name = 'Name' in params ? params.Name : null;
        this.SceneType = 'SceneType' in params ? params.SceneType : null;
        this.RequestProtocol = 'RequestProtocol' in params ? params.RequestProtocol : null;

        if (params.RouteList) {
            this.RouteList = new Array();
            for (let z in params.RouteList) {
                let obj = new DefaultKongRoute();
                obj.deserialize(params.RouteList[z]);
                this.RouteList.push(obj);
            }
        }
        this.BasePath = 'BasePath' in params ? params.BasePath : null;
        this.StripPath = 'StripPath' in params ? params.StripPath : null;
        this.Description = 'Description' in params ? params.Description : null;
        this.ModelServiceId = 'ModelServiceId' in params ? params.ModelServiceId : null;
        this.ModelServiceName = 'ModelServiceName' in params ? params.ModelServiceName : null;

        if (params.ModelServiceRoute) {
            let obj = new CloudNativeAPIGatewayLLMModelServiceRoute();
            obj.deserialize(params.ModelServiceRoute)
            this.ModelServiceRoute = obj;
        }

        if (params.MatchHeaders) {
            this.MatchHeaders = new Array();
            for (let z in params.MatchHeaders) {
                let obj = new AIGWKVMatch();
                obj.deserialize(params.MatchHeaders[z]);
                this.MatchHeaders.push(obj);
            }
        }
        this.EnableCrossServiceFallback = 'EnableCrossServiceFallback' in params ? params.EnableCrossServiceFallback : null;

        if (params.CrossServiceFallbackConfig) {
            let obj = new AIGWCrossServiceFallbackConfig();
            obj.deserialize(params.CrossServiceFallbackConfig)
            this.CrossServiceFallbackConfig = obj;
        }
        this.DescribeCloudNativeAPIGatewayLLMModelAPI = 'DescribeCloudNativeAPIGatewayLLMModelAPI' in params ? params.DescribeCloudNativeAPIGatewayLLMModelAPI : null;

        if (params.TagFilter) {
            let obj = new AIGWTagFilter();
            obj.deserialize(params.TagFilter)
            this.TagFilter = obj;
        }

        if (params.LogConfig) {
            let obj = new AIGWLogConfig();
            obj.deserialize(params.LogConfig)
            this.LogConfig = obj;
        }

        if (params.LogDesensitizeConfig) {
            let obj = new AIGWLogDesensitizeConfig();
            obj.deserialize(params.LogDesensitizeConfig)
            this.LogDesensitizeConfig = obj;
        }

        if (params.ForwardDesensitizeConfig) {
            let obj = new AIGWForwardDesensitizeConfig();
            obj.deserialize(params.ForwardDesensitizeConfig)
            this.ForwardDesensitizeConfig = obj;
        }

        if (params.MaxDocumentsConfig) {
            let obj = new AIGWRerankMaxDocumentsConfig();
            obj.deserialize(params.MaxDocumentsConfig)
            this.MaxDocumentsConfig = obj;
        }

        if (params.SensitiveWordRoute) {
            let obj = new AIGWSensitiveWordRoute();
            obj.deserialize(params.SensitiveWordRoute)
            this.SensitiveWordRoute = obj;
        }

        if (params.ConsumerGroupModelScopes) {
            this.ConsumerGroupModelScopes = new Array();
            for (let z in params.ConsumerGroupModelScopes) {
                let obj = new AIGWAuthModelScopeItem();
                obj.deserialize(params.ConsumerGroupModelScopes[z]);
                this.ConsumerGroupModelScopes.push(obj);
            }
        }

        if (params.ConsumerInheritModelScope) {
            let obj = new AIGWConsumerModelScope();
            obj.deserialize(params.ConsumerInheritModelScope)
            this.ConsumerInheritModelScope = obj;
        }

        if (params.ConsumerDirectModelScopes) {
            this.ConsumerDirectModelScopes = new Array();
            for (let z in params.ConsumerDirectModelScopes) {
                let obj = new AIGWAuthModelScopeItem();
                obj.deserialize(params.ConsumerDirectModelScopes[z]);
                this.ConsumerDirectModelScopes.push(obj);
            }
        }

        if (params.SecretKeyModelScopes) {
            this.SecretKeyModelScopes = new Array();
            for (let z in params.SecretKeyModelScopes) {
                let obj = new AIGWAuthModelScopeItem();
                obj.deserialize(params.SecretKeyModelScopes[z]);
                this.SecretKeyModelScopes.push(obj);
            }
        }

        if (params.PriorityScheduleConfig) {
            let obj = new AIGWPriorityScheduleConfig();
            obj.deserialize(params.PriorityScheduleConfig)
            this.PriorityScheduleConfig = obj;
        }
        this.PlaygroundAvailable = 'PlaygroundAvailable' in params ? params.PlaygroundAvailable : null;

        if (params.ModelNameRoute) {
            let obj = new AIGWModelNameRoute();
            obj.deserialize(params.ModelNameRoute)
            this.ModelNameRoute = obj;
        }
        this.StandardModelName = 'StandardModelName' in params ? params.StandardModelName : null;

    }
}

/**
 * Custom guardrail business resource reference.
 * @class
 */
class CustomGuardrailResourceRefInput extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Business resource type to be reviewed: model_api (Model API); mcp_server (MCP Server, currently supporting Streamable HTTP); agent_api (Agent API, currently supporting A2A).</p>
         * @type {string || null}
         */
        this.ResourceType = null;

        /**
         * <p>ID of the managed business resource of the above type. It can be obtained from DescribeAIGWCustomGuardrailBindableResources. It is neither the review engine ServiceId nor the Kong RouteId. Use the ID returned by the API as is.</p>
         * @type {string || null}
         */
        this.ResourceId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.ResourceType = 'ResourceType' in params ? params.ResourceType : null;
        this.ResourceId = 'ResourceId' in params ? params.ResourceId : null;

    }
}

/**
 * AI gateway quota.
 * @class
 */
class AIGWQuota extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Id</p>
         * @type {string || null}
         */
        this.Id = null;

        /**
         * <p>Resource type.</p><p>Enumeration values:</p><ul><li>Consumer: Consumer</li></ul>
         * @type {string || null}
         */
        this.ResourceType = null;

        /**
         * <p>Resource id.</p>
         * @type {string || null}
         */
        this.ResourceId = null;

        /**
         * <p>Resource name.</p><p>For example, the consumer name.</p>
         * @type {string || null}
         */
        this.ResourceName = null;

        /**
         * <p>Quota type.</p><p>Enumeration values:</p><ul><li>RequestCount: number of requests</li><li>TotalToken: total tokens</li><li>Cost: cost</li></ul>
         * @type {string || null}
         */
        this.QuotaType = null;

        /**
         * <p>Quota period unit.</p><p>Enumeration values:</p><ul><li>Day: day</li><li>Week: week</li><li>Month: month</li></ul>
         * @type {string || null}
         */
        this.PeriodUnit = null;

        /**
         * <p>Quota.</p>
         * @type {number || null}
         */
        this.QuotaLimit = null;

        /**
         * <p>Enable.</p>
         * @type {boolean || null}
         */
        this.Enabled = null;

        /**
         * <p>Creation time.</p><p>Format: YYYY-MM-DD hh:mm:ss.</p>
         * @type {string || null}
         */
        this.CreateTime = null;

        /**
         * <p>Update time.</p><p>Parameter format: YYYY-MM-DD hh:mm:ss</p>
         * @type {string || null}
         */
        this.ModifyTime = null;

        /**
         * <p>Quota type: Manual quota or default quota.</p>
         * @type {string || null}
         */
        this.Source = null;

        /**
         * <p>Quota exceeded behavior.</p><p>Enumeration values:</p><ul><li>Reject: rejects requests</li><li>AllowOverage: allows requests to exceed the quota</li></ul>
         * @type {string || null}
         */
        this.ExceedAction = null;

        /**
         * <p>Whether cache is counted into the quota.</p><p>Enumeration values:</p><ul><li>Full: Fully counted</li><li>Exclude: Cache hits at the gateway are not counted</li></ul>
         * @type {string || null}
         */
        this.CacheHitStat = null;

        /**
         * <p>Overage ratio.</p>
         * @type {number || null}
         */
        this.ExceedPercentage = null;

        /**
         * <p>Set overage.</p>
         * @type {boolean || null}
         */
        this.SetExceedPercentage = null;

        /**
         * <p>Quota scope of a resource object at the Consumer granularity. Valid values: all model services (All) or specified model services (Specified).</p><p>Enumeration values:</p><ul><li>All: all</li><li>Specified: specified</li></ul><p>Default value: All</p>
         * @type {string || null}
         */
        this.Scope = null;

        /**
         * <p>Resource type of the quota at the Consumer granularity, such as "model service".</p><p>Enumeration values:</p><ul><li>ModelService: model service</li></ul><p>Default value: ModelService</p>
         * @type {string || null}
         */
        this.SubResourceType = null;

        /**
         * <p>If the Consumer granularity quota supports specified sub-resource quotas, this item is the number of sub-resource quotas.</p>
         * @type {number || null}
         */
        this.SubResourceCount = null;

        /**
         * <p>Full hierarchical path of the Consumer group. This parameter is returned only when ResourceType is ConsumerGroup. If the path is unknown, an empty string is returned. This parameter is omitted for consumers.</p>
         * @type {string || null}
         */
        this.ConsumerGroupPath = null;

        /**
         * <p>Whether the Consumer group is valid. This parameter is returned only when ResourceType is ConsumerGroup. If the group does not exist or is not active, the value is false. This parameter is different from the quota rule Enabled field. An omitted field and a false value have different meanings.</p>
         * @type {boolean || null}
         */
        this.ConsumerGroupActive = null;

        /**
         * <p>Compatible usage field. For Cost, the value is rounded down to the nearest integer yuan. For TotalToken, the unit is token. For RequestCount, the unit is count. For precise display, use UsedExact first.</p> Returned only for actual rules that support usage query. This field can be omitted for legacy Consumer gateways and DefaultPolicy templates.
         * @type {number || null}
         */
        this.Used = null;

        /**
         * <p>Precise usage. For Cost, the unit is yuan, with a precision of 1e-7 yuan. For TotalToken, the unit is token. For RequestCount, the unit is count. This field is omitted if the legacy plugin does not provide a precise value, and the caller can fall back to Used. This value is already converted to the business unit, so do not divide it by ValueScale.</p> Returned only for actual rules that support usage query. This field can be omitted for legacy Consumer gateways and DefaultPolicy templates.
         * @type {number || null}
         */
        this.UsedExact = null;

        /**
         * <p>Utilization.</p> Returned only for actual rules that support usage query. This field can be omitted for legacy Consumer gateways and DefaultPolicy templates.
         * @type {number || null}
         */
        this.UsageRate = null;

        /**
         * <p>Alert level.</p><p>Enumeration values:</p><ul><li>Normal: normal</li><li>Warning: warning</li><li>NearLimit: near limit</li><li>Exceeded: limit exceeded</li></ul> Returned only for actual rules that support usage query. This field can be omitted for legacy Consumer gateways and DefaultPolicy templates.
         * @type {string || null}
         */
        this.AlarmLevel = null;

        /**
         * <p>Number of associated consumer keys. This value is fixed at 0 for Consumer group rules.</p>
         * @type {number || null}
         */
        this.SecretKeyCount = null;

        /**
         * <p>Monthly carryover switch. Default value: false. It can be set to true only when PeriodUnit is Month, ResourceType is Consumer, SubResourceType is ModelService, and Scope is All.</p>
         * @type {boolean || null}
         */
        this.QuotaCarryOverEnabled = null;

        /**
         * <p>Maximum carryover quota at the end of the month. This field is required when QuotaCarryOverEnabled=true, and the value must be &gt;0 and ≤ QuotaLimit. This field is ignored when QuotaCarryOverEnabled=false.</p>
         * @type {number || null}
         */
        this.QuotaCarryOverLimit = null;

        /**
         * <p>Quota carried over to the current period. The value is 0 if carryover is not enabled, no quota is carried over in the current period, or the dimension does not support carryover.</p>
         * @type {number || null}
         */
        this.QuotaCarryInAmount = null;

        /**
         * <p>Effective quota for the current period, = QuotaLimit + QuotaCarryInAmount (in the AllowOverage scenario, the overage percentage is also applied). When carryover is not enabled, EffectiveLimit degrades to the effective hard limit under the current logic and is not affected.</p>
         * @type {number || null}
         */
        this.EffectiveLimit = null;

        /**
         * <p>Usage status of the user quota. Available indicates that the usage of the specified user can be read. Unavailable indicates that the usage cannot be read temporarily. NotApplicable indicates that a per-user template does not have a single usage value. Returned only for user quotas.</p>
         * @type {string || null}
         */
        this.UsageStatus = null;

        /**
         * <p>User scope. Each indicates that each user is metered independently. Specified indicates a specified user. Returned only for user quotas.</p>
         * @type {string || null}
         */
        this.UserScope = null;

        /**
         * <p>Normalized user ID, which is case-sensitive. Returned only for quotas of specified users.</p>
         * @type {string || null}
         */
        this.UserId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Id = 'Id' in params ? params.Id : null;
        this.ResourceType = 'ResourceType' in params ? params.ResourceType : null;
        this.ResourceId = 'ResourceId' in params ? params.ResourceId : null;
        this.ResourceName = 'ResourceName' in params ? params.ResourceName : null;
        this.QuotaType = 'QuotaType' in params ? params.QuotaType : null;
        this.PeriodUnit = 'PeriodUnit' in params ? params.PeriodUnit : null;
        this.QuotaLimit = 'QuotaLimit' in params ? params.QuotaLimit : null;
        this.Enabled = 'Enabled' in params ? params.Enabled : null;
        this.CreateTime = 'CreateTime' in params ? params.CreateTime : null;
        this.ModifyTime = 'ModifyTime' in params ? params.ModifyTime : null;
        this.Source = 'Source' in params ? params.Source : null;
        this.ExceedAction = 'ExceedAction' in params ? params.ExceedAction : null;
        this.CacheHitStat = 'CacheHitStat' in params ? params.CacheHitStat : null;
        this.ExceedPercentage = 'ExceedPercentage' in params ? params.ExceedPercentage : null;
        this.SetExceedPercentage = 'SetExceedPercentage' in params ? params.SetExceedPercentage : null;
        this.Scope = 'Scope' in params ? params.Scope : null;
        this.SubResourceType = 'SubResourceType' in params ? params.SubResourceType : null;
        this.SubResourceCount = 'SubResourceCount' in params ? params.SubResourceCount : null;
        this.ConsumerGroupPath = 'ConsumerGroupPath' in params ? params.ConsumerGroupPath : null;
        this.ConsumerGroupActive = 'ConsumerGroupActive' in params ? params.ConsumerGroupActive : null;
        this.Used = 'Used' in params ? params.Used : null;
        this.UsedExact = 'UsedExact' in params ? params.UsedExact : null;
        this.UsageRate = 'UsageRate' in params ? params.UsageRate : null;
        this.AlarmLevel = 'AlarmLevel' in params ? params.AlarmLevel : null;
        this.SecretKeyCount = 'SecretKeyCount' in params ? params.SecretKeyCount : null;
        this.QuotaCarryOverEnabled = 'QuotaCarryOverEnabled' in params ? params.QuotaCarryOverEnabled : null;
        this.QuotaCarryOverLimit = 'QuotaCarryOverLimit' in params ? params.QuotaCarryOverLimit : null;
        this.QuotaCarryInAmount = 'QuotaCarryInAmount' in params ? params.QuotaCarryInAmount : null;
        this.EffectiveLimit = 'EffectiveLimit' in params ? params.EffectiveLimit : null;
        this.UsageStatus = 'UsageStatus' in params ? params.UsageStatus : null;
        this.UserScope = 'UserScope' in params ? params.UserScope : null;
        this.UserId = 'UserId' in params ? params.UserId : null;

    }
}

/**
 * AI gateway log desensitization configuration
 * @class
 */
class AIGWLogDesensitizeConfig extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Master switch for log masking configuration.</p>
         * @type {boolean || null}
         */
        this.Enabled = null;

        /**
         * <p>Built-in rule types: Phone, IdCard, BankCard, Email, IP, and Name.</p>
         * @type {Array.<string> || null}
         */
        this.PredefinedRuleTypes = null;

        /**
         * <p>Custom rules. A maximum of 20 rules is allowed.</p>
         * @type {Array.<AIGWCustomDesensitizeRule> || null}
         */
        this.CustomRules = null;

        /**
         * <p>Data masking direction: Request or Response. If this parameter is left empty, both directions are masked by default.</p>
         * @type {Array.<string> || null}
         */
        this.Scope = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Enabled = 'Enabled' in params ? params.Enabled : null;
        this.PredefinedRuleTypes = 'PredefinedRuleTypes' in params ? params.PredefinedRuleTypes : null;

        if (params.CustomRules) {
            this.CustomRules = new Array();
            for (let z in params.CustomRules) {
                let obj = new AIGWCustomDesensitizeRule();
                obj.deserialize(params.CustomRules[z]);
                this.CustomRules.push(obj);
            }
        }
        this.Scope = 'Scope' in params ? params.Scope : null;

    }
}

/**
 * Information about the specified sub-resource of a resource object in a quota rule, for example, the information about a specified model service under the resource object "Model Service". This parameter is required when Scope=Specified (1–50 items, unique msvc_id, and QuotaLimit>0). It must be left empty when Scope=All.
 * @class
 */
class AIGWQuotaSubItem extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Sub-resource ID (for example, model service ID).</p>
         * @type {string || null}
         */
        this.SubResourceId = null;

        /**
         * <p>Independent quota limit for this sub-resource. The value must be greater than 0. The unit is aligned with QuotaType (Cost: CNY, TotalToken: tokens, RequestCount: times).</p>
         * @type {number || null}
         */
        this.QuotaLimit = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.SubResourceId = 'SubResourceId' in params ? params.SubResourceId : null;
        this.QuotaLimit = 'QuotaLimit' in params ? params.QuotaLimit : null;

    }
}

/**
 * Cloud-native gateway MCP session configuration.
 * @class
 */
class AIGWMCPSessionConfig extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Session storage type.</p><p>Valid values:</p><ul><li>memory: memory</li><li>redis: redis</li></ul>
         * @type {string || null}
         */
        this.SessionStorage = null;

        /**
         * <p>Redis configuration.</p>
         * @type {AIGWRedisConfig || null}
         */
        this.RedisConfig = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.SessionStorage = 'SessionStorage' in params ? params.SessionStorage : null;

        if (params.RedisConfig) {
            let obj = new AIGWRedisConfig();
            obj.deserialize(params.RedisConfig)
            this.RedisConfig = obj;
        }

    }
}

/**
 * DeleteCloudNativeAPIGatewayLLMModelService response structure.
 * @class
 */
class DeleteCloudNativeAPIGatewayLLMModelServiceResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Whether it is successful.</p>
         * @type {boolean || null}
         */
        this.Result = null;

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
        this.Result = 'Result' in params ? params.Result : null;
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * AI gateway intent routing rule
 * @class
 */
class AIGWIntentRouteRule extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Intent code.</p><p>Enumeration values:</p><ul><li>Coder: code writing</li><li>Math: mathematical calculation</li><li>Translation: translation</li><li>Flash: quick Q&A</li><li>Complex: complex reasoning</li></ul>
         * @type {string || null}
         */
        this.IntentCode = null;

        /**
         * <p>ModelService ID.</p>
         * @type {string || null}
         */
        this.ModelServiceId = null;

        /**
         * <p>Intent ID.</p>
         * @type {string || null}
         */
        this.IntentId = null;

        /**
         * <p>Intent name.</p>
         * @type {string || null}
         */
        this.IntentName = null;

        /**
         * <p>Standard model name corresponding to the target ModelServiceId in the current intent routing rule. An empty value indicates that it is not configured. It can be configured only for TIONE model services. A non-empty value can contain up to 256 bytes and supports Chinese characters, English letters, digits, underscores, and hyphens. It must start with a Chinese character, English letter, or digit. Different model APIs within the same gateway cannot use the same standard model name. If the same model service is configured in multiple places within the same model API, the standard model name must be consistent.</p>
         * @type {string || null}
         */
        this.StandardModelName = null;

        /**
         * <p>Secondary routing configuration for intent routing.</p>
         * @type {AIGWIntentRouteTarget || null}
         */
        this.Target = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.IntentCode = 'IntentCode' in params ? params.IntentCode : null;
        this.ModelServiceId = 'ModelServiceId' in params ? params.ModelServiceId : null;
        this.IntentId = 'IntentId' in params ? params.IntentId : null;
        this.IntentName = 'IntentName' in params ? params.IntentName : null;
        this.StandardModelName = 'StandardModelName' in params ? params.StandardModelName : null;

        if (params.Target) {
            let obj = new AIGWIntentRouteTarget();
            obj.deserialize(params.Target)
            this.Target = obj;
        }

    }
}

/**
 * DescribeCloudNativeAPIGatewayMCPToolImportTask response structure.
 * @class
 */
class DescribeCloudNativeAPIGatewayMCPToolImportTaskResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Progress of the import task.</p>
         * @type {CNAPIGwMCPToolImportTaskResult || null}
         */
        this.Result = null;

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

        if (params.Result) {
            let obj = new CNAPIGwMCPToolImportTaskResult();
            obj.deserialize(params.Result)
            this.Result = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * List of AI gateway quotas.
 * @class
 */
class AIGWQuotaList extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Total.</p>
         * @type {number || null}
         */
        this.TotalCount = null;

        /**
         * <p>Quota list.</p>
         * @type {Array.<AIGWQuota> || null}
         */
        this.DataList = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.TotalCount = 'TotalCount' in params ? params.TotalCount : null;

        if (params.DataList) {
            this.DataList = new Array();
            for (let z in params.DataList) {
                let obj = new AIGWQuota();
                obj.deserialize(params.DataList[z]);
                this.DataList.push(obj);
            }
        }

    }
}

/**
 * DescribeCloudNativeAPIGatewayMCPToolsFromFile request structure.
 * @class
 */
class DescribeCloudNativeAPIGatewayMCPToolsFromFileRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>OpenAPI file content.</p>
         * @type {string || null}
         */
        this.Content = null;

        /**
         * <p>File content format.</p>
         * @type {string || null}
         */
        this.Format = null;

        /**
         * <p>Gateway instance ID.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>MCP Server ID</p>
         * @type {string || null}
         */
        this.MCPServerId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Content = 'Content' in params ? params.Content : null;
        this.Format = 'Format' in params ? params.Format : null;
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.MCPServerId = 'MCPServerId' in params ? params.MCPServerId : null;

    }
}

/**
 * Target in Kong Upstream
 * @class
 */
class KongTarget extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Destination host address.</p>
         * @type {string || null}
         */
        this.Host = null;

        /**
         * <p>Port.</p>
         * @type {number || null}
         */
        this.Port = null;

        /**
         * <p>Weight.</p>
         * @type {number || null}
         */
        this.Weight = null;

        /**
         * <p>Creation time.</p>
         * @type {string || null}
         */
        this.CreatedTime = null;

        /**
         * <p>CVM instance ID.</p>
         * @type {string || null}
         */
        this.CvmInstanceId = null;

        /**
         * <p>CVM instance name.</p>
         * @type {string || null}
         */
        this.CvmInstanceName = null;

        /**
         * <p>Health status.</p>
         * @type {string || null}
         */
        this.Health = null;

        /**
         * <p>Target ID</p>
         * @type {string || null}
         */
        this.Id = null;

        /**
         * <p>Source of the Target.</p>
         * @type {string || null}
         */
        this.Source = null;

        /**
         * <p>target tag.</p>
         * @type {Array.<string> || null}
         */
        this.Tags = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Host = 'Host' in params ? params.Host : null;
        this.Port = 'Port' in params ? params.Port : null;
        this.Weight = 'Weight' in params ? params.Weight : null;
        this.CreatedTime = 'CreatedTime' in params ? params.CreatedTime : null;
        this.CvmInstanceId = 'CvmInstanceId' in params ? params.CvmInstanceId : null;
        this.CvmInstanceName = 'CvmInstanceName' in params ? params.CvmInstanceName : null;
        this.Health = 'Health' in params ? params.Health : null;
        this.Id = 'Id' in params ? params.Id : null;
        this.Source = 'Source' in params ? params.Source : null;
        this.Tags = 'Tags' in params ? params.Tags : null;

    }
}

/**
 * Custom audit response field mapping.
 * @class
 */
class CustomGuardrailFieldMappingInput extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Required. Dot-separated object path of the matched field, for example, decision or result.blocked. Array indexes, JSONPath, and wildcards are not supported.</p>
         * @type {string || null}
         */
        this.HitFieldPath = null;

        /**
         * <p>Required. The API type is string. You can enter a JSON string, number, or boolean scalar text. Non-empty plain text such as block is also accepted and normalized to a JSON string. Example: block or "block" matches a string, true matches a boolean, and 0 matches a number. null, objects, arrays, and blank text are not supported. Different types are not considered as normal misses.</p>
         * @type {string || null}
         */
        this.HitValue = null;

        /**
         * <p>Required when BlockMessageMode=response, for example, message or result.message. The read result must be a string of 1 to 512 characters. Otherwise, the fallback text is used.</p>
         * @type {string || null}
         */
        this.MessageFieldPath = null;

        /**
         * <p>Required when RewriteEnabled=true, for example, content.body. Only the output is read for moderation. If the field exists, replace takes priority regardless of whether the matched value is equal. The JSON replacement value must be complete business JSON. For SSE, it must be a complete event text ending with a blank line, replacing the current unsent event_batch, not the entire stream or a TCP chunk. Input is not replaced.</p>
         * @type {string || null}
         */
        this.RewriteFieldPath = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.HitFieldPath = 'HitFieldPath' in params ? params.HitFieldPath : null;
        this.HitValue = 'HitValue' in params ? params.HitValue : null;
        this.MessageFieldPath = 'MessageFieldPath' in params ? params.MessageFieldPath : null;
        this.RewriteFieldPath = 'RewriteFieldPath' in params ? params.RewriteFieldPath : null;

    }
}

/**
 * Result of creating an MCP route.
 * @class
 */
class AIGWCreateMCPRouteResult extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Route ID.</p>
         * @type {string || null}
         */
        this.RouteId = null;

        /**
         * <p>Result.</p>
         * @type {boolean || null}
         */
        this.Success = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.RouteId = 'RouteId' in params ? params.RouteId : null;
        this.Success = 'Success' in params ? params.Success : null;

    }
}

/**
 * Key-value pair.
 * @class
 */
class KVMapping extends  AbstractModel {
    constructor(){
        super();

        /**
         * Key of the key-value mapping.
         * @type {string || null}
         */
        this.Key = null;

        /**
         * Value of the key-value mapping.
         * @type {string || null}
         */
        this.Value = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Key = 'Key' in params ? params.Key : null;
        this.Value = 'Value' in params ? params.Value : null;

    }
}

/**
 * ApplyCloudNativeAPIGatewayLLMCache request structure.
 * @class
 */
class ApplyCloudNativeAPIGatewayLLMCacheRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Gateway instance ID.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>Resource type.</p><p>Enumeration values:</p><ul><li>ModelAPI: model API</li></ul>
         * @type {string || null}
         */
        this.ResourceType = null;

        /**
         * <p>Resource ID.</p>
         * @type {string || null}
         */
        this.ResourceId = null;

        /**
         * <p>Whether to enable the feature.</p>
         * @type {boolean || null}
         */
        this.Enable = null;

        /**
         * <p>Precise cache configuration.</p>
         * @type {AIGWExactCacheConfig || null}
         */
        this.ExactCache = null;

        /**
         * <p>Semantic cache configuration.</p>
         * @type {AIGWSemanticCacheConfig || null}
         */
        this.SemanticCache = null;

        /**
         * <p>Whether to enable cache isolation.</p>
         * @type {boolean || null}
         */
        this.EnableCacheIsolation = null;

        /**
         * <p>Cache isolation dimension.</p><p>Enumeration values:</p><ul><li>Consumer: Isolate by consumer</li><li>ConsumerGroup: Isolate by consumer group</li></ul>
         * @type {string || null}
         */
        this.CacheIsolationDimension = null;

        /**
         * <p>Cache only successful requests.</p>
         * @type {boolean || null}
         */
        this.CacheOnlySuccess = null;

        /**
         * <p>Cache request header.</p>
         * @type {boolean || null}
         */
        this.CacheHeaderIndicator = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.ResourceType = 'ResourceType' in params ? params.ResourceType : null;
        this.ResourceId = 'ResourceId' in params ? params.ResourceId : null;
        this.Enable = 'Enable' in params ? params.Enable : null;

        if (params.ExactCache) {
            let obj = new AIGWExactCacheConfig();
            obj.deserialize(params.ExactCache)
            this.ExactCache = obj;
        }

        if (params.SemanticCache) {
            let obj = new AIGWSemanticCacheConfig();
            obj.deserialize(params.SemanticCache)
            this.SemanticCache = obj;
        }
        this.EnableCacheIsolation = 'EnableCacheIsolation' in params ? params.EnableCacheIsolation : null;
        this.CacheIsolationDimension = 'CacheIsolationDimension' in params ? params.CacheIsolationDimension : null;
        this.CacheOnlySuccess = 'CacheOnlySuccess' in params ? params.CacheOnlySuccess : null;
        this.CacheHeaderIndicator = 'CacheHeaderIndicator' in params ? params.CacheHeaderIndicator : null;

    }
}

/**
 * DescribeAIGWMAGList request structure.
 * @class
 */
class DescribeAIGWMAGListRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Gateway instance id.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>Number of entries per page.</p>
         * @type {number || null}
         */
        this.Limit = null;

        /**
         * <p>Start position.</p>
         * @type {number || null}
         */
        this.Offset = null;

        /**
         * <p>Filtering criteria: Supports Name (MAG name) / ModelName (model name, such as gpt-4o) / Provider.</p>
         * @type {Array.<Filter> || null}
         */
        this.Filters = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.Limit = 'Limit' in params ? params.Limit : null;
        this.Offset = 'Offset' in params ? params.Offset : null;

        if (params.Filters) {
            this.Filters = new Array();
            for (let z in params.Filters) {
                let obj = new Filter();
                obj.deserialize(params.Filters[z]);
                this.Filters.push(obj);
            }
        }

    }
}

/**
 * AI gateway token length routing configuration
 * @class
 */
class AIGWTokenLengthRoute extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Default tokenizer encoder.</p><p>Enumeration values:</p><ul><li>o200k_base: OpenApi o200k_base</li><li>cl100k_base: OpenApi cl100k_base</li><li>p50k_base: OpenApi p50k_base</li><li>r50k_base: OpenApi r50k_base</li></ul>
         * @type {string || null}
         */
        this.DefaultEncodingName = null;

        /**
         * <p>Default secondary route to be executed when token counting fails, rules are empty, or no rules are matched (currently only one specified model route can be selected).</p>
         * @type {AIGWLLMModelServiceSubRoute || null}
         */
        this.DefaultTarget = null;

        /**
         * <p>Rule.</p>
         * @type {Array.<AIGWTokenLengthRouteRule> || null}
         */
        this.Rules = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.DefaultEncodingName = 'DefaultEncodingName' in params ? params.DefaultEncodingName : null;

        if (params.DefaultTarget) {
            let obj = new AIGWLLMModelServiceSubRoute();
            obj.deserialize(params.DefaultTarget)
            this.DefaultTarget = obj;
        }

        if (params.Rules) {
            this.Rules = new Array();
            for (let z in params.Rules) {
                let obj = new AIGWTokenLengthRouteRule();
                obj.deserialize(params.Rules[z]);
                this.Rules.push(obj);
            }
        }

    }
}

/**
 * CreateAIGWLLMAutoRouteRecommendation response structure.
 * @class
 */
class CreateAIGWLLMAutoRouteRecommendationResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Creation result. The ID is the recommendation task ID.</p>
         * @type {CNAPIGwCreateCommonResult || null}
         */
        this.Result = null;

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

        if (params.Result) {
            let obj = new CNAPIGwCreateCommonResult();
            obj.deserialize(params.Result)
            this.Result = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * DescribeCloudNativeAPIGatewayMCPToolVersionList request structure.
 * @class
 */
class DescribeCloudNativeAPIGatewayMCPToolVersionListRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Gateway instance id.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>MCPserverId</p>
         * @type {string || null}
         */
        this.ServerId = null;

        /**
         * <p>Tool id.</p>
         * @type {string || null}
         */
        this.ToolId = null;

        /**
         * <p>Pagination query limit.</p>
         * @type {number || null}
         */
        this.Limit = null;

        /**
         * <p>Pagination query offset.</p>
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
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.ServerId = 'ServerId' in params ? params.ServerId : null;
        this.ToolId = 'ToolId' in params ? params.ToolId : null;
        this.Limit = 'Limit' in params ? params.Limit : null;
        this.Offset = 'Offset' in params ? params.Offset : null;

    }
}

/**
 * AI service source.
 * @class
 */
class CNAPIGwAIServiceSource extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Service source.</p>
         * @type {string || null}
         */
        this.SourceName = null;

        /**
         * <p>Service ID.</p>
         * @type {string || null}
         */
        this.SourceId = null;

        /**
         * <p>Source type.</p>
         * @type {string || null}
         */
        this.SourceType = null;

        /**
         * <p>Source product.</p>
         * @type {string || null}
         */
        this.SourceProduct = null;

        /**
         * <p>Source configuration information.</p>
         * @type {CNAPIGwAIServiceSourceInfo || null}
         */
        this.SourceInfo = null;

        /**
         * <p>Description.</p>
         * @type {string || null}
         */
        this.Description = null;

        /**
         * <p>Creation time.</p>
         * @type {string || null}
         */
        this.CreateTime = null;

        /**
         * <p>Update time.</p>
         * @type {string || null}
         */
        this.UpdateTime = null;

        /**
         * <p>Connection detection version.</p>
         * @type {string || null}
         */
        this.ProbeVersion = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.SourceName = 'SourceName' in params ? params.SourceName : null;
        this.SourceId = 'SourceId' in params ? params.SourceId : null;
        this.SourceType = 'SourceType' in params ? params.SourceType : null;
        this.SourceProduct = 'SourceProduct' in params ? params.SourceProduct : null;

        if (params.SourceInfo) {
            let obj = new CNAPIGwAIServiceSourceInfo();
            obj.deserialize(params.SourceInfo)
            this.SourceInfo = obj;
        }
        this.Description = 'Description' in params ? params.Description : null;
        this.CreateTime = 'CreateTime' in params ? params.CreateTime : null;
        this.UpdateTime = 'UpdateTime' in params ? params.UpdateTime : null;
        this.ProbeVersion = 'ProbeVersion' in params ? params.ProbeVersion : null;

    }
}

/**
 * DescribeCloudNativeAPIGatewayAIQuota response structure.
 * @class
 */
class DescribeCloudNativeAPIGatewayAIQuotaResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Quota details.</p>
         * @type {AIGWQuotaDetail || null}
         */
        this.Result = null;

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

        if (params.Result) {
            let obj = new AIGWQuotaDetail();
            obj.deserialize(params.Result)
            this.Result = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * RollbackCloudNativeAPIGatewayMCPToolVersion request structure.
 * @class
 */
class RollbackCloudNativeAPIGatewayMCPToolVersionRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Gateway instance id.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>MCPserverId</p>
         * @type {string || null}
         */
        this.ServerId = null;

        /**
         * <p>Tool id.</p>
         * @type {string || null}
         */
        this.ToolId = null;

        /**
         * <p>mcp tool version.</p>
         * @type {string || null}
         */
        this.ToolVersion = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.ServerId = 'ServerId' in params ? params.ServerId : null;
        this.ToolId = 'ToolId' in params ? params.ToolId : null;
        this.ToolVersion = 'ToolVersion' in params ? params.ToolVersion : null;

    }
}

/**
 * CreateAIGWCustomGuardrailPolicy request structure.
 * @class
 */
class CreateAIGWCustomGuardrailPolicyRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Gateway instance ID.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>Policy name, unique within the same gateway, 1 to 64 characters in length.</p>
         * @type {string || null}
         */
        this.Name = null;

        /**
         * <p>Review service configuration.</p>
         * @type {CustomGuardrailServiceConfigInput || null}
         */
        this.ServiceConfig = null;

        /**
         * <p>Review response determination configuration.</p>
         * @type {CustomGuardrailDecisionConfigInput || null}
         */
        this.DecisionConfig = null;

        /**
         * <p>Resource binding scope: global or resource. When modifying, pass the new complete scope instead of appending incrementally.</p>
         * @type {CustomGuardrailScopeInput || null}
         */
        this.Scope = null;

        /**
         * <p>Required. The authentication type must be explicitly selected. For no authentication, enter {"AuthType":"none"}.</p>
         * @type {CustomGuardrailAuthConfigInput || null}
         */
        this.AuthConfig = null;

        /**
         * <p>Required. Direction, HandleAction, TimeoutMs, and FailureMode must all be explicitly specified.</p>
         * @type {CustomGuardrailBehaviorConfigInput || null}
         */
        this.BehaviorConfig = null;

        /**
         * <p>Policy description, up to 200 characters.</p>
         * @type {string || null}
         */
        this.Description = null;

        /**
         * <p>Whether to enable the policy. Default value: true.</p>
         * @type {boolean || null}
         */
        this.Enabled = null;

        /**
         * <p>Filtering and sampling configuration.</p>
         * @type {CustomGuardrailFilterConfigInput || null}
         */
        this.FilterConfig = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.Name = 'Name' in params ? params.Name : null;

        if (params.ServiceConfig) {
            let obj = new CustomGuardrailServiceConfigInput();
            obj.deserialize(params.ServiceConfig)
            this.ServiceConfig = obj;
        }

        if (params.DecisionConfig) {
            let obj = new CustomGuardrailDecisionConfigInput();
            obj.deserialize(params.DecisionConfig)
            this.DecisionConfig = obj;
        }

        if (params.Scope) {
            let obj = new CustomGuardrailScopeInput();
            obj.deserialize(params.Scope)
            this.Scope = obj;
        }

        if (params.AuthConfig) {
            let obj = new CustomGuardrailAuthConfigInput();
            obj.deserialize(params.AuthConfig)
            this.AuthConfig = obj;
        }

        if (params.BehaviorConfig) {
            let obj = new CustomGuardrailBehaviorConfigInput();
            obj.deserialize(params.BehaviorConfig)
            this.BehaviorConfig = obj;
        }
        this.Description = 'Description' in params ? params.Description : null;
        this.Enabled = 'Enabled' in params ? params.Enabled : null;

        if (params.FilterConfig) {
            let obj = new CustomGuardrailFilterConfigInput();
            obj.deserialize(params.FilterConfig)
            this.FilterConfig = obj;
        }

    }
}

/**
 * DeleteCloudNativeAPIGatewaySecretKey response structure.
 * @class
 */
class DeleteCloudNativeAPIGatewaySecretKeyResponse extends  AbstractModel {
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
 * Response result of the unit price for creating an AI gateway model service.
 * @class
 */
class AIGWLLMModelPriceCreationResult extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Whether the model unit price configuration is created successfully.</p><p>Enumeration values:</p><ul><li>true: Created successfully</li><li>false: Failed to create</li></ul>
         * @type {boolean || null}
         */
        this.Success = null;

        /**
         * <p>Model unit price Id.</p>
         * @type {string || null}
         */
        this.ModelPriceId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Success = 'Success' in params ? params.Success : null;
        this.ModelPriceId = 'ModelPriceId' in params ? params.ModelPriceId : null;

    }
}

/**
 * DescribeCloudNativeAPIGatewayMCPTool request structure.
 * @class
 */
class DescribeCloudNativeAPIGatewayMCPToolRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Gateway instance id.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>MCP Server id</p>
         * @type {string || null}
         */
        this.ServerId = null;

        /**
         * <p>Tool id.</p>
         * @type {string || null}
         */
        this.ToolId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.ServerId = 'ServerId' in params ? params.ServerId : null;
        this.ToolId = 'ToolId' in params ? params.ToolId : null;

    }
}

/**
 * AI gateway quota details.
 * @class
 */
class AIGWQuotaDetail extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>id</p>
         * @type {string || null}
         */
        this.Id = null;

        /**
         * <p>Resource type.</p><p>Enumeration values:</p><ul><li>Consumer: Consumer</li></ul>
         * @type {string || null}
         */
        this.ResourceType = null;

        /**
         * <p>Resource ID.</p>
         * @type {string || null}
         */
        this.ResourceId = null;

        /**
         * <p>Resource name.</p>
         * @type {string || null}
         */
        this.ResourceName = null;

        /**
         * <p>Quota type.</p><p>Enumeration values:</p><ul><li>RequestCount: number of requests</li><li>TotalToken: total number of tokens</li><li>Cost: cost</li></ul>
         * @type {string || null}
         */
        this.QuotaType = null;

        /**
         * <p>Quota unit.</p><p>Enumeration values:</p><ul><li>Day: day</li><li>Week: week</li><li>Month: month</li></ul>
         * @type {string || null}
         */
        this.PeriodUnit = null;

        /**
         * <p>Quota.</p><p>If the quota type is cost, the unit is cent. For example, 1000 indicates 10.00 CNY.</p>
         * @type {number || null}
         */
        this.QuotaLimit = null;

        /**
         * <p>Enable.</p>
         * @type {boolean || null}
         */
        this.Enabled = null;

        /**
         * <p>Usage.</p>
         * @type {number || null}
         */
        this.Used = null;

        /**
         * <p>Utilization.</p>
         * @type {number || null}
         */
        this.UsageRate = null;

        /**
         * <p>Alert level.</p><p>Enumeration values:</p><ul><li>Normal: Normal</li><li>Warning: Warning</li><li>NearLimit: Near limit</li><li>Exceeded: Limit exceeded</li></ul>
         * @type {string || null}
         */
        this.AlarmLevel = null;

        /**
         * <p>Quota rule source.</p><p>Enumeration values:</p><ul><li>Manual: Manually configured</li><li>Default: Default quota</li></ul>
         * @type {string || null}
         */
        this.Source = null;

        /**
         * <p>Quota exceeded behavior.</p><p>Enumeration values:</p><ul><li>Reject: rejects requests</li><li>AllowOverage: allows requests to exceed the quota</li></ul>
         * @type {string || null}
         */
        this.ExceedAction = null;

        /**
         * <p>Creation time.</p><p>Format: YYYY-MM-DD hh:mm:ss.</p>
         * @type {string || null}
         */
        this.CreateTime = null;

        /**
         * <p>Update time.</p><p>Parameter format: YYYY-MM-DD hh:mm:ss</p>
         * @type {string || null}
         */
        this.ModifyTime = null;

        /**
         * <p>Whether cache is counted into the quota.</p><p>Enumeration values:</p><ul><li>Full: Fully counted</li><li>Exclude: Cache hits at the gateway are not counted</li></ul>
         * @type {string || null}
         */
        this.CacheHitStat = null;

        /**
         * <p>Whether the quota is exceeded.</p>
         * @type {boolean || null}
         */
        this.SetExceedPercentage = null;

        /**
         * <p>Overage ratio.</p>
         * @type {number || null}
         */
        this.ExceedPercentage = null;

        /**
         * <p>Precise usage. For Cost, the unit is yuan, with a precision of 1e-7 yuan. For TotalToken, the unit is token. For RequestCount, the unit is count. This field is omitted if the legacy plugin does not provide a precise value, and the caller can fall back to Used. This value is already converted to the business unit, so do not divide it by ValueScale.</p>
         * @type {number || null}
         */
        this.UsedExact = null;

        /**
         * <p>Full hierarchical path of the Consumer group. This parameter is returned only when ResourceType is ConsumerGroup. If the path is unknown, an empty string is returned. This parameter is omitted for consumers.</p>
         * @type {string || null}
         */
        this.ConsumerGroupPath = null;

        /**
         * <p>Whether the Consumer group is valid. This parameter is returned only when ResourceType is ConsumerGroup. If the group does not exist or is not active, the value is false. This parameter is different from the quota rule Enabled field. An omitted field and a false value have different meanings.</p>
         * @type {boolean || null}
         */
        this.ConsumerGroupActive = null;

        /**
         * <p>Quota information of a specified sub-resource of a resource object in a quota rule, for example, the quota information of a specified model service under the model service resource object.</p>
         * @type {Array.<AIGWQuotaSubItem> || null}
         */
        this.SubResources = null;

        /**
         * <p>Monthly carryover switch. Default value: false. It can be set to true only when PeriodUnit is Month, ResourceType is Consumer, SubResourceType is ModelService, and Scope is All.</p>
         * @type {boolean || null}
         */
        this.QuotaCarryOverEnabled = null;

        /**
         * <p>Maximum carryover quota at the end of the month. This field is required when QuotaCarryOverEnabled=true, and the value must be &gt;0 and ≤ QuotaLimit. This field is ignored when QuotaCarryOverEnabled=false.</p>
         * @type {number || null}
         */
        this.QuotaCarryOverLimit = null;

        /**
         * <p>Quota carried over to the current period. The value is 0 if carryover is not enabled, no quota is carried over in the current period, or the dimension does not support carryover.</p>
         * @type {number || null}
         */
        this.QuotaCarryInAmount = null;

        /**
         * <p>Effective quota for the current period, = QuotaLimit + QuotaCarryInAmount (in the AllowOverage scenario, the overage percentage is also applied). When carryover is not enabled, EffectiveLimit degrades to the effective hard limit under the current logic and is not affected.</p>
         * @type {number || null}
         */
        this.EffectiveLimit = null;

        /**
         * <p>Quota scope of a resource object at the Consumer granularity. Valid values: all model services (All) or specified model services (Specified).</p><p>Enumeration values:</p><ul><li>All: all</li><li>Specified: specified</li></ul><p>Default value: All</p><p>In user quotas, Scope indicates the model scope, and UserScope indicates the user scope.</p>
         * @type {string || null}
         */
        this.Scope = null;

        /**
         * <p>Resource type of the quota at the Consumer granularity, such as "model service".</p><p>Enumeration values:</p><ul><li>ModelService: model service</li></ul><p>Default value: ModelService</p>
         * @type {string || null}
         */
        this.SubResourceType = null;

        /**
         * <p>If the Consumer granularity quota supports specified sub-resource quotas, this item is the number of sub-resource quotas.</p>
         * @type {number || null}
         */
        this.SubResourceCount = null;

        /**
         * <p>Usage status of the user quota. Available indicates that the usage of the specified user can be read. Unavailable indicates that the usage cannot be read temporarily. NotApplicable indicates that a per-user template does not have a single usage value. Returned only for user quotas.</p>
         * @type {string || null}
         */
        this.UsageStatus = null;

        /**
         * <p>User scope. Each indicates that each user is metered independently. Specified indicates a specified user. Returned only for user quotas.</p>
         * @type {string || null}
         */
        this.UserScope = null;

        /**
         * <p>Normalized user ID, which is case-sensitive. Returned only for quotas of specified users.</p>
         * @type {string || null}
         */
        this.UserId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Id = 'Id' in params ? params.Id : null;
        this.ResourceType = 'ResourceType' in params ? params.ResourceType : null;
        this.ResourceId = 'ResourceId' in params ? params.ResourceId : null;
        this.ResourceName = 'ResourceName' in params ? params.ResourceName : null;
        this.QuotaType = 'QuotaType' in params ? params.QuotaType : null;
        this.PeriodUnit = 'PeriodUnit' in params ? params.PeriodUnit : null;
        this.QuotaLimit = 'QuotaLimit' in params ? params.QuotaLimit : null;
        this.Enabled = 'Enabled' in params ? params.Enabled : null;
        this.Used = 'Used' in params ? params.Used : null;
        this.UsageRate = 'UsageRate' in params ? params.UsageRate : null;
        this.AlarmLevel = 'AlarmLevel' in params ? params.AlarmLevel : null;
        this.Source = 'Source' in params ? params.Source : null;
        this.ExceedAction = 'ExceedAction' in params ? params.ExceedAction : null;
        this.CreateTime = 'CreateTime' in params ? params.CreateTime : null;
        this.ModifyTime = 'ModifyTime' in params ? params.ModifyTime : null;
        this.CacheHitStat = 'CacheHitStat' in params ? params.CacheHitStat : null;
        this.SetExceedPercentage = 'SetExceedPercentage' in params ? params.SetExceedPercentage : null;
        this.ExceedPercentage = 'ExceedPercentage' in params ? params.ExceedPercentage : null;
        this.UsedExact = 'UsedExact' in params ? params.UsedExact : null;
        this.ConsumerGroupPath = 'ConsumerGroupPath' in params ? params.ConsumerGroupPath : null;
        this.ConsumerGroupActive = 'ConsumerGroupActive' in params ? params.ConsumerGroupActive : null;

        if (params.SubResources) {
            this.SubResources = new Array();
            for (let z in params.SubResources) {
                let obj = new AIGWQuotaSubItem();
                obj.deserialize(params.SubResources[z]);
                this.SubResources.push(obj);
            }
        }
        this.QuotaCarryOverEnabled = 'QuotaCarryOverEnabled' in params ? params.QuotaCarryOverEnabled : null;
        this.QuotaCarryOverLimit = 'QuotaCarryOverLimit' in params ? params.QuotaCarryOverLimit : null;
        this.QuotaCarryInAmount = 'QuotaCarryInAmount' in params ? params.QuotaCarryInAmount : null;
        this.EffectiveLimit = 'EffectiveLimit' in params ? params.EffectiveLimit : null;
        this.Scope = 'Scope' in params ? params.Scope : null;
        this.SubResourceType = 'SubResourceType' in params ? params.SubResourceType : null;
        this.SubResourceCount = 'SubResourceCount' in params ? params.SubResourceCount : null;
        this.UsageStatus = 'UsageStatus' in params ? params.UsageStatus : null;
        this.UserScope = 'UserScope' in params ? params.UserScope : null;
        this.UserId = 'UserId' in params ? params.UserId : null;

    }
}

/**
 * Cache-aware routing
 * @class
 */
class AIGWCacheAwareRouteConfig extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>List of model services for prefix cache-aware routing.</p>
         * @type {Array.<AIGWCacheAwareRouteCandidate> || null}
         */
        this.Candidates = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }

        if (params.Candidates) {
            this.Candidates = new Array();
            for (let z in params.Candidates) {
                let obj = new AIGWCacheAwareRouteCandidate();
                obj.deserialize(params.Candidates[z]);
                this.Candidates.push(obj);
            }
        }

    }
}

/**
 * Response to modifying the service source.
 * @class
 */
class AIGWModifyAIServiceSourceResult extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Database detection information.</p>
         * @type {AIGWAISourceProbeInfo || null}
         */
        this.Probe = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }

        if (params.Probe) {
            let obj = new AIGWAISourceProbeInfo();
            obj.deserialize(params.Probe)
            this.Probe = obj;
        }

    }
}

/**
 * AI gateway consumer group quota configuration reference. This is only a recommendation and does not prevent saving.
 * @class
 */
class AIGWConsumerGroupAIQuotaAllocationResult extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Total of the effective organization quotas of subordinate branches and the enabled quota configurations of all direct members of the current group. Neither custom nor synchronized organizations are filtered by IsPrimary. The total is accumulated based on the first-level effective budget boundary of each branch. If an intermediate node has no effective quota, the expansion continues downward. The same resource rule is counted only once. This does not include the rules of the current group itself and is not the actual usage.</p>
         * @type {number || null}
         */
        this.AllocatedQuota = null;

        /**
         * <p>Recommended total configurable quota. For both custom and synchronized organizations, the nearest effective quota ancestor of the same type and period is searched along all parent paths. After deducting the effective allocations of other branches and direct members of each ancestor, the minimum recommended value among all paths is used. The original occupancy of the current subtree is excluded, and shared resources that can still be reached from other branches continue to be counted and deduplicated. This field is omitted when no effective ancestor quota exists on any parent path, indicating that there is no upper-level quota constraint. 0 indicates that the recommended space is exhausted. This is not the additional amount that can be allocated and is not used for save validation.</p>
         * @type {number || null}
         */
        this.SuggestedQuotaLimit = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.AllocatedQuota = 'AllocatedQuota' in params ? params.AllocatedQuota : null;
        this.SuggestedQuotaLimit = 'SuggestedQuotaLimit' in params ? params.SuggestedQuotaLimit : null;

    }
}

/**
 * ModifyCloudNativeAPIGatewayMCPServerStatus request structure.
 * @class
 */
class ModifyCloudNativeAPIGatewayMCPServerStatusRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Instance ID.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>mcp server id</p>
         * @type {string || null}
         */
        this.ServerId = null;

        /**
         * <p>mcp server status.</p><p>Enumeration values:</p><ul><li>Online: Online</li><li>Offline: Offline</li></ul>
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
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.ServerId = 'ServerId' in params ? params.ServerId : null;
        this.Status = 'Status' in params ? params.Status : null;

    }
}

/**
 * AI gateway intent secondary routing configuration
 * @class
 */
class AIGWIntentRouteTarget extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Policy for secondary routing.</p>
         * @type {Array.<string> || null}
         */
        this.SelectedTypes = null;

        /**
         * <p>Weighted routing configuration.</p>
         * @type {Array.<CloudNativeAPIGatewayLLMModelServiceRouteWeightedStrategy> || null}
         */
        this.WeightedConfig = null;

        /**
         * <p>Delayed routing configuration.</p>
         * @type {AIGWLatencyPriorityConfig || null}
         */
        this.LatencyPriorityConfig = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.SelectedTypes = 'SelectedTypes' in params ? params.SelectedTypes : null;

        if (params.WeightedConfig) {
            this.WeightedConfig = new Array();
            for (let z in params.WeightedConfig) {
                let obj = new CloudNativeAPIGatewayLLMModelServiceRouteWeightedStrategy();
                obj.deserialize(params.WeightedConfig[z]);
                this.WeightedConfig.push(obj);
            }
        }

        if (params.LatencyPriorityConfig) {
            let obj = new AIGWLatencyPriorityConfig();
            obj.deserialize(params.LatencyPriorityConfig)
            this.LatencyPriorityConfig = obj;
        }

    }
}

/**
 * AI gateway Upstream TLS configuration
 * @class
 */
class AIGWUpstreamTLSConfig extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Indicates whether to verify the upstream server certificate.</p><p>Default value: false</p>
         * @type {boolean || null}
         */
        this.TLSVerify = null;

        /**
         * <p>Client certificate ID (for mTLS).</p>
         * @type {string || null}
         */
        this.ClientCertId = null;

        /**
         * <p>List of trusted CA certificate IDs.</p>
         * @type {Array.<string> || null}
         */
        this.UpstreamCACertIds = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.TLSVerify = 'TLSVerify' in params ? params.TLSVerify : null;
        this.ClientCertId = 'ClientCertId' in params ? params.ClientCertId : null;
        this.UpstreamCACertIds = 'UpstreamCACertIds' in params ? params.UpstreamCACertIds : null;

    }
}

/**
 * Custom guardrail filtering and sampling partial update configuration. Only explicitly passed fields are updated; omitted fields retain their original values. Default values in the text refer to creation-time defaults, not reset values during modification.
 * @class
 */
class CustomGuardrailFilterConfigPatch extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Streaming filter for the request direction: all (default at creation), streaming, or non_streaming. It is identified based on the streaming intent/protocol of the request. When it cannot be reliably determined, the request conservatively remains eligible for review. This field should not be relied upon for strong isolation.</p><p>If this field is omitted during modification, the original value is retained.</p>
         * @type {string || null}
         */
        this.RequestStreamMode = null;

        /**
         * <p>Streaming filter for the response direction: all (default at creation), streaming, or non_streaming. Enabling output review and selecting streaming can be used for SSE response review. This field does not set the window size or chunking step.</p><p>If this field is omitted during modification, the original value is retained.</p>
         * @type {string || null}
         */
        this.ResponseStreamMode = null;

        /**
         * <p>Keywords that trigger request review. A maximum of 64 items is allowed. Each item must be non-empty and can contain up to 128 characters. Default []. When empty, no keyword filtering is applied. When non-empty, review is triggered only when the conditions of KeywordMatchMode are met. This is not a local blocklist of prohibited words.</p><p>If this field is omitted during modification, the original value is retained.</p>
         * @type {Array.<string> || null}
         */
        this.RequestKeywords = null;

        /**
         * <p>Keywords that trigger response review. A maximum of 64 items is allowed. Each item must be non-empty and can contain up to 128 characters. Default []. When empty, no keyword filtering is applied. Streaming review performs filtering by incremental review units, and does not mean waiting for the complete response before making a unified judgment.</p><p>If this field is omitted during modification, the original value is retained.</p>
         * @type {Array.<string> || null}
         */
        this.ResponseKeywords = null;

        /**
         * <p>Keyword match mode: any means any keyword is matched (default at creation); all means all keywords are matched. Matching is performed by literal substring, not regular expressions.</p><p>If this field is omitted during modification, the original value is retained.</p>
         * @type {string || null}
         */
        this.KeywordMatchMode = null;

        /**
         * <p>Whether keyword matching is case-sensitive. Default value at creation: false.</p><p>If this field is omitted during modification, the original value is retained.</p>
         * @type {boolean || null}
         */
        this.KeywordCaseSensitive = null;

        /**
         * <p>Whether to enable review sampling. Default value at creation: false (no skipping based on the sampling rate). Sampling is applied together with direction, streaming, and keyword filtering. Enabling low-rate sampling means that content not selected by sampling will not be sent for review.</p><p>If this field is omitted during modification, the original value is retained.</p>
         * @type {boolean || null}
         */
        this.SamplingEnabled = null;

        /**
         * <p>Sampling ratio for request review. Value range: 0–1. Default value at creation: 1. Used when SamplingEnabled=true. 0 means no sampling, 1 means full sampling, and 0.1 means 10%. Do not enter the integer 10.</p><p>If this field is omitted during modification, the original value is retained.</p>
         * @type {number || null}
         */
        this.RequestSamplingRate = null;

        /**
         * <p>Sampling ratio for response review. Value range: 0–1. Default value at creation: 1. Used when SamplingEnabled=true. The same sampling decision is maintained for the entire response stream of a request, rather than sampling each SSE network chunk independently.</p><p>If this field is omitted during modification, the original value is retained.</p>
         * @type {number || null}
         */
        this.ResponseSamplingRate = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.RequestStreamMode = 'RequestStreamMode' in params ? params.RequestStreamMode : null;
        this.ResponseStreamMode = 'ResponseStreamMode' in params ? params.ResponseStreamMode : null;
        this.RequestKeywords = 'RequestKeywords' in params ? params.RequestKeywords : null;
        this.ResponseKeywords = 'ResponseKeywords' in params ? params.ResponseKeywords : null;
        this.KeywordMatchMode = 'KeywordMatchMode' in params ? params.KeywordMatchMode : null;
        this.KeywordCaseSensitive = 'KeywordCaseSensitive' in params ? params.KeywordCaseSensitive : null;
        this.SamplingEnabled = 'SamplingEnabled' in params ? params.SamplingEnabled : null;
        this.RequestSamplingRate = 'RequestSamplingRate' in params ? params.RequestSamplingRate : null;
        this.ResponseSamplingRate = 'ResponseSamplingRate' in params ? params.ResponseSamplingRate : null;

    }
}

/**
 * Custom guardrail moderation record.
 * @class
 */
class CustomGuardrailHit extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Business gateway request ID. This is not the RequestId of the current TencentCloud API response. Multiple moderation records may be generated for the same streaming business request.</p>
         * @type {string || null}
         */
        this.RequestId = null;

        /**
         * <p>Unix timestamp of the moderation record in milliseconds. Note that the StartTime/EndTime query parameters are in seconds.</p>
         * @type {number || null}
         */
        this.Timestamp = null;

        /**
         * <p>Gateway instance ID.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>Policy ID.</p>
         * @type {string || null}
         */
        this.PolicyId = null;

        /**
         * <p>Policy name.</p>
         * @type {string || null}
         */
        this.PolicyName = null;

        /**
         * <p>Business resource type.</p>
         * @type {string || null}
         */
        this.ResourceType = null;

        /**
         * <p>Business resource ID.</p>
         * @type {string || null}
         */
        this.ResourceId = null;

        /**
         * <p>Kong Route ID</p>
         * @type {string || null}
         */
        this.RouteId = null;

        /**
         * <p>Business protocol.</p>
         * @type {string || null}
         */
        this.Protocol = null;

        /**
         * <p>Moderation direction: request or response.</p>
         * @type {string || null}
         */
        this.Direction = null;

        /**
         * <p>Indicates whether it is streaming review.</p>
         * @type {boolean || null}
         */
        this.Streaming = null;

        /**
         * <p>Indicates whether this moderation unit is marked as the final unit. It is not the basis for determining whether a match occurs or whether the connection ends normally.</p>
         * @type {boolean || null}
         */
        this.Final = null;

        /**
         * <p>Normalized moderation decision, which can be allow, block, replace, or error. It is not an arbitrary value of the original custom field. In observe mode, hit decisions can still be recorded.</p>
         * @type {string || null}
         */
        this.Decision = null;

        /**
         * <p>Policy configuration action.</p>
         * @type {string || null}
         */
        this.ConfiguredAction = null;

        /**
         * <p>Policy processing result of this moderation record, such as allow, block, replace, or error. It must be analyzed together with Decision, ConfiguredAction, and ErrorCode. The record does not mean that the client has successfully received all responses.</p>
         * @type {string || null}
         */
        this.EffectiveAction = null;

        /**
         * <p>Whether the content is rewritten.</p>
         * @type {boolean || null}
         */
        this.Rewritten = null;

        /**
         * <p>Whether the request or response is blocked.</p>
         * @type {boolean || null}
         */
        this.Blocked = null;

        /**
         * <p>Indicates whether this moderation record is degraded due to fail-open. If true, the content cannot be considered as having passed moderation.</p>
         * @type {boolean || null}
         */
        this.Downgraded = null;

        /**
         * <p>HTTP status code of the review service.</p>
         * @type {number || null}
         */
        this.ProviderStatusCode = null;

        /**
         * <p>Duration of this review call, in milliseconds, which can include decimals. It is not the total model request duration or the client's time to first token.</p>
         * @type {number || null}
         */
        this.LatencyMs = null;

        /**
         * <p>Stable error code.</p>
         * @type {string || null}
         */
        this.ErrorCode = null;

        /**
         * <p>Review reason or error summary.</p>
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
        this.RequestId = 'RequestId' in params ? params.RequestId : null;
        this.Timestamp = 'Timestamp' in params ? params.Timestamp : null;
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.PolicyId = 'PolicyId' in params ? params.PolicyId : null;
        this.PolicyName = 'PolicyName' in params ? params.PolicyName : null;
        this.ResourceType = 'ResourceType' in params ? params.ResourceType : null;
        this.ResourceId = 'ResourceId' in params ? params.ResourceId : null;
        this.RouteId = 'RouteId' in params ? params.RouteId : null;
        this.Protocol = 'Protocol' in params ? params.Protocol : null;
        this.Direction = 'Direction' in params ? params.Direction : null;
        this.Streaming = 'Streaming' in params ? params.Streaming : null;
        this.Final = 'Final' in params ? params.Final : null;
        this.Decision = 'Decision' in params ? params.Decision : null;
        this.ConfiguredAction = 'ConfiguredAction' in params ? params.ConfiguredAction : null;
        this.EffectiveAction = 'EffectiveAction' in params ? params.EffectiveAction : null;
        this.Rewritten = 'Rewritten' in params ? params.Rewritten : null;
        this.Blocked = 'Blocked' in params ? params.Blocked : null;
        this.Downgraded = 'Downgraded' in params ? params.Downgraded : null;
        this.ProviderStatusCode = 'ProviderStatusCode' in params ? params.ProviderStatusCode : null;
        this.LatencyMs = 'LatencyMs' in params ? params.LatencyMs : null;
        this.ErrorCode = 'ErrorCode' in params ? params.ErrorCode : null;
        this.Reason = 'Reason' in params ? params.Reason : null;

    }
}

/**
 * Result of querying the custom guardrail policy details.
 * @class
 */
class DescribeAIGWCustomGuardrailPolicyResult extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Policy ID.</p>
         * @type {string || null}
         */
        this.PolicyId = null;

        /**
         * <p>Policy name.</p>
         * @type {string || null}
         */
        this.Name = null;

        /**
         * <p>Policy description.</p>
         * @type {string || null}
         */
        this.Description = null;

        /**
         * <p>Expected enablement status of the policy. To check whether it actually takes effect, check EffectiveEnabled and SyncStatus.</p>
         * @type {boolean || null}
         */
        this.Enabled = null;

        /**
         * <p>Current control plane calculated value. It is true when Enabled=true and SyncStatus=synced. It does not mean that a real service request has passed review, nor does it replace DP synchronization/link verification.</p>
         * @type {boolean || null}
         */
        this.EffectiveEnabled = null;

        /**
         * <p>Review service configuration.</p>
         * @type {CustomGuardrailServiceConfig || null}
         */
        this.ServiceConfig = null;

        /**
         * <p>Desensitized view for review engine authentication. Only the authentication type, Header name, and key existence status are returned. ApiKey is not returned.</p>
         * @type {CustomGuardrailAuthConfig || null}
         */
        this.AuthConfig = null;

        /**
         * <p>Review response determination configuration.</p>
         * @type {CustomGuardrailDecisionConfig || null}
         */
        this.DecisionConfig = null;

        /**
         * <p>Processing action configuration.</p>
         * @type {CustomGuardrailBehaviorConfig || null}
         */
        this.BehaviorConfig = null;

        /**
         * <p>Filtering and sampling configuration.</p>
         * @type {CustomGuardrailFilterConfig || null}
         */
        this.FilterConfig = null;

        /**
         * <p>Effective scope.</p>
         * @type {CustomGuardrailScope || null}
         */
        this.Scope = null;

        /**
         * <p>Binding and plugin projection information from the business resource to Kong Route. One business resource may correspond to multiple Routes.</p>
         * @type {Array.<CustomGuardrailPolicyBinding> || null}
         */
        this.Bindings = null;

        /**
         * <p>Synchronization status. pending: pending synchronization. synced: this configuration synchronization is completed. partial: some resources failed. failed: failed. This field needs to be used together with FailedResources/SyncError. synced does not mean that end-to-end service verification is completed for all data plane instances.</p>
         * @type {string || null}
         */
        this.SyncStatus = null;

        /**
         * <p>Summary of configuration synchronization errors. This field may be omitted if there are no errors.</p>
         * @type {string || null}
         */
        this.SyncError = null;

        /**
         * <p>Creation time.</p>
         * @type {string || null}
         */
        this.CreateTime = null;

        /**
         * <p>Last modification time.</p>
         * @type {string || null}
         */
        this.ModificationTime = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.PolicyId = 'PolicyId' in params ? params.PolicyId : null;
        this.Name = 'Name' in params ? params.Name : null;
        this.Description = 'Description' in params ? params.Description : null;
        this.Enabled = 'Enabled' in params ? params.Enabled : null;
        this.EffectiveEnabled = 'EffectiveEnabled' in params ? params.EffectiveEnabled : null;

        if (params.ServiceConfig) {
            let obj = new CustomGuardrailServiceConfig();
            obj.deserialize(params.ServiceConfig)
            this.ServiceConfig = obj;
        }

        if (params.AuthConfig) {
            let obj = new CustomGuardrailAuthConfig();
            obj.deserialize(params.AuthConfig)
            this.AuthConfig = obj;
        }

        if (params.DecisionConfig) {
            let obj = new CustomGuardrailDecisionConfig();
            obj.deserialize(params.DecisionConfig)
            this.DecisionConfig = obj;
        }

        if (params.BehaviorConfig) {
            let obj = new CustomGuardrailBehaviorConfig();
            obj.deserialize(params.BehaviorConfig)
            this.BehaviorConfig = obj;
        }

        if (params.FilterConfig) {
            let obj = new CustomGuardrailFilterConfig();
            obj.deserialize(params.FilterConfig)
            this.FilterConfig = obj;
        }

        if (params.Scope) {
            let obj = new CustomGuardrailScope();
            obj.deserialize(params.Scope)
            this.Scope = obj;
        }

        if (params.Bindings) {
            this.Bindings = new Array();
            for (let z in params.Bindings) {
                let obj = new CustomGuardrailPolicyBinding();
                obj.deserialize(params.Bindings[z]);
                this.Bindings.push(obj);
            }
        }
        this.SyncStatus = 'SyncStatus' in params ? params.SyncStatus : null;
        this.SyncError = 'SyncError' in params ? params.SyncError : null;
        this.CreateTime = 'CreateTime' in params ? params.CreateTime : null;
        this.ModificationTime = 'ModificationTime' in params ? params.ModificationTime : null;

    }
}

/**
 * Simple secret key information.
 * @class
 */
class AIGWSimpleSecretKey extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Secret key ID.</p>
         * @type {string || null}
         */
        this.SecretKeyId = null;

        /**
         * <p>Secret key name.</p>
         * @type {string || null}
         */
        this.Name = null;

        /**
         * <p>Enablement status.</p><p>Enumeration values:</p><ul><li>Enable: Enable</li><li>Disable: Disable</li></ul>
         * @type {string || null}
         */
        this.Status = null;

        /**
         * <p>Key type.</p><p>Enumeration values:</p><ul><li>ApiKey: ApiKey type</li></ul>
         * @type {string || null}
         */
        this.SecretType = null;

        /**
         * <p>Creation time.</p><p>Parameter format: 2026-09-03 14:11:05</p>
         * @type {string || null}
         */
        this.CreateTime = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.SecretKeyId = 'SecretKeyId' in params ? params.SecretKeyId : null;
        this.Name = 'Name' in params ? params.Name : null;
        this.Status = 'Status' in params ? params.Status : null;
        this.SecretType = 'SecretType' in params ? params.SecretType : null;
        this.CreateTime = 'CreateTime' in params ? params.CreateTime : null;

    }
}

/**
 * ModifyAIGWLLMModelAPIIPRestriction request structure.
 * @class
 */
class ModifyAIGWLLMModelAPIIPRestrictionRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Gateway instance id.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>ModelAPI ID.</p>
         * @type {string || null}
         */
        this.ModelAPIId = null;

        /**
         * <p>Whether to enable the IP allowlist and blocklist. If omitted, it is enabled by default. Pass false to disable it. When enabled, RestrictionType and AddressList must also be passed in.</p>
         * @type {boolean || null}
         */
        this.Enable = null;

        /**
         * <p>Restriction type.</p><p>Enumeration values:</p><ul><li>whiteList: allowlist</li><li>blackList: blocklist</li></ul>
         * @type {string || null}
         */
        this.RestrictionType = null;

        /**
         * <p>List of IPs or CIDRs. Each item must be a valid IP/CIDR (IPv4/IPv6 supported), with a length of [1,400].</p>
         * @type {Array.<string> || null}
         */
        this.AddressList = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.ModelAPIId = 'ModelAPIId' in params ? params.ModelAPIId : null;
        this.Enable = 'Enable' in params ? params.Enable : null;
        this.RestrictionType = 'RestrictionType' in params ? params.RestrictionType : null;
        this.AddressList = 'AddressList' in params ? params.AddressList : null;

    }
}

/**
 * AI gateway model official price structure.
 * @class
 */
class AIGWOfficialModelPriceItem extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Unit price type.</p><p>Enumeration values:</p><ul><li>Fixed: fixed price</li><li>Tiered: tiered price</li></ul>
         * @type {string || null}
         */
        this.PriceType = null;

        /**
         * <p>Unit price measurement unit.</p><p>Enumeration values:</p><ul><li>Per1KTokens: per 1K Tokens</li><li>Per1MTokens: per 1M Tokens</li></ul>
         * @type {string || null}
         */
        this.PriceUnit = null;

        /**
         * <p>Currency unit.</p><p>Valid values:</p><ul><li>CNY: Chinese Yuan</li></ul><p>Currently, only CNY is supported.</p>
         * @type {string || null}
         */
        this.Currency = null;

        /**
         * <p>Model input unit price.</p>
         * @type {string || null}
         */
        this.InputPrice = null;

        /**
         * <p>Cache hit model input unit price.</p>
         * @type {string || null}
         */
        this.CachedInputPrice = null;

        /**
         * <p>Model output unit price.</p>
         * @type {string || null}
         */
        this.OutputPrice = null;

        /**
         * <p>Tiered price configuration.</p>
         * @type {Array.<AIGWLLMModelPriceTier> || null}
         */
        this.Tiers = null;

        /**
         * <p>Time-based unit price configuration.</p>
         * @type {Array.<AIGWModelPriceTimePeriodItem> || null}
         */
        this.TimePeriods = null;

        /**
         * <p>Default price used when time-based billing does not hit any time period.</p>
         * @type {AIGWModelPriceDefaultPrice || null}
         */
        this.DefaultPrice = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.PriceType = 'PriceType' in params ? params.PriceType : null;
        this.PriceUnit = 'PriceUnit' in params ? params.PriceUnit : null;
        this.Currency = 'Currency' in params ? params.Currency : null;
        this.InputPrice = 'InputPrice' in params ? params.InputPrice : null;
        this.CachedInputPrice = 'CachedInputPrice' in params ? params.CachedInputPrice : null;
        this.OutputPrice = 'OutputPrice' in params ? params.OutputPrice : null;

        if (params.Tiers) {
            this.Tiers = new Array();
            for (let z in params.Tiers) {
                let obj = new AIGWLLMModelPriceTier();
                obj.deserialize(params.Tiers[z]);
                this.Tiers.push(obj);
            }
        }

        if (params.TimePeriods) {
            this.TimePeriods = new Array();
            for (let z in params.TimePeriods) {
                let obj = new AIGWModelPriceTimePeriodItem();
                obj.deserialize(params.TimePeriods[z]);
                this.TimePeriods.push(obj);
            }
        }

        if (params.DefaultPrice) {
            let obj = new AIGWModelPriceDefaultPrice();
            obj.deserialize(params.DefaultPrice)
            this.DefaultPrice = obj;
        }

    }
}

/**
 * DescribeCloudNativeAPIGatewayLLMModelPriceList response structure.
 * @class
 */
class DescribeCloudNativeAPIGatewayLLMModelPriceListResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Query result of the model unit price configuration list.</p>
         * @type {AIGWLLMModelPriceListResult || null}
         */
        this.Result = null;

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

        if (params.Result) {
            let obj = new AIGWLLMModelPriceListResult();
            obj.deserialize(params.Result)
            this.Result = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * DescribeAIGWCustomGuardrailCapabilities request structure.
 * @class
 */
class DescribeAIGWCustomGuardrailCapabilitiesRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Gateway instance ID.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;

    }
}

/**
 * Import result of MCP Tools.
 * @class
 */
class CNAPIGwMCPToolImportResult extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Reason for the import failure.</p>
         * @type {string || null}
         */
        this.FailedMessage = null;

        /**
         * <p>Request method.</p>
         * @type {string || null}
         */
        this.Method = null;

        /**
         * <p>MCP Tool name.</p>
         * @type {string || null}
         */
        this.Name = null;

        /**
         * <p>Request path of the MCP Tool.</p>
         * @type {string || null}
         */
        this.Path = null;

        /**
         * <p>Import result.</p><p>Enumeration values:</p><ul><li>Waiting: Pending import</li><li>Success: Imported successfully</li><li>Failed: Failed to import</li></ul>
         * @type {string || null}
         */
        this.Status = null;

        /**
         * <p>Full backend address of the Tool of the virtual MCP Server.</p>
         * @type {string || null}
         */
        this.UpstreamUrl = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.FailedMessage = 'FailedMessage' in params ? params.FailedMessage : null;
        this.Method = 'Method' in params ? params.Method : null;
        this.Name = 'Name' in params ? params.Name : null;
        this.Path = 'Path' in params ? params.Path : null;
        this.Status = 'Status' in params ? params.Status : null;
        this.UpstreamUrl = 'UpstreamUrl' in params ? params.UpstreamUrl : null;

    }
}

/**
 * DescribeAIGWCustomGuardrailHits request structure.
 * @class
 */
class DescribeAIGWCustomGuardrailHitsRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Gateway instance ID.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>Query start time, Unix timestamp in seconds.</p>
         * @type {number || null}
         */
        this.StartTime = null;

        /**
         * <p>Query end time, Unix timestamp in seconds.</p>
         * @type {number || null}
         */
        this.EndTime = null;

        /**
         * <p>Pagination offset. Minimum value: 0.</p>
         * @type {number || null}
         */
        this.Offset = null;

        /**
         * <p>Number of items per page. Value range: 1–100. Default value: 20.</p>
         * @type {number || null}
         */
        this.Limit = null;

        /**
         * <p>Filter conditions for audit records.</p>
         * @type {Array.<CustomGuardrailHitFilter> || null}
         */
        this.Filters = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.StartTime = 'StartTime' in params ? params.StartTime : null;
        this.EndTime = 'EndTime' in params ? params.EndTime : null;
        this.Offset = 'Offset' in params ? params.Offset : null;
        this.Limit = 'Limit' in params ? params.Limit : null;

        if (params.Filters) {
            this.Filters = new Array();
            for (let z in params.Filters) {
                let obj = new CustomGuardrailHitFilter();
                obj.deserialize(params.Filters[z]);
                this.Filters.push(obj);
            }
        }

    }
}

/**
 * DescribeCNGWServicesWithRoutes request structure.
 * @class
 */
class DescribeCNGWServicesWithRoutesRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Gateway ID.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>Number of items in the list.</p>
         * @type {number || null}
         */
        this.Limit = null;

        /**
         * <p>List offset.</p>
         * @type {number || null}
         */
        this.Offset = null;

        /**
         * <p>Filtering criteria. Multiple filtering criteria are combined with an AND relationship. Supported filters: name and upstreamType.</p>
         * @type {Array.<ListFilter> || null}
         */
        this.Filters = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.Limit = 'Limit' in params ? params.Limit : null;
        this.Offset = 'Offset' in params ? params.Offset : null;

        if (params.Filters) {
            this.Filters = new Array();
            for (let z in params.Filters) {
                let obj = new ListFilter();
                obj.deserialize(params.Filters[z]);
                this.Filters.push(obj);
            }
        }

    }
}

/**
 * DescribeCloudNativeAPIGatewayMCPRouteList request structure.
 * @class
 */
class DescribeCloudNativeAPIGatewayMCPRouteListRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Gateway ID.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>MCP Server ID</p>
         * @type {string || null}
         */
        this.ServerId = null;

        /**
         * <p>Pagination limit.</p>
         * @type {number || null}
         */
        this.Limit = null;

        /**
         * <p>Pagination offset.</p>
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
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.ServerId = 'ServerId' in params ? params.ServerId : null;
        this.Limit = 'Limit' in params ? params.Limit : null;
        this.Offset = 'Offset' in params ? params.Offset : null;

    }
}

/**
 * ModifyCloudNativeAPIGatewayMCPServer response structure.
 * @class
 */
class ModifyCloudNativeAPIGatewayMCPServerResponse extends  AbstractModel {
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
 * CheckCloudNativeAPIGatewayMCPRouteMatch request structure.
 * @class
 */
class CheckCloudNativeAPIGatewayMCPRouteMatchRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Gateway ID.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>MCP Server ID</p>
         * @type {string || null}
         */
        this.ServerId = null;

        /**
         * <p>Route ID used to exclude itself during modification.</p>
         * @type {string || null}
         */
        this.ExcludeRouteId = null;

        /**
         * <p>Header matching rule.</p>
         * @type {Array.<AIGWHeaderRule> || null}
         */
        this.HeaderMatch = null;

        /**
         * <p>http method</p>
         * @type {Array.<string> || null}
         */
        this.Methods = null;

        /**
         * <p>Path.</p>
         * @type {string || null}
         */
        this.Path = null;

        /**
         * <p>path matching method.</p><p>Enumeration values:</p><ul><li>Exact</li><li>Prefix</li><li>Regex</li></ul>
         * @type {string || null}
         */
        this.PathMatchType = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.ServerId = 'ServerId' in params ? params.ServerId : null;
        this.ExcludeRouteId = 'ExcludeRouteId' in params ? params.ExcludeRouteId : null;

        if (params.HeaderMatch) {
            this.HeaderMatch = new Array();
            for (let z in params.HeaderMatch) {
                let obj = new AIGWHeaderRule();
                obj.deserialize(params.HeaderMatch[z]);
                this.HeaderMatch.push(obj);
            }
        }
        this.Methods = 'Methods' in params ? params.Methods : null;
        this.Path = 'Path' in params ? params.Path : null;
        this.PathMatchType = 'PathMatchType' in params ? params.PathMatchType : null;

    }
}

/**
 * AI gateway entry routing by model name.
 * @class
 */
class AIGWModelNameRoute extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>List of model names and aliases. A model is enabled if the object exists.</p>
         * @type {Array.<string> || null}
         */
        this.ModelNames = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.ModelNames = 'ModelNames' in params ? params.ModelNames : null;

    }
}

/**
 * DeleteCloudNativeAPIGatewayConsumer request structure.
 * @class
 */
class DeleteCloudNativeAPIGatewayConsumerRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * Gateway instance ID
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * Consumer ID.
         * @type {string || null}
         */
        this.ConsumerId = null;

        /**
         * <p>Call business source. Valid values: Legacy and CustomOrganization. If omitted or an empty string, Legacy is used. Legacy retains the original behavior. CustomOrganization is used for custom organization structures. This field does not replace authentication, does not change resource ownership, and does not override RequestSource. The source is stored in the request content of the operation record.</p>
         * @type {string || null}
         */
        this.OperationSource = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.ConsumerId = 'ConsumerId' in params ? params.ConsumerId : null;
        this.OperationSource = 'OperationSource' in params ? params.OperationSource : null;

    }
}

/**
 * List of quotas associated with the AI gateway consumer group and alarm statistics for the complete relationship scope.
 * @class
 */
class AIGWConsumerGroupAIQuotaListResult extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Total number of rules after filtering and before pagination.</p>
         * @type {number || null}
         */
        this.TotalCount = null;

        /**
         * <p>Paginated quota details. An empty result is [].</p>
         * @type {Array.<AIGWQuotaRelationListItem> || null}
         */
        this.DataList = null;

        /**
         * <p>Alarm statistics after filtering by relationship scope, QuotaType, and PeriodUnit. This is not affected by AlarmLevels or pagination.</p>
         * @type {AIGWQuotaAlarmStatistics || null}
         */
        this.AlarmStatistics = null;

        /**
         * <p>Opaque digest of the current organization directory version. It is for diagnostic purposes only and is not a save parameter or concurrency lock.</p>
         * @type {string || null}
         */
        this.OrganizationRevision = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.TotalCount = 'TotalCount' in params ? params.TotalCount : null;

        if (params.DataList) {
            this.DataList = new Array();
            for (let z in params.DataList) {
                let obj = new AIGWQuotaRelationListItem();
                obj.deserialize(params.DataList[z]);
                this.DataList.push(obj);
            }
        }

        if (params.AlarmStatistics) {
            let obj = new AIGWQuotaAlarmStatistics();
            obj.deserialize(params.AlarmStatistics)
            this.AlarmStatistics = obj;
        }
        this.OrganizationRevision = 'OrganizationRevision' in params ? params.OrganizationRevision : null;

    }
}

/**
 * List of services and routes of the kong instance.
 * @class
 */
class KongServiceRoute extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Service information.</p>
         * @type {KongServicePreview || null}
         */
        this.Service = null;

        /**
         * <p>Total number of routes.</p>
         * @type {number || null}
         */
        this.RouteTotalCount = null;

        /**
         * <p>Indicates whether there are more routes.</p>
         * @type {boolean || null}
         */
        this.RouteHasMore = null;

        /**
         * <p>List of routes.</p>
         * @type {Array.<KongRoutePreview> || null}
         */
        this.Routes = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }

        if (params.Service) {
            let obj = new KongServicePreview();
            obj.deserialize(params.Service)
            this.Service = obj;
        }
        this.RouteTotalCount = 'RouteTotalCount' in params ? params.RouteTotalCount : null;
        this.RouteHasMore = 'RouteHasMore' in params ? params.RouteHasMore : null;

        if (params.Routes) {
            this.Routes = new Array();
            for (let z in params.Routes) {
                let obj = new KongRoutePreview();
                obj.deserialize(params.Routes[z]);
                this.Routes.push(obj);
            }
        }

    }
}

/**
 * List of MCP Tools.
 * @class
 */
class CNAPIGwMCPToolList extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>MCPTool list.</p>
         * @type {Array.<CNAPIGwMCPTool> || null}
         */
        this.DataList = null;

        /**
         * <p>Total.</p>
         * @type {number || null}
         */
        this.TotalCount = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }

        if (params.DataList) {
            this.DataList = new Array();
            for (let z in params.DataList) {
                let obj = new CNAPIGwMCPTool();
                obj.deserialize(params.DataList[z]);
                this.DataList.push(obj);
            }
        }
        this.TotalCount = 'TotalCount' in params ? params.TotalCount : null;

    }
}

/**
 * OAuth2 credential material configuration.
 * @class
 */
class AIGWOAuthCredentialConfig extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>OAuth2 client_id</p>
         * @type {string || null}
         */
        this.ClientId = null;

        /**
         * <p>OAuth2 client_secret</p>
         * @type {string || null}
         */
        this.ClientSecret = null;

        /**
         * <p>OAuth2 authorization callback URL.</p>
         * @type {string || null}
         */
        this.RedirectURIs = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.ClientId = 'ClientId' in params ? params.ClientId : null;
        this.ClientSecret = 'ClientSecret' in params ? params.ClientSecret : null;
        this.RedirectURIs = 'RedirectURIs' in params ? params.RedirectURIs : null;

    }
}

/**
 * Definition of fixed billing items supported by the model.
 * @class
 */
class AIGWLLMModelBillingItemDefinition extends  AbstractModel {
    constructor(){
        super();

        /**
         * Code of the fixed billable item.
         * @type {string || null}
         */
        this.ItemCode = null;

        /**
         * Display description of the billable item or fixed tier.
         * @type {string || null}
         */
        this.DisplayName = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.ItemCode = 'ItemCode' in params ? params.ItemCode : null;
        this.DisplayName = 'DisplayName' in params ? params.DisplayName : null;

    }
}

/**
 * DescribeAIGWConsumerGroupAIQuotaList response structure.
 * @class
 */
class DescribeAIGWConsumerGroupAIQuotaListResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Result of querying the quota list associated with consumer groups.</p>
         * @type {AIGWConsumerGroupAIQuotaListResult || null}
         */
        this.Result = null;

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

        if (params.Result) {
            let obj = new AIGWConsumerGroupAIQuotaListResult();
            obj.deserialize(params.Result)
            this.Result = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * DescribeAIGWLLMModelBillingCatalogs request structure.
 * @class
 */
class DescribeAIGWLLMModelBillingCatalogsRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Gateway instance ID.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>Provider type. The maximum length is 64 characters.</p>
         * @type {string || null}
         */
        this.Provider = null;

        /**
         * <p>Up to 6 items: Embedding / Rerank / Video / ASR / TTS / Image.</p>
         * @type {Array.<string> || null}
         */
        this.SceneTypes = null;

        /**
         * <p>Filters by catalog ID. The maximum length is 64 characters. The new ID is a 32-bit UUID without hyphens.</p>
         * @type {string || null}
         */
        this.CatalogId = null;

        /**
         * <p>Matches model ID and catalog model display name. The maximum length is 128 characters.</p>
         * @type {string || null}
         */
        this.Keyword = null;

        /**
         * <p>Number of items per page. Default value: 20. Maximum value: 200.</p>
         * @type {number || null}
         */
        this.Limit = null;

        /**
         * <p>Pagination offset. Default value: 0.</p>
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
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.Provider = 'Provider' in params ? params.Provider : null;
        this.SceneTypes = 'SceneTypes' in params ? params.SceneTypes : null;
        this.CatalogId = 'CatalogId' in params ? params.CatalogId : null;
        this.Keyword = 'Keyword' in params ? params.Keyword : null;
        this.Limit = 'Limit' in params ? params.Limit : null;
        this.Offset = 'Offset' in params ? params.Offset : null;

    }
}

/**
 * Exact cache configuration.
 * @class
 */
class AIGWExactCacheConfig extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Enable precise cache.</p>
         * @type {boolean || null}
         */
        this.Enable = null;

        /**
         * <p>Cache timeout period.</p>
         * @type {number || null}
         */
        this.TTL = null;

        /**
         * <p>Cache policy.</p>
         * @type {string || null}
         */
        this.CacheKeyStrategy = null;

        /**
         * <p>Cache dimension.</p><p>Valid values:</p><ul><li>OnlyMessage: Message only</li><li>MessageWithTool: Message and tool</li></ul>
         * @type {string || null}
         */
        this.CacheKeyDimension = null;

        /**
         * <p>Maximum conversation depth.</p>
         * @type {number || null}
         */
        this.MaxChainDepth = null;

        /**
         * <p>redis configuration.</p>
         * @type {AIGWRedisConfig || null}
         */
        this.RedisConfig = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Enable = 'Enable' in params ? params.Enable : null;
        this.TTL = 'TTL' in params ? params.TTL : null;
        this.CacheKeyStrategy = 'CacheKeyStrategy' in params ? params.CacheKeyStrategy : null;
        this.CacheKeyDimension = 'CacheKeyDimension' in params ? params.CacheKeyDimension : null;
        this.MaxChainDepth = 'MaxChainDepth' in params ? params.MaxChainDepth : null;

        if (params.RedisConfig) {
            let obj = new AIGWRedisConfig();
            obj.deserialize(params.RedisConfig)
            this.RedisConfig = obj;
        }

    }
}

/**
 * DescribeCloudNativeAPIGatewayMCPToolVersionList response structure.
 * @class
 */
class DescribeCloudNativeAPIGatewayMCPToolVersionListResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>List of tool versions.</p>
         * @type {AIGWMCPToolVersionList || null}
         */
        this.Result = null;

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

        if (params.Result) {
            let obj = new AIGWMCPToolVersionList();
            obj.deserialize(params.Result)
            this.Result = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * DescribeCloudNativeAPIGatewayMCPServerList request structure.
 * @class
 */
class DescribeCloudNativeAPIGatewayMCPServerListRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Instance ID.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>Page size.</p>
         * @type {number || null}
         */
        this.Limit = null;

        /**
         * <p>Pagination offset.</p>
         * @type {number || null}
         */
        this.Offset = null;

        /**
         * <p>Secret key credential ID.</p>
         * @type {string || null}
         */
        this.SecretKeyId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.Limit = 'Limit' in params ? params.Limit : null;
        this.Offset = 'Offset' in params ? params.Offset : null;
        this.SecretKeyId = 'SecretKeyId' in params ? params.SecretKeyId : null;

    }
}

/**
 * DescribeCloudNativeAPIGatewayConsumerGroup response structure.
 * @class
 */
class DescribeCloudNativeAPIGatewayConsumerGroupResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Consumer group details.</p>
         * @type {CNAPIGwConsumerGroup || null}
         */
        this.Result = null;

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

        if (params.Result) {
            let obj = new CNAPIGwConsumerGroup();
            obj.deserialize(params.Result)
            this.Result = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * DescribeCloudNativeAPIGatewayAIServiceSourceList request structure.
 * @class
 */
class DescribeCloudNativeAPIGatewayAIServiceSourceListRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Instance ID.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>Page size.</p>
         * @type {number || null}
         */
        this.Limit = null;

        /**
         * <p>Pagination offset.</p>
         * @type {number || null}
         */
        this.Offset = null;

        /**
         * <p>Search keyword.</p>
         * @type {string || null}
         */
        this.Keyword = null;

        /**
         * <p>Filter conditions.</p>
         * @type {Array.<Filter> || null}
         */
        this.Filters = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.Limit = 'Limit' in params ? params.Limit : null;
        this.Offset = 'Offset' in params ? params.Offset : null;
        this.Keyword = 'Keyword' in params ? params.Keyword : null;

        if (params.Filters) {
            this.Filters = new Array();
            for (let z in params.Filters) {
                let obj = new Filter();
                obj.deserialize(params.Filters[z]);
                this.Filters.push(obj);
            }
        }

    }
}

/**
 * DescribeCloudNativeAPIGatewayLLMTokenUsageList request structure.
 * @class
 */
class DescribeCloudNativeAPIGatewayLLMTokenUsageListRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Gateway instance ID.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>Query start timestamp.</p><p>Unit: seconds</p>
         * @type {number || null}
         */
        this.StartTime = null;

        /**
         * <p>Query end timestamp.</p><p>Unit: seconds</p>
         * @type {number || null}
         */
        this.EndTime = null;

        /**
         * <p>Aggregation dimension. Valid values:</p><ul><li>SecretKey: Secret key</li><li>Model: Model</li><li>ModelAPI: Model API</li><li>ModelService: Model service</li><li>Consumer: Consumer</li><li>ConsumerGroup: Consumer group (organization node)</li></ul><p>When the gateway version is 3.9.8 or later, ConsumerGroup indicates the consumer group (organization node), and the query is performed based on the organization to which the consumer belonged at the time of the request, including the node itself and all its descendants. Only CLS is supported. In earlier versions, ConsumerGroup retains the original consumer group query. OrganizationNode has been removed, and InvalidParameterValue is returned if it is passed in.</p><p>Optional. If not specified, aggregation is performed by the two dimensions of consumer and model service.</p>
         * @type {string || null}
         */
        this.Dimension = null;

        /**
         * <p>Query filter conditions. Name can be ConsumerId or ConsumerGroupId.</p>
         * @type {Array.<Filter> || null}
         */
        this.Filters = null;

        /**
         * <p>Pagination condition. Number of entries per page.</p>
         * @type {number || null}
         */
        this.Limit = null;

        /**
         * <p>Pagination condition. Pagination offset.</p>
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
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.StartTime = 'StartTime' in params ? params.StartTime : null;
        this.EndTime = 'EndTime' in params ? params.EndTime : null;
        this.Dimension = 'Dimension' in params ? params.Dimension : null;

        if (params.Filters) {
            this.Filters = new Array();
            for (let z in params.Filters) {
                let obj = new Filter();
                obj.deserialize(params.Filters[z]);
                this.Filters.push(obj);
            }
        }
        this.Limit = 'Limit' in params ? params.Limit : null;
        this.Offset = 'Offset' in params ? params.Offset : null;

    }
}

/**
 * BindCloudNativeAPIGatewaySecretKey request structure.
 * @class
 */
class BindCloudNativeAPIGatewaySecretKeyRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * Gateway instance ID
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * Resource type.
         * @type {string || null}
         */
        this.ResourceType = null;

        /**
         * Resource ID. Currently, at most one is supported.
         * @type {Array.<string> || null}
         */
        this.ResourceIds = null;

        /**
         * Key id
         * @type {string || null}
         */
        this.SecretKeyId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.ResourceType = 'ResourceType' in params ? params.ResourceType : null;
        this.ResourceIds = 'ResourceIds' in params ? params.ResourceIds : null;
        this.SecretKeyId = 'SecretKeyId' in params ? params.SecretKeyId : null;

    }
}

/**
 * ModelService secondary routing configuration.
 * @class
 */
class AIGWLLMModelServiceSubRoute extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Effective routing algorithm type: weighted routing, model name routing, parameter routing, etc. Weighted/ModelName/Query (multiple values are reserved, but only one can be specified for now).</p>
         * @type {Array.<string> || null}
         */
        this.SelectedTypes = null;

        /**
         * <p>Weighted routing configuration, up to 10 entries.</p>
         * @type {Array.<CloudNativeAPIGatewayLLMModelServiceRouteWeightedStrategy> || null}
         */
        this.WeightedConfig = null;

        /**
         * <p>Delayed routing.</p>
         * @type {AIGWLatencyPriorityConfig || null}
         */
        this.LatencyPriorityConfig = null;

        /**
         * <p>Specifies the model route (currently only used for sub-route selection during Token length-based routing).</p>
         * @type {AIGWRouteModelServiceConfig || null}
         */
        this.ModelServiceConfig = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.SelectedTypes = 'SelectedTypes' in params ? params.SelectedTypes : null;

        if (params.WeightedConfig) {
            this.WeightedConfig = new Array();
            for (let z in params.WeightedConfig) {
                let obj = new CloudNativeAPIGatewayLLMModelServiceRouteWeightedStrategy();
                obj.deserialize(params.WeightedConfig[z]);
                this.WeightedConfig.push(obj);
            }
        }

        if (params.LatencyPriorityConfig) {
            let obj = new AIGWLatencyPriorityConfig();
            obj.deserialize(params.LatencyPriorityConfig)
            this.LatencyPriorityConfig = obj;
        }

        if (params.ModelServiceConfig) {
            let obj = new AIGWRouteModelServiceConfig();
            obj.deserialize(params.ModelServiceConfig)
            this.ModelServiceConfig = obj;
        }

    }
}

/**
 * AI gateway forwarding desensitization configuration
 * @class
 */
class AIGWForwardDesensitizeConfig extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Master switch for forwarding data masking configuration.</p>
         * @type {boolean || null}
         */
        this.Enabled = null;

        /**
         * <p>Built-in rule types: Phone, IdCard, BankCard, Email, IP, and Name.</p>
         * @type {Array.<string> || null}
         */
        this.PredefinedRuleTypes = null;

        /**
         * <p>Custom rules. A maximum of 20 rules is allowed.</p>
         * @type {Array.<AIGWCustomDesensitizeRule> || null}
         */
        this.CustomRules = null;

        /**
         * <p>Placeholder format for built-in rules. The maximum length is 32 characters. If this parameter is left empty, the default value is [{type}].</p>
         * @type {string || null}
         */
        this.PlaceholderFormat = null;

        /**
         * <p>Handling of data masking failures: Reject (reject the request) or Skip (skip data masking and forward the request).</p>
         * @type {string || null}
         */
        this.OnFailure = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Enabled = 'Enabled' in params ? params.Enabled : null;
        this.PredefinedRuleTypes = 'PredefinedRuleTypes' in params ? params.PredefinedRuleTypes : null;

        if (params.CustomRules) {
            this.CustomRules = new Array();
            for (let z in params.CustomRules) {
                let obj = new AIGWCustomDesensitizeRule();
                obj.deserialize(params.CustomRules[z]);
                this.CustomRules.push(obj);
            }
        }
        this.PlaceholderFormat = 'PlaceholderFormat' in params ? params.PlaceholderFormat : null;
        this.OnFailure = 'OnFailure' in params ? params.OnFailure : null;

    }
}

/**
 * KV representation of user business tags (route/service tag groups)
 * @class
 */
class KongUserTagKV extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Tag ID.</p>
         * @type {number || null}
         */
        this.TagId = null;

        /**
         * <p>Tag Key.</p>
         * @type {string || null}
         */
        this.TagKey = null;

        /**
         * <p>Tag Value.</p>
         * @type {string || null}
         */
        this.TagValue = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.TagId = 'TagId' in params ? params.TagId : null;
        this.TagKey = 'TagKey' in params ? params.TagKey : null;
        this.TagValue = 'TagValue' in params ? params.TagValue : null;

    }
}

/**
 * Details of quota rules associated with the AI gateway, including resource information, actual usage, and the relationship with the current group.
 * @class
 */
class AIGWQuotaRelationListItem extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Id</p>
         * @type {string || null}
         */
        this.Id = null;

        /**
         * <p>Resource type: Consumer or ConsumerGroup (consumer group/organization node).</p>
         * @type {string || null}
         */
        this.ResourceType = null;

        /**
         * <p>Resource ID. For Consumer, pass the consumer ID. For ConsumerGroup, pass the consumer group UUID in the organization view, which is the same as ConsumerGroupId. Do not use the legacy cg-* ID, external organization ID, or Kong internal consumer group UUID.</p>
         * @type {string || null}
         */
        this.ResourceId = null;

        /**
         * <p>Resource name.</p><p>For example, the consumer name.</p>
         * @type {string || null}
         */
        this.ResourceName = null;

        /**
         * <p>Quota type.</p><p>Enumeration values:</p><ul><li>RequestCount: number of requests</li><li>TotalToken: total tokens</li><li>Cost: cost</li></ul>
         * @type {string || null}
         */
        this.QuotaType = null;

        /**
         * <p>Quota period: Day, Week, Month, Year, or Unlimit (not reset by period; does not mean unlimited quota).</p>
         * @type {string || null}
         */
        this.PeriodUnit = null;

        /**
         * <p>Quota.</p>
         * @type {number || null}
         */
        this.QuotaLimit = null;

        /**
         * <p>Enable.</p>
         * @type {boolean || null}
         */
        this.Enabled = null;

        /**
         * <p>Quota scope of a resource object at the Consumer granularity. Valid values: all model services (All) or specified model services (Specified).</p><p>Enumeration values:</p><ul><li>All: all</li><li>Specified: specified model services</li></ul><p>Default value: All</p>
         * @type {string || null}
         */
        this.Scope = null;

        /**
         * <p>Resource type of the quota at the Consumer granularity, such as "model service".</p><p>Enumeration values:</p><ul><li>ModelService: model service</li></ul><p>Default value: ModelService</p>
         * @type {string || null}
         */
        this.SubResourceType = null;

        /**
         * <p>If the Consumer granularity quota supports specified sub-resource quotas, this item is the number of sub-resource quotas.</p>
         * @type {number || null}
         */
        this.SubResourceCount = null;

        /**
         * <p>Creation time.</p><p>Format: YYYY-MM-DD hh:mm:ss.</p>
         * @type {string || null}
         */
        this.CreateTime = null;

        /**
         * <p>Update time.</p><p>Parameter format: YYYY-MM-DD hh:mm:ss</p>
         * @type {string || null}
         */
        this.ModifyTime = null;

        /**
         * <p>Rule source: Manual, Default (consumer default rule), or DefaultPolicy (default policy template). For ConsumerGroup, only Manual is supported in this release.</p>
         * @type {string || null}
         */
        this.Source = null;

        /**
         * <p>Quota exceeded behavior: For Consumer, Reject (rejects requests) or AllowOverage (allows requests to exceed the quota) is supported. For ConsumerGroup, only Reject is supported.</p>
         * @type {string || null}
         */
        this.ExceedAction = null;

        /**
         * <p>Whether cache is counted into the quota.</p><p>Enumeration values:</p><ul><li>Full: Fully counted</li><li>Exclude: Cache hits at the gateway are not counted</li></ul>
         * @type {string || null}
         */
        this.CacheHitStat = null;

        /**
         * <p>Overage percentage for consumers. This value is fixed at 0 for Consumer groups.</p>
         * @type {number || null}
         */
        this.ExceedPercentage = null;

        /**
         * <p>Whether to set the overage percentage. This parameter is available only in the AllowOverage scenario for consumers. It must be set to false for Consumer groups.</p>
         * @type {boolean || null}
         */
        this.SetExceedPercentage = null;

        /**
         * <p>Full hierarchical path of the Consumer group. This parameter is returned only when ResourceType is ConsumerGroup. If the path is unknown, an empty string is returned. This parameter is omitted for consumers.</p>
         * @type {string || null}
         */
        this.ConsumerGroupPath = null;

        /**
         * <p>Whether the Consumer group is valid. This parameter is returned only when ResourceType is ConsumerGroup. If the group does not exist or is not active, the value is false. This parameter is different from the quota rule Enabled field. An omitted field and a false value have different meanings.</p>
         * @type {boolean || null}
         */
        this.ConsumerGroupActive = null;

        /**
         * <p>Compatible usage field. For Cost, the value is rounded down to the nearest integer yuan. For TotalToken, the unit is token. For RequestCount, the unit is count. For precise display, use UsedExact first.</p> Returned only for actual rules that support usage query. This field can be omitted for legacy Consumer gateways and DefaultPolicy templates.
         * @type {number || null}
         */
        this.Used = null;

        /**
         * <p>Precise usage. For Cost, the unit is yuan, with a precision of 1e-7 yuan. For TotalToken, the unit is token. For RequestCount, the unit is count. This field is omitted if the legacy plugin does not provide a precise value, and the caller can fall back to Used. This value is already converted to the business unit, so do not divide it by ValueScale.</p> Returned only for actual rules that support usage query. This field can be omitted for legacy Consumer gateways and DefaultPolicy templates.
         * @type {number || null}
         */
        this.UsedExact = null;

        /**
         * <p>Utilization.</p> Returned only for actual rules that support usage query. This field can be omitted for legacy Consumer gateways and DefaultPolicy templates.
         * @type {number || null}
         */
        this.UsageRate = null;

        /**
         * <p>Alert level.</p><p>Enumeration values:</p><ul><li>Normal: normal</li><li>Warning: warning</li><li>NearLimit: near limit</li><li>Exceeded: limit exceeded</li></ul> Returned only for actual rules that support usage query. This field can be omitted for legacy Consumer gateways and DefaultPolicy templates.
         * @type {string || null}
         */
        this.AlarmLevel = null;

        /**
         * <p>Number of associated consumer keys. This value is fixed at 0 for Consumer group rules.</p>
         * @type {number || null}
         */
        this.SecretKeyCount = null;

        /**
         * <p>Relationship between the resource that the rule belongs to and the current group: Self, Ancestor, Descendant, or DirectConsumer.</p>
         * @type {string || null}
         */
        this.RelationType = null;

        /**
         * <p>Directory level in the deterministic organization path, not the distance relative to the current group. For direct consumers, the level of the current group is used.</p>
         * @type {number || null}
         */
        this.Depth = null;

        /**
         * <p>Monthly carryover switch. Default value: false. It can be set to true only when PeriodUnit is Month, ResourceType is Consumer, SubResourceType is ModelService, and Scope is All.</p>
         * @type {boolean || null}
         */
        this.QuotaCarryOverEnabled = null;

        /**
         * <p>Maximum carryover quota at the end of the month. This field is required when QuotaCarryOverEnabled=true, and the value must be &gt;0 and ≤ QuotaLimit. This field is ignored when QuotaCarryOverEnabled=false.</p>
         * @type {number || null}
         */
        this.QuotaCarryOverLimit = null;

        /**
         * <p>Quota carried over to the current period. The value is 0 if carryover is not enabled, no quota is carried over in the current period, or the dimension does not support carryover.</p>
         * @type {number || null}
         */
        this.QuotaCarryInAmount = null;

        /**
         * <p>Effective quota for the current period, = QuotaLimit + QuotaCarryInAmount (in the AllowOverage scenario, the overage percentage is also applied). When carryover is not enabled, EffectiveLimit degrades to the effective hard limit under the current logic and is not affected.</p>
         * @type {number || null}
         */
        this.EffectiveLimit = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Id = 'Id' in params ? params.Id : null;
        this.ResourceType = 'ResourceType' in params ? params.ResourceType : null;
        this.ResourceId = 'ResourceId' in params ? params.ResourceId : null;
        this.ResourceName = 'ResourceName' in params ? params.ResourceName : null;
        this.QuotaType = 'QuotaType' in params ? params.QuotaType : null;
        this.PeriodUnit = 'PeriodUnit' in params ? params.PeriodUnit : null;
        this.QuotaLimit = 'QuotaLimit' in params ? params.QuotaLimit : null;
        this.Enabled = 'Enabled' in params ? params.Enabled : null;
        this.Scope = 'Scope' in params ? params.Scope : null;
        this.SubResourceType = 'SubResourceType' in params ? params.SubResourceType : null;
        this.SubResourceCount = 'SubResourceCount' in params ? params.SubResourceCount : null;
        this.CreateTime = 'CreateTime' in params ? params.CreateTime : null;
        this.ModifyTime = 'ModifyTime' in params ? params.ModifyTime : null;
        this.Source = 'Source' in params ? params.Source : null;
        this.ExceedAction = 'ExceedAction' in params ? params.ExceedAction : null;
        this.CacheHitStat = 'CacheHitStat' in params ? params.CacheHitStat : null;
        this.ExceedPercentage = 'ExceedPercentage' in params ? params.ExceedPercentage : null;
        this.SetExceedPercentage = 'SetExceedPercentage' in params ? params.SetExceedPercentage : null;
        this.ConsumerGroupPath = 'ConsumerGroupPath' in params ? params.ConsumerGroupPath : null;
        this.ConsumerGroupActive = 'ConsumerGroupActive' in params ? params.ConsumerGroupActive : null;
        this.Used = 'Used' in params ? params.Used : null;
        this.UsedExact = 'UsedExact' in params ? params.UsedExact : null;
        this.UsageRate = 'UsageRate' in params ? params.UsageRate : null;
        this.AlarmLevel = 'AlarmLevel' in params ? params.AlarmLevel : null;
        this.SecretKeyCount = 'SecretKeyCount' in params ? params.SecretKeyCount : null;
        this.RelationType = 'RelationType' in params ? params.RelationType : null;
        this.Depth = 'Depth' in params ? params.Depth : null;
        this.QuotaCarryOverEnabled = 'QuotaCarryOverEnabled' in params ? params.QuotaCarryOverEnabled : null;
        this.QuotaCarryOverLimit = 'QuotaCarryOverLimit' in params ? params.QuotaCarryOverLimit : null;
        this.QuotaCarryInAmount = 'QuotaCarryInAmount' in params ? params.QuotaCarryInAmount : null;
        this.EffectiveLimit = 'EffectiveLimit' in params ? params.EffectiveLimit : null;

    }
}

/**
 * DescribeCloudNativeAPIGatewayMCPServerList response structure.
 * @class
 */
class DescribeCloudNativeAPIGatewayMCPServerListResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>MCP Server list result.</p>
         * @type {AIGWMCPServerList || null}
         */
        this.Result = null;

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

        if (params.Result) {
            let obj = new AIGWMCPServerList();
            obj.deserialize(params.Result)
            this.Result = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * ModifyAIGWLLMModelAPIIPRestriction response structure.
 * @class
 */
class ModifyAIGWLLMModelAPIIPRestrictionResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Result.</p>
         * @type {boolean || null}
         */
        this.Result = null;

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
        this.Result = 'Result' in params ? params.Result : null;
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * DeleteCloudNativeAPIGatewayLLMCache response structure.
 * @class
 */
class DeleteCloudNativeAPIGatewayLLMCacheResponse extends  AbstractModel {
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
 * DescribeAIGWCustomGuardrailPolicyList request structure.
 * @class
 */
class DescribeAIGWCustomGuardrailPolicyListRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Gateway instance ID.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>Number of items per page. Value range: 1–100.</p>
         * @type {number || null}
         */
        this.Limit = null;

        /**
         * <p>Fuzzy search by policy name or description.</p>
         * @type {string || null}
         */
        this.Keyword = null;

        /**
         * <p>Policy filter conditions.</p>
         * @type {Array.<CustomGuardrailPolicyFilter> || null}
         */
        this.Filters = null;

        /**
         * <p>Pagination offset. Minimum value: 0.</p>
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
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.Limit = 'Limit' in params ? params.Limit : null;
        this.Keyword = 'Keyword' in params ? params.Keyword : null;

        if (params.Filters) {
            this.Filters = new Array();
            for (let z in params.Filters) {
                let obj = new CustomGuardrailPolicyFilter();
                obj.deserialize(params.Filters[z]);
                this.Filters.push(obj);
            }
        }
        this.Offset = 'Offset' in params ? params.Offset : null;

    }
}

/**
 * DescribeAIGWCustomGuardrailPolicy response structure.
 * @class
 */
class DescribeAIGWCustomGuardrailPolicyResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>API business result, located in Response.Result of the complete TencentCloud API response. Even if Success is present, it must be determined separately. Response.RequestId is the identifier of this TencentCloud API request.</p>
         * @type {DescribeAIGWCustomGuardrailPolicyResult || null}
         */
        this.Result = null;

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

        if (params.Result) {
            let obj = new DescribeAIGWCustomGuardrailPolicyResult();
            obj.deserialize(params.Result)
            this.Result = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * AI gateway MCP Server gateway signature verification configuration
 * @class
 */
class AIGWGatewayVerifyConfig extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Whether to enable gateway signature verification.</p>
         * @type {boolean || null}
         */
        this.Enable = null;

        /**
         * <p>Gateway signature verification type.</p><p>Valid values:</p><ul><li>OAuth: OAuth2</li></ul>
         * @type {string || null}
         */
        this.VerifyType = null;

        /**
         * <p>OAuth2 signature verification configuration.</p>
         * @type {AIGWGatewayVerifyOAuthConfig || null}
         */
        this.OAuthConfig = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Enable = 'Enable' in params ? params.Enable : null;
        this.VerifyType = 'VerifyType' in params ? params.VerifyType : null;

        if (params.OAuthConfig) {
            let obj = new AIGWGatewayVerifyOAuthConfig();
            obj.deserialize(params.OAuthConfig)
            this.OAuthConfig = obj;
        }

    }
}

/**
 * CreateCloudNativeAPIGatewayMCPTool request structure.
 * @class
 */
class CreateCloudNativeAPIGatewayMCPToolRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Gateway instance id.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>MCP Server Id</p>
         * @type {string || null}
         */
        this.ServerId = null;

        /**
         * <p>Content type.</p>
         * @type {string || null}
         */
        this.ContentType = null;

        /**
         * <p>Name.</p>
         * @type {string || null}
         */
        this.Name = null;

        /**
         * <p>Method.</p><p>Enumeration values:</p><ul><li>GET</li><li>POST</li><li>PUT</li><li>DELETE</li><li>PATCH</li></ul>
         * @type {string || null}
         */
        this.Method = null;

        /**
         * <p>Path.</p>
         * @type {string || null}
         */
        this.Path = null;

        /**
         * <p>Display name.</p>
         * @type {string || null}
         */
        this.DisplayName = null;

        /**
         * <p>Service id.</p>
         * @type {string || null}
         */
        this.ServiceId = null;

        /**
         * <p>Input.</p>
         * @type {Array.<CNAPIGwMCPToolParam> || null}
         */
        this.InputParams = null;

        /**
         * <p>Description.</p>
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
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.ServerId = 'ServerId' in params ? params.ServerId : null;
        this.ContentType = 'ContentType' in params ? params.ContentType : null;
        this.Name = 'Name' in params ? params.Name : null;
        this.Method = 'Method' in params ? params.Method : null;
        this.Path = 'Path' in params ? params.Path : null;
        this.DisplayName = 'DisplayName' in params ? params.DisplayName : null;
        this.ServiceId = 'ServiceId' in params ? params.ServiceId : null;

        if (params.InputParams) {
            this.InputParams = new Array();
            for (let z in params.InputParams) {
                let obj = new CNAPIGwMCPToolParam();
                obj.deserialize(params.InputParams[z]);
                this.InputParams.push(obj);
            }
        }
        this.Description = 'Description' in params ? params.Description : null;

    }
}

/**
 * DescribeCloudNativeAPIGatewayLLMModelServices response structure.
 * @class
 */
class DescribeCloudNativeAPIGatewayLLMModelServicesResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>List of ModelServices.</p>
         * @type {ListCloudNativeAPIGatewayLLMModelService || null}
         */
        this.Result = null;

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

        if (params.Result) {
            let obj = new ListCloudNativeAPIGatewayLLMModelService();
            obj.deserialize(params.Result)
            this.Result = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * DescribeCloudNativeAPIGatewaySecretKeyList response structure.
 * @class
 */
class DescribeCloudNativeAPIGatewaySecretKeyListResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>List of secret keys.</p>
         * @type {CNAPIGwSecretKeyList || null}
         */
        this.Result = null;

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

        if (params.Result) {
            let obj = new CNAPIGwSecretKeyList();
            obj.deserialize(params.Result)
            this.Result = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Query result of Token usage for a single consumer.
 * @class
 */
class AIGWLLMTokenUsageItem extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Consumer Id.</p>
         * @type {string || null}
         */
        this.ConsumerId = null;

        /**
         * <p>Consumer name.</p>
         * @type {string || null}
         */
        this.ConsumerName = null;

        /**
         * <p>List of consumer group information.</p>
         * @type {Array.<AIGWConsumerGroupBrief> || null}
         */
        this.ConsumerGroups = null;

        /**
         * <p>ModelService ID.</p>
         * @type {string || null}
         */
        this.ModelServiceId = null;

        /**
         * <p>ModelService name.</p>
         * @type {string || null}
         */
        this.ModelServiceName = null;

        /**
         * <p>Number of input tokens (including cached tokens).</p>
         * @type {number || null}
         */
        this.InputTokens = null;

        /**
         * <p>Number of cached input tokens.</p>
         * @type {number || null}
         */
        this.CacheReadInputTokens = null;

        /**
         * <p>Number of output tokens.</p>
         * @type {number || null}
         */
        this.OutputTokens = null;

        /**
         * <p>Total number of tokens consumed.</p>
         * @type {number || null}
         */
        this.TotalTokens = null;

        /**
         * <p>Total number of requests.</p>
         * @type {number || null}
         */
        this.RequestCount = null;

        /**
         * <p>Cost.</p>
         * @type {string || null}
         */
        this.Cost = null;

        /**
         * <p>Cost currency unit.</p><p>Valid values:</p><ul><li>CNY: Chinese Yuan</li></ul><p>Currently, only CNY is supported.</p>
         * @type {string || null}
         */
        this.Currency = null;

        /**
         * <p>Dimension key-value pairs aggregated by Dimension. This field is not returned if Dimension is not specified.</p><p>Key order:</p><ul><li>SecretKey: SecretKeyId, SecretKeyName</li><li>Model: ModelName</li><li>ModelAPI: ModelAPIId, ModelAPIName</li><li>ModelService: ModelServiceId, ModelServiceName</li><li>Consumer: ConsumerId, ConsumerName, ConsumerGroupId, ConsumerGroupName, ConsumerGroupPath</li><li>ConsumerGroup group row: ConsumerGroupId, ConsumerGroupName, MemberCount, ConsumerGroupPath</li></ul><p>Starting from version 3.9.8, the ConsumerGroupId, ConsumerGroupName, and ConsumerGroupPath arrays in consumer rows correspond by index, indicating all current direct groups without filtering by IsPrimary. If no group is associated, [] is returned. In group rows, MemberCount indicates the deduplicated number of existing consumers that are not soft-deleted under the current node and its descendants, rather than the number of historically active consumers. If the count is known to be zero, ["0"] is returned; if unknown, [] is returned. The path comes from the current Kong CP directory. For multiple parent nodes, a deterministic display path is used. If metadata is missing, the name falls back to the ID, and the path is []. Earlier versions retain the original fields and omit ConsumerGroupPath.</p><p>For the User dimension, the end user ID is returned through UserId.</p>
         * @type {Array.<AIGWLLMResourceDimension> || null}
         */
        this.DimensionList = null;

        /**
         * <p>End user ID. If the user is not identified, "Unknown" is returned.</p>
         * @type {string || null}
         */
        this.UserId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.ConsumerId = 'ConsumerId' in params ? params.ConsumerId : null;
        this.ConsumerName = 'ConsumerName' in params ? params.ConsumerName : null;

        if (params.ConsumerGroups) {
            this.ConsumerGroups = new Array();
            for (let z in params.ConsumerGroups) {
                let obj = new AIGWConsumerGroupBrief();
                obj.deserialize(params.ConsumerGroups[z]);
                this.ConsumerGroups.push(obj);
            }
        }
        this.ModelServiceId = 'ModelServiceId' in params ? params.ModelServiceId : null;
        this.ModelServiceName = 'ModelServiceName' in params ? params.ModelServiceName : null;
        this.InputTokens = 'InputTokens' in params ? params.InputTokens : null;
        this.CacheReadInputTokens = 'CacheReadInputTokens' in params ? params.CacheReadInputTokens : null;
        this.OutputTokens = 'OutputTokens' in params ? params.OutputTokens : null;
        this.TotalTokens = 'TotalTokens' in params ? params.TotalTokens : null;
        this.RequestCount = 'RequestCount' in params ? params.RequestCount : null;
        this.Cost = 'Cost' in params ? params.Cost : null;
        this.Currency = 'Currency' in params ? params.Currency : null;

        if (params.DimensionList) {
            this.DimensionList = new Array();
            for (let z in params.DimensionList) {
                let obj = new AIGWLLMResourceDimension();
                obj.deserialize(params.DimensionList[z]);
                this.DimensionList.push(obj);
            }
        }
        this.UserId = 'UserId' in params ? params.UserId : null;

    }
}

/**
 * CMR session affinity configuration.
 * @class
 */
class AIGWRouteSessionAffinityConfig extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Whether to enable session affinity.</p>
         * @type {boolean || null}
         */
        this.Enabled = null;

        /**
         * <p>Affinity parameter type.</p><p>Enumeration values:</p><ul><li>header: Request header</li><li>consumer: Consumer</li></ul>
         * @type {string || null}
         */
        this.SessionKeySource = null;

        /**
         * <p>Affinity validity period.</p><p>Unit: seconds (s)</p>
         * @type {number || null}
         */
        this.TTLSeconds = null;

        /**
         * <p>Request header parameter name.</p>
         * @type {string || null}
         */
        this.HeaderName = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Enabled = 'Enabled' in params ? params.Enabled : null;
        this.SessionKeySource = 'SessionKeySource' in params ? params.SessionKeySource : null;
        this.TTLSeconds = 'TTLSeconds' in params ? params.TTLSeconds : null;
        this.HeaderName = 'HeaderName' in params ? params.HeaderName : null;

    }
}

/**
 * Downgrade service element.
 * @class
 */
class AIGWFallbackServiceItem extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>ModelService ID.</p>
         * @type {string || null}
         */
        this.ModelServiceId = null;

        /**
         * <p>ModelService name.</p>
         * @type {string || null}
         */
        this.ModelServiceName = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.ModelServiceId = 'ModelServiceId' in params ? params.ModelServiceId : null;
        this.ModelServiceName = 'ModelServiceName' in params ? params.ModelServiceName : null;

    }
}

/**
 * DescribeCloudNativeAPIGatewayIPRestriction request structure.
 * @class
 */
class DescribeCloudNativeAPIGatewayIPRestrictionRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * Gateway ID.
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * id of the route or service.
         * @type {string || null}
         */
        this.SourceId = null;

        /**
         * Type of the resource bound to the access control plugin: route|service.
         * @type {string || null}
         */
        this.SourceType = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.SourceId = 'SourceId' in params ? params.SourceId : null;
        this.SourceType = 'SourceType' in params ? params.SourceType : null;

    }
}

/**
 * DeleteCloudNativeAPIGatewayConsumer response structure.
 * @class
 */
class DeleteCloudNativeAPIGatewayConsumerResponse extends  AbstractModel {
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
 * Route matching rule.
 * @class
 */
class AIGWKVMatch extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Key.</p>
         * @type {string || null}
         */
        this.Key = null;

        /**
         * <p>Value.</p>
         * @type {string || null}
         */
        this.Value = null;

        /**
         * <p>Operation type.</p>
         * @type {string || null}
         */
        this.Operator = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Key = 'Key' in params ? params.Key : null;
        this.Value = 'Value' in params ? params.Value : null;
        this.Operator = 'Operator' in params ? params.Operator : null;

    }
}

/**
 * DescribeCloudNativeAPIGatewayMCPServerAuth response structure.
 * @class
 */
class DescribeCloudNativeAPIGatewayMCPServerAuthResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>MCP service authentication query result.</p>
         * @type {AIGWMCPServerAuthResult || null}
         */
        this.Result = null;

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

        if (params.Result) {
            let obj = new AIGWMCPServerAuthResult();
            obj.deserialize(params.Result)
            this.Result = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * ModifyCloudNativeAPIGatewayLLMModelPrice request structure.
 * @class
 */
class ModifyCloudNativeAPIGatewayLLMModelPriceRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Gateway instance ID.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>Model unit price configuration Id.</p>
         * @type {number || null}
         */
        this.Id = null;

        /**
         * <p>Model unit price configuration UUID.</p>
         * @type {string || null}
         */
        this.ModelPriceId = null;

        /**
         * <p>Model input unit price.</p>
         * @type {string || null}
         */
        this.InputPrice = null;

        /**
         * <p>Model output unit price.</p>
         * @type {string || null}
         */
        this.OutputPrice = null;

        /**
         * <p>Supported unit price types include Fixed, Tiered, and TimeBased. Multimodal pricing supports only Fixed.</p>
         * @type {string || null}
         */
        this.PriceType = null;

        /**
         * <p>Supported pricing units include Per1KTokens, Per1MTokens, PerSecond, PerMinute, Per1KCharacters, Per10KCharacters, PerImage, PerRequest, and PerCredit. All billable items in the new format share one unit from the PriceUnits catalog.</p>
         * @type {string || null}
         */
        this.PriceUnit = null;

        /**
         * <p>Currency unit. Currently, only CNY is supported.</p><p>Valid values:</p><ul><li>CNY: Chinese Yuan</li></ul>
         * @type {string || null}
         */
        this.Currency = null;

        /**
         * <p>Model cache hit input unit price.</p>
         * @type {string || null}
         */
        this.CachedInputPrice = null;

        /**
         * <p>Model tiered price configuration.</p>
         * @type {Array.<AIGWLLMModelPriceTier> || null}
         */
        this.Tiers = null;

        /**
         * <p>Model provider type.</p>
         * @type {string || null}
         */
        this.Provider = null;

        /**
         * <p>Model name.</p>
         * @type {string || null}
         */
        this.ModelName = null;

        /**
         * <p>Custom model provider name.</p>
         * @type {string || null}
         */
        this.CustomProviderName = null;

        /**
         * <p>Custom provider ID. Only IDs with the provider- prefix are bound. If this parameter is not passed or is an empty string, no binding is performed. Other values are ignored and are neither stored nor delivered.</p>
         * @type {string || null}
         */
        this.CustomProviderId = null;

        /**
         * <p>List of additional information.</p>
         * @type {Array.<KeyValue> || null}
         */
        this.ExtParams = null;

        /**
         * <p>Time-based unit price configuration.</p>
         * @type {Array.<AIGWModelPriceTimePeriodItem> || null}
         */
        this.TimePeriods = null;

        /**
         * <p>Default unit price when time-based billing hits any time period.</p>
         * @type {AIGWModelPriceDefaultPrice || null}
         */
        this.DefaultPrice = null;

        /**
         * <p>For models with existing multimodal unit prices, the value passed in must be consistent with the original value.</p>
         * @type {string || null}
         */
        this.SceneType = null;

        /**
         * <p>Catalog ID bound to existing multimodal unit prices. The value passed in must be consistent with the original value.</p>
         * @type {string || null}
         */
        this.CatalogId = null;

        /**
         * <p>Catalog version bound to existing multimodal unit prices. The value passed in must be consistent with the original value.</p>
         * @type {number || null}
         */
        this.CatalogVersion = null;

        /**
         * <p>When passed in, the original list is completely replaced with 1 to 256 catalog billable items, with a maximum of 65535 bytes after serialization.</p>
         * @type {Array.<AIGWLLMModelPriceBillingItem> || null}
         */
        this.PriceItems = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.Id = 'Id' in params ? params.Id : null;
        this.ModelPriceId = 'ModelPriceId' in params ? params.ModelPriceId : null;
        this.InputPrice = 'InputPrice' in params ? params.InputPrice : null;
        this.OutputPrice = 'OutputPrice' in params ? params.OutputPrice : null;
        this.PriceType = 'PriceType' in params ? params.PriceType : null;
        this.PriceUnit = 'PriceUnit' in params ? params.PriceUnit : null;
        this.Currency = 'Currency' in params ? params.Currency : null;
        this.CachedInputPrice = 'CachedInputPrice' in params ? params.CachedInputPrice : null;

        if (params.Tiers) {
            this.Tiers = new Array();
            for (let z in params.Tiers) {
                let obj = new AIGWLLMModelPriceTier();
                obj.deserialize(params.Tiers[z]);
                this.Tiers.push(obj);
            }
        }
        this.Provider = 'Provider' in params ? params.Provider : null;
        this.ModelName = 'ModelName' in params ? params.ModelName : null;
        this.CustomProviderName = 'CustomProviderName' in params ? params.CustomProviderName : null;
        this.CustomProviderId = 'CustomProviderId' in params ? params.CustomProviderId : null;

        if (params.ExtParams) {
            this.ExtParams = new Array();
            for (let z in params.ExtParams) {
                let obj = new KeyValue();
                obj.deserialize(params.ExtParams[z]);
                this.ExtParams.push(obj);
            }
        }

        if (params.TimePeriods) {
            this.TimePeriods = new Array();
            for (let z in params.TimePeriods) {
                let obj = new AIGWModelPriceTimePeriodItem();
                obj.deserialize(params.TimePeriods[z]);
                this.TimePeriods.push(obj);
            }
        }

        if (params.DefaultPrice) {
            let obj = new AIGWModelPriceDefaultPrice();
            obj.deserialize(params.DefaultPrice)
            this.DefaultPrice = obj;
        }
        this.SceneType = 'SceneType' in params ? params.SceneType : null;
        this.CatalogId = 'CatalogId' in params ? params.CatalogId : null;
        this.CatalogVersion = 'CatalogVersion' in params ? params.CatalogVersion : null;

        if (params.PriceItems) {
            this.PriceItems = new Array();
            for (let z in params.PriceItems) {
                let obj = new AIGWLLMModelPriceBillingItem();
                obj.deserialize(params.PriceItems[z]);
                this.PriceItems.push(obj);
            }
        }

    }
}

/**
 * RemoveCloudNativeAPIGatewayConsumerGroupAuth request structure.
 * @class
 */
class RemoveCloudNativeAPIGatewayConsumerGroupAuthRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Gateway instance id.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>Authorized resource type.</p><p>Enumeration values:</p><ul><li>ModelAPI: model API</li><li>MCPServer: MCP Server</li></ul>
         * @type {string || null}
         */
        this.ResourceType = null;

        /**
         * <p>ID of the corresponding resource.</p><ul><li>When ResourceType=ModelAPI, it is the model API ID.</li><li>When ResourceType=MCPServer, it is the MCP Server ID.</li></ul>
         * @type {string || null}
         */
        this.ResourceId = null;

        /**
         * <p>List of consumer group IDs (each ID starting with cg-), with a length of 1 to 10.</p>
         * @type {Array.<string> || null}
         */
        this.ConsumerGroupIds = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.ResourceType = 'ResourceType' in params ? params.ResourceType : null;
        this.ResourceId = 'ResourceId' in params ? params.ResourceId : null;
        this.ConsumerGroupIds = 'ConsumerGroupIds' in params ? params.ConsumerGroupIds : null;

    }
}

/**
 * Weighted routing configuration
 * @class
 */
class CloudNativeAPIGatewayLLMModelServiceRouteWeightedStrategy extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>ModelService ID.</p>
         * @type {string || null}
         */
        this.ModelServiceId = null;

        /**
         * <p>Weight value.</p>
         * @type {number || null}
         */
        this.Weight = null;

        /**
         * <p>Standard model name corresponding to ModelServiceId in the current weighted routing entry. An empty value indicates that it is not configured. It can be configured only for TIONE model services. A non-empty value can contain up to 256 bytes and supports Chinese characters, English letters, digits, underscores, and hyphens. It must start with a Chinese character, English letter, or digit. Different model APIs within the same gateway cannot use the same standard model name. If the same model service is configured in multiple places within the same model API, the standard model name must be consistent.</p>
         * @type {string || null}
         */
        this.StandardModelName = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.ModelServiceId = 'ModelServiceId' in params ? params.ModelServiceId : null;
        this.Weight = 'Weight' in params ? params.Weight : null;
        this.StandardModelName = 'StandardModelName' in params ? params.StandardModelName : null;

    }
}

/**
 * AddCloudNativeAPIGatewayConsumerInGroup response structure.
 * @class
 */
class AddCloudNativeAPIGatewayConsumerInGroupResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Whether it is successful.</p>
         * @type {boolean || null}
         */
        this.Result = null;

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
        this.Result = 'Result' in params ? params.Result : null;
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * AI gateway specified model routing (currently used only for sub-route selection in Token length-based routing)
 * @class
 */
class AIGWRouteModelServiceConfig extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>ModelService name.</p>
         * @type {string || null}
         */
        this.ModelServiceName = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.ModelServiceName = 'ModelServiceName' in params ? params.ModelServiceName : null;

    }
}

/**
 * AI gateway tag filtering
 * @class
 */
class AIGWTagFilter extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Matching policy.</p><p>Enumeration values:</p><ul><li>AND</li><li>OR</li></ul>
         * @type {string || null}
         */
        this.MatchStrategy = null;

        /**
         * <p>Tag.</p>
         * @type {Array.<string> || null}
         */
        this.Tags = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.MatchStrategy = 'MatchStrategy' in params ? params.MatchStrategy : null;
        this.Tags = 'Tags' in params ? params.Tags : null;

    }
}

/**
 * DescribeAIGWCustomGuardrailPolicy request structure.
 * @class
 */
class DescribeAIGWCustomGuardrailPolicyRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Gateway instance ID.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>Policy ID.</p>
         * @type {string || null}
         */
        this.PolicyId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.PolicyId = 'PolicyId' in params ? params.PolicyId : null;

    }
}

/**
 * List of mcp tool versions returned by paginated query.
 * @class
 */
class AIGWMCPToolVersionList extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>mcp. tool version details.</p>
         * @type {Array.<AIGWMCPToolVersion> || null}
         */
        this.MCPToolVersions = null;

        /**
         * <p>Total.</p>
         * @type {number || null}
         */
        this.TotalCount = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }

        if (params.MCPToolVersions) {
            this.MCPToolVersions = new Array();
            for (let z in params.MCPToolVersions) {
                let obj = new AIGWMCPToolVersion();
                obj.deserialize(params.MCPToolVersions[z]);
                this.MCPToolVersions.push(obj);
            }
        }
        this.TotalCount = 'TotalCount' in params ? params.TotalCount : null;

    }
}

/**
 * Secret key information.
 * @class
 */
class CNAPIGwSecretKey extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Number of bindings.</p>
         * @type {number || null}
         */
        this.BindCount = null;

        /**
         * <p>Whether it can be bound.</p>
         * @type {boolean || null}
         */
        this.CanBind = null;

        /**
         * <p>Creation time.</p>
         * @type {string || null}
         */
        this.CreateTime = null;

        /**
         * <p>Description.</p>
         * @type {string || null}
         */
        this.Description = null;

        /**
         * <p>Key generation method.</p><p>Valid values:</p><ul><li>System: Automatically generated by the system</li><li>Custom: User-defined</li><li>KMS: Uses a KMS key</li></ul>
         * @type {string || null}
         */
        this.GenerateType = null;

        /**
         * <p>JWT credential configuration.</p>
         * @type {AIGWJWTCredentialConfig || null}
         */
        this.JWTCredentialConfig = null;

        /**
         * <p>KMS credential name.</p>
         * @type {string || null}
         */
        this.KmsKeyName = null;

        /**
         * <p>KMS credential version.</p>
         * @type {string || null}
         */
        this.KmsKeyVersion = null;

        /**
         * <p>Modification time.</p>
         * @type {string || null}
         */
        this.ModifyTime = null;

        /**
         * <p>Secret key name.</p>
         * @type {string || null}
         */
        this.Name = null;

        /**
         * <p>OAuth2 credential configuration.</p>
         * @type {AIGWOAuthCredentialConfig || null}
         */
        this.OAuthCredentialConfig = null;

        /**
         * <p>OIDC credential configuration.</p>
         * @type {AIGWOIDCCredentialConfig || null}
         */
        this.OIDCCredentialConfig = null;

        /**
         * <p>Agent key type.</p>
         * @type {string || null}
         */
        this.Provider = null;

        /**
         * <p>Resource type to which the key belongs.</p><p>Enumeration values:</p><ul><li>Consumer: Consumer</li><li>ModelService: Model service</li></ul>
         * @type {string || null}
         */
        this.ResourceType = null;

        /**
         * <p>Secret key id.</p>
         * @type {string || null}
         */
        this.SecretKeyId = null;

        /**
         * <p>Key protocol type.</p>
         * @type {string || null}
         */
        this.SecretType = null;

        /**
         * <p>Secret key in plaintext.</p>
         * @type {string || null}
         */
        this.SecretValue = null;

        /**
         * <p>Status.</p><p>Enumeration values:</p><ul><li>Enable: Enable</li><li>Disable: Disable</li></ul>
         * @type {string || null}
         */
        this.Status = null;

        /**
         * <p>Synchronization status.</p><p>Enumeration values:</p><ul><li>Fail: Failed</li><li>Success: Succeeded</li></ul>
         * @type {string || null}
         */
        this.SyncStatus = null;

        /**
         * <p>Resource type.</p><p>Enumeration values:</p><ul><li>Public: Public</li><li>Private: Private</li><li>SourceDeleted: Source deleted</li></ul>
         * @type {string || null}
         */
        this.SourceType = null;

        /**
         * <p>Synchronization version.</p>
         * @type {string || null}
         */
        this.SyncedVersion = null;

        /**
         * <p>AK/SK credential configuration.</p>
         * @type {AIGWAKSKCredentialConfig || null}
         */
        this.AKSKCredentialConfig = null;

        /**
         * <p>CAM credential configuration.</p>
         * @type {AIGWCAMCredentialConfig || null}
         */
        this.CAMCredentialConfig = null;

        /**
         * <p>Bearer Token credential configuration.</p>
         * @type {AIGWBearerTokenCredentialConfig || null}
         */
        this.BearerTokenCredentialConfig = null;

        /**
         * <p>Basic Auth credential configuration.</p>
         * @type {AIGWBasicCredentialConfig || null}
         */
        this.BasicCredentialConfig = null;

        /**
         * <p>Custom Header credential configuration.</p>
         * @type {AIGWCustomHeaderCredentialConfig || null}
         */
        this.CustomHeaderCredentialConfig = null;

        /**
         * <p>Custom Query parameter credential configuration.</p>
         * @type {AIGWQueryParamCredentialConfig || null}
         */
        this.QueryParamCredentialConfig = null;

        /**
         * <p>List of model secret keys bound to the consumer secret key.</p>
         * @type {Array.<AIGWSimpleSecretKey> || null}
         */
        this.BoundModelSecretKeys = null;

        /**
         * <p>List of consumer secret keys bound to the model secret key.</p>
         * @type {Array.<AIGWSimpleSecretKey> || null}
         */
        this.BoundConsumerSecretKeys = null;

        /**
         * <p>Optional return field. It exists only when IncludeCreationInfo is true and ResourceType is Consumer. Credential content generation methods: System: automatically generated; Custom: user-defined; KMS. The legacy GenerateType value AutoWithConsumer is mapped to System. Other values retain the original GenerateType. For unknown values, the frontend displays "Unknown". The original GenerateType is not overwritten.</p>
         * @type {string || null}
         */
        this.CredentialGenerateType = null;

        /**
         * <p>Optional return field. It exists only when IncludeCreationInfo is true and ResourceType is Consumer. Creation sources: Manual: manually created; AutoWithConsumer: automatically created with a consumer; Batch: created in batches. Determined by the persisted BatchId and the original GenerateType, not by name prefix guessing.</p>
         * @type {string || null}
         */
        this.CreationSource = null;

        /**
         * <p>Optional return field. It exists only when IncludeCreationInfo=true and ResourceType=Consumer. For batch creation, it is the original batch ID. For non-batch creation, it is an empty string. The source association is retained with the secret key and does not disappear when the batch result expires. This field does not indicate that the batch result or plaintext is still readable.</p>
         * @type {string || null}
         */
        this.BatchId = null;

        /**
         * <p>Last valid integer second, in UTC RFC3339. The secret key expires one second after this time. It is an empty string for permanent keys or when not applicable.</p>
         * @type {string || null}
         */
        this.ExpireTime = null;

        /**
         * <p>Expiration date, returned as YYYY-MM-DD based on ExpireTimeZone. It is an empty string for permanent keys or when not applicable.</p>
         * @type {string || null}
         */
        this.ExpireDate = null;

        /**
         * <p>IANA time zone of the expiration time, such as Asia/Shanghai. It is an empty string for permanent keys or when not applicable.</p>
         * @type {string || null}
         */
        this.ExpireTimeZone = null;

        /**
         * <p>Days before expiration to send reminders, in descending order. It is an empty array when there are no reminders, for permanent keys, or when not applicable.</p>
         * @type {Array.<number> || null}
         */
        this.ReminderDays = null;

        /**
         * <p>Optimistic lock version of the validity period. Pass it back as ExpectedExpireVersion when modifying. It is 0 when not applicable.</p>
         * @type {number || null}
         */
        this.ExpireVersion = null;

        /**
         * <p>Validity period status: NotApplicable, Permanent, Valid, ExpiringSoon, or Expired. ExpiringSoon indicates that the remaining validity period is no more than 7 days.</p>
         * @type {string || null}
         */
        this.ExpirationStatus = null;

        /**
         * <p>Validity period configuration synchronization status: NotApplicable, Pending, CPApplied, or Failed. CPApplied indicates that the configuration has been applied on the control plane, not that all data planes have confirmed it.</p>
         * @type {string || null}
         */
        this.ExpirationSyncStatus = null;

        /**
         * <p>Disable reason: empty string, Manual, Expired, or Unknown.</p>
         * @type {string || null}
         */
        this.DisableReason = null;

        /**
         * <p>Time when the secret key is re-enabled, in UTC RFC3339. It is an empty string when there is no record or when not applicable.</p>
         * @type {string || null}
         */
        this.RecoveryTime = null;

        /**
         * <p>Whether the API key plaintext can be read through the dedicated view API. This is determined by the key status, expiration status, and the current caller's permissions.</p>
         * @type {boolean || null}
         */
        this.CanRevealSecretValue = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.BindCount = 'BindCount' in params ? params.BindCount : null;
        this.CanBind = 'CanBind' in params ? params.CanBind : null;
        this.CreateTime = 'CreateTime' in params ? params.CreateTime : null;
        this.Description = 'Description' in params ? params.Description : null;
        this.GenerateType = 'GenerateType' in params ? params.GenerateType : null;

        if (params.JWTCredentialConfig) {
            let obj = new AIGWJWTCredentialConfig();
            obj.deserialize(params.JWTCredentialConfig)
            this.JWTCredentialConfig = obj;
        }
        this.KmsKeyName = 'KmsKeyName' in params ? params.KmsKeyName : null;
        this.KmsKeyVersion = 'KmsKeyVersion' in params ? params.KmsKeyVersion : null;
        this.ModifyTime = 'ModifyTime' in params ? params.ModifyTime : null;
        this.Name = 'Name' in params ? params.Name : null;

        if (params.OAuthCredentialConfig) {
            let obj = new AIGWOAuthCredentialConfig();
            obj.deserialize(params.OAuthCredentialConfig)
            this.OAuthCredentialConfig = obj;
        }

        if (params.OIDCCredentialConfig) {
            let obj = new AIGWOIDCCredentialConfig();
            obj.deserialize(params.OIDCCredentialConfig)
            this.OIDCCredentialConfig = obj;
        }
        this.Provider = 'Provider' in params ? params.Provider : null;
        this.ResourceType = 'ResourceType' in params ? params.ResourceType : null;
        this.SecretKeyId = 'SecretKeyId' in params ? params.SecretKeyId : null;
        this.SecretType = 'SecretType' in params ? params.SecretType : null;
        this.SecretValue = 'SecretValue' in params ? params.SecretValue : null;
        this.Status = 'Status' in params ? params.Status : null;
        this.SyncStatus = 'SyncStatus' in params ? params.SyncStatus : null;
        this.SourceType = 'SourceType' in params ? params.SourceType : null;
        this.SyncedVersion = 'SyncedVersion' in params ? params.SyncedVersion : null;

        if (params.AKSKCredentialConfig) {
            let obj = new AIGWAKSKCredentialConfig();
            obj.deserialize(params.AKSKCredentialConfig)
            this.AKSKCredentialConfig = obj;
        }

        if (params.CAMCredentialConfig) {
            let obj = new AIGWCAMCredentialConfig();
            obj.deserialize(params.CAMCredentialConfig)
            this.CAMCredentialConfig = obj;
        }

        if (params.BearerTokenCredentialConfig) {
            let obj = new AIGWBearerTokenCredentialConfig();
            obj.deserialize(params.BearerTokenCredentialConfig)
            this.BearerTokenCredentialConfig = obj;
        }

        if (params.BasicCredentialConfig) {
            let obj = new AIGWBasicCredentialConfig();
            obj.deserialize(params.BasicCredentialConfig)
            this.BasicCredentialConfig = obj;
        }

        if (params.CustomHeaderCredentialConfig) {
            let obj = new AIGWCustomHeaderCredentialConfig();
            obj.deserialize(params.CustomHeaderCredentialConfig)
            this.CustomHeaderCredentialConfig = obj;
        }

        if (params.QueryParamCredentialConfig) {
            let obj = new AIGWQueryParamCredentialConfig();
            obj.deserialize(params.QueryParamCredentialConfig)
            this.QueryParamCredentialConfig = obj;
        }

        if (params.BoundModelSecretKeys) {
            this.BoundModelSecretKeys = new Array();
            for (let z in params.BoundModelSecretKeys) {
                let obj = new AIGWSimpleSecretKey();
                obj.deserialize(params.BoundModelSecretKeys[z]);
                this.BoundModelSecretKeys.push(obj);
            }
        }

        if (params.BoundConsumerSecretKeys) {
            this.BoundConsumerSecretKeys = new Array();
            for (let z in params.BoundConsumerSecretKeys) {
                let obj = new AIGWSimpleSecretKey();
                obj.deserialize(params.BoundConsumerSecretKeys[z]);
                this.BoundConsumerSecretKeys.push(obj);
            }
        }
        this.CredentialGenerateType = 'CredentialGenerateType' in params ? params.CredentialGenerateType : null;
        this.CreationSource = 'CreationSource' in params ? params.CreationSource : null;
        this.BatchId = 'BatchId' in params ? params.BatchId : null;
        this.ExpireTime = 'ExpireTime' in params ? params.ExpireTime : null;
        this.ExpireDate = 'ExpireDate' in params ? params.ExpireDate : null;
        this.ExpireTimeZone = 'ExpireTimeZone' in params ? params.ExpireTimeZone : null;
        this.ReminderDays = 'ReminderDays' in params ? params.ReminderDays : null;
        this.ExpireVersion = 'ExpireVersion' in params ? params.ExpireVersion : null;
        this.ExpirationStatus = 'ExpirationStatus' in params ? params.ExpirationStatus : null;
        this.ExpirationSyncStatus = 'ExpirationSyncStatus' in params ? params.ExpirationSyncStatus : null;
        this.DisableReason = 'DisableReason' in params ? params.DisableReason : null;
        this.RecoveryTime = 'RecoveryTime' in params ? params.RecoveryTime : null;
        this.CanRevealSecretValue = 'CanRevealSecretValue' in params ? params.CanRevealSecretValue : null;

    }
}

/**
 * ModifyCloudNativeAPIGatewayLLMModelAPI response structure.
 * @class
 */
class ModifyCloudNativeAPIGatewayLLMModelAPIResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Whether it is successful.</p>
         * @type {boolean || null}
         */
        this.Result = null;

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
        this.Result = 'Result' in params ? params.Result : null;
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Cloud-native gateway service preview information.
 * @class
 */
class KongServicePreview extends  AbstractModel {
    constructor(){
        super();

        /**
         * Service ID.
         * @type {string || null}
         */
        this.ID = null;

        /**
         * Creation time.
         * @type {string || null}
         */
        this.CreatedTime = null;

        /**
         * Whether it is editable.
         * @type {boolean || null}
         */
        this.Editable = null;

        /**
         * Service name.
         * @type {string || null}
         */
        this.Name = null;

        /**
         * Request path.
         * @type {string || null}
         */
        this.Path = null;

        /**
         * Tag.
         * @type {Array.<string> || null}
         */
        this.Tags = null;

        /**
         * Backend configuration.
         * @type {KongUpstreamInfo || null}
         */
        this.UpstreamInfo = null;

        /**
         * Backend type.
         * @type {string || null}
         */
        this.UpstreamType = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.ID = 'ID' in params ? params.ID : null;
        this.CreatedTime = 'CreatedTime' in params ? params.CreatedTime : null;
        this.Editable = 'Editable' in params ? params.Editable : null;
        this.Name = 'Name' in params ? params.Name : null;
        this.Path = 'Path' in params ? params.Path : null;
        this.Tags = 'Tags' in params ? params.Tags : null;

        if (params.UpstreamInfo) {
            let obj = new KongUpstreamInfo();
            obj.deserialize(params.UpstreamInfo)
            this.UpstreamInfo = obj;
        }
        this.UpstreamType = 'UpstreamType' in params ? params.UpstreamType : null;

    }
}

/**
 * List of model access groups.
 * @class
 */
class AIGWMAGList extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Total.</p>
         * @type {number || null}
         */
        this.TotalCount = null;

        /**
         * <p>MAG list.</p>
         * @type {Array.<AIGWMAGInfo> || null}
         */
        this.MagList = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.TotalCount = 'TotalCount' in params ? params.TotalCount : null;

        if (params.MagList) {
            this.MagList = new Array();
            for (let z in params.MagList) {
                let obj = new AIGWMAGInfo();
                obj.deserialize(params.MagList[z]);
                this.MagList.push(obj);
            }
        }

    }
}

/**
 * CreateCloudNativeAPIGatewayLLMModelService response structure.
 * @class
 */
class CreateCloudNativeAPIGatewayLLMModelServiceResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Whether it is successful.</p>
         * @type {boolean || null}
         */
        this.Result = null;

        /**
         * <p>ModelService ID, which is a globally unique identifier.</p>
         * @type {string || null}
         */
        this.ModelServiceId = null;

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
        this.Result = 'Result' in params ? params.Result : null;
        this.ModelServiceId = 'ModelServiceId' in params ? params.ModelServiceId : null;
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * UpdateCloudNativeAPIGatewayMCPTools request structure.
 * @class
 */
class UpdateCloudNativeAPIGatewayMCPToolsRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Gateway instance ID.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>MCP Server ID</p>
         * @type {string || null}
         */
        this.MCPServerId = null;

        /**
         * <p>List of MCP Tools to import.</p>
         * @type {Array.<CNAPIGwMCPTool> || null}
         */
        this.Tools = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.MCPServerId = 'MCPServerId' in params ? params.MCPServerId : null;

        if (params.Tools) {
            this.Tools = new Array();
            for (let z in params.Tools) {
                let obj = new CNAPIGwMCPTool();
                obj.deserialize(params.Tools[z]);
                this.Tools.push(obj);
            }
        }

    }
}

/**
 * RemoveCloudNativeAPIGatewayConsumerInGroup request structure.
 * @class
 */
class RemoveCloudNativeAPIGatewayConsumerInGroupRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * Gateway instance ID
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>Consumer group ID (starting with cg-).</p>
         * @type {string || null}
         */
        this.ConsumerGroupId = null;

        /**
         * <p>List of consumer IDs, with a length of 1 to 10.</p>
         * @type {Array.<string> || null}
         */
        this.ConsumerIds = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.ConsumerGroupId = 'ConsumerGroupId' in params ? params.ConsumerGroupId : null;
        this.ConsumerIds = 'ConsumerIds' in params ? params.ConsumerIds : null;

    }
}

/**
 * MCP routing Header rule object.
 * @class
 */
class AIGWHeaderRule extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Header Key.</p>
         * @type {string || null}
         */
        this.Key = null;

        /**
         * <p>Header matching rule.</p><p>Enumeration values:</p><ul><li>Exact</li><li>Prefix</li><li>Regex</li></ul>
         * @type {string || null}
         */
        this.MatchType = null;

        /**
         * <p>Value to match for the Header.</p>
         * @type {string || null}
         */
        this.Value = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Key = 'Key' in params ? params.Key : null;
        this.MatchType = 'MatchType' in params ? params.MatchType : null;
        this.Value = 'Value' in params ? params.Value : null;

    }
}

/**
 * Fixed unit price billing item for the model, sharing the top-level PriceUnit.
 * @class
 */
class AIGWLLMModelPriceBillingItem extends  AbstractModel {
    constructor(){
        super();

        /**
         * Code of the fixed billable item returned by the catalog. Custom condition expressions are not supported.
         * @type {string || null}
         */
        this.ItemCode = null;

        /**
         * Non-negative decimal string of the unit price in CNY, with up to 8 integer digits and 8 decimal digits. Zero price is allowed. Scientific notation is not supported.
         * @type {string || null}
         */
        this.Price = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.ItemCode = 'ItemCode' in params ? params.ItemCode : null;
        this.Price = 'Price' in params ? params.Price : null;

    }
}

/**
 * DescribeCloudNativeAPIGatewayLLMCacheOverview response structure.
 * @class
 */
class DescribeCloudNativeAPIGatewayLLMCacheOverviewResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Summary of AI cache configuration.</p>
         * @type {AIGWLLMCacheConfigStatistics || null}
         */
        this.Result = null;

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

        if (params.Result) {
            let obj = new AIGWLLMCacheConfigStatistics();
            obj.deserialize(params.Result)
            this.Result = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * AI gateway custom Header credential configuration
 * @class
 */
class AIGWCustomHeaderCredentialConfig extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Header name.</p>
         * @type {string || null}
         */
        this.HeaderName = null;

        /**
         * <p>Header value.</p>
         * @type {string || null}
         */
        this.HeaderValue = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.HeaderName = 'HeaderName' in params ? params.HeaderName : null;
        this.HeaderValue = 'HeaderValue' in params ? params.HeaderValue : null;

    }
}

/**
 * Backend configuration of the service.
 * @class
 */
class KongUpstreamInfo extends  AbstractModel {
    constructor(){
        super();

        /**
         * Load balancing algorithm. Default value: round-robin. Other supported values: least-connections and consisten_hashing.
         * @type {string || null}
         */
        this.Algorithm = null;

        /**
         * Port of the CVM AS group.
         * @type {number || null}
         */
        this.AutoScalingCvmPort = null;

        /**
         * ID of the CVM AS group.
         * @type {string || null}
         */
        this.AutoScalingGroupID = null;

        /**
         * Lifecycle hook status of the CVM AS group.
         * @type {string || null}
         */
        this.AutoScalingHookStatus = null;

        /**
         * Status of the CVM TAT command used by the CVM AS group.
         * @type {string || null}
         */
        this.AutoScalingTatCmdStatus = null;

        /**
         * upstream health status. Valid values: HEALTHY, UNHEALTHY, HEALTHCHECKS_OFF, and NONE.
         * @type {string || null}
         */
        this.HealthStatus = null;

        /**
         * IP or domain name.
         * @type {string || null}
         */
        this.Host = null;

        /**
         * Namespace.
         * @type {string || null}
         */
        this.Namespace = null;

        /**
         * Port.
         * @type {number || null}
         */
        this.Port = null;

        /**
         * Exact type of the service source. Pass in the type when creating a service source.
         * @type {string || null}
         */
        this.RealSourceType = null;

        /**
         * Indicates whether CAM authentication is enabled for SCF. If this parameter is not specified, CAM authentication is enabled by default (true).
         * @type {boolean || null}
         */
        this.ScfCamAuthEnable = null;

        /**
         * Indicates whether Base64 encoding is enabled for SCF. The default value is false.
         * @type {boolean || null}
         */
        this.ScfIsBase64Encoded = null;

        /**
         * Indicates whether response integration is enabled for SCF. The default value is false.
         * @type {boolean || null}
         */
        this.ScfIsIntegratedResponse = null;

        /**
         * SCF function name.
         * @type {string || null}
         */
        this.ScfLambdaName = null;

        /**
         * SCF function version.
         * @type {string || null}
         */
        this.ScfLambdaQualifier = null;

        /**
         * SCF function namespace.
         * @type {string || null}
         */
        this.ScfNamespace = null;

        /**
         * SCF function type.
         * @type {string || null}
         */
        this.ScfType = null;

        /**
         * Name of the service in the registry or Kubernetes.
         * @type {string || null}
         */
        this.ServiceName = null;

        /**
         * Cold start time, in seconds.
         * @type {number || null}
         */
        this.SlowStart = null;

        /**
         * Service source ID.
         * @type {string || null}
         */
        this.SourceID = null;

        /**
         * Name of the service source.
         * @type {string || null}
         */
        this.SourceName = null;

        /**
         * Service source type.
         * @type {string || null}
         */
        this.SourceType = null;

        /**
         * Provided when the service backend type is IPList.
         * @type {Array.<KongTarget> || null}
         */
        this.Targets = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Algorithm = 'Algorithm' in params ? params.Algorithm : null;
        this.AutoScalingCvmPort = 'AutoScalingCvmPort' in params ? params.AutoScalingCvmPort : null;
        this.AutoScalingGroupID = 'AutoScalingGroupID' in params ? params.AutoScalingGroupID : null;
        this.AutoScalingHookStatus = 'AutoScalingHookStatus' in params ? params.AutoScalingHookStatus : null;
        this.AutoScalingTatCmdStatus = 'AutoScalingTatCmdStatus' in params ? params.AutoScalingTatCmdStatus : null;
        this.HealthStatus = 'HealthStatus' in params ? params.HealthStatus : null;
        this.Host = 'Host' in params ? params.Host : null;
        this.Namespace = 'Namespace' in params ? params.Namespace : null;
        this.Port = 'Port' in params ? params.Port : null;
        this.RealSourceType = 'RealSourceType' in params ? params.RealSourceType : null;
        this.ScfCamAuthEnable = 'ScfCamAuthEnable' in params ? params.ScfCamAuthEnable : null;
        this.ScfIsBase64Encoded = 'ScfIsBase64Encoded' in params ? params.ScfIsBase64Encoded : null;
        this.ScfIsIntegratedResponse = 'ScfIsIntegratedResponse' in params ? params.ScfIsIntegratedResponse : null;
        this.ScfLambdaName = 'ScfLambdaName' in params ? params.ScfLambdaName : null;
        this.ScfLambdaQualifier = 'ScfLambdaQualifier' in params ? params.ScfLambdaQualifier : null;
        this.ScfNamespace = 'ScfNamespace' in params ? params.ScfNamespace : null;
        this.ScfType = 'ScfType' in params ? params.ScfType : null;
        this.ServiceName = 'ServiceName' in params ? params.ServiceName : null;
        this.SlowStart = 'SlowStart' in params ? params.SlowStart : null;
        this.SourceID = 'SourceID' in params ? params.SourceID : null;
        this.SourceName = 'SourceName' in params ? params.SourceName : null;
        this.SourceType = 'SourceType' in params ? params.SourceType : null;

        if (params.Targets) {
            this.Targets = new Array();
            for (let z in params.Targets) {
                let obj = new KongTarget();
                obj.deserialize(params.Targets[z]);
                this.Targets.push(obj);
            }
        }

    }
}

/**
 * ModifyCloudNativeAPIGatewayMCPServerACL request structure.
 * @class
 */
class ModifyCloudNativeAPIGatewayMCPServerACLRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Gateway instance ID.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>MCP service ID.</p>
         * @type {string || null}
         */
        this.ServerId = null;

        /**
         * <p>ACL type.</p><p>Enumeration values:</p><ul><li>None: Disable</li><li>Allow: Allowlist</li><li>Deny: Blocklist</li></ul><p>Default value: None</p>
         * @type {string || null}
         */
        this.ACLType = null;

        /**
         * <p>List of consumer IDs to associate.</p>
         * @type {Array.<string> || null}
         */
        this.ACLConsumerIds = null;

        /**
         * <p>List of consumer group IDs to associate.</p>
         * @type {Array.<string> || null}
         */
        this.ACLConsumerGroupIds = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.ServerId = 'ServerId' in params ? params.ServerId : null;
        this.ACLType = 'ACLType' in params ? params.ACLType : null;
        this.ACLConsumerIds = 'ACLConsumerIds' in params ? params.ACLConsumerIds : null;
        this.ACLConsumerGroupIds = 'ACLConsumerGroupIds' in params ? params.ACLConsumerGroupIds : null;

    }
}

/**
 * Custom guardrail policy.
 * @class
 */
class CustomGuardrailPolicy extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Policy ID.</p>
         * @type {string || null}
         */
        this.PolicyId = null;

        /**
         * <p>Policy name.</p>
         * @type {string || null}
         */
        this.Name = null;

        /**
         * <p>Policy description.</p>
         * @type {string || null}
         */
        this.Description = null;

        /**
         * <p>Expected enablement status of the policy. To check whether it actually takes effect, check EffectiveEnabled and SyncStatus.</p>
         * @type {boolean || null}
         */
        this.Enabled = null;

        /**
         * <p>Current control plane calculated value. It is true when Enabled=true and SyncStatus=synced. It does not mean that a real service request has passed review, nor does it replace DP synchronization/link verification.</p>
         * @type {boolean || null}
         */
        this.EffectiveEnabled = null;

        /**
         * <p>Review service configuration.</p>
         * @type {CustomGuardrailServiceConfig || null}
         */
        this.ServiceConfig = null;

        /**
         * <p>Desensitized view for review engine authentication. Only the authentication type, Header name, and key existence status are returned. ApiKey is not returned.</p>
         * @type {CustomGuardrailAuthConfig || null}
         */
        this.AuthConfig = null;

        /**
         * <p>Review response determination configuration.</p>
         * @type {CustomGuardrailDecisionConfig || null}
         */
        this.DecisionConfig = null;

        /**
         * <p>Processing action configuration.</p>
         * @type {CustomGuardrailBehaviorConfig || null}
         */
        this.BehaviorConfig = null;

        /**
         * <p>Filtering and sampling configuration.</p>
         * @type {CustomGuardrailFilterConfig || null}
         */
        this.FilterConfig = null;

        /**
         * <p>Effective scope.</p>
         * @type {CustomGuardrailScope || null}
         */
        this.Scope = null;

        /**
         * <p>Binding and plugin projection information from the business resource to Kong Route. One business resource may correspond to multiple Routes.</p>
         * @type {Array.<CustomGuardrailPolicyBinding> || null}
         */
        this.Bindings = null;

        /**
         * <p>Synchronization status. pending: pending synchronization. synced: this configuration synchronization is completed. partial: some resources failed. failed: failed. This field needs to be used together with FailedResources/SyncError. synced does not mean that end-to-end service verification is completed for all data plane instances.</p>
         * @type {string || null}
         */
        this.SyncStatus = null;

        /**
         * <p>Summary of configuration synchronization errors. This field may be omitted if there are no errors.</p>
         * @type {string || null}
         */
        this.SyncError = null;

        /**
         * <p>Creation time.</p>
         * @type {string || null}
         */
        this.CreateTime = null;

        /**
         * <p>Last modification time.</p>
         * @type {string || null}
         */
        this.ModificationTime = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.PolicyId = 'PolicyId' in params ? params.PolicyId : null;
        this.Name = 'Name' in params ? params.Name : null;
        this.Description = 'Description' in params ? params.Description : null;
        this.Enabled = 'Enabled' in params ? params.Enabled : null;
        this.EffectiveEnabled = 'EffectiveEnabled' in params ? params.EffectiveEnabled : null;

        if (params.ServiceConfig) {
            let obj = new CustomGuardrailServiceConfig();
            obj.deserialize(params.ServiceConfig)
            this.ServiceConfig = obj;
        }

        if (params.AuthConfig) {
            let obj = new CustomGuardrailAuthConfig();
            obj.deserialize(params.AuthConfig)
            this.AuthConfig = obj;
        }

        if (params.DecisionConfig) {
            let obj = new CustomGuardrailDecisionConfig();
            obj.deserialize(params.DecisionConfig)
            this.DecisionConfig = obj;
        }

        if (params.BehaviorConfig) {
            let obj = new CustomGuardrailBehaviorConfig();
            obj.deserialize(params.BehaviorConfig)
            this.BehaviorConfig = obj;
        }

        if (params.FilterConfig) {
            let obj = new CustomGuardrailFilterConfig();
            obj.deserialize(params.FilterConfig)
            this.FilterConfig = obj;
        }

        if (params.Scope) {
            let obj = new CustomGuardrailScope();
            obj.deserialize(params.Scope)
            this.Scope = obj;
        }

        if (params.Bindings) {
            this.Bindings = new Array();
            for (let z in params.Bindings) {
                let obj = new CustomGuardrailPolicyBinding();
                obj.deserialize(params.Bindings[z]);
                this.Bindings.push(obj);
            }
        }
        this.SyncStatus = 'SyncStatus' in params ? params.SyncStatus : null;
        this.SyncError = 'SyncError' in params ? params.SyncError : null;
        this.CreateTime = 'CreateTime' in params ? params.CreateTime : null;
        this.ModificationTime = 'ModificationTime' in params ? params.ModificationTime : null;

    }
}

/**
 * DeleteCloudNativeAPIGatewayMCPRoute response structure.
 * @class
 */
class DeleteCloudNativeAPIGatewayMCPRouteResponse extends  AbstractModel {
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
 * DescribeAIGWCustomGuardrailPolicyList response structure.
 * @class
 */
class DescribeAIGWCustomGuardrailPolicyListResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>API business result, located in Response.Result of the complete TencentCloud API response. Even if Success is present, it must be determined separately. Response.RequestId is the identifier of this TencentCloud API request.</p>
         * @type {DescribeAIGWCustomGuardrailPolicyListResult || null}
         */
        this.Result = null;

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

        if (params.Result) {
            let obj = new DescribeAIGWCustomGuardrailPolicyListResult();
            obj.deserialize(params.Result)
            this.Result = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * DescribeCloudNativeAPIGatewayConsumer response structure.
 * @class
 */
class DescribeCloudNativeAPIGatewayConsumerResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Consumer details.</p>
         * @type {CNAPIGwConsumer || null}
         */
        this.Result = null;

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

        if (params.Result) {
            let obj = new CNAPIGwConsumer();
            obj.deserialize(params.Result)
            this.Result = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Default Kong route. Currently, it is used only in LLM ModelAPI-related interfaces.
 * @class
 */
class DefaultKongRoute extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Service name.</p>
         * @type {string || null}
         */
        this.Name = null;

        /**
         * <p>Service ID.</p>
         * @type {string || null}
         */
        this.ID = null;

        /**
         * <p>HTTP Method</p>
         * @type {Array.<string> || null}
         */
        this.Methods = null;

        /**
         * <p>Http Path</p>
         * @type {Array.<string> || null}
         */
        this.Paths = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Name = 'Name' in params ? params.Name : null;
        this.ID = 'ID' in params ? params.ID : null;
        this.Methods = 'Methods' in params ? params.Methods : null;
        this.Paths = 'Paths' in params ? params.Paths : null;

    }
}

/**
 * DeleteCloudNativeAPIGatewayMCPToolVersion response structure.
 * @class
 */
class DeleteCloudNativeAPIGatewayMCPToolVersionResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Result of deleting the mcp tool version.</p>
         * @type {boolean || null}
         */
        this.Result = null;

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
        this.Result = 'Result' in params ? params.Result : null;
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * ModifyCloudNativeAPIGatewayMCPToolACL response structure.
 * @class
 */
class ModifyCloudNativeAPIGatewayMCPToolACLResponse extends  AbstractModel {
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
 * Cloud-native gateway route information.
 * @class
 */
class KongRoutePreview extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Service ID.</p>
         * @type {string || null}
         */
        this.ID = null;

        /**
         * <p>Service name.</p>
         * @type {string || null}
         */
        this.Name = null;

        /**
         * <p>List of request methods.</p>
         * @type {Array.<string> || null}
         */
        this.Methods = null;

        /**
         * <p>List of route Paths.</p>
         * @type {Array.<string> || null}
         */
        this.Paths = null;

        /**
         * <p>List of route Hosts.</p>
         * @type {Array.<string> || null}
         */
        this.Hosts = null;

        /**
         * <p>Protocol list.</p>
         * @type {Array.<string> || null}
         */
        this.Protocols = null;

        /**
         * <p>Whether to retain the Host header.</p>
         * @type {boolean || null}
         */
        this.PreserveHost = null;

        /**
         * <p>HTTPS redirect status code.</p>
         * @type {number || null}
         */
        this.HttpsRedirectStatusCode = null;

        /**
         * <p>Whether to remove the path prefix.</p>
         * @type {boolean || null}
         */
        this.StripPath = null;

        /**
         * <p>Creation time.</p>
         * @type {string || null}
         */
        this.CreatedTime = null;

        /**
         * <p>Force https redirect.</p>
         * @type {boolean || null}
         */
        this.ForceHttps = null;

        /**
         * <p>Service name.</p>
         * @type {string || null}
         */
        this.ServiceName = null;

        /**
         * <p>Service ID.</p>
         * @type {string || null}
         */
        this.ServiceID = null;

        /**
         * <p>Destination port.</p>
         * @type {Array.<number> || null}
         */
        this.DestinationPorts = null;

        /**
         * <p>headers</p>
         * @type {Array.<KVMapping> || null}
         */
        this.Headers = null;

        /**
         * <p>Whether to cache the request body. Default value: true.</p>
         * @type {boolean || null}
         */
        this.RequestBuffering = null;

        /**
         * <p>Whether to cache the response body. Default value: true.</p>
         * @type {boolean || null}
         */
        this.ResponseBuffering = null;

        /**
         * <p>Regular expression priority.</p>
         * @type {number || null}
         */
        this.RegexPriority = null;

        /**
         * <p>Query string parameter.</p>
         * @type {Array.<KVMapping> || null}
         */
        this.QueryStringParameters = null;

        /**
         * <p>Route source.</p>
         * @type {string || null}
         */
        this.RouteSource = null;

        /**
         * <p>Business tags bound to the user (route/service tag grouping capability, excluding Kong internal tags). If no tags are bound, this field is an empty array or is not returned. Associated requirement: Route/service tag grouping management.</p>
         * @type {Array.<KongUserTagKV> || null}
         */
        this.Tags = null;

        /**
         * <p>Timeout period, in milliseconds.</p>
         * @type {number || null}
         */
        this.Timeout = null;

        /**
         * <p>Source of the route timeout configuration.</p>
         * @type {string || null}
         */
        this.TimeoutSource = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.ID = 'ID' in params ? params.ID : null;
        this.Name = 'Name' in params ? params.Name : null;
        this.Methods = 'Methods' in params ? params.Methods : null;
        this.Paths = 'Paths' in params ? params.Paths : null;
        this.Hosts = 'Hosts' in params ? params.Hosts : null;
        this.Protocols = 'Protocols' in params ? params.Protocols : null;
        this.PreserveHost = 'PreserveHost' in params ? params.PreserveHost : null;
        this.HttpsRedirectStatusCode = 'HttpsRedirectStatusCode' in params ? params.HttpsRedirectStatusCode : null;
        this.StripPath = 'StripPath' in params ? params.StripPath : null;
        this.CreatedTime = 'CreatedTime' in params ? params.CreatedTime : null;
        this.ForceHttps = 'ForceHttps' in params ? params.ForceHttps : null;
        this.ServiceName = 'ServiceName' in params ? params.ServiceName : null;
        this.ServiceID = 'ServiceID' in params ? params.ServiceID : null;
        this.DestinationPorts = 'DestinationPorts' in params ? params.DestinationPorts : null;

        if (params.Headers) {
            this.Headers = new Array();
            for (let z in params.Headers) {
                let obj = new KVMapping();
                obj.deserialize(params.Headers[z]);
                this.Headers.push(obj);
            }
        }
        this.RequestBuffering = 'RequestBuffering' in params ? params.RequestBuffering : null;
        this.ResponseBuffering = 'ResponseBuffering' in params ? params.ResponseBuffering : null;
        this.RegexPriority = 'RegexPriority' in params ? params.RegexPriority : null;

        if (params.QueryStringParameters) {
            this.QueryStringParameters = new Array();
            for (let z in params.QueryStringParameters) {
                let obj = new KVMapping();
                obj.deserialize(params.QueryStringParameters[z]);
                this.QueryStringParameters.push(obj);
            }
        }
        this.RouteSource = 'RouteSource' in params ? params.RouteSource : null;

        if (params.Tags) {
            this.Tags = new Array();
            for (let z in params.Tags) {
                let obj = new KongUserTagKV();
                obj.deserialize(params.Tags[z]);
                this.Tags.push(obj);
            }
        }
        this.Timeout = 'Timeout' in params ? params.Timeout : null;
        this.TimeoutSource = 'TimeoutSource' in params ? params.TimeoutSource : null;

    }
}

/**
 * CLB configuration. This parameter takes effect only when the service source (ServiceSource) is specified and SourceId is not empty.
 * @class
 */
class AIGWLoadBalanceConfig extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Load balancing type.</p><p>Valid values:</p><ul><li>RoundRobin: round robin</li><li>WeightedRoundRobin: weighted round robin</li><li>LeastConnections: least connections</li><li>Random: random</li></ul><p>Default value: RoundRobin.</p>
         * @type {string || null}
         */
        this.Algorithm = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Algorithm = 'Algorithm' in params ? params.Algorithm : null;

    }
}

/**
 * Synchronization failure information of custom guardrail resources.
 * @class
 */
class CustomGuardrailSyncFailure extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Resource type. If the error is at the policy level, this value is policy.</p>
         * @type {string || null}
         */
        this.ResourceType = null;

        /**
         * <p>Resource ID.</p>
         * @type {string || null}
         */
        this.ResourceId = null;

        /**
         * <p>Underlying Kong Route ID.</p>
         * @type {string || null}
         */
        this.RouteId = null;

        /**
         * <p>Error summary.</p>
         * @type {string || null}
         */
        this.Error = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.ResourceType = 'ResourceType' in params ? params.ResourceType : null;
        this.ResourceId = 'ResourceId' in params ? params.ResourceId : null;
        this.RouteId = 'RouteId' in params ? params.RouteId : null;
        this.Error = 'Error' in params ? params.Error : null;

    }
}

/**
 * Cloud-native gateway MCP backend information, for display purposes.
 * @class
 */
class AIGWMCPUpstreamInfoDetail extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Registry source ID.</p>
         * @type {string || null}
         */
        this.SourceId = null;

        /**
         * <p>Registry source name. This parameter is not required in the request and is only returned in the response.</p>
         * @type {string || null}
         */
        this.SourceName = null;

        /**
         * <p>Namespace.</p>
         * @type {string || null}
         */
        this.Namespace = null;

        /**
         * <p>Service id.</p>
         * @type {string || null}
         */
        this.MCPServerId = null;

        /**
         * <p>Protocol. This parameter is required when UpstreamType is Registry.</p><ul><li>http</li><li>https</li></ul>
         * @type {string || null}
         */
        this.Protocol = null;

        /**
         * <p>Domain name or ip.</p>
         * @type {string || null}
         */
        this.Host = null;

        /**
         * <p>Port.</p>
         * @type {number || null}
         */
        this.Port = null;

        /**
         * <p>Service id.</p>
         * @type {string || null}
         */
        this.ServiceId = null;

        /**
         * <p>Service name.</p>
         * @type {string || null}
         */
        this.ServiceName = null;

        /**
         * <p>Service group.</p>
         * @type {string || null}
         */
        this.ServiceGroup = null;

        /**
         * <p>mcp endpoint</p>
         * @type {string || null}
         */
        this.MCPEndpoint = null;

        /**
         * <p>SSE message path.</p>
         * @type {string || null}
         */
        this.MessageEndpoint = null;

        /**
         * <p>TLS configuration.</p>
         * @type {AIGWUpstreamTLSConfig || null}
         */
        this.TLSConfig = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.SourceId = 'SourceId' in params ? params.SourceId : null;
        this.SourceName = 'SourceName' in params ? params.SourceName : null;
        this.Namespace = 'Namespace' in params ? params.Namespace : null;
        this.MCPServerId = 'MCPServerId' in params ? params.MCPServerId : null;
        this.Protocol = 'Protocol' in params ? params.Protocol : null;
        this.Host = 'Host' in params ? params.Host : null;
        this.Port = 'Port' in params ? params.Port : null;
        this.ServiceId = 'ServiceId' in params ? params.ServiceId : null;
        this.ServiceName = 'ServiceName' in params ? params.ServiceName : null;
        this.ServiceGroup = 'ServiceGroup' in params ? params.ServiceGroup : null;
        this.MCPEndpoint = 'MCPEndpoint' in params ? params.MCPEndpoint : null;
        this.MessageEndpoint = 'MessageEndpoint' in params ? params.MessageEndpoint : null;

        if (params.TLSConfig) {
            let obj = new AIGWUpstreamTLSConfig();
            obj.deserialize(params.TLSConfig)
            this.TLSConfig = obj;
        }

    }
}

/**
 * Partial update configuration. Only explicitly provided fields are updated. Fields not passed are retained. Conditional required fields are validated against the merged complete policy, and you are not required to resend all configurations each time.
 * @class
 */
class CustomGuardrailAuthConfigPatch extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Valid authentication types are none, api_key, hmac, and oauth2. When modifying, existing credentials can continue to be used if omitted.</p>
         * @type {string || null}
         */
        this.AuthType = null;

        /**
         * <p>Partial update: Omit this field to retain the original value. If explicitly specified, it must meet the enumeration and conditional required constraints. A valid HTTP Header name required when AuthType=api_key, for example, X-Audit-Key or Authorization. Protocol-reserved headers are not allowed. It must not be specified when AuthType=none.</p>
         * @type {string || null}
         */
        this.HeaderName = null;

        /**
         * <p>Partial update: Omit this field to retain the original value. If explicitly specified, it must meet the enumeration and conditional required constraints. Required when AuthType=api_key. It is sent as the complete Header value as-is. For Bearer, the caller must include the prefix. When modifying, omit this field to continue using the saved key. HasApiKey cannot be used as a substitute for the actual key.</p>
         * @type {string || null}
         */
        this.ApiKey = null;

        /**
         * <p>true indicates clearing the saved key. It cannot be passed together with ApiKey. If only ClearApiKey=true is passed, the authentication type is also switched to none and the authentication Header is cleared. You can also clear the existing key by setting AuthType=none.</p><p>Omit this field to retain the original value when modifying.</p>
         * @type {boolean || null}
         */
        this.ClearApiKey = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.AuthType = 'AuthType' in params ? params.AuthType : null;
        this.HeaderName = 'HeaderName' in params ? params.HeaderName : null;
        this.ApiKey = 'ApiKey' in params ? params.ApiKey : null;
        this.ClearApiKey = 'ClearApiKey' in params ? params.ClearApiKey : null;

    }
}

/**
 * Custom guardrail filtering and sampling configuration.
 * @class
 */
class CustomGuardrailFilterConfig extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Streaming filter for the request direction: all (default at creation), streaming, or non_streaming. It is identified based on the streaming intent/protocol of the request. When it cannot be reliably determined, the request conservatively remains eligible for review. This field should not be relied upon for strong isolation.</p>
         * @type {string || null}
         */
        this.RequestStreamMode = null;

        /**
         * <p>Streaming filter for the response direction: all (default at creation), streaming, or non_streaming. Enabling output review and selecting streaming can be used for SSE response review. This field does not set the window size or chunking step.</p>
         * @type {string || null}
         */
        this.ResponseStreamMode = null;

        /**
         * <p>Keywords that trigger request review. A maximum of 64 items is allowed. Each item must be non-empty and can contain up to 128 characters. Default []. When empty, no keyword filtering is applied. When non-empty, review is triggered only when the conditions of KeywordMatchMode are met. This is not a local blocklist of prohibited words.</p>
         * @type {Array.<string> || null}
         */
        this.RequestKeywords = null;

        /**
         * <p>Keywords that trigger response review. A maximum of 64 items is allowed. Each item must be non-empty and can contain up to 128 characters. Default []. When empty, no keyword filtering is applied. Streaming review performs filtering by incremental review units, and does not mean waiting for the complete response before making a unified judgment.</p>
         * @type {Array.<string> || null}
         */
        this.ResponseKeywords = null;

        /**
         * <p>Keyword match mode: any means any keyword is matched (default at creation); all means all keywords are matched. Matching is performed by literal substring, not regular expressions.</p>
         * @type {string || null}
         */
        this.KeywordMatchMode = null;

        /**
         * <p>Whether keyword matching is case-sensitive. Default value at creation: false.</p>
         * @type {boolean || null}
         */
        this.KeywordCaseSensitive = null;

        /**
         * <p>Whether to enable review sampling. Default value at creation: false (no skipping based on the sampling rate). Sampling is applied together with direction, streaming, and keyword filtering. Enabling low-rate sampling means that content not selected by sampling will not be sent for review.</p>
         * @type {boolean || null}
         */
        this.SamplingEnabled = null;

        /**
         * <p>Sampling ratio for request review. Value range: 0–1. Default value at creation: 1. Used when SamplingEnabled=true. 0 means no sampling, 1 means full sampling, and 0.1 means 10%. Do not enter the integer 10.</p>
         * @type {number || null}
         */
        this.RequestSamplingRate = null;

        /**
         * <p>Sampling ratio for response review. Value range: 0–1. Default value at creation: 1. Used when SamplingEnabled=true. The same sampling decision is maintained for the entire response stream of a request, rather than sampling each SSE network chunk independently.</p>
         * @type {number || null}
         */
        this.ResponseSamplingRate = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.RequestStreamMode = 'RequestStreamMode' in params ? params.RequestStreamMode : null;
        this.ResponseStreamMode = 'ResponseStreamMode' in params ? params.ResponseStreamMode : null;
        this.RequestKeywords = 'RequestKeywords' in params ? params.RequestKeywords : null;
        this.ResponseKeywords = 'ResponseKeywords' in params ? params.ResponseKeywords : null;
        this.KeywordMatchMode = 'KeywordMatchMode' in params ? params.KeywordMatchMode : null;
        this.KeywordCaseSensitive = 'KeywordCaseSensitive' in params ? params.KeywordCaseSensitive : null;
        this.SamplingEnabled = 'SamplingEnabled' in params ? params.SamplingEnabled : null;
        this.RequestSamplingRate = 'RequestSamplingRate' in params ? params.RequestSamplingRate : null;
        this.ResponseSamplingRate = 'ResponseSamplingRate' in params ? params.ResponseSamplingRate : null;

    }
}

/**
 * Default price used when time-based pricing does not match any time period.
 * @class
 */
class AIGWModelPriceDefaultPrice extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Model input unit price.</p>
         * @type {string || null}
         */
        this.InputPrice = null;

        /**
         * <p>Model cache hit input unit price.</p>
         * @type {string || null}
         */
        this.CachedInputPrice = null;

        /**
         * <p>Model output unit price.</p>
         * @type {string || null}
         */
        this.OutputPrice = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.InputPrice = 'InputPrice' in params ? params.InputPrice : null;
        this.CachedInputPrice = 'CachedInputPrice' in params ? params.CachedInputPrice : null;
        this.OutputPrice = 'OutputPrice' in params ? params.OutputPrice : null;

    }
}

/**
 * DescribeAIGWConsumerGroupAIQuotaAllocation response structure.
 * @class
 */
class DescribeAIGWConsumerGroupAIQuotaAllocationResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Result of querying quota allocation suggestions for consumer groups.</p>
         * @type {AIGWConsumerGroupAIQuotaAllocationResult || null}
         */
        this.Result = null;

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

        if (params.Result) {
            let obj = new AIGWConsumerGroupAIQuotaAllocationResult();
            obj.deserialize(params.Result)
            this.Result = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * mcp tool version information.
 * @class
 */
class AIGWMCPToolVersion extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Creation time.</p>
         * @type {string || null}
         */
        this.CreateTime = null;

        /**
         * <p>Creator.</p>
         * @type {string || null}
         */
        this.Creator = null;

        /**
         * <p>Whether it is effective.</p>
         * @type {boolean || null}
         */
        this.IsActive = null;

        /**
         * <p>Total parameters.</p>
         * @type {number || null}
         */
        this.TotalParam = null;

        /**
         * <p>Version number.</p>
         * @type {string || null}
         */
        this.Version = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.CreateTime = 'CreateTime' in params ? params.CreateTime : null;
        this.Creator = 'Creator' in params ? params.Creator : null;
        this.IsActive = 'IsActive' in params ? params.IsActive : null;
        this.TotalParam = 'TotalParam' in params ? params.TotalParam : null;
        this.Version = 'Version' in params ? params.Version : null;

    }
}

/**
 * Custom guardrail business resource reference.
 * @class
 */
class CustomGuardrailResourceRef extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Business resource type to be reviewed: model_api (Model API); mcp_server (MCP Server, currently supporting Streamable HTTP); agent_api (Agent API, currently supporting A2A).</p>
         * @type {string || null}
         */
        this.ResourceType = null;

        /**
         * <p>ID of the managed business resource of the above type. It can be obtained from DescribeAIGWCustomGuardrailBindableResources. It is neither the review engine ServiceId nor the Kong RouteId. Use the ID returned by the API as is.</p>
         * @type {string || null}
         */
        this.ResourceId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.ResourceType = 'ResourceType' in params ? params.ResourceType : null;
        this.ResourceId = 'ResourceId' in params ? params.ResourceId : null;

    }
}

/**
 * ModifyCloudNativeAPIGatewayAIServiceSource response structure.
 * @class
 */
class ModifyCloudNativeAPIGatewayAIServiceSourceResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Response result of service source modification.</p>
         * @type {AIGWModifyAIServiceSourceResult || null}
         */
        this.Result = null;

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

        if (params.Result) {
            let obj = new AIGWModifyAIServiceSourceResult();
            obj.deserialize(params.Result)
            this.Result = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * AI gateway LLM health check configuration
 * @class
 */
class AIGWLLMHealthCheckSetting extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Failure threshold for health checks.</p>
         * @type {number || null}
         */
        this.HealthCheckFailThreshold = null;

        /**
         * <p>Health check interval.</p>
         * @type {number || null}
         */
        this.HealthCheckIntervalSecond = null;

        /**
         * <p>Recovery threshold for health checks.</p>
         * @type {number || null}
         */
        this.HealthCheckRecoverThreshold = null;

        /**
         * <p>Health check timeout period.</p>
         * @type {number || null}
         */
        this.HealthCheckTimeout = null;

        /**
         * <p>Health check path.</p>
         * @type {string || null}
         */
        this.HealthCheckPath = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.HealthCheckFailThreshold = 'HealthCheckFailThreshold' in params ? params.HealthCheckFailThreshold : null;
        this.HealthCheckIntervalSecond = 'HealthCheckIntervalSecond' in params ? params.HealthCheckIntervalSecond : null;
        this.HealthCheckRecoverThreshold = 'HealthCheckRecoverThreshold' in params ? params.HealthCheckRecoverThreshold : null;
        this.HealthCheckTimeout = 'HealthCheckTimeout' in params ? params.HealthCheckTimeout : null;
        this.HealthCheckPath = 'HealthCheckPath' in params ? params.HealthCheckPath : null;

    }
}

/**
 * AI GW Sensitive Word Route
 * @class
 */
class AIGWSensitiveWordRoute extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Whether to enable the feature.</p>
         * @type {boolean || null}
         */
        this.Enabled = null;

        /**
         * <p>List of model API IDs.</p>
         * @type {Array.<string> || null}
         */
        this.ModelServiceRefs = null;

        /**
         * <p>The query API returns a list of model API names.</p>
         * @type {Array.<string> || null}
         */
        this.ModelServiceNames = null;

        /**
         * <p>Routing method.</p><p>Valid values:</p><ul><li>Weighted: weighted routing</li><li>ModelName: routing by model name</li></ul>
         * @type {Array.<string> || null}
         */
        this.SelectedTypes = null;

        /**
         * <p>Weighted routing configuration.</p>
         * @type {Array.<CloudNativeAPIGatewayLLMModelServiceRouteWeightedStrategy> || null}
         */
        this.WeightedConfig = null;

        /**
         * <p>Route configuration by route name.</p>
         * @type {Array.<CloudNativeAPIGatewayLLMModelServiceRouteModelNameStrategy> || null}
         */
        this.ModelNameConfig = null;

        /**
         * <p>Standard model name for direct selection of a single model in sensitive word routing. It can be set only when Enabled=true, SelectedTypes is empty, and ModelServiceRefs contains only one model service. When the Weighted or ModelName policy is used, enter the name in the corresponding configuration entry. It can be configured only for TIONE model services. A non-empty value can contain up to 256 bytes and supports Chinese characters, English letters, digits, underscores, and hyphens. It must start with a Chinese character, English letter, or digit. Different model APIs within the same gateway cannot use the same standard model name. If the same model service is configured in multiple places within the same model API, the standard model name must be consistent.</p>
         * @type {string || null}
         */
        this.StandardModelName = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Enabled = 'Enabled' in params ? params.Enabled : null;
        this.ModelServiceRefs = 'ModelServiceRefs' in params ? params.ModelServiceRefs : null;
        this.ModelServiceNames = 'ModelServiceNames' in params ? params.ModelServiceNames : null;
        this.SelectedTypes = 'SelectedTypes' in params ? params.SelectedTypes : null;

        if (params.WeightedConfig) {
            this.WeightedConfig = new Array();
            for (let z in params.WeightedConfig) {
                let obj = new CloudNativeAPIGatewayLLMModelServiceRouteWeightedStrategy();
                obj.deserialize(params.WeightedConfig[z]);
                this.WeightedConfig.push(obj);
            }
        }

        if (params.ModelNameConfig) {
            this.ModelNameConfig = new Array();
            for (let z in params.ModelNameConfig) {
                let obj = new CloudNativeAPIGatewayLLMModelServiceRouteModelNameStrategy();
                obj.deserialize(params.ModelNameConfig[z]);
                this.ModelNameConfig.push(obj);
            }
        }
        this.StandardModelName = 'StandardModelName' in params ? params.StandardModelName : null;

    }
}

/**
 * DescribeCloudNativeAPIGatewayMCPServerACL request structure.
 * @class
 */
class DescribeCloudNativeAPIGatewayMCPServerACLRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Gateway instance ID.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>MCP service ID.</p>
         * @type {string || null}
         */
        this.ServerId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.ServerId = 'ServerId' in params ? params.ServerId : null;

    }
}

/**
 * Cross-service downgrade configuration.
 * @class
 */
class AIGWCrossServiceFallbackConfig extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Trigger condition.</p><p>Enumeration values:</p><ul><li>ServiceUnavailable: service unavailable</li><li>ConnectionTimeout: connection timed out</li><li>RateLimited: rate limited</li></ul>
         * @type {Array.<string> || null}
         */
        this.TriggerConditions = null;

        /**
         * <p>Fallback service chain.</p>
         * @type {Array.<AIGWFallbackServiceItem> || null}
         */
        this.FallbackServiceChain = null;

        /**
         * <p>Quota downgrade trigger configuration.</p>
         * @type {AIGWLLMQuotaFallbackTrigger || null}
         */
        this.QuotaFallbackTrigger = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.TriggerConditions = 'TriggerConditions' in params ? params.TriggerConditions : null;

        if (params.FallbackServiceChain) {
            this.FallbackServiceChain = new Array();
            for (let z in params.FallbackServiceChain) {
                let obj = new AIGWFallbackServiceItem();
                obj.deserialize(params.FallbackServiceChain[z]);
                this.FallbackServiceChain.push(obj);
            }
        }

        if (params.QuotaFallbackTrigger) {
            let obj = new AIGWLLMQuotaFallbackTrigger();
            obj.deserialize(params.QuotaFallbackTrigger)
            this.QuotaFallbackTrigger = obj;
        }

    }
}

/**
 * IP allowlist/blocklist configuration.
 * @class
 */
class AIGWLLMIPRestrictionResult extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Whether to enable the feature.</p>
         * @type {boolean || null}
         */
        this.Enable = null;

        /**
         * <p>Restriction type.</p><p>Enumeration values:</p><ul><li>whiteList: allowlist</li><li>blackList: blocklist</li></ul>
         * @type {string || null}
         */
        this.RestrictionType = null;

        /**
         * <p>List of IPs or CIDRs. Each item must be a valid IP/CIDR (IPv4/IPv6 supported).</p>
         * @type {Array.<string> || null}
         */
        this.AddressList = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Enable = 'Enable' in params ? params.Enable : null;
        this.RestrictionType = 'RestrictionType' in params ? params.RestrictionType : null;
        this.AddressList = 'AddressList' in params ? params.AddressList : null;

    }
}

/**
 * CreateCloudNativeAPIGatewaySecretKey request structure.
 * @class
 */
class CreateCloudNativeAPIGatewaySecretKeyRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Instance ID.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>Key generation method.</p><p>Valid values:</p><ul><li>System: Automatically generated by the system</li><li>Custom: User-defined (SecretValue required)</li><li>KMS: Uses a KMS key (KmsKeyName and KmsKeyVersion required)</li></ul>
         * @type {string || null}
         */
        this.GenerateType = null;

        /**
         * <p>Secret key name, 2-60 characters.</p>
         * @type {string || null}
         */
        this.Name = null;

        /**
         * <p>Resource type to which the key belongs.</p><p>Enumeration values:</p><ul><li>Consumer: Consumer</li><li>ModelService: Model service</li></ul>
         * @type {string || null}
         */
        this.ResourceType = null;

        /**
         * <p>Key protocol type.</p><p>Enumeration values:</p><ul><li>ApiKey</li><li>Basic</li><li>Hmac</li><li>OAuth2</li><li>JWT</li></ul>
         * @type {string || null}
         */
        this.SecretType = null;

        /**
         * <p>Secret key description. Up to 200 characters.</p>
         * @type {string || null}
         */
        this.Description = null;

        /**
         * <p>JWT credential configuration.</p>
         * @type {AIGWJWTCredentialConfig || null}
         */
        this.JWTCredentialConfig = null;

        /**
         * <p>KMS key name. Required when GenerateType=KMS.</p>
         * @type {string || null}
         */
        this.KmsKeyName = null;

        /**
         * <p>KMS key version. Required when GenerateType=KMS.</p>
         * @type {string || null}
         */
        this.KmsKeyVersion = null;

        /**
         * <p>OAuth2.0 credential configuration.</p>
         * @type {AIGWOAuthCredentialConfig || null}
         */
        this.OAuthCredentialConfig = null;

        /**
         * <p>OIDC credential configuration.</p>
         * @type {AIGWOIDCCredentialConfig || null}
         */
        this.OIDCCredentialConfig = null;

        /**
         * <p>Third-party platform type.</p><p>Enumeration values:</p><ul><li>Dify: Dify platform</li></ul>
         * @type {string || null}
         */
        this.Provider = null;

        /**
         * <p>Secret key value, 8-256 characters in length. Required when GenerateType=Custom.</p>
         * @type {string || null}
         */
        this.SecretValue = null;

        /**
         * <p>AK/SK credential configuration.</p>
         * @type {AIGWAKSKCredentialConfig || null}
         */
        this.AKSKCredentialConfig = null;

        /**
         * <p>CAM credential configuration.</p>
         * @type {AIGWCAMCredentialConfig || null}
         */
        this.CAMCredentialConfig = null;

        /**
         * <p>Bearer Token credential configuration.</p>
         * @type {AIGWBearerTokenCredentialConfig || null}
         */
        this.BearerTokenCredentialConfig = null;

        /**
         * <p>Custom Header credential configuration.</p>
         * @type {AIGWCustomHeaderCredentialConfig || null}
         */
        this.CustomHeaderCredentialConfig = null;

        /**
         * <p>Custom Query parameter credential configuration.</p>
         * @type {AIGWQueryParamCredentialConfig || null}
         */
        this.QueryParamCredentialConfig = null;

        /**
         * <p>Basic Auth credential configuration.</p>
         * @type {AIGWBasicCredentialConfig || null}
         */
        this.BasicCredentialConfig = null;

        /**
         * <p>Validity configuration for consumer private API keys. Supported only when the gateway version is &gt;= 3.9.9. If omitted, the default is 90 days in Asia/Shanghai (subject to server-side policy limits). For older versions, omission still means permanent, while explicitly passing this parameter is rejected. Cannot be null. Client-side expiration timestamps are not accepted. Configurable only when ResourceType=Consumer and SecretType=ApiKey. KMS validity is limited by server-side synchronization capabilities.</p>
         * @type {APIKeyValidity || null}
         */
        this.Validity = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.GenerateType = 'GenerateType' in params ? params.GenerateType : null;
        this.Name = 'Name' in params ? params.Name : null;
        this.ResourceType = 'ResourceType' in params ? params.ResourceType : null;
        this.SecretType = 'SecretType' in params ? params.SecretType : null;
        this.Description = 'Description' in params ? params.Description : null;

        if (params.JWTCredentialConfig) {
            let obj = new AIGWJWTCredentialConfig();
            obj.deserialize(params.JWTCredentialConfig)
            this.JWTCredentialConfig = obj;
        }
        this.KmsKeyName = 'KmsKeyName' in params ? params.KmsKeyName : null;
        this.KmsKeyVersion = 'KmsKeyVersion' in params ? params.KmsKeyVersion : null;

        if (params.OAuthCredentialConfig) {
            let obj = new AIGWOAuthCredentialConfig();
            obj.deserialize(params.OAuthCredentialConfig)
            this.OAuthCredentialConfig = obj;
        }

        if (params.OIDCCredentialConfig) {
            let obj = new AIGWOIDCCredentialConfig();
            obj.deserialize(params.OIDCCredentialConfig)
            this.OIDCCredentialConfig = obj;
        }
        this.Provider = 'Provider' in params ? params.Provider : null;
        this.SecretValue = 'SecretValue' in params ? params.SecretValue : null;

        if (params.AKSKCredentialConfig) {
            let obj = new AIGWAKSKCredentialConfig();
            obj.deserialize(params.AKSKCredentialConfig)
            this.AKSKCredentialConfig = obj;
        }

        if (params.CAMCredentialConfig) {
            let obj = new AIGWCAMCredentialConfig();
            obj.deserialize(params.CAMCredentialConfig)
            this.CAMCredentialConfig = obj;
        }

        if (params.BearerTokenCredentialConfig) {
            let obj = new AIGWBearerTokenCredentialConfig();
            obj.deserialize(params.BearerTokenCredentialConfig)
            this.BearerTokenCredentialConfig = obj;
        }

        if (params.CustomHeaderCredentialConfig) {
            let obj = new AIGWCustomHeaderCredentialConfig();
            obj.deserialize(params.CustomHeaderCredentialConfig)
            this.CustomHeaderCredentialConfig = obj;
        }

        if (params.QueryParamCredentialConfig) {
            let obj = new AIGWQueryParamCredentialConfig();
            obj.deserialize(params.QueryParamCredentialConfig)
            this.QueryParamCredentialConfig = obj;
        }

        if (params.BasicCredentialConfig) {
            let obj = new AIGWBasicCredentialConfig();
            obj.deserialize(params.BasicCredentialConfig)
            this.BasicCredentialConfig = obj;
        }

        if (params.Validity) {
            let obj = new APIKeyValidity();
            obj.deserialize(params.Validity)
            this.Validity = obj;
        }

    }
}

/**
 * ModifyAIGWCustomGuardrailPolicy request structure.
 * @class
 */
class ModifyAIGWCustomGuardrailPolicyRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Gateway instance ID.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>Policy ID.</p>
         * @type {string || null}
         */
        this.PolicyId = null;

        /**
         * <p>Policy name, 1 to 64 characters in length.</p>
         * @type {string || null}
         */
        this.Name = null;

        /**
         * <p>Policy description, up to 200 characters. Pass an empty string to clear it.</p>
         * @type {string || null}
         */
        this.Description = null;

        /**
         * <p>Whether to enable the policy.</p>
         * @type {boolean || null}
         */
        this.Enabled = null;

        /**
         * <p>Partial update configuration for the review service.</p>
         * @type {CustomGuardrailServiceConfigPatch || null}
         */
        this.ServiceConfig = null;

        /**
         * <p>Partial update configuration for review service authentication.</p>
         * @type {CustomGuardrailAuthConfigPatch || null}
         */
        this.AuthConfig = null;

        /**
         * <p>Partial update configuration for review response determination.</p>
         * @type {CustomGuardrailDecisionConfigPatch || null}
         */
        this.DecisionConfig = null;

        /**
         * <p>Partial update configuration for processing actions.</p>
         * @type {CustomGuardrailBehaviorConfigPatch || null}
         */
        this.BehaviorConfig = null;

        /**
         * <p>Partial update configuration for filtering and sampling.</p>
         * @type {CustomGuardrailFilterConfigPatch || null}
         */
        this.FilterConfig = null;

        /**
         * <p>Resource binding scope: global or resource. When modifying, pass the new complete scope instead of appending incrementally.</p>
         * @type {CustomGuardrailScopeInput || null}
         */
        this.Scope = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.PolicyId = 'PolicyId' in params ? params.PolicyId : null;
        this.Name = 'Name' in params ? params.Name : null;
        this.Description = 'Description' in params ? params.Description : null;
        this.Enabled = 'Enabled' in params ? params.Enabled : null;

        if (params.ServiceConfig) {
            let obj = new CustomGuardrailServiceConfigPatch();
            obj.deserialize(params.ServiceConfig)
            this.ServiceConfig = obj;
        }

        if (params.AuthConfig) {
            let obj = new CustomGuardrailAuthConfigPatch();
            obj.deserialize(params.AuthConfig)
            this.AuthConfig = obj;
        }

        if (params.DecisionConfig) {
            let obj = new CustomGuardrailDecisionConfigPatch();
            obj.deserialize(params.DecisionConfig)
            this.DecisionConfig = obj;
        }

        if (params.BehaviorConfig) {
            let obj = new CustomGuardrailBehaviorConfigPatch();
            obj.deserialize(params.BehaviorConfig)
            this.BehaviorConfig = obj;
        }

        if (params.FilterConfig) {
            let obj = new CustomGuardrailFilterConfigPatch();
            obj.deserialize(params.FilterConfig)
            this.FilterConfig = obj;
        }

        if (params.Scope) {
            let obj = new CustomGuardrailScopeInput();
            obj.deserialize(params.Scope)
            this.Scope = obj;
        }

    }
}

/**
 * ModifyCloudNativeAPIGatewayMCPToolACL request structure.
 * @class
 */
class ModifyCloudNativeAPIGatewayMCPToolACLRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Gateway instance ID.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>MCP service ID.</p>
         * @type {string || null}
         */
        this.ServerId = null;

        /**
         * <p>MCP tool ID.</p>
         * @type {string || null}
         */
        this.ToolId = null;

        /**
         * <p>Authentication type.</p><p>Valid values:</p><ul><li>None: Inherits the server authentication type.</li><li>Allow: Allowlist.</li><li>Deny: Blocklist.</li></ul>
         * @type {string || null}
         */
        this.ACLType = null;

        /**
         * <p>List of consumer IDs to associate.</p>
         * @type {Array.<string> || null}
         */
        this.ACLConsumerIds = null;

        /**
         * <p>List of consumer group IDs to associate.</p>
         * @type {Array.<string> || null}
         */
        this.ACLConsumerGroupIds = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.ServerId = 'ServerId' in params ? params.ServerId : null;
        this.ToolId = 'ToolId' in params ? params.ToolId : null;
        this.ACLType = 'ACLType' in params ? params.ACLType : null;
        this.ACLConsumerIds = 'ACLConsumerIds' in params ? params.ACLConsumerIds : null;
        this.ACLConsumerGroupIds = 'ACLConsumerGroupIds' in params ? params.ACLConsumerGroupIds : null;

    }
}

/**
 * Configuration for defining custom health checks for kong plugins.
 * @class
 */
class AIGWHealthCheckSetting extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Health check type.</p><p>Valid values:</p><ul><li>MCP: Standard MCP.</li><li>HTTP: HTTP.</li></ul>
         * @type {string || null}
         */
        this.HealthCheckType = null;

        /**
         * <p>Health check interval.</p>
         * @type {number || null}
         */
        this.HealthCheckIntervalSecond = null;

        /**
         * <p>Health check timeout period.</p>
         * @type {number || null}
         */
        this.HealthCheckTimeout = null;

        /**
         * <p>Failure threshold for health checks.</p>
         * @type {number || null}
         */
        this.HealthCheckFailThreshold = null;

        /**
         * <p>Recovery threshold for health checks.</p>
         * @type {number || null}
         */
        this.HealthCheckRecoverThreshold = null;

        /**
         * <p>Health check path.</p>
         * @type {string || null}
         */
        this.HealthCheckPath = null;

        /**
         * <p>Health check method.</p>
         * @type {string || null}
         */
        this.HealthCheckMethod = null;

        /**
         * <p>Custom status code range for health checks. Format of each item: ^\d{3}-\d{3}$. 200 ≤ start ≤ end ≤ 599. Up to 10 items.</p>
         * @type {Array.<string> || null}
         */
        this.HealthyHttpStatusRanges = null;

        /**
         * <p>Custom status code array for health checks. 200 ≤ code ≤ 599. Up to 20 items.</p>
         * @type {Array.<number> || null}
         */
        this.HealthyHttpStatuses = null;

        /**
         * <p>Status code mode.</p><p>Enumeration values:</p><ul><li>default: Built-in default determination (2xx). Non-empty sets are not accepted.</li><li>custom: Custom set. An empty set means no match. If not passed, the existing value is retained.</li></ul>
         * @type {string || null}
         */
        this.HealthyStatusMode = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.HealthCheckType = 'HealthCheckType' in params ? params.HealthCheckType : null;
        this.HealthCheckIntervalSecond = 'HealthCheckIntervalSecond' in params ? params.HealthCheckIntervalSecond : null;
        this.HealthCheckTimeout = 'HealthCheckTimeout' in params ? params.HealthCheckTimeout : null;
        this.HealthCheckFailThreshold = 'HealthCheckFailThreshold' in params ? params.HealthCheckFailThreshold : null;
        this.HealthCheckRecoverThreshold = 'HealthCheckRecoverThreshold' in params ? params.HealthCheckRecoverThreshold : null;
        this.HealthCheckPath = 'HealthCheckPath' in params ? params.HealthCheckPath : null;
        this.HealthCheckMethod = 'HealthCheckMethod' in params ? params.HealthCheckMethod : null;
        this.HealthyHttpStatusRanges = 'HealthyHttpStatusRanges' in params ? params.HealthyHttpStatusRanges : null;
        this.HealthyHttpStatuses = 'HealthyHttpStatuses' in params ? params.HealthyHttpStatuses : null;
        this.HealthyStatusMode = 'HealthyStatusMode' in params ? params.HealthyStatusMode : null;

    }
}

/**
 * DeleteCloudNativeAPIGatewayMCPRoute request structure.
 * @class
 */
class DeleteCloudNativeAPIGatewayMCPRouteRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Gateway ID.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>Route ID.</p>
         * @type {string || null}
         */
        this.RouteId = null;

        /**
         * <p>MCP Server ID</p>
         * @type {string || null}
         */
        this.ServerId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.RouteId = 'RouteId' in params ? params.RouteId : null;
        this.ServerId = 'ServerId' in params ? params.ServerId : null;

    }
}

/**
 * DeleteCloudNativeAPIGatewayLLMModelPrice request structure.
 * @class
 */
class DeleteCloudNativeAPIGatewayLLMModelPriceRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Gateway instance ID.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>Model price ID.</p>
         * @type {number || null}
         */
        this.Id = null;

        /**
         * <p>Model unit price configuration UUID.</p>
         * @type {string || null}
         */
        this.ModelPriceId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.Id = 'Id' in params ? params.Id : null;
        this.ModelPriceId = 'ModelPriceId' in params ? params.ModelPriceId : null;

    }
}

/**
 * Response structure of the quota modification API.
 * @class
 */
class AIGWModifyAIQuotaResult extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Whether the modification is successful.</p><p>Enumeration values:</p><ul><li>true: Modification succeeded</li><li>false: Modification failed</li></ul>
         * @type {boolean || null}
         */
        this.Success = null;

        /**
         * <p>Whether the Source field is modified.</p><p>Enumeration values:</p><ul><li>true: The Source field is modified</li><li>false: The Source field is not modified</li></ul>
         * @type {boolean || null}
         */
        this.SourceChanged = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Success = 'Success' in params ? params.Success : null;
        this.SourceChanged = 'SourceChanged' in params ? params.SourceChanged : null;

    }
}

/**
 * DescribeCloudNativeAPIGatewayMCPToolVersion response structure.
 * @class
 */
class DescribeCloudNativeAPIGatewayMCPToolVersionResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>json snapshot of the tool version.</p>
         * @type {string || null}
         */
        this.Result = null;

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
        this.Result = 'Result' in params ? params.Result : null;
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * DeleteCloudNativeAPIGatewayAIQuota request structure.
 * @class
 */
class DeleteCloudNativeAPIGatewayAIQuotaRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Gateway instance ID.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>Quota id.</p>
         * @type {string || null}
         */
        this.Id = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.Id = 'Id' in params ? params.Id : null;

    }
}

/**
 * ModifyCloudNativeAPIGatewayLLMModelService response structure.
 * @class
 */
class ModifyCloudNativeAPIGatewayLLMModelServiceResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Whether it is successful.</p>
         * @type {boolean || null}
         */
        this.Result = null;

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
        this.Result = 'Result' in params ? params.Result : null;
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * MCP Tool information.
 * @class
 */
class CNAPIGwMCPTool extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Name.</p>
         * @type {string || null}
         */
        this.Name = null;

        /**
         * <p>Display name.</p>
         * @type {string || null}
         */
        this.DisplayName = null;

        /**
         * <p>Method.</p><p>Enumeration values:</p><ul><li>GET</li><li>POST</li><li>PUT</li><li>DELETE</li><li>PATCH</li></ul>
         * @type {string || null}
         */
        this.Method = null;

        /**
         * <p>Description.</p>
         * @type {string || null}
         */
        this.Description = null;

        /**
         * <p>Tool id.</p>
         * @type {string || null}
         */
        this.ToolId = null;

        /**
         * <p>Message format.</p>
         * @type {string || null}
         */
        this.ContentType = null;

        /**
         * <p>Service id.</p>
         * @type {string || null}
         */
        this.ServiceId = null;

        /**
         * <p>Path.</p>
         * @type {string || null}
         */
        this.Path = null;

        /**
         * <p>Parameter.</p>
         * @type {Array.<CNAPIGwMCPToolParam> || null}
         */
        this.InputParams = null;

        /**
         * <p>Creation time.</p><p>Format: yyyy-MM-dd hh:mm:ss.</p>
         * @type {string || null}
         */
        this.CreateTime = null;

        /**
         * <p>Update time.</p><p>Parameter format: yyyy-MM-dd hh:mm:ss</p>
         * @type {string || null}
         */
        this.UpdateTime = null;

        /**
         * <p>tool status.</p><p>Enumeration values:</p><ul><li>Enable: Enable</li><li>Disable: Disable</li><li>Frozen: Frozen due to insufficient quota</li></ul>
         * @type {string || null}
         */
        this.Status = null;

        /**
         * <p>Current version number.</p>
         * @type {string || null}
         */
        this.CurrentVersion = null;

        /**
         * <p>Tool type.</p>
         * @type {string || null}
         */
        this.Type = null;

        /**
         * <p>Database configuration.</p>
         * @type {AIGWMCPToolDBConfig || null}
         */
        this.DatabaseConfig = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Name = 'Name' in params ? params.Name : null;
        this.DisplayName = 'DisplayName' in params ? params.DisplayName : null;
        this.Method = 'Method' in params ? params.Method : null;
        this.Description = 'Description' in params ? params.Description : null;
        this.ToolId = 'ToolId' in params ? params.ToolId : null;
        this.ContentType = 'ContentType' in params ? params.ContentType : null;
        this.ServiceId = 'ServiceId' in params ? params.ServiceId : null;
        this.Path = 'Path' in params ? params.Path : null;

        if (params.InputParams) {
            this.InputParams = new Array();
            for (let z in params.InputParams) {
                let obj = new CNAPIGwMCPToolParam();
                obj.deserialize(params.InputParams[z]);
                this.InputParams.push(obj);
            }
        }
        this.CreateTime = 'CreateTime' in params ? params.CreateTime : null;
        this.UpdateTime = 'UpdateTime' in params ? params.UpdateTime : null;
        this.Status = 'Status' in params ? params.Status : null;
        this.CurrentVersion = 'CurrentVersion' in params ? params.CurrentVersion : null;
        this.Type = 'Type' in params ? params.Type : null;

        if (params.DatabaseConfig) {
            let obj = new AIGWMCPToolDBConfig();
            obj.deserialize(params.DatabaseConfig)
            this.DatabaseConfig = obj;
        }

    }
}

/**
 * ModifyCloudNativeAPIGatewayAIServiceSource request structure.
 * @class
 */
class ModifyCloudNativeAPIGatewayAIServiceSourceRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Instance ID.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>Service source name.</p>
         * @type {string || null}
         */
        this.SourceName = null;

        /**
         * <p>Service source type.</p><p>Enumeration values:</p><ul><li>Registry: Common registry</li><li>MCPRegistry: MCP registry</li><li>DNS: Domain name service</li></ul>
         * @type {string || null}
         */
        this.SourceType = null;

        /**
         * <p>Service source id.</p>
         * @type {string || null}
         */
        this.SourceId = null;

        /**
         * <p>Description.</p>
         * @type {string || null}
         */
        this.Description = null;

        /**
         * <p>Source information.</p>
         * @type {CNAPIGwAIServiceSourceInfo || null}
         */
        this.SourceInfo = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.SourceName = 'SourceName' in params ? params.SourceName : null;
        this.SourceType = 'SourceType' in params ? params.SourceType : null;
        this.SourceId = 'SourceId' in params ? params.SourceId : null;
        this.Description = 'Description' in params ? params.Description : null;

        if (params.SourceInfo) {
            let obj = new CNAPIGwAIServiceSourceInfo();
            obj.deserialize(params.SourceInfo)
            this.SourceInfo = obj;
        }

    }
}

/**
 * ModifyCloudNativeAPIGatewayMCPRoute request structure.
 * @class
 */
class ModifyCloudNativeAPIGatewayMCPRouteRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Gateway ID.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>Route ID</p>
         * @type {string || null}
         */
        this.RouteId = null;

        /**
         * <p>MCP Server ID</p>
         * @type {string || null}
         */
        this.ServerId = null;

        /**
         * <p>Description.</p>
         * @type {string || null}
         */
        this.Description = null;

        /**
         * <p>Header matching rule.</p>
         * @type {Array.<AIGWHeaderRule> || null}
         */
        this.HeaderMatch = null;

        /**
         * <p>http method</p>
         * @type {Array.<string> || null}
         */
        this.Methods = null;

        /**
         * <p>Path.</p>
         * @type {string || null}
         */
        this.Path = null;

        /**
         * <p>Matching rule.</p><p>Enumeration values:</p><ul><li>Exact</li><li>Prefix</li><li>Regex</li></ul>
         * @type {string || null}
         */
        this.PathMatchType = null;

        /**
         * <p>Route priority.</p>
         * @type {number || null}
         */
        this.Priority = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.RouteId = 'RouteId' in params ? params.RouteId : null;
        this.ServerId = 'ServerId' in params ? params.ServerId : null;
        this.Description = 'Description' in params ? params.Description : null;

        if (params.HeaderMatch) {
            this.HeaderMatch = new Array();
            for (let z in params.HeaderMatch) {
                let obj = new AIGWHeaderRule();
                obj.deserialize(params.HeaderMatch[z]);
                this.HeaderMatch.push(obj);
            }
        }
        this.Methods = 'Methods' in params ? params.Methods : null;
        this.Path = 'Path' in params ? params.Path : null;
        this.PathMatchType = 'PathMatchType' in params ? params.PathMatchType : null;
        this.Priority = 'Priority' in params ? params.Priority : null;

    }
}

/**
 * DescribeCloudNativeAPIGatewayMCPToolsFromFile response structure.
 * @class
 */
class DescribeCloudNativeAPIGatewayMCPToolsFromFileResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Parsing result.</p>
         * @type {CNAPIGwParseMCPToolsResult || null}
         */
        this.Result = null;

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

        if (params.Result) {
            let obj = new CNAPIGwParseMCPToolsResult();
            obj.deserialize(params.Result)
            this.Result = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * DescribeCloudNativeAPIGatewayAIServiceSourceList response structure.
 * @class
 */
class DescribeCloudNativeAPIGatewayAIServiceSourceListResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>MCP Server list result.</p>
         * @type {CNAPIGwAIServiceSourceList || null}
         */
        this.Result = null;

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

        if (params.Result) {
            let obj = new CNAPIGwAIServiceSourceList();
            obj.deserialize(params.Result)
            this.Result = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * MCP routing object.
 * @class
 */
class AIGWMCPRoute extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Creation time.</p>
         * @type {string || null}
         */
        this.CreateTime = null;

        /**
         * <p>Route expression.</p>
         * @type {string || null}
         */
        this.Expression = null;

        /**
         * <p>Header matching rule.</p>
         * @type {Array.<AIGWHeaderRule> || null}
         */
        this.HeaderMatch = null;

        /**
         * <p>Whether it is the default route.</p><p>Enumeration values:</p><ul><li>true: Yes</li><li>false: No</li></ul>
         * @type {boolean || null}
         */
        this.IsDefault = null;

        /**
         * <p>http path</p>
         * @type {Array.<string> || null}
         */
        this.Methods = null;

        /**
         * <p>Route name.</p>
         * @type {string || null}
         */
        this.Name = null;

        /**
         * <p>Route path.</p>
         * @type {string || null}
         */
        this.Path = null;

        /**
         * <p>Path matching method.</p><p>Enumeration values:</p><ul><li>Exact</li><li>Prefix</li><li>Regex</li></ul>
         * @type {string || null}
         */
        this.PathMatchType = null;

        /**
         * <p>Priority.</p>
         * @type {number || null}
         */
        this.Priority = null;

        /**
         * <p>Route ID.</p>
         * @type {string || null}
         */
        this.RouteId = null;

        /**
         * <p>Enablement/disablement status.</p><p>Enumeration values:</p><ul><li>Enabled: Enable</li><li>Disabled: Disable</li></ul>
         * @type {string || null}
         */
        this.Status = null;

        /**
         * <p>Whether to enable the feature of retaining the original Host.</p>
         * @type {boolean || null}
         */
        this.PreserveHost = null;

        /**
         * <p>Route description.</p>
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
        this.CreateTime = 'CreateTime' in params ? params.CreateTime : null;
        this.Expression = 'Expression' in params ? params.Expression : null;

        if (params.HeaderMatch) {
            this.HeaderMatch = new Array();
            for (let z in params.HeaderMatch) {
                let obj = new AIGWHeaderRule();
                obj.deserialize(params.HeaderMatch[z]);
                this.HeaderMatch.push(obj);
            }
        }
        this.IsDefault = 'IsDefault' in params ? params.IsDefault : null;
        this.Methods = 'Methods' in params ? params.Methods : null;
        this.Name = 'Name' in params ? params.Name : null;
        this.Path = 'Path' in params ? params.Path : null;
        this.PathMatchType = 'PathMatchType' in params ? params.PathMatchType : null;
        this.Priority = 'Priority' in params ? params.Priority : null;
        this.RouteId = 'RouteId' in params ? params.RouteId : null;
        this.Status = 'Status' in params ? params.Status : null;
        this.PreserveHost = 'PreserveHost' in params ? params.PreserveHost : null;
        this.Description = 'Description' in params ? params.Description : null;

    }
}

/**
 * ACL status of all tools under the AI gateway mcp server.
 * @class
 */
class AIGWMCPToolACLListResult extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Allowlist/blocklist authentication type.</p><p>Valid values:</p><ul><li>None: No authentication.</li><li>Allow: Allowlist.</li><li>Deny: Blocklist.</li></ul>
         * @type {string || null}
         */
        this.ACLType = null;

        /**
         * <p>Data list.</p>
         * @type {Array.<AIGWMCPToolACLItem> || null}
         */
        this.DataList = null;

        /**
         * <p>Count.</p>
         * @type {number || null}
         */
        this.TotalCount = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.ACLType = 'ACLType' in params ? params.ACLType : null;

        if (params.DataList) {
            this.DataList = new Array();
            for (let z in params.DataList) {
                let obj = new AIGWMCPToolACLItem();
                obj.deserialize(params.DataList[z]);
                this.DataList.push(obj);
            }
        }
        this.TotalCount = 'TotalCount' in params ? params.TotalCount : null;

    }
}

/**
 * ExportAIGWCustomGuardrailHits response structure.
 * @class
 */
class ExportAIGWCustomGuardrailHitsResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>API business result, located in Response.Result of the complete TencentCloud API response. Even if Success is present, it must be determined separately. Response.RequestId is the identifier of this TencentCloud API request.</p>
         * @type {ExportAIGWCustomGuardrailHitsResult || null}
         */
        this.Result = null;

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

        if (params.Result) {
            let obj = new ExportAIGWCustomGuardrailHitsResult();
            obj.deserialize(params.Result)
            this.Result = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Authorized model access scope of AI gateway
 * @class
 */
class AIGWAuthModelScopeItem extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Authorized subject ID, such as consumer group or consumer.</p>
         * @type {string || null}
         */
        this.PrincipalId = null;

        /**
         * <p>Authorized subject name, such as consumer group or consumer.</p>
         * @type {string || null}
         */
        this.PrincipalName = null;

        /**
         * <p>Original configuration of model scope.</p>
         * @type {AIGWModelScope || null}
         */
        this.ModelScope = null;

        /**
         * <p>List of available model names after MAG expansion and order-preserving deduplication.</p>
         * @type {Array.<string> || null}
         */
        this.EffectiveModelNames = null;

        /**
         * <p>Final effective model and provider details.</p>
         * @type {Array.<AIGWAllowedModel> || null}
         */
        this.EffectiveAllowedModels = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.PrincipalId = 'PrincipalId' in params ? params.PrincipalId : null;
        this.PrincipalName = 'PrincipalName' in params ? params.PrincipalName : null;

        if (params.ModelScope) {
            let obj = new AIGWModelScope();
            obj.deserialize(params.ModelScope)
            this.ModelScope = obj;
        }
        this.EffectiveModelNames = 'EffectiveModelNames' in params ? params.EffectiveModelNames : null;

        if (params.EffectiveAllowedModels) {
            this.EffectiveAllowedModels = new Array();
            for (let z in params.EffectiveAllowedModels) {
                let obj = new AIGWAllowedModel();
                obj.deserialize(params.EffectiveAllowedModels[z]);
                this.EffectiveAllowedModels.push(obj);
            }
        }

    }
}

/**
 * Custom guardrail moderation response judgment configuration.
 * @class
 */
class CustomGuardrailDecisionConfigInput extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Only field_mapping (custom field mapping) is supported and must be explicitly specified. standard_v2, empty strings, or null are not allowed. This only determines how the review response is parsed. The gateway still encapsulates the review request using the unified Schema 2.0.</p>
         * @type {string || null}
         */
        this.ContractMode = null;

        /**
         * <p>You must explicitly specify default or response. Default uses BlockMessage. response uses FieldMapping.MessageFieldPath to read the message. If the value is missing or invalid, the default text is used. When set to default, BlockMessage is required. When set to response, MessageFieldPath is required.</p>
         * @type {string || null}
         */
        this.BlockMessageMode = null;

        /**
         * <p>Response field mapping required for custom mode. HitFieldPath and HitValue are required. When output replacement is enabled and the replacement field exists, replace takes priority. Otherwise, the hit field must exist and be a valid scalar of the same type. If the values are equal, block is applied. If they are not equal, allow is applied. A missing or invalid hit field is an invalid moderation response and cannot be treated as a safe pass.</p>
         * @type {CustomGuardrailFieldMappingInput || null}
         */
        this.FieldMapping = null;

        /**
         * <p>Default/fallback block message, 1 to 512 characters in length. It does not replace the Body. Required and cannot be blank when BlockMessageMode=default. It can be omitted when response mode is used for creation/draft testing, and the backend adds a system fallback message. When modifying, omit this field to retain the original value. An explicit empty value is not used to clear the message.</p>
         * @type {string || null}
         */
        this.BlockMessage = null;

        /**
         * <p>Whether to allow output content replacement. Defaults to false when omitted. When enabled and RewriteFieldPath is configured, if the field exists in the output moderation response, replace takes priority. It does not require HitFieldPath/HitValue to match, nor does it require the engine decision=replace. Only when the replacement field does not exist is the hit rule processed. Input is never replaced. observe only records and does not block or replace. An invalid replacement body is a moderation exception. For streaming, only the current unsent batch is replaced. Content that has already been sent cannot be withdrawn.</p>
         * @type {boolean || null}
         */
        this.RewriteEnabled = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.ContractMode = 'ContractMode' in params ? params.ContractMode : null;
        this.BlockMessageMode = 'BlockMessageMode' in params ? params.BlockMessageMode : null;

        if (params.FieldMapping) {
            let obj = new CustomGuardrailFieldMappingInput();
            obj.deserialize(params.FieldMapping)
            this.FieldMapping = obj;
        }
        this.BlockMessage = 'BlockMessage' in params ? params.BlockMessage : null;
        this.RewriteEnabled = 'RewriteEnabled' in params ? params.RewriteEnabled : null;

    }
}

/**
 * CreateCloudNativeAPIGatewayLLMModelPrice response structure.
 * @class
 */
class CreateCloudNativeAPIGatewayLLMModelPriceResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Result of creating the model unit price configuration.</p>
         * @type {AIGWLLMModelPriceCreationResult || null}
         */
        this.Result = null;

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

        if (params.Result) {
            let obj = new AIGWLLMModelPriceCreationResult();
            obj.deserialize(params.Result)
            this.Result = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * CreateCloudNativeAPIGatewayAIQuota request structure.
 * @class
 */
class CreateCloudNativeAPIGatewayAIQuotaRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Gateway instance id.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>Resource type.</p><p>Enumeration values:</p><ul><li>Consumer: Consumer</li><li>ConsumerGroup: Consumer group / organization node</li><li>ModelService: Model service</li></ul>
         * @type {string || null}
         */
        this.ResourceType = null;

        /**
         * <p>Quota type.</p><p>Enumeration values:</p><ul><li>RequestCount: number of requests</li><li>TotalToken: total number of tokens</li><li>Cost: cost</li></ul>
         * @type {string || null}
         */
        this.QuotaType = null;

        /**
         * <p>Quota period.</p><p>Enumeration values:</p><ul><li>Day: day</li><li>Week: week</li><li>Month: month</li><li>Year: year</li></ul>
         * @type {string || null}
         */
        this.PeriodUnit = null;

        /**
         * <p>Consumer ID. When ResourceType=ConsumerGroup, enter the organization node UUID.</p>
         * @type {string || null}
         */
        this.ResourceId = null;

        /**
         * <p>Start.</p>
         * @type {boolean || null}
         */
        this.Enabled = null;

        /**
         * <p>Quota.</p>
         * @type {number || null}
         */
        this.QuotaLimit = null;

        /**
         * <p>Quota exceeded behavior.</p><p>Enumeration values:</p><ul><li>Reject: rejects requests</li><li>AllowOverage: allows requests to exceed the quota</li></ul>
         * @type {string || null}
         */
        this.ExceedAction = null;

        /**
         * <p>Whether cache is counted.</p>
         * @type {string || null}
         */
        this.CacheHitStat = null;

        /**
         * <p>Sub-resource scope of a quota resource at the Consumer granularity.</p><p>Enumeration values:</p><ul><li>All: all sub-resources of a quota resource</li><li>Specified: specified sub-resources of a quota resource</li></ul><p>Required when switching the scope (All/Specified). If not passed, the scope is not switched.</p>
         * @type {string || null}
         */
        this.Scope = null;

        /**
         * <p>Quota resource type at the Consumer granularity.</p><p>Enumeration values:</p><ul><li>ModelService: model service</li></ul><p>Default value: ModelService</p>
         * @type {string || null}
         */
        this.SubResourceType = null;

        /**
         * <p>List of sub-resource information of the quota resource at the Consumer granularity.</p>
         * @type {Array.<AIGWQuotaSubItem> || null}
         */
        this.SubResources = null;

        /**
         * <p>Whether to set the overage percentage. This parameter is available only in the AllowOverage scenario for consumers. It must be set to false for Consumer groups.</p>
         * @type {boolean || null}
         */
        this.SetExceedPercentage = null;

        /**
         * <p>Overage percentage. This parameter is set only when SetExceedPercentage is enabled for consumers. Value range: 1–100. Consumer groups do not support overage percentage.</p>
         * @type {number || null}
         */
        this.ExceedPercentage = null;

        /**
         * <p>Monthly carryover switch. Default value: false. It can be set to true only when PeriodUnit is Month, ResourceType is Consumer, SubResourceType is ModelService, and Scope is All.</p>
         * @type {boolean || null}
         */
        this.QuotaCarryOverEnabled = null;

        /**
         * <p>Maximum carryover quota at the end of the month. This field is required when QuotaCarryOverEnabled=true, and the value must be &gt;0 and ≤ QuotaLimit. This field is ignored when QuotaCarryOverEnabled=false.</p>
         * @type {number || null}
         */
        this.QuotaCarryOverLimit = null;

        /**
         * <p>Required only when ResourceType=User. Each configures an independent quota for each user. Specified configures an independent quota for a specified user. For the same sub-resource type, quota type, and period, enabled rules for specified users take precedence.</p>
         * @type {string || null}
         */
        this.UserScope = null;

        /**
         * <p>Required when UserScope=Specified. Omit or pass an empty string when UserScope=Each. After removing leading and trailing ASCII whitespace, the length must be 1–128 bytes. The value is case-sensitive and can contain only letters, digits, and the characters _ - . @.</p>
         * @type {string || null}
         */
        this.UserId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.ResourceType = 'ResourceType' in params ? params.ResourceType : null;
        this.QuotaType = 'QuotaType' in params ? params.QuotaType : null;
        this.PeriodUnit = 'PeriodUnit' in params ? params.PeriodUnit : null;
        this.ResourceId = 'ResourceId' in params ? params.ResourceId : null;
        this.Enabled = 'Enabled' in params ? params.Enabled : null;
        this.QuotaLimit = 'QuotaLimit' in params ? params.QuotaLimit : null;
        this.ExceedAction = 'ExceedAction' in params ? params.ExceedAction : null;
        this.CacheHitStat = 'CacheHitStat' in params ? params.CacheHitStat : null;
        this.Scope = 'Scope' in params ? params.Scope : null;
        this.SubResourceType = 'SubResourceType' in params ? params.SubResourceType : null;

        if (params.SubResources) {
            this.SubResources = new Array();
            for (let z in params.SubResources) {
                let obj = new AIGWQuotaSubItem();
                obj.deserialize(params.SubResources[z]);
                this.SubResources.push(obj);
            }
        }
        this.SetExceedPercentage = 'SetExceedPercentage' in params ? params.SetExceedPercentage : null;
        this.ExceedPercentage = 'ExceedPercentage' in params ? params.ExceedPercentage : null;
        this.QuotaCarryOverEnabled = 'QuotaCarryOverEnabled' in params ? params.QuotaCarryOverEnabled : null;
        this.QuotaCarryOverLimit = 'QuotaCarryOverLimit' in params ? params.QuotaCarryOverLimit : null;
        this.UserScope = 'UserScope' in params ? params.UserScope : null;
        this.UserId = 'UserId' in params ? params.UserId : null;

    }
}

/**
 * Custom guardrail moderation service authentication configuration.
 * @class
 */
class CustomGuardrailAuthConfigInput extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Valid authentication types are none, api_key, hmac, and oauth2. When modifying, existing credentials can continue to be used if omitted.</p>
         * @type {string || null}
         */
        this.AuthType = null;

        /**
         * <p>A valid HTTP Header name required when AuthType=api_key, for example, X-Audit-Key or Authorization. Protocol-reserved headers are not allowed. It must not be specified when AuthType=none.</p>
         * @type {string || null}
         */
        this.HeaderName = null;

        /**
         * <p>Required when AuthType=api_key. It is sent as the complete Header value as-is. For Bearer, the caller must include the prefix. When modifying, omit this field to continue using the saved key. HasApiKey cannot be used as a substitute for the actual key.</p>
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
        this.AuthType = 'AuthType' in params ? params.AuthType : null;
        this.HeaderName = 'HeaderName' in params ? params.HeaderName : null;
        this.ApiKey = 'ApiKey' in params ? params.ApiKey : null;

    }
}

/**
 * AI gateway Token length routing rule
 * @class
 */
class AIGWTokenLengthRouteRule extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Lower bound of the token length, inclusive. 0 is valid.</p>
         * @type {number || null}
         */
        this.MinTokenLength = null;

        /**
         * <p>Upper bound of the token length, inclusive.</p>
         * @type {number || null}
         */
        this.MaxTokenLength = null;

        /**
         * <p>Secondary route to be executed when this segment is matched.</p>
         * @type {AIGWLLMModelServiceSubRoute || null}
         */
        this.Target = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.MinTokenLength = 'MinTokenLength' in params ? params.MinTokenLength : null;
        this.MaxTokenLength = 'MaxTokenLength' in params ? params.MaxTokenLength : null;

        if (params.Target) {
            let obj = new AIGWLLMModelServiceSubRoute();
            obj.deserialize(params.Target)
            this.Target = obj;
        }

    }
}

/**
 * LLM ModelService.
 * @class
 */
class CloudNativeAPIGatewayLLMModelService extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>ModelService ID.</p>
         * @type {string || null}
         */
        this.Id = null;

        /**
         * <p>ModelService name.</p>
         * @type {string || null}
         */
        this.Name = null;

        /**
         * <p>Creation time.</p>
         * @type {string || null}
         */
        this.CreateTime = null;

        /**
         * <p>Modification time.</p>
         * @type {string || null}
         */
        this.ModifyTime = null;

        /**
         * <p>Service type. Currently, only xa0LLMService is supported.</p>
         * @type {string || null}
         */
        this.ServiceType = null;

        /**
         * <p>Specifies the model provider to be selected. Options: OpenAI, Anthropic, Azure OpenAI, and Custom HTTP.</p>
         * @type {string || null}
         */
        this.ModelProvider = null;

        /**
         * <p>API protocol standard, which varies dynamically by vendor: OpenAI -> OpenAI/v1, Anthropic -> Anthropic/v1, and so on.</p>
         * @type {string || null}
         */
        this.ModelProtocol = null;

        /**
         * <p>Custom model request URL.</p>
         * @type {string || null}
         */
        this.UpstreamURL = null;

        /**
         * <p>Model selection method. Options: Specify (specified model), and PassThrough (pass-through request model).</p>
         * @type {string || null}
         */
        this.ModelSelector = null;

        /**
         * <p>Default model. This parameter is required when the model selection method is `Specify`.</p>
         * @type {string || null}
         */
        this.DefaultModel = null;

        /**
         * <p>Whether to enable model downgrade. It is required when the model selection method is Specify.</p>
         * @type {boolean || null}
         */
        this.EnableModelFallback = null;

        /**
         * <p>Fallback model rule that can be configured. This field is required when EnableSpecifyModelFallbackxa0 is set to true.</p>
         * @type {CloudNativeAPIGatewayLLMModelFallbackRule || null}
         */
        this.ModelFallbackRule = null;

        /**
         * <p>Whether to enable model parameter validation and validate the model parameter passed by the client. This field is required when the model selection mode is PassThrough.</p>
         * @type {boolean || null}
         */
        this.EnableModelParamCheck = null;

        /**
         * <p>Model validation information. It is required when EnableModelParamCheckxa0 is set to true.</p>
         * @type {CloudNativeAPIGatewayLLMModelParamCheckInfo || null}
         */
        this.ModelParamCheckRule = null;

        /**
         * <p>Description.</p>
         * @type {string || null}
         */
        this.Description = null;

        /**
         * <p>Connection timeout period.</p><p>Value range: [1, 3600000]</p><p>Unit: milliseconds</p><p>Default value: 10000</p>
         * @type {number || null}
         */
        this.ConnectTimeout = null;

        /**
         * <p>Write timeout period</p><p>Value range: [1, 3600000].</p><p>Unit: milliseconds.</p><p>Default value: 60000.</p>
         * @type {number || null}
         */
        this.WriteTimeout = null;

        /**
         * <p>Read timeout period.</p><p>Value range: [1, 3600000]</p><p>Unit: milliseconds</p>
         * @type {number || null}
         */
        this.ReadTimeout = null;

        /**
         * <p>Number of retries.</p><p>Value range: [0, 5].</p><p>Unit: count.</p><p>Default value: 0.</p>
         * @type {number || null}
         */
        this.Retries = null;

        /**
         * <p>Path concatenation mode.</p><p>Enumeration values:</p><ul><li>FixedPath: fixed path</li><li>AutoConcat: automatic concatenation</li></ul>
         * @type {string || null}
         */
        this.UpstreamUrlMode = null;

        /**
         * <p>sni</p>
         * @type {string || null}
         */
        this.SNI = null;

        /**
         * <p>Quota limit.</p>
         * @type {AIGWLLMQuotaLimit || null}
         */
        this.QuotaLimit = null;

        /**
         * <p>Tag.</p>
         * @type {string || null}
         */
        this.Tags = null;

        /**
         * <p>Bound ModelService secret key.</p>
         * @type {Array.<string> || null}
         */
        this.SecretKeyIds = null;

        /**
         * <p>Model rewrite rule.</p>
         * @type {Array.<AIGWModelRewriteRule> || null}
         */
        this.ModelRewriteRules = null;

        /**
         * <p>Service source.</p>
         * @type {string || null}
         */
        this.SourceId = null;

        /**
         * <p>Namespace.</p>
         * @type {string || null}
         */
        this.Namespace = null;

        /**
         * <p>Service name.</p>
         * @type {string || null}
         */
        this.ServiceName = null;

        /**
         * <p>Namespace.</p>
         * @type {string || null}
         */
        this.Protocol = null;

        /**
         * <p>Extended parameters.</p>
         * @type {Array.<KeyValue> || null}
         */
        this.ExtParams = null;

        /**
         * <p>Custom model provider name.</p>
         * @type {string || null}
         */
        this.CustomProviderName = null;

        /**
         * <p>Whether to enable key rotation.</p>
         * @type {boolean || null}
         */
        this.KeyRotationEnabled = null;

        /**
         * <p>Key rotation period.</p><p>Unit: Days.</p>
         * @type {number || null}
         */
        this.KeyRotationPeriodDays = null;

        /**
         * <p>External service source ID.</p>
         * @type {string || null}
         */
        this.ExternalInstanceId = null;

        /**
         * <p>CLB configuration.</p>
         * @type {AIGWLoadBalanceConfig || null}
         */
        this.LoadBalanceConfig = null;

        /**
         * <p>Whether it can be published to the plaza.</p>
         * @type {boolean || null}
         */
        this.CanPublish = null;

        /**
         * <p>Publishing status.</p><p>Enumeration values:</p><ul><li>Unpublished: Unpublished</li><li>Published: Published</li></ul>
         * @type {string || null}
         */
        this.PublishStatus = null;

        /**
         * <p>Synchronization status.</p><p>Enumeration values:</p><ul><li>Success: Succeeded</li><li>Fail: Failed</li></ul>
         * @type {string || null}
         */
        this.SyncStatus = null;

        /**
         * <p>Resource type.</p><p>Enumeration values:</p><ul><li>Public: Public</li><li>Private: Private</li><li>SourceDeleted: Source deleted</li></ul>
         * @type {string || null}
         */
        this.SourceType = null;

        /**
         * <p>Synchronization version.</p>
         * @type {string || null}
         */
        this.SyncedVersion = null;

        /**
         * <p>Model service status.</p><p>Enumeration values:</p><ul><li>Online: Online</li><li>Offline: Offline</li><li>Error: Health check exception</li></ul>
         * @type {string || null}
         */
        this.Status = null;

        /**
         * <p>Whether to enable health check.</p>
         * @type {boolean || null}
         */
        this.EnableHealthCheck = null;

        /**
         * <p>Health check configuration.</p>
         * @type {AIGWLLMHealthCheckSetting || null}
         */
        this.HealthCheck = null;

        /**
         * <p>Content length limit configuration.</p>
         * @type {AIGWLengthLimitConfig || null}
         */
        this.LengthLimitConfig = null;

        /**
         * <p>Intelligent CLB configuration.</p>
         * @type {AIGWSmartBalanceConfig || null}
         */
        this.SmartBalance = null;

        /**
         * <p>Custom model provider ID.</p>
         * @type {string || null}
         */
        this.CustomProviderId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Id = 'Id' in params ? params.Id : null;
        this.Name = 'Name' in params ? params.Name : null;
        this.CreateTime = 'CreateTime' in params ? params.CreateTime : null;
        this.ModifyTime = 'ModifyTime' in params ? params.ModifyTime : null;
        this.ServiceType = 'ServiceType' in params ? params.ServiceType : null;
        this.ModelProvider = 'ModelProvider' in params ? params.ModelProvider : null;
        this.ModelProtocol = 'ModelProtocol' in params ? params.ModelProtocol : null;
        this.UpstreamURL = 'UpstreamURL' in params ? params.UpstreamURL : null;
        this.ModelSelector = 'ModelSelector' in params ? params.ModelSelector : null;
        this.DefaultModel = 'DefaultModel' in params ? params.DefaultModel : null;
        this.EnableModelFallback = 'EnableModelFallback' in params ? params.EnableModelFallback : null;

        if (params.ModelFallbackRule) {
            let obj = new CloudNativeAPIGatewayLLMModelFallbackRule();
            obj.deserialize(params.ModelFallbackRule)
            this.ModelFallbackRule = obj;
        }
        this.EnableModelParamCheck = 'EnableModelParamCheck' in params ? params.EnableModelParamCheck : null;

        if (params.ModelParamCheckRule) {
            let obj = new CloudNativeAPIGatewayLLMModelParamCheckInfo();
            obj.deserialize(params.ModelParamCheckRule)
            this.ModelParamCheckRule = obj;
        }
        this.Description = 'Description' in params ? params.Description : null;
        this.ConnectTimeout = 'ConnectTimeout' in params ? params.ConnectTimeout : null;
        this.WriteTimeout = 'WriteTimeout' in params ? params.WriteTimeout : null;
        this.ReadTimeout = 'ReadTimeout' in params ? params.ReadTimeout : null;
        this.Retries = 'Retries' in params ? params.Retries : null;
        this.UpstreamUrlMode = 'UpstreamUrlMode' in params ? params.UpstreamUrlMode : null;
        this.SNI = 'SNI' in params ? params.SNI : null;

        if (params.QuotaLimit) {
            let obj = new AIGWLLMQuotaLimit();
            obj.deserialize(params.QuotaLimit)
            this.QuotaLimit = obj;
        }
        this.Tags = 'Tags' in params ? params.Tags : null;
        this.SecretKeyIds = 'SecretKeyIds' in params ? params.SecretKeyIds : null;

        if (params.ModelRewriteRules) {
            this.ModelRewriteRules = new Array();
            for (let z in params.ModelRewriteRules) {
                let obj = new AIGWModelRewriteRule();
                obj.deserialize(params.ModelRewriteRules[z]);
                this.ModelRewriteRules.push(obj);
            }
        }
        this.SourceId = 'SourceId' in params ? params.SourceId : null;
        this.Namespace = 'Namespace' in params ? params.Namespace : null;
        this.ServiceName = 'ServiceName' in params ? params.ServiceName : null;
        this.Protocol = 'Protocol' in params ? params.Protocol : null;

        if (params.ExtParams) {
            this.ExtParams = new Array();
            for (let z in params.ExtParams) {
                let obj = new KeyValue();
                obj.deserialize(params.ExtParams[z]);
                this.ExtParams.push(obj);
            }
        }
        this.CustomProviderName = 'CustomProviderName' in params ? params.CustomProviderName : null;
        this.KeyRotationEnabled = 'KeyRotationEnabled' in params ? params.KeyRotationEnabled : null;
        this.KeyRotationPeriodDays = 'KeyRotationPeriodDays' in params ? params.KeyRotationPeriodDays : null;
        this.ExternalInstanceId = 'ExternalInstanceId' in params ? params.ExternalInstanceId : null;

        if (params.LoadBalanceConfig) {
            let obj = new AIGWLoadBalanceConfig();
            obj.deserialize(params.LoadBalanceConfig)
            this.LoadBalanceConfig = obj;
        }
        this.CanPublish = 'CanPublish' in params ? params.CanPublish : null;
        this.PublishStatus = 'PublishStatus' in params ? params.PublishStatus : null;
        this.SyncStatus = 'SyncStatus' in params ? params.SyncStatus : null;
        this.SourceType = 'SourceType' in params ? params.SourceType : null;
        this.SyncedVersion = 'SyncedVersion' in params ? params.SyncedVersion : null;
        this.Status = 'Status' in params ? params.Status : null;
        this.EnableHealthCheck = 'EnableHealthCheck' in params ? params.EnableHealthCheck : null;

        if (params.HealthCheck) {
            let obj = new AIGWLLMHealthCheckSetting();
            obj.deserialize(params.HealthCheck)
            this.HealthCheck = obj;
        }

        if (params.LengthLimitConfig) {
            let obj = new AIGWLengthLimitConfig();
            obj.deserialize(params.LengthLimitConfig)
            this.LengthLimitConfig = obj;
        }

        if (params.SmartBalance) {
            let obj = new AIGWSmartBalanceConfig();
            obj.deserialize(params.SmartBalance)
            this.SmartBalance = obj;
        }
        this.CustomProviderId = 'CustomProviderId' in params ? params.CustomProviderId : null;

    }
}

/**
 * RollbackCloudNativeAPIGatewayMCPToolVersion response structure.
 * @class
 */
class RollbackCloudNativeAPIGatewayMCPToolVersionResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Operation result.</p>
         * @type {boolean || null}
         */
        this.Result = null;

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
        this.Result = 'Result' in params ? params.Result : null;
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * CheckCloudNativeAPIGatewayMCPToolVersionExist response structure.
 * @class
 */
class CheckCloudNativeAPIGatewayMCPToolVersionExistResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Whether the version exists.</p>
         * @type {boolean || null}
         */
        this.Result = null;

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
        this.Result = 'Result' in params ? params.Result : null;
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * CheckCloudNativeAPIGatewayMCPRouteMatch response structure.
 * @class
 */
class CheckCloudNativeAPIGatewayMCPRouteMatchResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Whether there is a conflict.</p>
         * @type {AIGWMCPRouteCheckResult || null}
         */
        this.Result = null;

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

        if (params.Result) {
            let obj = new AIGWMCPRouteCheckResult();
            obj.deserialize(params.Result)
            this.Result = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * ModifyCloudNativeAPIGatewayMCPServerAuth request structure.
 * @class
 */
class ModifyCloudNativeAPIGatewayMCPServerAuthRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Gateway instance ID.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>MCP service ID.</p>
         * @type {string || null}
         */
        this.ServerId = null;

        /**
         * <p>Authentication type.</p><p>Valid values:</p><ul><li>None: No authentication.</li><li>ApiKey: API Key authentication.</li></ul>
         * @type {string || null}
         */
        this.AuthType = null;

        /**
         * <p>JWT authentication configuration.</p>
         * @type {AIGWJWTAuthPluginConfig || null}
         */
        this.JWTAuthConfig = null;

        /**
         * <p>OAuth authentication configuration.</p>
         * @type {AIGWOAuthAuthPluginConfig || null}
         */
        this.OAuthAuthConfig = null;

        /**
         * <p>OIDC authentication configuration.</p>
         * @type {AIGWOIDCAuthPluginConfig || null}
         */
        this.OIDCAuthConfig = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.ServerId = 'ServerId' in params ? params.ServerId : null;
        this.AuthType = 'AuthType' in params ? params.AuthType : null;

        if (params.JWTAuthConfig) {
            let obj = new AIGWJWTAuthPluginConfig();
            obj.deserialize(params.JWTAuthConfig)
            this.JWTAuthConfig = obj;
        }

        if (params.OAuthAuthConfig) {
            let obj = new AIGWOAuthAuthPluginConfig();
            obj.deserialize(params.OAuthAuthConfig)
            this.OAuthAuthConfig = obj;
        }

        if (params.OIDCAuthConfig) {
            let obj = new AIGWOIDCAuthPluginConfig();
            obj.deserialize(params.OIDCAuthConfig)
            this.OIDCAuthConfig = obj;
        }

    }
}

/**
 * DescribeAIGWConsumerGroupAIQuotaList request structure.
 * @class
 */
class DescribeAIGWConsumerGroupAIQuotaListRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Gateway instance ID.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>Organization UUID of the current consumer group, which is the same as ResourceId of the quota with ResourceType=ConsumerGroup.</p>
         * @type {string || null}
         */
        this.ConsumerGroupId = null;

        /**
         * <p>Relationship scope. CurrentAndAncestors: the current group and all ancestors reachable along parent edges. DescendantsAndDirectConsumers: all descendant groups reachable along child edges, and all direct consumers of the current group that exist and are not soft-deleted, excluding members of descendant groups. Neither custom nor synchronized organizations are filtered by IsPrimary. Duplicate resources are deduplicated by type and UUID.</p>
         * @type {string || null}
         */
        this.RelationType = null;

        /**
         * <p>Number of rules per page. This parameter is required. Value range: 1–100.</p>
         * @type {number || null}
         */
        this.Limit = null;

        /**
         * <p>Optional. Valid values: RequestCount, TotalToken, Cost. If omitted, all types are queried.</p>
         * @type {string || null}
         */
        this.QuotaType = null;

        /**
         * <p>Quota period: Day, Week, Month, Year, or Unlimit (not reset by period; does not mean unlimited quota). Optional. If omitted, all periods are queried.</p>
         * @type {string || null}
         */
        this.PeriodUnit = null;

        /**
         * <p>Filter by alarm level. Optional. Valid values: Normal, Warning, NearLimit, Exceeded. Up to 4 items. This only filters the list and does not affect the full-range AlarmStatistics.</p>
         * @type {Array.<string> || null}
         */
        this.AlarmLevels = null;

        /**
         * <p>Pagination offset. Optional. Default value: 0. The value cannot be less than 0.</p>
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
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.ConsumerGroupId = 'ConsumerGroupId' in params ? params.ConsumerGroupId : null;
        this.RelationType = 'RelationType' in params ? params.RelationType : null;
        this.Limit = 'Limit' in params ? params.Limit : null;
        this.QuotaType = 'QuotaType' in params ? params.QuotaType : null;
        this.PeriodUnit = 'PeriodUnit' in params ? params.PeriodUnit : null;
        this.AlarmLevels = 'AlarmLevels' in params ? params.AlarmLevels : null;
        this.Offset = 'Offset' in params ? params.Offset : null;

    }
}

/**
 * AddCloudNativeAPIGatewayConsumerGroupAuth request structure.
 * @class
 */
class AddCloudNativeAPIGatewayConsumerGroupAuthRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Gateway instance id.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>Resource type.</p><p>Enumeration values:</p><ul><li>ModelAPI: model API</li></ul>
         * @type {string || null}
         */
        this.ResourceType = null;

        /**
         * <p>ID of the corresponding resource.</p><ul><li>When ResourceType=ModelAPI, it is the model API ID.</li><li>When ResourceType=MCPServer, it is the MCP Server ID.</li></ul>
         * @type {string || null}
         */
        this.ResourceId = null;

        /**
         * <p>List of consumer group IDs (each ID starting with cg-), with a length of 1 to 10.</p>
         * @type {Array.<string> || null}
         */
        this.ConsumerGroupIds = null;

        /**
         * <p>Available scope of the AI gateway model.</p>
         * @type {Array.<AIGWModelScope> || null}
         */
        this.ModelScopes = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.ResourceType = 'ResourceType' in params ? params.ResourceType : null;
        this.ResourceId = 'ResourceId' in params ? params.ResourceId : null;
        this.ConsumerGroupIds = 'ConsumerGroupIds' in params ? params.ConsumerGroupIds : null;

        if (params.ModelScopes) {
            this.ModelScopes = new Array();
            for (let z in params.ModelScopes) {
                let obj = new AIGWModelScope();
                obj.deserialize(params.ModelScopes[z]);
                this.ModelScopes.push(obj);
            }
        }

    }
}

/**
 * Model unit price supplier output parameters
 * @class
 */
class AIGWLLMModelPriceProvider extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Supplier type identifier, such as openai.</p>
         * @type {string || null}
         */
        this.Provider = null;

        /**
         * <p>Provider name.</p>
         * @type {string || null}
         */
        this.ProviderName = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Provider = 'Provider' in params ? params.Provider : null;
        this.ProviderName = 'ProviderName' in params ? params.ProviderName : null;

    }
}

/**
 * CreateCloudNativeAPIGatewayMCPTool response structure.
 * @class
 */
class CreateCloudNativeAPIGatewayMCPToolResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Creation result.</p>
         * @type {CNAPIGwCreateCommonResult || null}
         */
        this.Result = null;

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

        if (params.Result) {
            let obj = new CNAPIGwCreateCommonResult();
            obj.deserialize(params.Result)
            this.Result = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * DeleteCloudNativeAPIGatewayAIQuota response structure.
 * @class
 */
class DeleteCloudNativeAPIGatewayAIQuotaResponse extends  AbstractModel {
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
 * DeleteAIGWCustomGuardrailPolicy response structure.
 * @class
 */
class DeleteAIGWCustomGuardrailPolicyResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>API business result, located in Response.Result of the complete TencentCloud API response. Even if Success is present, it must be determined separately. Response.RequestId is the identifier of this TencentCloud API request.</p>
         * @type {DeleteAIGWCustomGuardrailPolicyResult || null}
         */
        this.Result = null;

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

        if (params.Result) {
            let obj = new DeleteAIGWCustomGuardrailPolicyResult();
            obj.deserialize(params.Result)
            this.Result = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * DescribeAIGWLLMModelAPIIPRestriction response structure.
 * @class
 */
class DescribeAIGWLLMModelAPIIPRestrictionResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>IP allowlist and blocklist configuration.</p>
         * @type {AIGWLLMIPRestrictionResult || null}
         */
        this.Result = null;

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

        if (params.Result) {
            let obj = new AIGWLLMIPRestrictionResult();
            obj.deserialize(params.Result)
            this.Result = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * DeleteCloudNativeAPIGatewayIPRestriction response structure.
 * @class
 */
class DeleteCloudNativeAPIGatewayIPRestrictionResponse extends  AbstractModel {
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
 * DescribeCloudNativeAPIGatewayLLMTokenUsageList response structure.
 * @class
 */
class DescribeCloudNativeAPIGatewayLLMTokenUsageListResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Result of querying Token usage details.</p>
         * @type {AIGWLLMTokenUsageListResult || null}
         */
        this.Result = null;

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

        if (params.Result) {
            let obj = new AIGWLLMTokenUsageListResult();
            obj.deserialize(params.Result)
            this.Result = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Effective scope of the custom guardrail.
 * @class
 */
class CustomGuardrailScopeInput extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Binding method: resource explicitly specifies the business resource; global covers the currently supported business resources in the gateway, is associated by the platform to its Kong Route, and coordinates binding as supported resources change. It does not create an independent Kong global plugin. The same Route cannot be occupied by multiple custom guardrail policies at the same time.</p>
         * @type {string || null}
         */
        this.BindType = null;

        /**
         * <p>Required when BindType=resource. 1 to 200 resources. The ResourceType/ResourceId combination must not be duplicated. When BindType=global, do not specify resources or pass []. When Scope is passed in Modify, the entire scope is replaced, not incrementally appended. Dify/Custom Agent and Legacy SSE MCP are not included for now.</p>
         * @type {Array.<CustomGuardrailResourceRefInput> || null}
         */
        this.Resources = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.BindType = 'BindType' in params ? params.BindType : null;

        if (params.Resources) {
            this.Resources = new Array();
            for (let z in params.Resources) {
                let obj = new CustomGuardrailResourceRefInput();
                obj.deserialize(params.Resources[z]);
                this.Resources.push(obj);
            }
        }

    }
}

/**
 * CompareCloudNativeAPIGatewayMCPToolVersion response structure.
 * @class
 */
class CompareCloudNativeAPIGatewayMCPToolVersionResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Comparison summary.</p>
         * @type {AIGWChangeSummary || null}
         */
        this.Result = null;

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

        if (params.Result) {
            let obj = new AIGWChangeSummary();
            obj.deserialize(params.Result)
            this.Result = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Cloud-native gateway MCP backend information, used for create and modify requests.
 * @class
 */
class AIGWMCPUpstreamInfo extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Registry source ID.</p>
         * @type {string || null}
         */
        this.SourceId = null;

        /**
         * <p>Namespace.</p>
         * @type {string || null}
         */
        this.Namespace = null;

        /**
         * <p>MCP service id.</p>
         * @type {string || null}
         */
        this.MCPServerId = null;

        /**
         * <p>Protocol. This parameter is required when UpstreamType is Registry.</p><ul><li>http</li><li>https</li></ul>
         * @type {string || null}
         */
        this.Protocol = null;

        /**
         * <p>Domain name or ip.</p>
         * @type {string || null}
         */
        this.Host = null;

        /**
         * <p>Port.</p>
         * @type {number || null}
         */
        this.Port = null;

        /**
         * <p>Service id.</p>
         * @type {string || null}
         */
        this.ServiceId = null;

        /**
         * <p>Service group.</p>
         * @type {string || null}
         */
        this.ServiceGroup = null;

        /**
         * <p>mcp endpoint</p>
         * @type {string || null}
         */
        this.MCPEndpoint = null;

        /**
         * <p>message endpoint path. Configured when the protocol is SSE.</p>
         * @type {string || null}
         */
        this.MessageEndpoint = null;

        /**
         * <p>TLS authentication configuration.</p>
         * @type {AIGWUpstreamTLSConfig || null}
         */
        this.TLSConfig = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.SourceId = 'SourceId' in params ? params.SourceId : null;
        this.Namespace = 'Namespace' in params ? params.Namespace : null;
        this.MCPServerId = 'MCPServerId' in params ? params.MCPServerId : null;
        this.Protocol = 'Protocol' in params ? params.Protocol : null;
        this.Host = 'Host' in params ? params.Host : null;
        this.Port = 'Port' in params ? params.Port : null;
        this.ServiceId = 'ServiceId' in params ? params.ServiceId : null;
        this.ServiceGroup = 'ServiceGroup' in params ? params.ServiceGroup : null;
        this.MCPEndpoint = 'MCPEndpoint' in params ? params.MCPEndpoint : null;
        this.MessageEndpoint = 'MessageEndpoint' in params ? params.MessageEndpoint : null;

        if (params.TLSConfig) {
            let obj = new AIGWUpstreamTLSConfig();
            obj.deserialize(params.TLSConfig)
            this.TLSConfig = obj;
        }

    }
}

/**
 * DeleteCloudNativeAPIGatewayMCPTool request structure.
 * @class
 */
class DeleteCloudNativeAPIGatewayMCPToolRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Gateway instance ID.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>Tool id.</p>
         * @type {string || null}
         */
        this.ToolId = null;

        /**
         * <p>MCP service id.</p>
         * @type {string || null}
         */
        this.ServerId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.ToolId = 'ToolId' in params ? params.ToolId : null;
        this.ServerId = 'ServerId' in params ? params.ServerId : null;

    }
}

/**
 * CreateAIGWMAG request structure.
 * @class
 */
class CreateAIGWMAGRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Gateway instance id.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>MAG name.</p>
         * @type {string || null}
         */
        this.Name = null;

        /**
         * <p>List of model names.</p>
         * @type {Array.<string> || null}
         */
        this.ModelNames = null;

        /**
         * <p>Description.</p>
         * @type {string || null}
         */
        this.Description = null;

        /**
         * <p>Model and provider details.</p>
         * @type {Array.<AIGWAllowedModel> || null}
         */
        this.AllowedModels = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.Name = 'Name' in params ? params.Name : null;
        this.ModelNames = 'ModelNames' in params ? params.ModelNames : null;
        this.Description = 'Description' in params ? params.Description : null;

        if (params.AllowedModels) {
            this.AllowedModels = new Array();
            for (let z in params.AllowedModels) {
                let obj = new AIGWAllowedModel();
                obj.deserialize(params.AllowedModels[z]);
                this.AllowedModels.push(obj);
            }
        }

    }
}

/**
 * Result of querying custom guardrail capabilities.
 * @class
 */
class DescribeAIGWCustomGuardrailCapabilitiesResult extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Minimum gateway version that supports this capability. Currently, it is 3.9.6.</p>
         * @type {string || null}
         */
        this.MinGatewayVersion = null;

        /**
         * <p>Business resource types that can be bound.</p>
         * @type {Array.<string> || null}
         */
        this.SupportedResourceTypes = null;

        /**
         * <p>Protocol categories that the current control plane allows to bind, subject to the returned values. It does not mean that every protocol variant is available. Dify, Custom Agent, and Legacy SSE MCP are not open currently.</p>
         * @type {Array.<string> || null}
         */
        this.SupportedProtocols = null;

        /**
         * <p>Audit directions that can be configured currently. Valid values: input and both.</p>
         * @type {Array.<string> || null}
         */
        this.SupportedDirections = null;

        /**
         * <p>Indicates whether streaming request and response review is supported.</p>
         * @type {boolean || null}
         */
        this.SupportsStreaming = null;

        /**
         * <p>Indicates whether custom review response field mapping is supported.</p>
         * @type {boolean || null}
         */
        this.SupportsFieldMapping = null;

        /**
         * <p>Default system block message.</p>
         * @type {string || null}
         */
        this.DefaultBlockMessage = null;

        /**
         * <p>Maximum characters of the block message.</p>
         * @type {number || null}
         */
        this.MaxBlockMessageLength = null;

        /**
         * <p>Capability limits/default values published by the control plane. They are not configuration objects that can be modified in the current request, nor are they values read from each DP in real time. Window size, concurrent review count, and other parameters are not exposed as policy API input parameters.</p>
         * @type {CustomGuardrailCapabilityLimits || null}
         */
        this.Limits = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.MinGatewayVersion = 'MinGatewayVersion' in params ? params.MinGatewayVersion : null;
        this.SupportedResourceTypes = 'SupportedResourceTypes' in params ? params.SupportedResourceTypes : null;
        this.SupportedProtocols = 'SupportedProtocols' in params ? params.SupportedProtocols : null;
        this.SupportedDirections = 'SupportedDirections' in params ? params.SupportedDirections : null;
        this.SupportsStreaming = 'SupportsStreaming' in params ? params.SupportsStreaming : null;
        this.SupportsFieldMapping = 'SupportsFieldMapping' in params ? params.SupportsFieldMapping : null;
        this.DefaultBlockMessage = 'DefaultBlockMessage' in params ? params.DefaultBlockMessage : null;
        this.MaxBlockMessageLength = 'MaxBlockMessageLength' in params ? params.MaxBlockMessageLength : null;

        if (params.Limits) {
            let obj = new CustomGuardrailCapabilityLimits();
            obj.deserialize(params.Limits)
            this.Limits = obj;
        }

    }
}

/**
 * DescribeCloudNativeAPIGatewaySecretKeyValue request structure.
 * @class
 */
class DescribeCloudNativeAPIGatewaySecretKeyValueRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * Instance ID.
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * Key id
         * @type {string || null}
         */
        this.SecretKeyId = null;

        /**
         * Specifies which half of the AKSK or CAM paired credential to return. Valid values: AccessKey (returns AccessKeyId for AKSK and SecretId for CAM) and SecretKey (returns SecretAccessKey for AKSK and SecretKey for CAM). If not specified, the original behavior is retained, returning only AccessKeyId or SecretId.
         * @type {string || null}
         */
        this.SecretValueType = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.SecretKeyId = 'SecretKeyId' in params ? params.SecretKeyId : null;
        this.SecretValueType = 'SecretValueType' in params ? params.SecretValueType : null;

    }
}

/**
 * AI gateway latency-first routing model service
 * @class
 */
class AIGWLatencyPriorityRouteRule extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>ModelService ID.</p>
         * @type {string || null}
         */
        this.ModelServiceId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.ModelServiceId = 'ModelServiceId' in params ? params.ModelServiceId : null;

    }
}

/**
 * Number of compatible and breaking changes in version changes.
 * @class
 */
class AIGWChangeSummary extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Number of breaking changes.</p>
         * @type {number || null}
         */
        this.Breaking = null;

        /**
         * <p>Number of compatible changes.</p>
         * @type {number || null}
         */
        this.Compatible = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Breaking = 'Breaking' in params ? params.Breaking : null;
        this.Compatible = 'Compatible' in params ? params.Compatible : null;

    }
}

/**
 * DescribeAIGWLLMModelAPIIPRestriction request structure.
 * @class
 */
class DescribeAIGWLLMModelAPIIPRestrictionRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Gateway instance id.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>ModelAPI ID.</p>
         * @type {string || null}
         */
        this.ModelAPIId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.ModelAPIId = 'ModelAPIId' in params ? params.ModelAPIId : null;

    }
}

/**
 * DescribeCloudNativeAPIGatewaySecretKey response structure.
 * @class
 */
class DescribeCloudNativeAPIGatewaySecretKeyResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Secret key details.</p>
         * @type {CNAPIGwSecretKey || null}
         */
        this.Result = null;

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

        if (params.Result) {
            let obj = new CNAPIGwSecretKey();
            obj.deserialize(params.Result)
            this.Result = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Paginated return of cache test configurations.
 * @class
 */
class AIGWLLMCacheConfigList extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Data list.</p>
         * @type {Array.<AIGWLLMCacheConfig> || null}
         */
        this.DataList = null;

        /**
         * <p>Total.</p>
         * @type {number || null}
         */
        this.TotalCount = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }

        if (params.DataList) {
            this.DataList = new Array();
            for (let z in params.DataList) {
                let obj = new AIGWLLMCacheConfig();
                obj.deserialize(params.DataList[z]);
                this.DataList.push(obj);
            }
        }
        this.TotalCount = 'TotalCount' in params ? params.TotalCount : null;

    }
}

/**
 * CreateCloudNativeAPIGatewayMCPServer request structure.
 * @class
 */
class CreateCloudNativeAPIGatewayMCPServerRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Instance ID.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>Name.</p>
         * @type {string || null}
         */
        this.Name = null;

        /**
         * <p>Display name.</p>
         * @type {string || null}
         */
        this.DisplayName = null;

        /**
         * <p>MCP service type.</p><p>Enumeration values:</p><ul><li>MCP: MCP</li><li>Rest2MCP: Rest2MCP</li><li>Database: Database</li></ul>
         * @type {string || null}
         */
        this.ServerType = null;

        /**
         * <p>Transport protocol: StreamableHttp or SSE.</p><p>Enumeration values:</p><ul><li>StreamableHttp: Streamable HTTP</li><li>SSE: Server-Sent Events</li></ul>
         * @type {string || null}
         */
        this.Transport = null;

        /**
         * <p>Backend type.</p><p>Enumeration values:</p><ul><li>MCPRegistry: MCP registry</li><li>Registry: Common registry</li><li>HostIP: Domain name or ip</li><li>VirtualMCPServer: Virtual MCP server</li><li>DNS: Private domain name</li><li>Kubernetes: Kubernetes service</li><li>Database: Database</li></ul>
         * @type {string || null}
         */
        this.UpstreamType = null;

        /**
         * <p>Registry source information.</p>
         * @type {AIGWMCPUpstreamInfo || null}
         */
        this.UpstreamInfo = null;

        /**
         * <p>Session configuration.</p>
         * @type {AIGWMCPSessionConfig || null}
         */
        this.SessionConfig = null;

        /**
         * <p>Timeout period, in milliseconds. Maximum value: 60000.</p>
         * @type {number || null}
         */
        this.Timeout = null;

        /**
         * <p>Number of retries. Maximum value: 3.</p>
         * @type {number || null}
         */
        this.RetryCount = null;

        /**
         * <p>Description.</p>
         * @type {string || null}
         */
        this.Description = null;

        /**
         * <p>Whether to enable health check.</p>
         * @type {boolean || null}
         */
        this.EnableHealthCheck = null;

        /**
         * <p>Health check configuration.</p>
         * @type {AIGWHealthCheckSetting || null}
         */
        this.HealthCheck = null;

        /**
         * <p>Whether to enable the feature of retaining the original Host.</p>
         * @type {boolean || null}
         */
        this.PreserveHost = null;

        /**
         * <p>Log collection configuration.</p>
         * @type {AIGWLogConfig || null}
         */
        this.LogConfig = null;

        /**
         * <p>Service-level parameter rewriting rule.</p>
         * @type {AIGWMCPServerParamRewriteConfig || null}
         */
        this.ParamRewriteConfig = null;

        /**
         * <p>Response format of the Rest2MCP service.</p><p>Enumeration values:</p><ul><li>text/event-stream: Streaming transmission</li><li>application/json: json format</li></ul>
         * @type {string || null}
         */
        this.ResponseContentType = null;

        /**
         * <p>Database mapping configuration.</p>
         * @type {AIGWDBMappingConfig || null}
         */
        this.MappingConfig = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.Name = 'Name' in params ? params.Name : null;
        this.DisplayName = 'DisplayName' in params ? params.DisplayName : null;
        this.ServerType = 'ServerType' in params ? params.ServerType : null;
        this.Transport = 'Transport' in params ? params.Transport : null;
        this.UpstreamType = 'UpstreamType' in params ? params.UpstreamType : null;

        if (params.UpstreamInfo) {
            let obj = new AIGWMCPUpstreamInfo();
            obj.deserialize(params.UpstreamInfo)
            this.UpstreamInfo = obj;
        }

        if (params.SessionConfig) {
            let obj = new AIGWMCPSessionConfig();
            obj.deserialize(params.SessionConfig)
            this.SessionConfig = obj;
        }
        this.Timeout = 'Timeout' in params ? params.Timeout : null;
        this.RetryCount = 'RetryCount' in params ? params.RetryCount : null;
        this.Description = 'Description' in params ? params.Description : null;
        this.EnableHealthCheck = 'EnableHealthCheck' in params ? params.EnableHealthCheck : null;

        if (params.HealthCheck) {
            let obj = new AIGWHealthCheckSetting();
            obj.deserialize(params.HealthCheck)
            this.HealthCheck = obj;
        }
        this.PreserveHost = 'PreserveHost' in params ? params.PreserveHost : null;

        if (params.LogConfig) {
            let obj = new AIGWLogConfig();
            obj.deserialize(params.LogConfig)
            this.LogConfig = obj;
        }

        if (params.ParamRewriteConfig) {
            let obj = new AIGWMCPServerParamRewriteConfig();
            obj.deserialize(params.ParamRewriteConfig)
            this.ParamRewriteConfig = obj;
        }
        this.ResponseContentType = 'ResponseContentType' in params ? params.ResponseContentType : null;

        if (params.MappingConfig) {
            let obj = new AIGWDBMappingConfig();
            obj.deserialize(params.MappingConfig)
            this.MappingConfig = obj;
        }

    }
}

/**
 * ModifyCloudNativeAPIGatewaySecretKey response structure.
 * @class
 */
class ModifyCloudNativeAPIGatewaySecretKeyResponse extends  AbstractModel {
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
 * Model and supplier details
 * @class
 */
class AIGWAllowedModel extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Model name.</p>
         * @type {string || null}
         */
        this.Model = null;

        /**
         * <p>Model provider identifier. Fill in as required by the corresponding API. It may be omitted in historical responses.</p>
         * @type {string || null}
         */
        this.Provider = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Model = 'Model' in params ? params.Model : null;
        this.Provider = 'Provider' in params ? params.Provider : null;

    }
}

/**
 * CreateCloudNativeAPIGatewayConsumerGroup request structure.
 * @class
 */
class CreateCloudNativeAPIGatewayConsumerGroupRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Gateway instance id.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>Consumer group name, up to 60 characters. It must be unique within the same gateway.</p>
         * @type {string || null}
         */
        this.Name = null;

        /**
         * <p>Enablement status.</p><p>Enumeration values:</p><ul><li>Enable: Enable</li><li>Disable: Disable</li></ul>
         * @type {string || null}
         */
        this.Status = null;

        /**
         * <p>Consumer group description, up to 200 characters.</p>
         * @type {string || null}
         */
        this.Description = null;

        /**
         * <p>Call business source. Valid values: Legacy and CustomOrganization. If omitted or an empty string, Legacy is used. Legacy retains the original behavior. CustomOrganization is used for custom organization structures. This field does not replace authentication, does not change resource ownership, and does not override RequestSource. The source is stored in the request content of the operation record.</p>
         * @type {string || null}
         */
        this.OperationSource = null;

        /**
         * <p>Used only for CustomOrganization. 1–32 UUIDs of custom parent departments under the current gateway. Multiple parent relationships are fully retained. If omitted, the custom root is used. An empty array is invalid. Synced departments or unowned groups cannot be used. This field is not used for Legacy.</p>
         * @type {Array.<string> || null}
         */
        this.ParentConsumerGroupIds = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.Name = 'Name' in params ? params.Name : null;
        this.Status = 'Status' in params ? params.Status : null;
        this.Description = 'Description' in params ? params.Description : null;
        this.OperationSource = 'OperationSource' in params ? params.OperationSource : null;
        this.ParentConsumerGroupIds = 'ParentConsumerGroupIds' in params ? params.ParentConsumerGroupIds : null;

    }
}

/**
 * AI gateway database MCP tool execution parameter
 * @class
 */
class AIGWMCPToolDBParam extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Parameter name.</p>
         * @type {string || null}
         */
        this.Name = null;

        /**
         * <p>Parameter data type.</p>
         * @type {string || null}
         */
        this.Type = null;

        /**
         * <p>Parameter slot type.</p>
         * @type {string || null}
         */
        this.Slot = null;

        /**
         * <p>Placeholder order.</p>
         * @type {number || null}
         */
        this.Ordinal = null;

        /**
         * <p>Default value of the limit slot.</p>
         * @type {number || null}
         */
        this.Default = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Name = 'Name' in params ? params.Name : null;
        this.Type = 'Type' in params ? params.Type : null;
        this.Slot = 'Slot' in params ? params.Slot : null;
        this.Ordinal = 'Ordinal' in params ? params.Ordinal : null;
        this.Default = 'Default' in params ? params.Default : null;

    }
}

/**
 * DescribeAIGWCustomGuardrailBindableResources response structure.
 * @class
 */
class DescribeAIGWCustomGuardrailBindableResourcesResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>API business result, located in Response.Result of the complete TencentCloud API response. Even if Success is present, it must be determined separately. Response.RequestId is the identifier of this TencentCloud API request.</p>
         * @type {DescribeAIGWCustomGuardrailBindableResourcesResult || null}
         */
        this.Result = null;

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

        if (params.Result) {
            let obj = new DescribeAIGWCustomGuardrailBindableResourcesResult();
            obj.deserialize(params.Result)
            this.Result = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * AI gateway log output configuration
 * @class
 */
class AIGWLogConfig extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Whether to enable request payload logging.</p>
         * @type {boolean || null}
         */
        this.EnableRequestLogPayloads = null;

        /**
         * <p>Whether to enable response payload logging.</p>
         * @type {boolean || null}
         */
        this.EnableResponseLogPayloads = null;

        /**
         * <p>Maximum bytes of the request body to be logged.</p><p>Value range: [512, 1048576].</p><p>It is required when EnableRequestLogPayloads is set to true.</p>
         * @type {number || null}
         */
        this.RequestLogPayloadMaxSize = null;

        /**
         * <p>Maximum bytes of the response body to be logged.</p><p>Value range: [512, 1048576].</p><p>It is required when EnableResponseLogPayloads is set to true.</p>
         * @type {number || null}
         */
        this.ResponseLogPayloadMaxSize = null;

        /**
         * <p>Request payload access log output mode.</p><p>Valid values:</p><ul><li>raw: The body in the access log records the original client request.</li><li>processed: The body in the access log records the OpenAI-compatible content after AI gateway protocol adaptation, rewriting, and normalization.</li></ul>
         * @type {string || null}
         */
        this.RequestLogPayloadMode = null;

        /**
         * <p>Upstream original payload access log output mode.</p><p>Valid values:</p><ul><li>raw: The body in the access log records the original upstream response from the client.</li><li>processed: The body in the access log records the OpenAI-compatible content after AI gateway protocol adaptation, rewriting, and normalization.</li></ul>
         * @type {string || null}
         */
        this.ResponseLogPayloadMode = null;

        /**
         * <p>Request Body size truncation policy.</p><p>Valid values:</p><ul><li>Bounded: Truncate the size.</li><li>UnBounded: Do not truncate the size.</li></ul>
         * @type {string || null}
         */
        this.RequestLogPayloadTruncationPolicy = null;

        /**
         * <p>Response Body size truncation policy.</p><p>Valid values:</p><ul><li>Bounded: Truncate the size.</li><li>UnBounded: Do not truncate the size.</li></ul>
         * @type {string || null}
         */
        this.ResponseLogPayloadTruncationPolicy = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.EnableRequestLogPayloads = 'EnableRequestLogPayloads' in params ? params.EnableRequestLogPayloads : null;
        this.EnableResponseLogPayloads = 'EnableResponseLogPayloads' in params ? params.EnableResponseLogPayloads : null;
        this.RequestLogPayloadMaxSize = 'RequestLogPayloadMaxSize' in params ? params.RequestLogPayloadMaxSize : null;
        this.ResponseLogPayloadMaxSize = 'ResponseLogPayloadMaxSize' in params ? params.ResponseLogPayloadMaxSize : null;
        this.RequestLogPayloadMode = 'RequestLogPayloadMode' in params ? params.RequestLogPayloadMode : null;
        this.ResponseLogPayloadMode = 'ResponseLogPayloadMode' in params ? params.ResponseLogPayloadMode : null;
        this.RequestLogPayloadTruncationPolicy = 'RequestLogPayloadTruncationPolicy' in params ? params.RequestLogPayloadTruncationPolicy : null;
        this.ResponseLogPayloadTruncationPolicy = 'ResponseLogPayloadTruncationPolicy' in params ? params.ResponseLogPayloadTruncationPolicy : null;

    }
}

/**
 * AI service source configuration information.
 * @class
 */
class CNAPIGwAIServiceSourceInfo extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Service source instance id.</p>
         * @type {string || null}
         */
        this.InstanceId = null;

        /**
         * <p>Authorization information.</p>
         * @type {CNAPIGwAIServiceSourceAuth || null}
         */
        this.Auth = null;

        /**
         * <p>Address list.</p>
         * @type {Array.<string> || null}
         */
        this.Addresses = null;

        /**
         * <p>Region.</p>
         * @type {string || null}
         */
        this.Region = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.InstanceId = 'InstanceId' in params ? params.InstanceId : null;

        if (params.Auth) {
            let obj = new CNAPIGwAIServiceSourceAuth();
            obj.deserialize(params.Auth)
            this.Auth = obj;
        }
        this.Addresses = 'Addresses' in params ? params.Addresses : null;
        this.Region = 'Region' in params ? params.Region : null;

    }
}

/**
 * DescribeCloudNativeAPIGatewayLLMCacheList request structure.
 * @class
 */
class DescribeCloudNativeAPIGatewayLLMCacheListRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Gateway instance ID.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>Pagination offset.</p>
         * @type {number || null}
         */
        this.Offset = null;

        /**
         * <p>Page size.</p>
         * @type {number || null}
         */
        this.Limit = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.Offset = 'Offset' in params ? params.Offset : null;
        this.Limit = 'Limit' in params ? params.Limit : null;

    }
}

/**
 * Result of exporting custom guardrail hit records.
 * @class
 */
class ExportAIGWCustomGuardrailHitsResult extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Actual export format.</p>
         * @type {string || null}
         */
        this.Format = null;

        /**
         * <p>Number of moderation records actually encoded into the exported content, up to 1000.</p>
         * @type {number || null}
         */
        this.RowCount = null;

        /**
         * <p>Whether the export truncation condition of up to 1000 records per export is reached. If true, more records may exist. Narrow the time range and export them separately.</p>
         * @type {boolean || null}
         */
        this.Truncated = null;

        /**
         * <p>Base64-encoded string of the CSV/JSON file content. Decode it with Base64 before saving. It is not a download URL.</p>
         * @type {string || null}
         */
        this.Content = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Format = 'Format' in params ? params.Format : null;
        this.RowCount = 'RowCount' in params ? params.RowCount : null;
        this.Truncated = 'Truncated' in params ? params.Truncated : null;
        this.Content = 'Content' in params ? params.Content : null;

    }
}

/**
 * DescribeAIGWCustomGuardrailHits response structure.
 * @class
 */
class DescribeAIGWCustomGuardrailHitsResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>API business result, located in Response.Result of the complete TencentCloud API response. Even if Success is present, it must be determined separately. Response.RequestId is the identifier of this TencentCloud API request.</p>
         * @type {DescribeAIGWCustomGuardrailHitsResult || null}
         */
        this.Result = null;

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

        if (params.Result) {
            let obj = new DescribeAIGWCustomGuardrailHitsResult();
            obj.deserialize(params.Result)
            this.Result = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * ModifyCloudNativeAPIGatewayMCPRoute response structure.
 * @class
 */
class ModifyCloudNativeAPIGatewayMCPRouteResponse extends  AbstractModel {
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
 * CheckCloudNativeAPIGatewayAIQuotaConflict response structure.
 * @class
 */
class CheckCloudNativeAPIGatewayAIQuotaConflictResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Whether there is a conflict.</p>
         * @type {boolean || null}
         */
        this.Result = null;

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
        this.Result = 'Result' in params ? params.Result : null;
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * DescribeCloudNativeAPIGatewayConsumerGroup request structure.
 * @class
 */
class DescribeCloudNativeAPIGatewayConsumerGroupRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Gateway instance id.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>Consumer group ID.</p>
         * @type {string || null}
         */
        this.ConsumerGroupId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.ConsumerGroupId = 'ConsumerGroupId' in params ? params.ConsumerGroupId : null;

    }
}

/**
 * Number of consumer quota rules in warning state under the gateway.
 * @class
 */
class AIGWQuotaAlarmStatistics extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Number of overages.</p>
         * @type {number || null}
         */
        this.ExceededCount = null;

        /**
         * <p>Number of near-limit items.</p>
         * @type {number || null}
         */
        this.NearLimitCount = null;

        /**
         * <p>Number of warnings.</p>
         * @type {number || null}
         */
        this.WarningCount = null;

        /**
         * <p>Total number of warnings.</p>
         * @type {number || null}
         */
        this.TotalAlarmCount = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.ExceededCount = 'ExceededCount' in params ? params.ExceededCount : null;
        this.NearLimitCount = 'NearLimitCount' in params ? params.NearLimitCount : null;
        this.WarningCount = 'WarningCount' in params ? params.WarningCount : null;
        this.TotalAlarmCount = 'TotalAlarmCount' in params ? params.TotalAlarmCount : null;

    }
}

/**
 * DeleteCloudNativeAPIGatewayLLMModelAPI request structure.
 * @class
 */
class DeleteCloudNativeAPIGatewayLLMModelAPIRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * Gateway ID.
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * ModelAPI ID, which is a globally unique identifier.
         * @type {string || null}
         */
        this.ModelAPIId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.ModelAPIId = 'ModelAPIId' in params ? params.ModelAPIId : null;

    }
}

/**
 * DescribeCNGWServicesWithRoutes response structure.
 * @class
 */
class DescribeCNGWServicesWithRoutesResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Service and route query result.</p>
         * @type {KongServiceWithRoutes || null}
         */
        this.Result = null;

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

        if (params.Result) {
            let obj = new KongServiceWithRoutes();
            obj.deserialize(params.Result)
            this.Result = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Effective scope of the custom guardrail.
 * @class
 */
class CustomGuardrailScope extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Binding method: resource explicitly specifies the business resource; global covers the currently supported business resources in the gateway, is associated by the platform to its Kong Route, and coordinates binding as supported resources change. It does not create an independent Kong global plugin. The same Route cannot be occupied by multiple custom guardrail policies at the same time.</p>
         * @type {string || null}
         */
        this.BindType = null;

        /**
         * <p>Required when BindType=resource. 1 to 200 resources. The ResourceType/ResourceId combination must not be duplicated. When BindType=global, do not specify resources or pass []. When Scope is passed in Modify, the entire scope is replaced, not incrementally appended. Dify/Custom Agent and Legacy SSE MCP are not included for now.</p>
         * @type {Array.<CustomGuardrailResourceRef> || null}
         */
        this.Resources = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.BindType = 'BindType' in params ? params.BindType : null;

        if (params.Resources) {
            this.Resources = new Array();
            for (let z in params.Resources) {
                let obj = new CustomGuardrailResourceRef();
                obj.deserialize(params.Resources[z]);
                this.Resources.push(obj);
            }
        }

    }
}

/**
 * DescribeCloudNativeAPIGatewayLLMModelAPIs request structure.
 * @class
 */
class DescribeCloudNativeAPIGatewayLLMModelAPIsRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * Gateway ID.
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>Number of items per page. Value range: [1, 1000]. Default value: 10.</p>
         * @type {number || null}
         */
        this.Limit = null;

        /**
         * <p>Start position, starting from 0.</p>
         * @type {number || null}
         */
        this.Offset = null;

        /**
         * <p>Filter conditions. No specific fields are enabled currently.</p>
         * @type {Array.<Filter> || null}
         */
        this.Filters = null;

        /**
         * <p>Fuzzy match by modelAPI name.</p>
         * @type {string || null}
         */
        this.Keyword = null;

        /**
         * <p>Consumer group ID (starting with cg-), used together with UseToBind.</p>
         * @type {string || null}
         */
        this.ConsumerGroupId = null;

        /**
         * <p>Indicates whether the model API is used for binding scenarios. If true, only model APIs that can be bound to the specified consumer group are returned.</p>
         * @type {boolean || null}
         */
        this.UseToBind = null;

        /**
         * <p>Consumer ID (starting with consumer-).</p>
         * @type {string || null}
         */
        this.ConsumerId = null;

        /**
         * <p>Secret key ID.</p>
         * @type {string || null}
         */
        this.SecretKeyId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.Limit = 'Limit' in params ? params.Limit : null;
        this.Offset = 'Offset' in params ? params.Offset : null;

        if (params.Filters) {
            this.Filters = new Array();
            for (let z in params.Filters) {
                let obj = new Filter();
                obj.deserialize(params.Filters[z]);
                this.Filters.push(obj);
            }
        }
        this.Keyword = 'Keyword' in params ? params.Keyword : null;
        this.ConsumerGroupId = 'ConsumerGroupId' in params ? params.ConsumerGroupId : null;
        this.UseToBind = 'UseToBind' in params ? params.UseToBind : null;
        this.ConsumerId = 'ConsumerId' in params ? params.ConsumerId : null;
        this.SecretKeyId = 'SecretKeyId' in params ? params.SecretKeyId : null;

    }
}

/**
 * General result of resource creation.
 * @class
 */
class CNAPIGwCreateCommonResult extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Corresponding id value.</p>
         * @type {string || null}
         */
        this.ID = null;

        /**
         * <p>Whether it is successful.</p>
         * @type {boolean || null}
         */
        this.Success = null;

        /**
         * <p>Connectivity retest result when the database source is created/modified.</p>
         * @type {AIGWAISourceProbeInfo || null}
         */
        this.Probe = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.ID = 'ID' in params ? params.ID : null;
        this.Success = 'Success' in params ? params.Success : null;

        if (params.Probe) {
            let obj = new AIGWAISourceProbeInfo();
            obj.deserialize(params.Probe)
            this.Probe = obj;
        }

    }
}

/**
 * ModelService routing configuration.
 * @class
 */
class CloudNativeAPIGatewayLLMModelServiceRoute extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Effective routing policy. The array must contain exactly one item. Top-level supports Weighted, ModelName, IntentRoute, LatencyPriority, TokenLengthRoute, CacheAwareRoute, and Auto. Secondary targets of TokenLengthRoute support ModelService, Weighted, and LatencyPriority. If Auto is selected, AutoRouteConfig must be filled in, and the gateway version must be 3.9.9 or later and support intelligent routing. When AUTO intelligent compression is enabled, the scenario must be text generation (Chat).</p>
         * @type {Array.<string> || null}
         */
        this.SelectedTypes = null;

        /**
         * <p>Weighted routing configuration, up to 10 entries.</p>
         * @type {Array.<CloudNativeAPIGatewayLLMModelServiceRouteWeightedStrategy> || null}
         */
        this.WeightedConfig = null;

        /**
         * <p>Model name routing configuration, up to 10 entries.</p>
         * @type {Array.<CloudNativeAPIGatewayLLMModelServiceRouteModelNameStrategy> || null}
         */
        this.ModelNameConfig = null;

        /**
         * <p>Intent recognition.</p>
         * @type {AIGWIntentRoute || null}
         */
        this.IntentRouteConfig = null;

        /**
         * <p>Delayed routing.</p>
         * @type {AIGWLatencyPriorityConfig || null}
         */
        this.LatencyPriorityConfig = null;

        /**
         * <p>Prefix cache-aware routing.</p>
         * @type {AIGWCacheAwareRouteConfig || null}
         */
        this.CacheAwareRouteConfig = null;

        /**
         * <p>token length route.</p>
         * @type {AIGWTokenLengthRoute || null}
         */
        this.TokenLengthRouteConfig = null;

        /**
         * <p>Route session affinity configuration.</p>
         * @type {AIGWRouteSessionAffinityConfig || null}
         */
        this.RouteSessionAffinityConfig = null;

        /**
         * <p>AUTO intelligent routing configuration. Required when SelectedTypes is Auto.</p>
         * @type {AIGWAutoRouteConfig || null}
         */
        this.AutoRouteConfig = null;

        /**
         * <p>Whether model name matching is case-insensitive. When enabled, the request model name is compared with the MatchModelName rule without case sensitivity during ModelName routing. This is supported only when the gateway version &gt;= 3.9.9. For earlier versions, this field is returned as null.</p>
         * @type {boolean || null}
         */
        this.CaseInsensitive = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.SelectedTypes = 'SelectedTypes' in params ? params.SelectedTypes : null;

        if (params.WeightedConfig) {
            this.WeightedConfig = new Array();
            for (let z in params.WeightedConfig) {
                let obj = new CloudNativeAPIGatewayLLMModelServiceRouteWeightedStrategy();
                obj.deserialize(params.WeightedConfig[z]);
                this.WeightedConfig.push(obj);
            }
        }

        if (params.ModelNameConfig) {
            this.ModelNameConfig = new Array();
            for (let z in params.ModelNameConfig) {
                let obj = new CloudNativeAPIGatewayLLMModelServiceRouteModelNameStrategy();
                obj.deserialize(params.ModelNameConfig[z]);
                this.ModelNameConfig.push(obj);
            }
        }

        if (params.IntentRouteConfig) {
            let obj = new AIGWIntentRoute();
            obj.deserialize(params.IntentRouteConfig)
            this.IntentRouteConfig = obj;
        }

        if (params.LatencyPriorityConfig) {
            let obj = new AIGWLatencyPriorityConfig();
            obj.deserialize(params.LatencyPriorityConfig)
            this.LatencyPriorityConfig = obj;
        }

        if (params.CacheAwareRouteConfig) {
            let obj = new AIGWCacheAwareRouteConfig();
            obj.deserialize(params.CacheAwareRouteConfig)
            this.CacheAwareRouteConfig = obj;
        }

        if (params.TokenLengthRouteConfig) {
            let obj = new AIGWTokenLengthRoute();
            obj.deserialize(params.TokenLengthRouteConfig)
            this.TokenLengthRouteConfig = obj;
        }

        if (params.RouteSessionAffinityConfig) {
            let obj = new AIGWRouteSessionAffinityConfig();
            obj.deserialize(params.RouteSessionAffinityConfig)
            this.RouteSessionAffinityConfig = obj;
        }

        if (params.AutoRouteConfig) {
            let obj = new AIGWAutoRouteConfig();
            obj.deserialize(params.AutoRouteConfig)
            this.AutoRouteConfig = obj;
        }
        this.CaseInsensitive = 'CaseInsensitive' in params ? params.CaseInsensitive : null;

    }
}

/**
 * DeleteAIGWLLMCustomModel response structure.
 * @class
 */
class DeleteAIGWLLMCustomModelResponse extends  AbstractModel {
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
 * Consumer group structure.
 * @class
 */
class CNAPIGwConsumerGroup extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Group id.</p>
         * @type {string || null}
         */
        this.ConsumerGroupId = null;

        /**
         * <p>Name.</p>
         * @type {string || null}
         */
        this.Name = null;

        /**
         * <p>Status: Disable/Enable.</p>
         * @type {string || null}
         */
        this.Status = null;

        /**
         * <p>Description.</p>
         * @type {string || null}
         */
        this.Description = null;

        /**
         * <p>Creation time.</p>
         * @type {string || null}
         */
        this.CreateTime = null;

        /**
         * <p>Update time yyyy-MM-dd hh:mm:ss</p>
         * @type {string || null}
         */
        this.ModifyTime = null;

        /**
         * <p>Number of bound consumers.</p>
         * @type {number || null}
         */
        this.BindCount = null;

        /**
         * <p>Synchronization status.</p><p>Enumeration values:</p><ul><li>Fail: Failed</li><li>Succes: Succeeded</li></ul>
         * @type {string || null}
         */
        this.SyncStatus = null;

        /**
         * <p>Resource type.</p><p>Enumeration values:</p><ul><li>Public: Public</li><li>Private: Private</li><li>SourceDeleted: Source deleted</li></ul>
         * @type {string || null}
         */
        this.SourceType = null;

        /**
         * <p>Synchronization version.</p>
         * @type {string || null}
         */
        this.SyncedVersion = null;

        /**
         * <p>Read-only external identifier of the retained organization department. Returned only for SoftDeleted objects. Used for subsequent deletion checks and not displayed on the basic information page.</p>
         * @type {string || null}
         */
        this.ExternalId = null;

        /**
         * <p>Available scope of models in the group.</p>
         * @type {AIGWModelScope || null}
         */
        this.ModelScope = null;

        /**
         * <p>Effective model + provider details.</p>
         * @type {Array.<AIGWAllowedModel> || null}
         */
        this.EffectiveAllowedModels = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.ConsumerGroupId = 'ConsumerGroupId' in params ? params.ConsumerGroupId : null;
        this.Name = 'Name' in params ? params.Name : null;
        this.Status = 'Status' in params ? params.Status : null;
        this.Description = 'Description' in params ? params.Description : null;
        this.CreateTime = 'CreateTime' in params ? params.CreateTime : null;
        this.ModifyTime = 'ModifyTime' in params ? params.ModifyTime : null;
        this.BindCount = 'BindCount' in params ? params.BindCount : null;
        this.SyncStatus = 'SyncStatus' in params ? params.SyncStatus : null;
        this.SourceType = 'SourceType' in params ? params.SourceType : null;
        this.SyncedVersion = 'SyncedVersion' in params ? params.SyncedVersion : null;
        this.ExternalId = 'ExternalId' in params ? params.ExternalId : null;

        if (params.ModelScope) {
            let obj = new AIGWModelScope();
            obj.deserialize(params.ModelScope)
            this.ModelScope = obj;
        }

        if (params.EffectiveAllowedModels) {
            this.EffectiveAllowedModels = new Array();
            for (let z in params.EffectiveAllowedModels) {
                let obj = new AIGWAllowedModel();
                obj.deserialize(params.EffectiveAllowedModels[z]);
                this.EffectiveAllowedModels.push(obj);
            }
        }

    }
}

/**
 * AI gateway MCP Server ACL configuration details
 * @class
 */
class AIGWMCPServerACLResult extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Allowlist/blocklist authentication type.</p><p>Valid values:</p><ul><li>None: No authentication.</li><li>Allow: Allowlist.</li><li>Deny: Blocklist.</li></ul>
         * @type {string || null}
         */
        this.ACLType = null;

        /**
         * <p>List of associated consumer IDs.</p>
         * @type {Array.<AIGWACLSubject> || null}
         */
        this.ACLConsumers = null;

        /**
         * <p>List of associated consumer group IDs.</p>
         * @type {Array.<AIGWACLSubject> || null}
         */
        this.ACLConsumerGroups = null;

        /**
         * <p>Authentication type.</p><p>Valid values:</p><ul><li>None: No authentication.</li><li>ApiKey: API Key authentication.</li></ul>
         * @type {string || null}
         */
        this.AuthType = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.ACLType = 'ACLType' in params ? params.ACLType : null;

        if (params.ACLConsumers) {
            this.ACLConsumers = new Array();
            for (let z in params.ACLConsumers) {
                let obj = new AIGWACLSubject();
                obj.deserialize(params.ACLConsumers[z]);
                this.ACLConsumers.push(obj);
            }
        }

        if (params.ACLConsumerGroups) {
            this.ACLConsumerGroups = new Array();
            for (let z in params.ACLConsumerGroups) {
                let obj = new AIGWACLSubject();
                obj.deserialize(params.ACLConsumerGroups[z]);
                this.ACLConsumerGroups.push(obj);
            }
        }
        this.AuthType = 'AuthType' in params ? params.AuthType : null;

    }
}

/**
 * Capability limits of the custom guardrail.
 * @class
 */
class CustomGuardrailCapabilityLimits extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Maximum number of entries in the Header allowlist.</p>
         * @type {number || null}
         */
        this.MaxHeaderAllowList = null;

        /**
         * <p>Maximum number of keywords in a single direction.</p>
         * @type {number || null}
         */
        this.MaxKeywordsPerDirection = null;

        /**
         * <p>Maximum size of the Body for direct inline review, in bytes.</p>
         * @type {number || null}
         */
        this.InlineBodyBytes = null;

        /**
         * <p>Maximum acceptable request Body size, in bytes.</p>
         * @type {number || null}
         */
        this.MaxAcceptedBodyBytes = null;

        /**
         * <p>Default shard size for oversized request Body, in bytes.</p>
         * @type {number || null}
         */
        this.TransferChunkBytes = null;

        /**
         * <p>Maximum shard size for oversized request Body, in bytes.</p>
         * @type {number || null}
         */
        this.MaxTransferChunkBytes = null;

        /**
         * <p>Maximum number of shards for shard transfer.</p>
         * @type {number || null}
         */
        this.TransferTargetMaxChunks = null;

        /**
         * <p>Maximum Body size for standard response review, in bytes.</p>
         * @type {number || null}
         */
        this.MaxResponseBodyBytes = null;

        /**
         * <p>Maximum size of a single streaming event, in bytes.</p>
         * @type {number || null}
         */
        this.MaxStreamEventBytes = null;

        /**
         * <p>Default concurrent slots for Stream Relay on a single data plane instance.</p>
         * @type {number || null}
         */
        this.StreamRelayMaxConcurrentRequests = null;

        /**
         * <p>Minimum review timeout, in milliseconds.</p>
         * @type {number || null}
         */
        this.MinTimeoutMs = null;

        /**
         * <p>Maximum review timeout, in milliseconds.</p>
         * @type {number || null}
         */
        this.MaxTimeoutMs = null;

        /**
         * <p>Default review timeout, in milliseconds.</p>
         * @type {number || null}
         */
        this.DefaultTimeoutMs = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.MaxHeaderAllowList = 'MaxHeaderAllowList' in params ? params.MaxHeaderAllowList : null;
        this.MaxKeywordsPerDirection = 'MaxKeywordsPerDirection' in params ? params.MaxKeywordsPerDirection : null;
        this.InlineBodyBytes = 'InlineBodyBytes' in params ? params.InlineBodyBytes : null;
        this.MaxAcceptedBodyBytes = 'MaxAcceptedBodyBytes' in params ? params.MaxAcceptedBodyBytes : null;
        this.TransferChunkBytes = 'TransferChunkBytes' in params ? params.TransferChunkBytes : null;
        this.MaxTransferChunkBytes = 'MaxTransferChunkBytes' in params ? params.MaxTransferChunkBytes : null;
        this.TransferTargetMaxChunks = 'TransferTargetMaxChunks' in params ? params.TransferTargetMaxChunks : null;
        this.MaxResponseBodyBytes = 'MaxResponseBodyBytes' in params ? params.MaxResponseBodyBytes : null;
        this.MaxStreamEventBytes = 'MaxStreamEventBytes' in params ? params.MaxStreamEventBytes : null;
        this.StreamRelayMaxConcurrentRequests = 'StreamRelayMaxConcurrentRequests' in params ? params.StreamRelayMaxConcurrentRequests : null;
        this.MinTimeoutMs = 'MinTimeoutMs' in params ? params.MinTimeoutMs : null;
        this.MaxTimeoutMs = 'MaxTimeoutMs' in params ? params.MaxTimeoutMs : null;
        this.DefaultTimeoutMs = 'DefaultTimeoutMs' in params ? params.DefaultTimeoutMs : null;

    }
}

/**
 * CheckCloudNativeAPIGatewayAIQuotaConflict request structure.
 * @class
 */
class CheckCloudNativeAPIGatewayAIQuotaConflictRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Instance id</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>Resource type.</p><p>Enumeration values:</p><ul><li>Consumer: Consumer</li></ul>
         * @type {string || null}
         */
        this.ResourceType = null;

        /**
         * <p>Quota type.</p><p>Enumeration values:</p><ul><li>RequestCount: Number of requests</li><li>TotalToken: Total tokens</li><li>Cost: Cost</li></ul>
         * @type {string || null}
         */
        this.QuotaType = null;

        /**
         * <p>Quota period.</p><p>Enumeration values:</p><ul><li>Day: day</li><li>Week: week</li><li>Month: month</li><li>Year: year</li></ul>
         * @type {string || null}
         */
        this.PeriodUnit = null;

        /**
         * <p>Resource ID.</p>
         * @type {string || null}
         */
        this.ResourceId = null;

        /**
         * <p>Quota sub-resource type.</p><p>Enumeration values:</p><ul><li>ModelService: model service</li><li>MCPServer: MCP service</li><li>MCPTool: MCP tool</li></ul><p>Default value: ModelService</p>
         * @type {string || null}
         */
        this.SubResourceType = null;

        /**
         * <p>Required only when ResourceType=User. Each configures an independent quota for each user. Specified configures an independent quota for a specified user. For the same sub-resource type, quota type, and period, enabled rules for specified users take precedence.</p>
         * @type {string || null}
         */
        this.UserScope = null;

        /**
         * <p>Required when UserScope=Specified. Omit or pass an empty string when UserScope=Each. After removing leading and trailing ASCII whitespace, the length must be 1–128 bytes. The value is case-sensitive and can contain only letters, digits, and the characters _ - . @.</p>
         * @type {string || null}
         */
        this.UserId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.ResourceType = 'ResourceType' in params ? params.ResourceType : null;
        this.QuotaType = 'QuotaType' in params ? params.QuotaType : null;
        this.PeriodUnit = 'PeriodUnit' in params ? params.PeriodUnit : null;
        this.ResourceId = 'ResourceId' in params ? params.ResourceId : null;
        this.SubResourceType = 'SubResourceType' in params ? params.SubResourceType : null;
        this.UserScope = 'UserScope' in params ? params.UserScope : null;
        this.UserId = 'UserId' in params ? params.UserId : null;

    }
}

/**
 * CreateCloudNativeAPIGatewayAIServiceSource response structure.
 * @class
 */
class CreateCloudNativeAPIGatewayAIServiceSourceResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Creation result.</p>
         * @type {CNAPIGwCreateCommonResult || null}
         */
        this.Result = null;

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

        if (params.Result) {
            let obj = new CNAPIGwCreateCommonResult();
            obj.deserialize(params.Result)
            this.Result = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Tiered price of AI gateway models.
 * @class
 */
class AIGWLLMModelPriceTier extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Tier index of the tiered price.</p><p>Value range: [1, 5].</p>
         * @type {number || null}
         */
        this.TierIndex = null;

        /**
         * <p>Minimum number of input tokens.</p>
         * @type {number || null}
         */
        this.MinPromptTokens = null;

        /**
         * <p>Model input unit price.</p>
         * @type {string || null}
         */
        this.InputPrice = null;

        /**
         * <p>Model output unit price.</p>
         * @type {string || null}
         */
        this.OutputPrice = null;

        /**
         * <p>Maximum number of input tokens.</p>
         * @type {number || null}
         */
        this.MaxPromptTokens = null;

        /**
         * <p>Cache hit model input unit price.</p>
         * @type {string || null}
         */
        this.CachedInputPrice = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.TierIndex = 'TierIndex' in params ? params.TierIndex : null;
        this.MinPromptTokens = 'MinPromptTokens' in params ? params.MinPromptTokens : null;
        this.InputPrice = 'InputPrice' in params ? params.InputPrice : null;
        this.OutputPrice = 'OutputPrice' in params ? params.OutputPrice : null;
        this.MaxPromptTokens = 'MaxPromptTokens' in params ? params.MaxPromptTokens : null;
        this.CachedInputPrice = 'CachedInputPrice' in params ? params.CachedInputPrice : null;

    }
}

/**
 * ModifyCloudNativeAPIGatewayMCPRouteStatus response structure.
 * @class
 */
class ModifyCloudNativeAPIGatewayMCPRouteStatusResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Operation result.</p>
         * @type {boolean || null}
         */
        this.Result = null;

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
        this.Result = 'Result' in params ? params.Result : null;
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Intelligent CLB configuration. This parameter takes effect only when the service source (ServiceSource) is specified and SourceId is not empty.
 * @class
 */
class AIGWSmartBalanceConfig extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Load balancing type.</p><p>Valid values:</p><ul><li>LeastRequests: least running requests</li><li>LeastQueued: least queued requests</li><li>LeastTTFT: least TTFT</li><li>LeastTPOT: least TPOT</li></ul>
         * @type {string || null}
         */
        this.Algorithm = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Algorithm = 'Algorithm' in params ? params.Algorithm : null;

    }
}

/**
 * DescribeCloudNativeAPIGatewayMCPToolACLList request structure.
 * @class
 */
class DescribeCloudNativeAPIGatewayMCPToolACLListRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Gateway instance ID.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>MCP service ID.</p>
         * @type {string || null}
         */
        this.ServerId = null;

        /**
         * <p>Page size.</p>
         * @type {number || null}
         */
        this.Limit = null;

        /**
         * <p>Pagination offset.</p>
         * @type {number || null}
         */
        this.Offset = null;

        /**
         * <p>Search keyword.</p>
         * @type {string || null}
         */
        this.Keyword = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.ServerId = 'ServerId' in params ? params.ServerId : null;
        this.Limit = 'Limit' in params ? params.Limit : null;
        this.Offset = 'Offset' in params ? params.Offset : null;
        this.Keyword = 'Keyword' in params ? params.Keyword : null;

    }
}

/**
 * Custom guardrail authentication configuration. API keys are not returned in plaintext.
 * @class
 */
class CustomGuardrailAuthConfig extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Valid authentication types are none, api_key, hmac, and oauth2. When modifying, existing credentials can continue to be used if omitted.</p>
         * @type {string || null}
         */
        this.AuthType = null;

        /**
         * <p>Authentication Header name for the api_key mode, for example, X-Audit-Key or Authorization. It must be a valid Header name. Reserved names such as Content-Type, Accept, or names with the x-cngw-audit- prefix cannot be used. Headers that affect HTTP protocol semantics, such as Host and Content-Length, are not recommended.</p>
         * @type {string || null}
         */
        this.HeaderName = null;

        /**
         * <p>Read-only: Whether the review engine authentication key has been saved. The key itself is not returned. This field does not need to be passed back when modifying.</p>
         * @type {boolean || null}
         */
        this.HasApiKey = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.AuthType = 'AuthType' in params ? params.AuthType : null;
        this.HeaderName = 'HeaderName' in params ? params.HeaderName : null;
        this.HasApiKey = 'HasApiKey' in params ? params.HasApiKey : null;

    }
}

/**
 * ApplyCloudNativeAPIGatewayLLMCache response structure.
 * @class
 */
class ApplyCloudNativeAPIGatewayLLMCacheResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Whether it is created successfully.</p>
         * @type {AIGWCommonResult || null}
         */
        this.Result = null;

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

        if (params.Result) {
            let obj = new AIGWCommonResult();
            obj.deserialize(params.Result)
            this.Result = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Custom guardrail moderation record filter conditions.
 * @class
 */
class CustomGuardrailHitFilter extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Supports PolicyId, Direction, Decision, EffectiveAction, ResourceType, ResourceId, Protocol, RouteId, RequestId, and ErrorCode. Direction uses request/response. Protocol should use the protocol name in the actual moderation log, such as mcp-streamable-http.</p>
         * @type {string || null}
         */
        this.Name = null;

        /**
         * <p>Each filter item supports only one non-empty string value. Multiple values within the same item are not supported for OR. Different filter items are ANDed.</p>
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
        this.Values = 'Values' in params ? params.Values : null;

    }
}

/**
 * OIDC credential material configuration.
 * @class
 */
class AIGWOIDCCredentialConfig extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>client_id registered with the IdP.</p>
         * @type {string || null}
         */
        this.ClientId = null;

        /**
         * <p>client_secret registered with the IdP.</p>
         * @type {string || null}
         */
        this.ClientSecret = null;

        /**
         * <p>IdP Issuer URL</p>
         * @type {string || null}
         */
        this.IssuerURL = null;

        /**
         * <p>claim value of the user in the IdP.</p>
         * @type {string || null}
         */
        this.ConsumerClaimValue = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.ClientId = 'ClientId' in params ? params.ClientId : null;
        this.ClientSecret = 'ClientSecret' in params ? params.ClientSecret : null;
        this.IssuerURL = 'IssuerURL' in params ? params.IssuerURL : null;
        this.ConsumerClaimValue = 'ConsumerClaimValue' in params ? params.ConsumerClaimValue : null;

    }
}

/**
 * CreateCloudNativeAPIGatewayConsumerGroup response structure.
 * @class
 */
class CreateCloudNativeAPIGatewayConsumerGroupResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Creation result. It contains the success flag and the ID of the created resource.</p>
         * @type {CNAPIGwCreateCommonResult || null}
         */
        this.Result = null;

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

        if (params.Result) {
            let obj = new CNAPIGwCreateCommonResult();
            obj.deserialize(params.Result)
            this.Result = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * UpdateCloudNativeAPIGatewayMCPTools response structure.
 * @class
 */
class UpdateCloudNativeAPIGatewayMCPToolsResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>ID of the import task.</p>
         * @type {string || null}
         */
        this.Result = null;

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
        this.Result = 'Result' in params ? params.Result : null;
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * DescribeCloudNativeAPIGatewayLLMModelAPI response structure.
 * @class
 */
class DescribeCloudNativeAPIGatewayLLMModelAPIResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>ModelAPI information.</p>
         * @type {CloudNativeAPIGatewayLLMModelAPI || null}
         */
        this.Result = null;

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

        if (params.Result) {
            let obj = new CloudNativeAPIGatewayLLMModelAPI();
            obj.deserialize(params.Result)
            this.Result = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Paginated query result of MCP route list.
 * @class
 */
class AIGWMCPRouteListResult extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>List of routes.</p>
         * @type {Array.<AIGWMCPRoute> || null}
         */
        this.DataList = null;

        /**
         * <p>Total.</p>
         * @type {number || null}
         */
        this.TotalCount = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }

        if (params.DataList) {
            this.DataList = new Array();
            for (let z in params.DataList) {
                let obj = new AIGWMCPRoute();
                obj.deserialize(params.DataList[z]);
                this.DataList.push(obj);
            }
        }
        this.TotalCount = 'TotalCount' in params ? params.TotalCount : null;

    }
}

/**
 * Result of modifying a custom guardrail policy.
 * @class
 */
class ModifyAIGWCustomGuardrailPolicyResult extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Whether this configuration synchronization is fully successful. Even if the TencentCloud API does not return Response.Error, you still need to check this value, SyncStatus, and FailedResources.</p>
         * @type {boolean || null}
         */
        this.Success = null;

        /**
         * <p>Updated policy.</p>
         * @type {CustomGuardrailPolicy || null}
         */
        this.Policy = null;

        /**
         * <p>Business resource references successfully synchronized this time. The Modify response does not return a strict incremental difference set.</p>
         * @type {Array.<CustomGuardrailResourceRef> || null}
         */
        this.AddedResources = null;

        /**
         * <p>Number of Route bindings removed compared with those before modification. A business resource can have multiple routes, so this number is not equal to the number of business resources.</p>
         * @type {number || null}
         */
        this.RemovedCount = null;

        /**
         * <p>Failed resources and reasons. If this field is not empty, configuration synchronization still needs to be processed. Do not determine that all operations are successful based on HTTP 200.</p>
         * @type {Array.<CustomGuardrailSyncFailure> || null}
         */
        this.FailedResources = null;

        /**
         * <p>Synchronization status. pending: pending synchronization. synced: this configuration synchronization is completed. partial: some resources failed. failed: failed. This field needs to be used together with FailedResources/SyncError. synced does not mean that end-to-end service verification is completed for all data plane instances.</p>
         * @type {string || null}
         */
        this.SyncStatus = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Success = 'Success' in params ? params.Success : null;

        if (params.Policy) {
            let obj = new CustomGuardrailPolicy();
            obj.deserialize(params.Policy)
            this.Policy = obj;
        }

        if (params.AddedResources) {
            this.AddedResources = new Array();
            for (let z in params.AddedResources) {
                let obj = new CustomGuardrailResourceRef();
                obj.deserialize(params.AddedResources[z]);
                this.AddedResources.push(obj);
            }
        }
        this.RemovedCount = 'RemovedCount' in params ? params.RemovedCount : null;

        if (params.FailedResources) {
            this.FailedResources = new Array();
            for (let z in params.FailedResources) {
                let obj = new CustomGuardrailSyncFailure();
                obj.deserialize(params.FailedResources[z]);
                this.FailedResources.push(obj);
            }
        }
        this.SyncStatus = 'SyncStatus' in params ? params.SyncStatus : null;

    }
}

/**
 * Custom guardrail processing behavior configuration.
 * @class
 */
class CustomGuardrailBehaviorConfig extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Detection direction. Valid values: input, output, and both.</p>
         * @type {string || null}
         */
        this.Direction = null;

        /**
         * <p>Action after a hit. block performs blocking or output replacement that meets the conditions. observe only observes and records hits without performing blocking or replacement. The default value is block. Review call exceptions are handled by FailureMode. Do not treat observe as unconditional pass-through for all failures.</p>
         * @type {string || null}
         */
        this.HandleAction = null;

        /**
         * <p>Review call timeout, in milliseconds. The value range is 50–5000. The default value is 500. This is not the total duration limit for the entire model generation/SSE connection. For streaming, review HTTP calls are made separately for multiple batches. Set this parameter based on the engine network and processing time. In the example, 5000 is an explicit test value, not the default value.</p>
         * @type {number || null}
         */
        this.TimeoutMs = null;

        /**
         * <p>When errors occur in the review service or review relay, they are handled according to this policy. open allows the request, while closed blocks it.</p>
         * @type {string || null}
         */
        this.FailureMode = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Direction = 'Direction' in params ? params.Direction : null;
        this.HandleAction = 'HandleAction' in params ? params.HandleAction : null;
        this.TimeoutMs = 'TimeoutMs' in params ? params.TimeoutMs : null;
        this.FailureMode = 'FailureMode' in params ? params.FailureMode : null;

    }
}

/**
 * DescribeCloudNativeAPIGatewayLLMCache response structure.
 * @class
 */
class DescribeCloudNativeAPIGatewayLLMCacheResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>AI cache configuration.</p>
         * @type {AIGWLLMCacheConfig || null}
         */
        this.Result = null;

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

        if (params.Result) {
            let obj = new AIGWLLMCacheConfig();
            obj.deserialize(params.Result)
            this.Result = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Candidate model services for cache-aware routing.
 * @class
 */
class AIGWCacheAwareRouteCandidate extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>ModelService ID.</p>
         * @type {string || null}
         */
        this.ModelServiceId = null;

        /**
         * <p>ModelService name.</p>
         * @type {string || null}
         */
        this.ModelServiceName = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.ModelServiceId = 'ModelServiceId' in params ? params.ModelServiceId : null;
        this.ModelServiceName = 'ModelServiceName' in params ? params.ModelServiceName : null;

    }
}

/**
 * CheckCloudNativeAPIGatewayMCPToolVersionExist request structure.
 * @class
 */
class CheckCloudNativeAPIGatewayMCPToolVersionExistRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Gateway instance id.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>MCPserverId</p>
         * @type {string || null}
         */
        this.ServerId = null;

        /**
         * <p>Tool id.</p>
         * @type {string || null}
         */
        this.ToolId = null;

        /**
         * <p>mcp tool version id.</p>
         * @type {string || null}
         */
        this.ToolVersion = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.ServerId = 'ServerId' in params ? params.ServerId : null;
        this.ToolId = 'ToolId' in params ? params.ToolId : null;
        this.ToolVersion = 'ToolVersion' in params ? params.ToolVersion : null;

    }
}

/**
 * Custom guardrail moderation service configuration.
 * @class
 */
class CustomGuardrailServiceConfig extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Source of the moderation service address: manual means manually entering a complete URL, and service means referencing a Kong Service in gateway service management. The two options are mutually exclusive. You must explicitly pass this parameter as required by the API when creating.</p>
         * @type {string || null}
         */
        this.AddressMode = null;

        /**
         * <p>Required when AddressMode=service. Enter the Kong Service ID corresponding to the moderation engine, not the ID of the model API, MCP Server, or Agent API being moderated. The moderation URL is constructed based on the protocol, host, port, and path of this service. The URL is requested directly, not through the gateway Route of this service, and does not automatically inherit its Route plugins or business authentication. Do not enter this parameter in manual mode.</p>
         * @type {string || null}
         */
        this.ServiceId = null;

        /**
         * <p>Required when AddressMode=manual. The complete HTTP/HTTPS URL that the moderation engine accepts POST requests on, for example, https://audit.example.com/v2/audit. The path is subject to the actual engine and will not be automatically appended with /v2/audit. Do not enter this parameter in service mode. Enter the URL as plain text, not as a Markdown link.</p>
         * @type {string || null}
         */
        this.Endpoint = null;

        /**
         * <p>Indicates whether to verify the HTTPS certificate of the moderation engine. Default value upon creation: true. This only affects moderation HTTP calls, not the TLS settings for client access to the gateway.</p>
         * @type {boolean || null}
         */
        this.SSLVerify = null;

        /**
         * <p>Indicates whether to include the complete Query string of the original business request in the moderation request body. Default value upon creation: false. If enabled, credentials or personal information in the Query string may be sent to the moderation service. Ensure that the receiving party is trusted. This is not a switch for the Query string of the moderation service URL itself.</p>
         * @type {boolean || null}
         */
        this.QueryPassthroughEnabled = null;

        /**
         * <p>Names of original HTTP headers that are allowed to be additionally written into the moderation request body. Up to 64 entries, each up to 128 bytes. Names are case-insensitive. Default value: []. Built-in reserved headers include content-type, accept, mcp-protocol-version, and a2a-version. Restricted headers such as Authorization, Cookie, API Key, MCP session identifiers, and internal Relay headers will not be allowed even if added to this list. Use AuthConfig for authentication of the moderation service itself.</p>
         * @type {Array.<string> || null}
         */
        this.HeaderAllowList = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.AddressMode = 'AddressMode' in params ? params.AddressMode : null;
        this.ServiceId = 'ServiceId' in params ? params.ServiceId : null;
        this.Endpoint = 'Endpoint' in params ? params.Endpoint : null;
        this.SSLVerify = 'SSLVerify' in params ? params.SSLVerify : null;
        this.QueryPassthroughEnabled = 'QueryPassthroughEnabled' in params ? params.QueryPassthroughEnabled : null;
        this.HeaderAllowList = 'HeaderAllowList' in params ? params.HeaderAllowList : null;

    }
}

/**
 * DescribeCloudNativeAPIGatewayLLMCacheList response structure.
 * @class
 */
class DescribeCloudNativeAPIGatewayLLMCacheListResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Request result.</p>
         * @type {AIGWLLMCacheConfigList || null}
         */
        this.Result = null;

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

        if (params.Result) {
            let obj = new AIGWLLMCacheConfigList();
            obj.deserialize(params.Result)
            this.Result = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * DescribeCloudNativeAPIGatewayIPRestriction response structure.
 * @class
 */
class DescribeCloudNativeAPIGatewayIPRestrictionResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * Response parameter.
         * @type {DescribeKongIpRestrictionResult || null}
         */
        this.Result = null;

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

        if (params.Result) {
            let obj = new DescribeKongIpRestrictionResult();
            obj.deserialize(params.Result)
            this.Result = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * DescribeCloudNativeAPIGatewayMCPToolVersion request structure.
 * @class
 */
class DescribeCloudNativeAPIGatewayMCPToolVersionRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Gateway instance id.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>MCPserverId</p>
         * @type {string || null}
         */
        this.ServerId = null;

        /**
         * <p>Tool id.</p>
         * @type {string || null}
         */
        this.ToolId = null;

        /**
         * <p>tool version id.</p>
         * @type {string || null}
         */
        this.ToolVersion = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.ServerId = 'ServerId' in params ? params.ServerId : null;
        this.ToolId = 'ToolId' in params ? params.ToolId : null;
        this.ToolVersion = 'ToolVersion' in params ? params.ToolVersion : null;

    }
}

/**
 * DescribeCloudNativeAPIGatewayMCPServer response structure.
 * @class
 */
class DescribeCloudNativeAPIGatewayMCPServerResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>mcp server details.</p>
         * @type {AIGWMCPServer || null}
         */
        this.Result = null;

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

        if (params.Result) {
            let obj = new AIGWMCPServer();
            obj.deserialize(params.Result)
            this.Result = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * DescribeCloudNativeAPIGatewayLLMModelServices request structure.
 * @class
 */
class DescribeCloudNativeAPIGatewayLLMModelServicesRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Gateway ID.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>Number of returned items. The default value is 10, and the maximum value is 1000.</p>
         * @type {number || null}
         */
        this.Limit = null;

        /**
         * <p>Offset. Default value: 0.</p>
         * @type {number || null}
         */
        this.Offset = null;

        /**
         * <p>Filtering criteria. Multiple filtering criteria are combined with an AND relationship. Supported filter: Name.</p>
         * @type {Array.<Filter> || null}
         */
        this.Filters = null;

        /**
         * <p>Filter ModelServices by ModelAPI.</p>
         * @type {string || null}
         */
        this.ModelAPIId = null;

        /**
         * <p>Query bound ModelServices by secret key.</p>
         * @type {string || null}
         */
        this.SecretKeyId = null;

        /**
         * <p>Keyword for searching. Fuzzy match is performed based on the name and description.</p>
         * @type {string || null}
         */
        this.Keyword = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.Limit = 'Limit' in params ? params.Limit : null;
        this.Offset = 'Offset' in params ? params.Offset : null;

        if (params.Filters) {
            this.Filters = new Array();
            for (let z in params.Filters) {
                let obj = new Filter();
                obj.deserialize(params.Filters[z]);
                this.Filters.push(obj);
            }
        }
        this.ModelAPIId = 'ModelAPIId' in params ? params.ModelAPIId : null;
        this.SecretKeyId = 'SecretKeyId' in params ? params.SecretKeyId : null;
        this.Keyword = 'Keyword' in params ? params.Keyword : null;

    }
}

/**
 * CreateCloudNativeAPIGatewayMCPServer response structure.
 * @class
 */
class CreateCloudNativeAPIGatewayMCPServerResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Creation result.</p>
         * @type {CNAPIGwCreateCommonResult || null}
         */
        this.Result = null;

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

        if (params.Result) {
            let obj = new CNAPIGwCreateCommonResult();
            obj.deserialize(params.Result)
            this.Result = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * ModifyCloudNativeAPIGatewayMCPTool response structure.
 * @class
 */
class ModifyCloudNativeAPIGatewayMCPToolResponse extends  AbstractModel {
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
 * RemoveCloudNativeAPIGatewayConsumerInGroup response structure.
 * @class
 */
class RemoveCloudNativeAPIGatewayConsumerInGroupResponse extends  AbstractModel {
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
 * Model scope of AI gateway consumers
 * @class
 */
class AIGWConsumerModelScope extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Effective model scope type of the consumer.</p><p>Enumeration values:</p><ul><li>INHERIT: Inherits the effective model scope of the consumer group.</li><li>ALLOWLIST: Custom allowlist, which must be a subset of the effective model set of the group for this resource.</li></ul>
         * @type {string || null}
         */
        this.ScopeType = null;

        /**
         * <p>Model authorization allowlist.</p>
         * @type {Array.<string> || null}
         */
        this.AllowList = null;

        /**
         * <p>Model and provider details.</p>
         * @type {Array.<AIGWAllowedModel> || null}
         */
        this.AllowedModels = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.ScopeType = 'ScopeType' in params ? params.ScopeType : null;
        this.AllowList = 'AllowList' in params ? params.AllowList : null;

        if (params.AllowedModels) {
            this.AllowedModels = new Array();
            for (let z in params.AllowedModels) {
                let obj = new AIGWAllowedModel();
                obj.deserialize(params.AllowedModels[z]);
                this.AllowedModels.push(obj);
            }
        }

    }
}

/**
 * DescribeCloudNativeAPIGatewayLLMModelAPIs response structure.
 * @class
 */
class DescribeCloudNativeAPIGatewayLLMModelAPIsResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * ModelAPI list.
         * @type {ListCloudNativeAPIGatewayLLMModelAPI || null}
         */
        this.Result = null;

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

        if (params.Result) {
            let obj = new ListCloudNativeAPIGatewayLLMModelAPI();
            obj.deserialize(params.Result)
            this.Result = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Semantic cache configuration
 * @class
 */
class AIGWSemanticCacheConfig extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Enable semantic cache.</p>
         * @type {boolean || null}
         */
        this.Enable = null;

        /**
         * <p>Semantic similarity.</p>
         * @type {number || null}
         */
        this.SimilarityThreshold = null;

        /**
         * <p>Maximum token distance.</p>
         * @type {number || null}
         */
        this.MaxTokenDistance = null;

        /**
         * <p>Cache timeout period.</p><p>Unit: second.</p>
         * @type {number || null}
         */
        this.TTL = null;

        /**
         * <p>vdb configuration.</p>
         * @type {AIGWVDBConfig || null}
         */
        this.VDBConfig = null;

        /**
         * <p>Semantic cache configuration type.</p><p>Valid values:</p><ul><li>ES: ES</li><li>VDB: VDB</li></ul>
         * @type {string || null}
         */
        this.VectorStoreType = null;

        /**
         * <p>ES configuration information.</p>
         * @type {AIGWESConfig || null}
         */
        this.ESConfig = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Enable = 'Enable' in params ? params.Enable : null;
        this.SimilarityThreshold = 'SimilarityThreshold' in params ? params.SimilarityThreshold : null;
        this.MaxTokenDistance = 'MaxTokenDistance' in params ? params.MaxTokenDistance : null;
        this.TTL = 'TTL' in params ? params.TTL : null;

        if (params.VDBConfig) {
            let obj = new AIGWVDBConfig();
            obj.deserialize(params.VDBConfig)
            this.VDBConfig = obj;
        }
        this.VectorStoreType = 'VectorStoreType' in params ? params.VectorStoreType : null;

        if (params.ESConfig) {
            let obj = new AIGWESConfig();
            obj.deserialize(params.ESConfig)
            this.ESConfig = obj;
        }

    }
}

/**
 * DescribeCloudNativeAPIGatewayMCPServerACL response structure.
 * @class
 */
class DescribeCloudNativeAPIGatewayMCPServerACLResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>MCP service ACL list result.</p>
         * @type {AIGWMCPServerACLResult || null}
         */
        this.Result = null;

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

        if (params.Result) {
            let obj = new AIGWMCPServerACLResult();
            obj.deserialize(params.Result)
            this.Result = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * ModifyCloudNativeAPIGatewayAIQuota request structure.
 * @class
 */
class ModifyCloudNativeAPIGatewayAIQuotaRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Gateway instance ID.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>Quota id.</p>
         * @type {string || null}
         */
        this.Id = null;

        /**
         * <p>Quota type.</p><p>Enumeration values:</p><ul><li>RequestCount: number of requests</li><li>TotalToken: number of tokens</li><li>Cost: cost</li></ul>
         * @type {string || null}
         */
        this.QuotaType = null;

        /**
         * <p>Quota period unit.</p><p>Enumeration values:</p><ul><li>Day: day</li><li>Week: week</li><li>Month: month</li></ul>
         * @type {string || null}
         */
        this.PeriodUnit = null;

        /**
         * <p>Quota.</p>
         * @type {number || null}
         */
        this.QuotaLimit = null;

        /**
         * <p>Enable.</p>
         * @type {boolean || null}
         */
        this.Enabled = null;

        /**
         * <p>Quota exceeded behavior.</p><p>Enumeration values:</p><ul><li>Reject: rejects requests</li><li>AllowOverage: allows requests to exceed the quota</li></ul>
         * @type {string || null}
         */
        this.ExceedAction = null;

        /**
         * <p>Whether cache is counted.</p>
         * @type {string || null}
         */
        this.CacheHitStat = null;

        /**
         * <p>Sub-resource scope of a resource.</p><p>Enumeration values:</p><ul><li>All: all sub-resources of a resource</li><li>Specified: specified sub-resources of a resource</li></ul><p>Default value: All</p><p>Required when switching the scope (All/Specified). If not passed, the scope is not switched.</p>
         * @type {string || null}
         */
        this.Scope = null;

        /**
         * <p>Resource name.</p><p>Enumeration values:</p><ul><li>ModelService: model service</li></ul>
         * @type {string || null}
         */
        this.SubResourceType = null;

        /**
         * <p>Sub-resource information.</p>
         * @type {Array.<AIGWQuotaSubItem> || null}
         */
        this.SubResources = null;

        /**
         * <p>Whether to set the overage percentage. This parameter is available only in the AllowOverage scenario for consumers. It must be set to false for Consumer groups.</p>
         * @type {boolean || null}
         */
        this.SetExceedPercentage = null;

        /**
         * <p>Overage percentage. This parameter is set only when SetExceedPercentage is enabled for consumers. Value range: 1–100. Consumer groups do not support overage percentage.</p>
         * @type {number || null}
         */
        this.ExceedPercentage = null;

        /**
         * <p>Monthly carryover switch. Default value: false. It can be set to true only when PeriodUnit is Month, ResourceType is Consumer, SubResourceType is ModelService, and Scope is All.</p>
         * @type {boolean || null}
         */
        this.QuotaCarryOverEnabled = null;

        /**
         * <p>Monthly carryover switch. Default value: false. It can be set to true only when PeriodUnit is Month, ResourceType is Consumer, SubResourceType is ModelService, and Scope is All.</p>
         * @type {number || null}
         */
        this.QuotaCarryOverLimit = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.Id = 'Id' in params ? params.Id : null;
        this.QuotaType = 'QuotaType' in params ? params.QuotaType : null;
        this.PeriodUnit = 'PeriodUnit' in params ? params.PeriodUnit : null;
        this.QuotaLimit = 'QuotaLimit' in params ? params.QuotaLimit : null;
        this.Enabled = 'Enabled' in params ? params.Enabled : null;
        this.ExceedAction = 'ExceedAction' in params ? params.ExceedAction : null;
        this.CacheHitStat = 'CacheHitStat' in params ? params.CacheHitStat : null;
        this.Scope = 'Scope' in params ? params.Scope : null;
        this.SubResourceType = 'SubResourceType' in params ? params.SubResourceType : null;

        if (params.SubResources) {
            this.SubResources = new Array();
            for (let z in params.SubResources) {
                let obj = new AIGWQuotaSubItem();
                obj.deserialize(params.SubResources[z]);
                this.SubResources.push(obj);
            }
        }
        this.SetExceedPercentage = 'SetExceedPercentage' in params ? params.SetExceedPercentage : null;
        this.ExceedPercentage = 'ExceedPercentage' in params ? params.ExceedPercentage : null;
        this.QuotaCarryOverEnabled = 'QuotaCarryOverEnabled' in params ? params.QuotaCarryOverEnabled : null;
        this.QuotaCarryOverLimit = 'QuotaCarryOverLimit' in params ? params.QuotaCarryOverLimit : null;

    }
}

/**
 * ModifyAIGWCustomGuardrailPolicy response structure.
 * @class
 */
class ModifyAIGWCustomGuardrailPolicyResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>API business result, located in Response.Result of the complete TencentCloud API response. Even if Success is present, it must be determined separately. Response.RequestId is the identifier of this TencentCloud API request.</p>
         * @type {ModifyAIGWCustomGuardrailPolicyResult || null}
         */
        this.Result = null;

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

        if (params.Result) {
            let obj = new ModifyAIGWCustomGuardrailPolicyResult();
            obj.deserialize(params.Result)
            this.Result = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * ModifyCloudNativeAPIGatewaySecretKey request structure.
 * @class
 */
class ModifyCloudNativeAPIGatewaySecretKeyRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * Instance ID.
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * Key name
         * @type {string || null}
         */
        this.Name = null;

        /**
         * Key id
         * @type {string || null}
         */
        this.SecretKeyId = null;

        /**
         * Description, within 200 characters.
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
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.Name = 'Name' in params ? params.Name : null;
        this.SecretKeyId = 'SecretKeyId' in params ? params.SecretKeyId : null;
        this.Description = 'Description' in params ? params.Description : null;

    }
}

/**
 * CreateAIGWLLMAutoRouteRecommendation request structure.
 * @class
 */
class CreateAIGWLLMAutoRouteRecommendationRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Gateway ID.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>List of candidate ModelService IDs, 2 to 200 items, no duplicates. Each service belongs to this instance, specifies a model, and has at least one capability feature.</p>
         * @type {Array.<string> || null}
         */
        this.ModelServiceIds = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.ModelServiceIds = 'ModelServiceIds' in params ? params.ModelServiceIds : null;

    }
}

/**
 * DeleteAIGWMAG request structure.
 * @class
 */
class DeleteAIGWMAGRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Gateway instance id.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>MAG ID</p>
         * @type {string || null}
         */
        this.MagId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.MagId = 'MagId' in params ? params.MagId : null;

    }
}

/**
 * AI Gateway Tool ACL single record (element of the DescribeMCPToolACLList array)
 * @class
 */
class AIGWMCPToolACLItem extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>MCP tool ID.</p>
         * @type {string || null}
         */
        this.ToolId = null;

        /**
         * <p>MCP tool name.</p>
         * @type {string || null}
         */
        this.ToolName = null;

        /**
         * <p>MCP tool authentication type.</p><p>Valid values:</p><ul><li>None: inherits the server authentication type.</li><li>Allow: allowlist.</li><li>Deny: blocklist.</li></ul>
         * @type {string || null}
         */
        this.ACLType = null;

        /**
         * <p>List of associated consumer IDs.</p>
         * @type {Array.<AIGWACLSubject> || null}
         */
        this.ACLConsumers = null;

        /**
         * <p>List of associated consumer group IDs.</p>
         * @type {Array.<AIGWACLSubject> || null}
         */
        this.ACLConsumerGroups = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.ToolId = 'ToolId' in params ? params.ToolId : null;
        this.ToolName = 'ToolName' in params ? params.ToolName : null;
        this.ACLType = 'ACLType' in params ? params.ACLType : null;

        if (params.ACLConsumers) {
            this.ACLConsumers = new Array();
            for (let z in params.ACLConsumers) {
                let obj = new AIGWACLSubject();
                obj.deserialize(params.ACLConsumers[z]);
                this.ACLConsumers.push(obj);
            }
        }

        if (params.ACLConsumerGroups) {
            this.ACLConsumerGroups = new Array();
            for (let z in params.ACLConsumerGroups) {
                let obj = new AIGWACLSubject();
                obj.deserialize(params.ACLConsumerGroups[z]);
                this.ACLConsumerGroups.push(obj);
            }
        }

    }
}

/**
 * DescribeCloudNativeAPIGatewayLLMTokenUsageStatistics response structure.
 * @class
 */
class DescribeCloudNativeAPIGatewayLLMTokenUsageStatisticsResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Request result.</p>
         * @type {AIGWLLMTokenUsageStatisticsResult || null}
         */
        this.Result = null;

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

        if (params.Result) {
            let obj = new AIGWLLMTokenUsageStatisticsResult();
            obj.deserialize(params.Result)
            this.Result = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * DescribeCloudNativeAPIGatewayAIQuotaList request structure.
 * @class
 */
class DescribeCloudNativeAPIGatewayAIQuotaListRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Gateway instance ID.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>Number of items per page.</p>
         * @type {number || null}
         */
        this.Limit = null;

        /**
         * <p>Start position.</p>
         * @type {number || null}
         */
        this.Offset = null;

        /**
         * <p>When ResourceType=User, a case-sensitive literal substring match is performed by user ID, with a maximum length of 128 bytes. Only rules for the specified user are matched. An empty string does not filter. For other principals, the original keyword search is used, with a maximum length of 60 characters.</p>
         * @type {string || null}
         */
        this.Keyword = null;

        /**
         * <p>Filter conditions.</p>
         * @type {Array.<Filter> || null}
         */
        this.Filters = null;

        /**
         * <p>Quota alert level.</p><p>Enumeration values:</p><ul><li>Normal: Normal</li><li>Warning: Warning</li><li>NearLimit: Near limit</li><li>Exceeded: Limit exceeded</li></ul>
         * @type {Array.<string> || null}
         */
        this.AlarmLevels = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.Limit = 'Limit' in params ? params.Limit : null;
        this.Offset = 'Offset' in params ? params.Offset : null;
        this.Keyword = 'Keyword' in params ? params.Keyword : null;

        if (params.Filters) {
            this.Filters = new Array();
            for (let z in params.Filters) {
                let obj = new Filter();
                obj.deserialize(params.Filters[z]);
                this.Filters.push(obj);
            }
        }
        this.AlarmLevels = 'AlarmLevels' in params ? params.AlarmLevels : null;

    }
}

/**
 * LLM ModelService list.
 * @class
 */
class ListCloudNativeAPIGatewayLLMModelService extends  AbstractModel {
    constructor(){
        super();

        /**
         * Number of ModelServices.
         * @type {number || null}
         */
        this.TotalCount = null;

        /**
         * List of ModelServices.
         * @type {Array.<CloudNativeAPIGatewayLLMModelService> || null}
         */
        this.DataList = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.TotalCount = 'TotalCount' in params ? params.TotalCount : null;

        if (params.DataList) {
            this.DataList = new Array();
            for (let z in params.DataList) {
                let obj = new CloudNativeAPIGatewayLLMModelService();
                obj.deserialize(params.DataList[z]);
                this.DataList.push(obj);
            }
        }

    }
}

/**
 * Quota fallback trigger information for cloud-native gateway ModelAPI.
 * @class
 */
class AIGWLLMQuotaFallbackTrigger extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Quota awareness threshold percentage (shared by RPM and TPM).</p><p>Value range: [0, 99].</p>
         * @type {number || null}
         */
        this.ThresholdPercent = null;

        /**
         * <p>Check dimension policy.</p><p>Enumeration values:</p><ul><li>AnyInsufficient: Triggered when either RPM or TPM is insufficient.</li><li>AllInsufficient: Triggered only when both RPM and TPM are insufficient.</li></ul>
         * @type {string || null}
         */
        this.CheckDimension = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.ThresholdPercent = 'ThresholdPercent' in params ? params.ThresholdPercent : null;
        this.CheckDimension = 'CheckDimension' in params ? params.CheckDimension : null;

    }
}

/**
 * Partial update configuration. Only explicitly provided fields are updated. Fields not passed are retained. Conditional required fields are validated against the merged complete policy, and you are not required to resend all configurations each time.
 * @class
 */
class CustomGuardrailFieldMappingPatch extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Partial update: Omit this field to retain the original value. If explicitly specified, it must meet the enumeration and conditional required constraints. Required. Dot-separated object path of the matched field, for example, decision or result.blocked. Array indexes, JSONPath, and wildcards are not supported.</p>
         * @type {string || null}
         */
        this.HitFieldPath = null;

        /**
         * <p>Partial update: Omit this field to retain the original value. If explicitly specified, it must meet the enumeration and conditional required constraints. Required. The API type is string. You can enter a JSON string, number, or boolean scalar text. Non-empty plain text such as block is also accepted and normalized to a JSON string. Example: block or "block" matches a string, true matches a boolean, and 0 matches a number. null, objects, arrays, and blank text are not supported. Different types are not considered as normal misses.</p>
         * @type {string || null}
         */
        this.HitValue = null;

        /**
         * <p>Partial update: Omit this field to retain the original value. If explicitly specified, it must meet the enumeration and conditional required constraints. Required when BlockMessageMode=response, for example, message or result.message. The read result must be a string of 1 to 512 characters. Otherwise, the fallback text is used.</p>
         * @type {string || null}
         */
        this.MessageFieldPath = null;

        /**
         * <p>Partial update: Omit this field to retain the original value. If explicitly specified, it must meet the enumeration and conditional required constraints. Required when RewriteEnabled=true, for example, content.body. Only the output is read for moderation. If the field exists, replace takes priority regardless of whether the matched value is equal. The JSON replacement value must be complete business JSON. For SSE, it must be a complete event text ending with a blank line, replacing the current unsent event_batch, not the entire stream or a TCP chunk. Input is not replaced.</p>
         * @type {string || null}
         */
        this.RewriteFieldPath = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.HitFieldPath = 'HitFieldPath' in params ? params.HitFieldPath : null;
        this.HitValue = 'HitValue' in params ? params.HitValue : null;
        this.MessageFieldPath = 'MessageFieldPath' in params ? params.MessageFieldPath : null;
        this.RewriteFieldPath = 'RewriteFieldPath' in params ? params.RewriteFieldPath : null;

    }
}

/**
 * AddCloudNativeAPIGatewayConsumerGroupAuth response structure.
 * @class
 */
class AddCloudNativeAPIGatewayConsumerGroupAuthResponse extends  AbstractModel {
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
 * Validation result of the MCP routing rule.
 * @class
 */
class AIGWMCPRouteCheckResult extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Conflicting route ID.</p>
         * @type {string || null}
         */
        this.ConflictRouteId = null;

        /**
         * <p>Whether there is a conflict.</p><p>Enumeration values:</p><ul><li>true: Conflict</li><li>false: No conflict</li></ul>
         * @type {boolean || null}
         */
        this.IsConflict = null;

        /**
         * <p>Reason for the conflict.</p>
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
        this.ConflictRouteId = 'ConflictRouteId' in params ? params.ConflictRouteId : null;
        this.IsConflict = 'IsConflict' in params ? params.IsConflict : null;
        this.Reason = 'Reason' in params ? params.Reason : null;

    }
}

/**
 * DeleteCloudNativeAPIGatewayMCPServer request structure.
 * @class
 */
class DeleteCloudNativeAPIGatewayMCPServerRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Cloud Native Gateway instance ID.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>MCP service ID.</p>
         * @type {string || null}
         */
        this.ServerId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.ServerId = 'ServerId' in params ? params.ServerId : null;

    }
}

/**
 * LLM - Downgrade rules within a single model.
 * @class
 */
class CloudNativeAPIGatewayLLMModelFallbackRule extends  AbstractModel {
    constructor(){
        super();

        /**
         * Alternative models. If the primary model is unavailable, these models are tried in sequence.
         * @type {Array.<string> || null}
         */
        this.FallbackModels = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.FallbackModels = 'FallbackModels' in params ? params.FallbackModels : null;

    }
}

/**
 * ExportAIGWCustomGuardrailHits request structure.
 * @class
 */
class ExportAIGWCustomGuardrailHitsRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Gateway instance ID.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>Export start time, Unix timestamp in seconds.</p>
         * @type {number || null}
         */
        this.StartTime = null;

        /**
         * <p>Export end time, Unix timestamp in seconds.</p>
         * @type {number || null}
         */
        this.EndTime = null;

        /**
         * <p>Filter conditions for audit records.</p>
         * @type {Array.<CustomGuardrailHitFilter> || null}
         */
        this.Filters = null;

        /**
         * <p>Export format: csv or json. Default value: csv.</p>
         * @type {string || null}
         */
        this.Format = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.StartTime = 'StartTime' in params ? params.StartTime : null;
        this.EndTime = 'EndTime' in params ? params.EndTime : null;

        if (params.Filters) {
            this.Filters = new Array();
            for (let z in params.Filters) {
                let obj = new CustomGuardrailHitFilter();
                obj.deserialize(params.Filters[z]);
                this.Filters.push(obj);
            }
        }
        this.Format = 'Format' in params ? params.Format : null;

    }
}

/**
 * CreateCloudNativeAPIGatewayMCPRoute response structure.
 * @class
 */
class CreateCloudNativeAPIGatewayMCPRouteResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Operation result.</p>
         * @type {AIGWCreateMCPRouteResult || null}
         */
        this.Result = null;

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

        if (params.Result) {
            let obj = new AIGWCreateMCPRouteResult();
            obj.deserialize(params.Result)
            this.Result = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * DescribeAIGWMAG request structure.
 * @class
 */
class DescribeAIGWMAGRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Gateway instance id.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>MAG ID</p>
         * @type {string || null}
         */
        this.MagId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.MagId = 'MagId' in params ? params.MagId : null;

    }
}

/**
 * DeleteCloudNativeAPIGatewayAIServiceSource response structure.
 * @class
 */
class DeleteCloudNativeAPIGatewayAIServiceSourceResponse extends  AbstractModel {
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
 * DescribeCloudNativeAPIGatewayLLMModelAPI request structure.
 * @class
 */
class DescribeCloudNativeAPIGatewayLLMModelAPIRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Gateway ID.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>ModelAPI ID, which is a globally unique identifier.</p>
         * @type {string || null}
         */
        this.ModelAPIId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.ModelAPIId = 'ModelAPIId' in params ? params.ModelAPIId : null;

    }
}

/**
 * DeleteCloudNativeAPIGatewayLLMCache request structure.
 * @class
 */
class DeleteCloudNativeAPIGatewayLLMCacheRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Gateway instance ID.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>Resource type.</p><p>Enumeration values:</p><ul><li>ModelAPI: model API</li></ul>
         * @type {string || null}
         */
        this.ResourceType = null;

        /**
         * <p>Resource ID.</p>
         * @type {string || null}
         */
        this.ResourceId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.ResourceType = 'ResourceType' in params ? params.ResourceType : null;
        this.ResourceId = 'ResourceId' in params ? params.ResourceId : null;

    }
}

/**
 * CreateAIGWCustomGuardrailPolicy response structure.
 * @class
 */
class CreateAIGWCustomGuardrailPolicyResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>API business result, located in Response.Result of the complete TencentCloud API response. Even if Success is present, it must be determined separately. Response.RequestId is the identifier of this TencentCloud API request.</p>
         * @type {CreateAIGWCustomGuardrailPolicyResult || null}
         */
        this.Result = null;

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

        if (params.Result) {
            let obj = new CreateAIGWCustomGuardrailPolicyResult();
            obj.deserialize(params.Result)
            this.Result = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * ModifyCloudNativeAPIGatewayConsumerGroup request structure.
 * @class
 */
class ModifyCloudNativeAPIGatewayConsumerGroupRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * Gateway instance ID
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>Consumer group ID (starting with cg-).</p>
         * @type {string || null}
         */
        this.ConsumerGroupId = null;

        /**
         * <p>Consumer group name, up to 60 characters.</p>
         * @type {string || null}
         */
        this.Name = null;

        /**
         * <p>Enablement status.</p><p>Enumeration values:</p><ul><li>Enable: Enable</li><li>Disable: Disable</li></ul>
         * @type {string || null}
         */
        this.Status = null;

        /**
         * <p>Consumer group description, up to 200 characters.</p>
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
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.ConsumerGroupId = 'ConsumerGroupId' in params ? params.ConsumerGroupId : null;
        this.Name = 'Name' in params ? params.Name : null;
        this.Status = 'Status' in params ? params.Status : null;
        this.Description = 'Description' in params ? params.Description : null;

    }
}

/**
 * AI gateway Query Param credential material configuration
 * @class
 */
class AIGWQueryParamCredentialConfig extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Parameter name.</p>
         * @type {string || null}
         */
        this.ParamName = null;

        /**
         * <p>Parameter value.</p>
         * @type {string || null}
         */
        this.ParamValue = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.ParamName = 'ParamName' in params ? params.ParamName : null;
        this.ParamValue = 'ParamValue' in params ? params.ParamValue : null;

    }
}

/**
 * Model API request priority scheduling
 * @class
 */
class AIGWPriorityScheduleConfig extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Whether to enable priority scheduling.</p><p>Enumeration values:</p><ul><li>true: Yes</li><li>false: No</li></ul>
         * @type {boolean || null}
         */
        this.Enabled = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Enabled = 'Enabled' in params ? params.Enabled : null;

    }
}

/**
 * AI gateway HTTP-to-MCP parameter rewriting configuration
 * @class
 */
class AIGWMCPServerParamRewriteConfig extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Whether to enable service-level parameter rewriting.</p>
         * @type {boolean || null}
         */
        this.Enable = null;

        /**
         * <p>Service-level request parameter rewriting configuration.</p>
         * @type {AIGWMCPServerRequestRewriteConfig || null}
         */
        this.Request = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Enable = 'Enable' in params ? params.Enable : null;

        if (params.Request) {
            let obj = new AIGWMCPServerRequestRewriteConfig();
            obj.deserialize(params.Request)
            this.Request = obj;
        }

    }
}

/**
 * Latency-first routing configuration
 * @class
 */
class AIGWLatencyPriorityConfig extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>List of route rules.</p>
         * @type {Array.<AIGWLatencyPriorityRouteRule> || null}
         */
        this.Rules = null;

        /**
         * <p>Latency metrics.</p><p>Enumeration values:</p><ul><li>LLMLatency: LLM latency</li><li>NetworkLatency: network latency</li></ul>
         * @type {string || null}
         */
        this.LatencyMetric = null;

        /**
         * <p>Routing policy.</p><p>Valid values:</p><ul><li>FastMode: fast mode</li><li>BalanceMode: balanced mode</li></ul>
         * @type {string || null}
         */
        this.RouteMode = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }

        if (params.Rules) {
            this.Rules = new Array();
            for (let z in params.Rules) {
                let obj = new AIGWLatencyPriorityRouteRule();
                obj.deserialize(params.Rules[z]);
                this.Rules.push(obj);
            }
        }
        this.LatencyMetric = 'LatencyMetric' in params ? params.LatencyMetric : null;
        this.RouteMode = 'RouteMode' in params ? params.RouteMode : null;

    }
}

/**
 * Database probe information
 * @class
 */
class AIGWAISourceProbeInfo extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Detected database server version.</p>
         * @type {string || null}
         */
        this.Version = null;

        /**
         * <p>Connection time consumed by this probe, in milliseconds.</p>
         * @type {number || null}
         */
        this.LatencyMs = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Version = 'Version' in params ? params.Version : null;
        this.LatencyMs = 'LatencyMs' in params ? params.LatencyMs : null;

    }
}

/**
 * DeleteAIGWLLMCustomModel request structure.
 * @class
 */
class DeleteAIGWLLMCustomModelRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Gateway instance ID.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>Custom model ID. It starts with cm- and the rest can only contain letters, digits, hyphens (-), underscores (_), and periods (.), and it must belong to this instance. The ID returned by the create API is cm- plus 8 hexadecimal characters.</p>
         * @type {string || null}
         */
        this.CustomModelId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.CustomModelId = 'CustomModelId' in params ? params.CustomModelId : null;

    }
}

/**
 * ModifyCloudNativeAPIGatewayMCPToolStatus request structure.
 * @class
 */
class ModifyCloudNativeAPIGatewayMCPToolStatusRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Instance ID.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>mcp server id</p>
         * @type {string || null}
         */
        this.ServerId = null;

        /**
         * <p>mcp tool status.</p><p>Enumeration values:</p><ul><li>Enable: enable</li><li>Disable: disable</li></ul>
         * @type {string || null}
         */
        this.Status = null;

        /**
         * <p>mcp tool id</p>
         * @type {string || null}
         */
        this.ToolId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.ServerId = 'ServerId' in params ? params.ServerId : null;
        this.Status = 'Status' in params ? params.Status : null;
        this.ToolId = 'ToolId' in params ? params.ToolId : null;

    }
}

/**
 * ModifyCloudNativeAPIGatewayConsumer response structure.
 * @class
 */
class ModifyCloudNativeAPIGatewayConsumerResponse extends  AbstractModel {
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
 * LLM-model parameter check information.
 * @class
 */
class CloudNativeAPIGatewayLLMModelParamCheckInfo extends  AbstractModel {
    constructor(){
        super();

        /**
         * List of allowed models.
         * @type {Array.<string> || null}
         */
        this.AllowModelList = null;

        /**
         * Handling policy when the model parameter validation fails. Options: Return404 (returns 404) and FallBackToDefaultModel (downgrades to the default model).
         * @type {string || null}
         */
        this.ModelValidationFailureStrategy = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.AllowModelList = 'AllowModelList' in params ? params.AllowModelList : null;
        this.ModelValidationFailureStrategy = 'ModelValidationFailureStrategy' in params ? params.ModelValidationFailureStrategy : null;

    }
}

/**
 * AK/SK secret key.
 * @class
 */
class AIGWAKSKCredentialConfig extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>AccessKeyId</p>
         * @type {string || null}
         */
        this.AccessKeyId = null;

        /**
         * <p>SecretAccessKey</p>
         * @type {string || null}
         */
        this.SecretAccessKey = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.AccessKeyId = 'AccessKeyId' in params ? params.AccessKeyId : null;
        this.SecretAccessKey = 'SecretAccessKey' in params ? params.SecretAccessKey : null;

    }
}

/**
 * DeleteCloudNativeAPIGatewayAIServiceSource request structure.
 * @class
 */
class DeleteCloudNativeAPIGatewayAIServiceSourceRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Instance ID.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>Service source id.</p>
         * @type {string || null}
         */
        this.SourceId = null;

        /**
         * <p>Service source type.</p><p>Enumeration values:</p><ul><li>Registry: Common registry</li><li>MCPRegistry: MCP registry</li><li>DNS: Domain name service</li></ul>
         * @type {string || null}
         */
        this.SourceType = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.SourceId = 'SourceId' in params ? params.SourceId : null;
        this.SourceType = 'SourceType' in params ? params.SourceType : null;

    }
}

/**
 * ModifyAIGWMAG response structure.
 * @class
 */
class ModifyAIGWMAGResponse extends  AbstractModel {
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
 * DescribeCloudNativeAPIGatewayMCPServerAuth request structure.
 * @class
 */
class DescribeCloudNativeAPIGatewayMCPServerAuthRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Gateway instance ID.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>MCP service ID.</p>
         * @type {string || null}
         */
        this.ServerId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.ServerId = 'ServerId' in params ? params.ServerId : null;

    }
}

/**
 * DeleteCloudNativeAPIGatewayLLMModelService request structure.
 * @class
 */
class DeleteCloudNativeAPIGatewayLLMModelServiceRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * Gateway ID.
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * ModelService ID, which is a globally unique identifier.
         * @type {string || null}
         */
        this.ModelServiceId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.ModelServiceId = 'ModelServiceId' in params ? params.ModelServiceId : null;

    }
}

/**
 * Billing catalog of multimodal models that are enabled and supported by the current gateway version.
 * @class
 */
class AIGWLLMModelBillingCatalog extends  AbstractModel {
    constructor(){
        super();

        /**
         * Stable catalog ID. The new ID is a 32-bit UUID without hyphens, which is used by the client as the return value.
         * @type {string || null}
         */
        this.CatalogId = null;

        /**
         * Catalog version. Submit it as-is when saving the unit price.
         * @type {number || null}
         */
        this.CatalogVersion = null;

        /**
         * Vendor type identifier.
         * @type {string || null}
         */
        this.Provider = null;

        /**
         * Model ID.
         * @type {string || null}
         */
        this.ModelName = null;

        /**
         * Display name of the model in the catalog.
         * @type {string || null}
         */
        this.DisplayName = null;

        /**
         * Non-chat scenarios: Embedding / Rerank / Video / ASR / TTS / Image.
         * @type {string || null}
         */
        this.SceneType = null;

        /**
         * Optional array of pricing units. It must be non-empty and contain no duplicate units, and only include adapted units of the same dimension. When creating a unit price, select one PriceUnit to submit.
         * @type {Array.<string> || null}
         */
        this.PriceUnits = null;

        /**
         * Operation display information. It is not used for billing selection.
         * @type {Array.<string> || null}
         */
        this.SupportedOperations = null;

        /**
         * Fixed billable item definition. Unit, Metric, or Conditions are not returned.
         * @type {Array.<AIGWLLMModelBillingItemDefinition> || null}
         */
        this.PriceItemDefinitions = null;

        /**
         * Minimum gateway version. For multimodal pricing in this release, the minimum version is 3.9.9.
         * @type {string || null}
         */
        this.MinGatewayVersion = null;

        /**
         * Indicates whether the catalog is available. Currently, only available items are returned.
         * @type {boolean || null}
         */
        this.Available = null;

        /**
         * Reason why the catalog is unavailable. Currently, unavailable catalogs are filtered out, so this field is usually omitted.
         * @type {string || null}
         */
        this.UnavailableReason = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.CatalogId = 'CatalogId' in params ? params.CatalogId : null;
        this.CatalogVersion = 'CatalogVersion' in params ? params.CatalogVersion : null;
        this.Provider = 'Provider' in params ? params.Provider : null;
        this.ModelName = 'ModelName' in params ? params.ModelName : null;
        this.DisplayName = 'DisplayName' in params ? params.DisplayName : null;
        this.SceneType = 'SceneType' in params ? params.SceneType : null;
        this.PriceUnits = 'PriceUnits' in params ? params.PriceUnits : null;
        this.SupportedOperations = 'SupportedOperations' in params ? params.SupportedOperations : null;

        if (params.PriceItemDefinitions) {
            this.PriceItemDefinitions = new Array();
            for (let z in params.PriceItemDefinitions) {
                let obj = new AIGWLLMModelBillingItemDefinition();
                obj.deserialize(params.PriceItemDefinitions[z]);
                this.PriceItemDefinitions.push(obj);
            }
        }
        this.MinGatewayVersion = 'MinGatewayVersion' in params ? params.MinGatewayVersion : null;
        this.Available = 'Available' in params ? params.Available : null;
        this.UnavailableReason = 'UnavailableReason' in params ? params.UnavailableReason : null;

    }
}

/**
 * DescribeCloudNativeAPIGatewayMCPToolImportTask request structure.
 * @class
 */
class DescribeCloudNativeAPIGatewayMCPToolImportTaskRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Gateway instance ID.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>MCP Server ID</p>
         * @type {string || null}
         */
        this.MCPServerId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.MCPServerId = 'MCPServerId' in params ? params.MCPServerId : null;

    }
}

/**
 * DeleteCloudNativeAPIGatewayConsumerGroup response structure.
 * @class
 */
class DeleteCloudNativeAPIGatewayConsumerGroupResponse extends  AbstractModel {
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
 * Model access group information.
 * @class
 */
class AIGWMAGInfo extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>MAG ID</p>
         * @type {string || null}
         */
        this.MagId = null;

        /**
         * <p>MAG name.</p>
         * @type {string || null}
         */
        this.Name = null;

        /**
         * <p>MAG description.</p>
         * @type {string || null}
         */
        this.Description = null;

        /**
         * <p>Model list.</p>
         * @type {Array.<string> || null}
         */
        this.ModelNames = null;

        /**
         * <p>Number of included models.</p>
         * @type {number || null}
         */
        this.ModelCount = null;

        /**
         * <p>Number of referenced authorization records.</p>
         * @type {number || null}
         */
        this.ReferencedByCount = null;

        /**
         * <p>Creation time.</p>
         * @type {string || null}
         */
        this.CreatedAt = null;

        /**
         * <p>Modification time.</p>
         * @type {string || null}
         */
        this.UpdatedAt = null;

        /**
         * <p>Model + provider details.</p>
         * @type {Array.<AIGWAllowedModel> || null}
         */
        this.AllowedModels = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.MagId = 'MagId' in params ? params.MagId : null;
        this.Name = 'Name' in params ? params.Name : null;
        this.Description = 'Description' in params ? params.Description : null;
        this.ModelNames = 'ModelNames' in params ? params.ModelNames : null;
        this.ModelCount = 'ModelCount' in params ? params.ModelCount : null;
        this.ReferencedByCount = 'ReferencedByCount' in params ? params.ReferencedByCount : null;
        this.CreatedAt = 'CreatedAt' in params ? params.CreatedAt : null;
        this.UpdatedAt = 'UpdatedAt' in params ? params.UpdatedAt : null;

        if (params.AllowedModels) {
            this.AllowedModels = new Array();
            for (let z in params.AllowedModels) {
                let obj = new AIGWAllowedModel();
                obj.deserialize(params.AllowedModels[z]);
                this.AllowedModels.push(obj);
            }
        }

    }
}

/**
 * DeleteCloudNativeAPIGatewayMCPToolVersion request structure.
 * @class
 */
class DeleteCloudNativeAPIGatewayMCPToolVersionRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Gateway instance id.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>MCPserverId</p>
         * @type {string || null}
         */
        this.ServerId = null;

        /**
         * <p>Tool id.</p>
         * @type {string || null}
         */
        this.ToolId = null;

        /**
         * <p>mcp tool version.</p>
         * @type {string || null}
         */
        this.ToolVersion = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.ServerId = 'ServerId' in params ? params.ServerId : null;
        this.ToolId = 'ToolId' in params ? params.ToolId : null;
        this.ToolVersion = 'ToolVersion' in params ? params.ToolVersion : null;

    }
}

/**
 * BindCloudNativeAPIGatewaySecretKey response structure.
 * @class
 */
class BindCloudNativeAPIGatewaySecretKeyResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * Result
         * @type {boolean || null}
         */
        this.Result = null;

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
        this.Result = 'Result' in params ? params.Result : null;
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * List of secret keys.
 * @class
 */
class CNAPIGwSecretKeyList extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>List of secret keys.</p>
         * @type {Array.<CNAPIGwSecretKey> || null}
         */
        this.SecretKeys = null;

        /**
         * <p>Total.</p>
         * @type {number || null}
         */
        this.TotalCount = null;

        /**
         * <p>Number of currently visible and enabled consumer private API keys that expire within 7 days. This count is based on basic filters and is not affected by pagination or the ExpirationStatus filter. It is 0 when not applicable.</p>
         * @type {number || null}
         */
        this.ExpiringSoonCount = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }

        if (params.SecretKeys) {
            this.SecretKeys = new Array();
            for (let z in params.SecretKeys) {
                let obj = new CNAPIGwSecretKey();
                obj.deserialize(params.SecretKeys[z]);
                this.SecretKeys.push(obj);
            }
        }
        this.TotalCount = 'TotalCount' in params ? params.TotalCount : null;
        this.ExpiringSoonCount = 'ExpiringSoonCount' in params ? params.ExpiringSoonCount : null;

    }
}

/**
 * DeleteCloudNativeAPIGatewayMCPTool response structure.
 * @class
 */
class DeleteCloudNativeAPIGatewayMCPToolResponse extends  AbstractModel {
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
 * Result of querying custom guardrail hit records.
 * @class
 */
class DescribeAIGWCustomGuardrailHitsResult extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Total number of audit logs that match the time range and filter conditions, counted before pagination. It is no longer limited to a maximum of 1,000 entries. Abnormal log entries may fail to be parsed as Hits.</p>
         * @type {number || null}
         */
        this.TotalCount = null;

        /**
         * <p>Audit records on the current page, in reverse chronological order. Multiple submissions of the same business request generate multiple records, so the number of records cannot be directly treated as the number of business requests.</p>
         * @type {Array.<CustomGuardrailHit> || null}
         */
        this.Hits = null;

        /**
         * <p>Compatibility field. The current paginated query returns false. Use Offset, Limit, and TotalCount for pagination. The limit of 1,000 entries applies only to export APIs.</p>
         * @type {boolean || null}
         */
        this.Truncated = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.TotalCount = 'TotalCount' in params ? params.TotalCount : null;

        if (params.Hits) {
            this.Hits = new Array();
            for (let z in params.Hits) {
                let obj = new CustomGuardrailHit();
                obj.deserialize(params.Hits[z]);
                this.Hits.push(obj);
            }
        }
        this.Truncated = 'Truncated' in params ? params.Truncated : null;

    }
}

/**
 * Result of querying the billing catalog of multimodal models.
 * @class
 */
class AIGWLLMModelBillingCatalogsResult extends  AbstractModel {
    constructor(){
        super();

        /**
         * List of available catalogs after pagination.
         * @type {Array.<AIGWLLMModelBillingCatalog> || null}
         */
        this.Items = null;

        /**
         * Total number of catalogs before pagination.
         * @type {number || null}
         */
        this.TotalCount = null;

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
                let obj = new AIGWLLMModelBillingCatalog();
                obj.deserialize(params.Items[z]);
                this.Items.push(obj);
            }
        }
        this.TotalCount = 'TotalCount' in params ? params.TotalCount : null;

    }
}

/**
 * ModifyAIGWMAG request structure.
 * @class
 */
class ModifyAIGWMAGRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Gateway instance id.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>MAG ID</p>
         * @type {string || null}
         */
        this.MagId = null;

        /**
         * <p>MAG name.</p>
         * @type {string || null}
         */
        this.Name = null;

        /**
         * <p>List of model names.</p>
         * @type {Array.<string> || null}
         */
        this.ModelNames = null;

        /**
         * <p>MAG description.</p>
         * @type {string || null}
         */
        this.Description = null;

        /**
         * <p>Model and provider details.</p>
         * @type {Array.<AIGWAllowedModel> || null}
         */
        this.AllowedModels = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.MagId = 'MagId' in params ? params.MagId : null;
        this.Name = 'Name' in params ? params.Name : null;
        this.ModelNames = 'ModelNames' in params ? params.ModelNames : null;
        this.Description = 'Description' in params ? params.Description : null;

        if (params.AllowedModels) {
            this.AllowedModels = new Array();
            for (let z in params.AllowedModels) {
                let obj = new AIGWAllowedModel();
                obj.deserialize(params.AllowedModels[z]);
                this.AllowedModels.push(obj);
            }
        }

    }
}

/**
 * OAuth2 authentication plugin configuration on the resource side.
 * @class
 */
class AIGWOAuthAuthPluginConfig extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Header name for obtaining the token.</p>
         * @type {Array.<string> || null}
         */
        this.HeaderNames = null;

        /**
         * <p>Expiration time.</p>
         * @type {number || null}
         */
        this.TokenExpiration = null;

        /**
         * <p>Authorization scope.</p>
         * @type {Array.<string> || null}
         */
        this.Scopes = null;

        /**
         * <p>Indicates whether to forcibly determine the authorization scope.</p>
         * @type {boolean || null}
         */
        this.MandatoryScope = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.HeaderNames = 'HeaderNames' in params ? params.HeaderNames : null;
        this.TokenExpiration = 'TokenExpiration' in params ? params.TokenExpiration : null;
        this.Scopes = 'Scopes' in params ? params.Scopes : null;
        this.MandatoryScope = 'MandatoryScope' in params ? params.MandatoryScope : null;

    }
}

/**
 * DescribeCloudNativeAPIGatewayMCPTool response structure.
 * @class
 */
class DescribeCloudNativeAPIGatewayMCPToolResponse extends  AbstractModel {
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
 * Custom guardrail processing behavior configuration.
 * @class
 */
class CustomGuardrailBehaviorConfigInput extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Detection direction. Valid values: input, output, and both.</p>
         * @type {string || null}
         */
        this.Direction = null;

        /**
         * <p>Required. observe only observes records, while block performs blocking on hits or output replacement that meets the conditions. Default values are no longer automatically filled. Review exceptions are handled by FailureMode.</p>
         * @type {string || null}
         */
        this.HandleAction = null;

        /**
         * <p>Required integer, 50–5000 milliseconds. 0 is invalid and no longer represents the default value. The console initially displays 500, but API callers must still pass this parameter. This is the timeout for each review HTTP call, not the duration of the entire model generation or SSE connection.</p>
         * @type {number || null}
         */
        this.TimeoutMs = null;

        /**
         * <p>When errors occur in the review service or review relay, they are handled according to this policy. open allows the request, while closed blocks it.</p>
         * @type {string || null}
         */
        this.FailureMode = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Direction = 'Direction' in params ? params.Direction : null;
        this.HandleAction = 'HandleAction' in params ? params.HandleAction : null;
        this.TimeoutMs = 'TimeoutMs' in params ? params.TimeoutMs : null;
        this.FailureMode = 'FailureMode' in params ? params.FailureMode : null;

    }
}

/**
 * Specifies the common object to be queried and filtered.
 * @class
 */
class Filter extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Filter parameter name.</p>
         * @type {string || null}
         */
        this.Name = null;

        /**
         * <p>Filter parameter value.</p>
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
        this.Values = 'Values' in params ? params.Values : null;

    }
}

/**
 * DeleteCloudNativeAPIGatewayIPRestriction request structure.
 * @class
 */
class DeleteCloudNativeAPIGatewayIPRestrictionRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * Gateway ID.
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * id of the route or service.
         * @type {string || null}
         */
        this.SourceId = null;

        /**
         * Type of the resource bound to the access control plugin: route|service.
         * @type {string || null}
         */
        this.SourceType = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.SourceId = 'SourceId' in params ? params.SourceId : null;
        this.SourceType = 'SourceType' in params ? params.SourceType : null;

    }
}

/**
 * Partial update configuration. Only explicitly provided fields are updated. Fields not passed are retained. Conditional required fields are validated against the merged complete policy, and you are not required to resend all configurations each time.
 * @class
 */
class CustomGuardrailDecisionConfigPatch extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Partial update: Omit this field to retain the original value. If explicitly specified, it must meet the enumeration and conditional required constraints. Only field_mapping (custom field mapping) is supported and must be explicitly specified. standard_v2, empty strings, or null are not allowed. This only determines how the review response is parsed. The gateway still encapsulates the review request using the unified Schema 2.0.</p>
         * @type {string || null}
         */
        this.ContractMode = null;

        /**
         * <p>Partial update: Omit this field to retain the original value. If explicitly specified, it must meet the enumeration and conditional required constraints. You must explicitly specify default or response. default uses BlockMessage. response uses FieldMapping.MessageFieldPath to read the message. If the value is missing or invalid, the default text is used. When set to default, BlockMessage is required. When set to response, MessageFieldPath is required.</p>
         * @type {string || null}
         */
        this.BlockMessageMode = null;

        /**
         * <p>Partial update: Omit this field to retain the original value. If explicitly specified, it must meet the enumeration and conditional required constraints. Default/fallback block message, 1 to 512 characters in length. It does not replace the Body. Required and cannot be blank when BlockMessageMode=default. It can be omitted when response mode is used for creation or draft testing, and the backend adds a system fallback message. When modifying, omit this field to retain the original value. An explicit empty value is not used to clear the message.</p>
         * @type {string || null}
         */
        this.BlockMessage = null;

        /**
         * <p>Partial update: Omit this field to retain the original value. If explicitly specified, it must meet the enumeration and conditional required constraints. Whether to allow output content replacement. Defaults to false when omitted. When enabled and RewriteFieldPath is configured, if the field exists in the output moderation response, replace takes priority. It does not require HitFieldPath/HitValue to match, nor does it require the engine decision=replace. Only when the replacement field does not exist is the hit rule processed. Input is never replaced. observe only records and does not block or replace. An invalid replacement body is a moderation exception. For streaming, only the current unsent batch is replaced. Content that has already been sent cannot be withdrawn.</p>
         * @type {boolean || null}
         */
        this.RewriteEnabled = null;

        /**
         * <p>Partial update: Omit this field to retain the original value. If explicitly specified, it must meet the enumeration and conditional required constraints. Response field mapping required for custom mode. HitFieldPath and HitValue are required. When output replacement is enabled and the replacement field exists, replace takes priority. Otherwise, the hit field must exist and be a valid scalar of the same type. If the values are equal, block is applied. If they are not equal, allow is applied. A missing or invalid hit field is an invalid moderation response and cannot be treated as a safe pass.</p>
         * @type {CustomGuardrailFieldMappingPatch || null}
         */
        this.FieldMapping = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.ContractMode = 'ContractMode' in params ? params.ContractMode : null;
        this.BlockMessageMode = 'BlockMessageMode' in params ? params.BlockMessageMode : null;
        this.BlockMessage = 'BlockMessage' in params ? params.BlockMessage : null;
        this.RewriteEnabled = 'RewriteEnabled' in params ? params.RewriteEnabled : null;

        if (params.FieldMapping) {
            let obj = new CustomGuardrailFieldMappingPatch();
            obj.deserialize(params.FieldMapping)
            this.FieldMapping = obj;
        }

    }
}

/**
 * Input character length limit for a single request to the AI gateway model service. Only inputs exceeding the limit are rejected. No truncation is performed. The measurement is the number of Unicode characters in the entire request JSON.
 * @class
 */
class AIGWLengthLimitConfig extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Whether to enable the input length limit.</p>
         * @type {boolean || null}
         */
        this.EnableInputLimit = null;

        /**
         * <p>Maximum input length in characters</p>
         * @type {number || null}
         */
        this.MaxInputChars = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.EnableInputLimit = 'EnableInputLimit' in params ? params.EnableInputLimit : null;
        this.MaxInputChars = 'MaxInputChars' in params ? params.MaxInputChars : null;

    }
}

/**
 * DeleteCloudNativeAPIGatewayConsumerGroup request structure.
 * @class
 */
class DeleteCloudNativeAPIGatewayConsumerGroupRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * Gateway instance ID
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * Consumer group ID.
         * @type {string || null}
         */
        this.ConsumerGroupId = null;

        /**
         * <p>Call business source. Valid values: Legacy and CustomOrganization. If omitted or an empty string, Legacy is used. Legacy retains the original behavior. CustomOrganization is used for custom organization structures. This field does not replace authentication, does not change resource ownership, and does not override RequestSource. The source is stored in the request content of the operation record.</p>
         * @type {string || null}
         */
        this.OperationSource = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.ConsumerGroupId = 'ConsumerGroupId' in params ? params.ConsumerGroupId : null;
        this.OperationSource = 'OperationSource' in params ? params.OperationSource : null;

    }
}

/**
 * DescribeCloudNativeAPIGatewayLLMModelService request structure.
 * @class
 */
class DescribeCloudNativeAPIGatewayLLMModelServiceRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Gateway ID.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>ModelService ID, which is a globally unique identifier.</p>
         * @type {string || null}
         */
        this.ModelServiceId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.ModelServiceId = 'ModelServiceId' in params ? params.ModelServiceId : null;

    }
}

/**
 * Validity period configuration of the consumer's private API Key.
 * @class
 */
class APIKeyValidity extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Validity period mode: Permanent, Date, or Duration. This parameter is required and case-sensitive.</p>
         * @type {string || null}
         */
        this.Mode = null;

        /**
         * <p>Required when Mode=Date, in the format YYYY-MM-DD. The expiration time is calculated as the last valid integer second of the day in the specified TimeZone. This parameter is not allowed for other modes. The final expiration time cannot exceed five calendar years.</p>
         * @type {string || null}
         */
        this.Date = null;

        /**
         * <p>Required when Mode=Duration. It must be a positive integer. The maximum value is 1827 when Unit=Day, 60 when Unit=Month, and 5 when Unit=Year. The final expiration time cannot exceed five calendar years. This parameter is not allowed for other modes.</p>
         * @type {number || null}
         */
        this.Amount = null;

        /**
         * <p>Required when Mode=Duration. Valid values: Day, Month, and Year. This parameter is not allowed for other modes.</p>
         * @type {string || null}
         */
        this.Unit = null;

        /**
         * <p>Required when Mode=Date or Duration. It must be an IANA time zone, for example, Asia/Shanghai. Empty values or Local are not accepted. This parameter is not allowed in Permanent mode.</p>
         * @type {string || null}
         */
        this.TimeZone = null;

        /**
         * <p>Days before expiration to send reminders. Defaults to [30,7,1] when omitted for limited validity periods. It supports up to 10 unique integers in the range of 1–1827, stored in descending order. To disable reminders, explicitly set DisableReminder=true. The backend supports an empty array to disable reminders, but TencentCloud API forwarding may omit empty arrays, so [] alone cannot be relied on to express the intent to disable reminders. In Permanent mode, only an empty reminder configuration is allowed.</p>
         * @type {Array.<number> || null}
         */
        this.ReminderDays = null;

        /**
         * <p>Whether to disable expiration reminders. When set to true, the reminder days are cleared. ReminderDays must be omitted or passed as an empty array, and cannot be set together with a non-empty ReminderDays. When set to false or omitted, the ReminderDays rules apply. For limited validity periods, if ReminderDays is not passed, it defaults to [30,7,1]. This field does not modify the key's validity period, enablement status, or plaintext display count.</p>
         * @type {boolean || null}
         */
        this.DisableReminder = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Mode = 'Mode' in params ? params.Mode : null;
        this.Date = 'Date' in params ? params.Date : null;
        this.Amount = 'Amount' in params ? params.Amount : null;
        this.Unit = 'Unit' in params ? params.Unit : null;
        this.TimeZone = 'TimeZone' in params ? params.TimeZone : null;
        this.ReminderDays = 'ReminderDays' in params ? params.ReminderDays : null;
        this.DisableReminder = 'DisableReminder' in params ? params.DisableReminder : null;

    }
}

/**
 * AI gateway MCP Server parameter rewriting rule
 * @class
 */
class AIGWMCPServerParamRewriteRule extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Operation method.</p>
         * @type {string || null}
         */
        this.Operate = null;

        /**
         * <p>Key.</p>
         * @type {string || null}
         */
        this.Key = null;

        /**
         * <p>Value.</p>
         * @type {string || null}
         */
        this.Value = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Operate = 'Operate' in params ? params.Operate : null;
        this.Key = 'Key' in params ? params.Key : null;
        this.Value = 'Value' in params ? params.Value : null;

    }
}

/**
 * ModifyCloudNativeAPIGatewayMCPServerAuth response structure.
 * @class
 */
class ModifyCloudNativeAPIGatewayMCPServerAuthResponse extends  AbstractModel {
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
 * DeleteCloudNativeAPIGatewaySecretKey request structure.
 * @class
 */
class DeleteCloudNativeAPIGatewaySecretKeyRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * Gateway ID.
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * Key id
         * @type {string || null}
         */
        this.SecretKeyId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.SecretKeyId = 'SecretKeyId' in params ? params.SecretKeyId : null;

    }
}

/**
 * CreateAIGWMAG response structure.
 * @class
 */
class CreateAIGWMAGResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Creation result. It contains the success flag and the ID of the created resource.</p>
         * @type {CNAPIGwCreateCommonResult || null}
         */
        this.Result = null;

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

        if (params.Result) {
            let obj = new CNAPIGwCreateCommonResult();
            obj.deserialize(params.Result)
            this.Result = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Consumer structure.
 * @class
 */
class CNAPIGwConsumer extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Consumer ID.</p>
         * @type {string || null}
         */
        this.ConsumerId = null;

        /**
         * <p>Name.</p>
         * @type {string || null}
         */
        this.Name = null;

        /**
         * <p>Creation time.</p>
         * @type {string || null}
         */
        this.CreateTime = null;

        /**
         * <p>Update time yyyy-MM-dd hh:mm:ss</p>
         * @type {string || null}
         */
        this.ModifyTime = null;

        /**
         * <p>Consumer priority.</p><p>Enumeration values:</p><ul><li>High: High priority</li><li>Medium: Medium priority</li><li>Low: Low priority</li></ul>
         * @type {string || null}
         */
        this.Priority = null;

        /**
         * <p>Description.</p>
         * @type {string || null}
         */
        this.Description = null;

        /**
         * <p>Consumer group.</p>
         * @type {Array.<CNAPIGwConsumerGroup> || null}
         */
        this.ConsumerGroups = null;

        /**
         * <p>Synchronization status.</p><p>Enumeration values:</p><ul><li>Fail: Failed</li></ul>
         * @type {string || null}
         */
        this.SyncStatus = null;

        /**
         * <p>Resource type.</p><p>Enumeration values:</p><ul><li>ModelService: Model service</li><li>Consumer: Consumer</li><li>SecretKey: Secret key</li></ul>
         * @type {string || null}
         */
        this.SourceType = null;

        /**
         * <p>Synchronization version.</p>
         * @type {string || null}
         */
        this.SyncedVersion = null;

        /**
         * <p>Display name of the consumer. The directory synchronization object can be different from the login name.</p>
         * @type {string || null}
         */
        this.DisplayName = null;

        /**
         * <p>Consumer login name.</p>
         * @type {string || null}
         */
        this.UserName = null;

        /**
         * <p>Directory consumer status: active / disabled / soft_deleted. The original values of the existing API are retained and not converted to AIGW enums.</p>
         * @type {string || null}
         */
        this.Status = null;

        /**
         * <p>Consumer source: manual / sync. Directory isolation and read-only rules for synchronization objects are retained.</p>
         * @type {string || null}
         */
        this.Origin = null;

        /**
         * <p>ID of the synchronization source that created this consumer. This can be empty for manual consumers.</p>
         * @type {string || null}
         */
        this.SyncSourceId = null;

        /**
         * <p>Stable identifier of the object in the external directory. This can be empty for manual consumers.</p>
         * @type {string || null}
         */
        this.ExternalId = null;

        /**
         * <p>Available scope of the model.</p>
         * @type {AIGWModelScope || null}
         */
        this.ModelScope = null;

        /**
         * <p>Effective model + provider details.</p>
         * @type {Array.<AIGWAllowedModel> || null}
         */
        this.EffectiveAllowedModels = null;

        /**
         * <p>Model scope inherited from the consumer group.</p>
         * @type {AIGWConsumerModelScope || null}
         */
        this.ConsumerInheritModelScope = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.ConsumerId = 'ConsumerId' in params ? params.ConsumerId : null;
        this.Name = 'Name' in params ? params.Name : null;
        this.CreateTime = 'CreateTime' in params ? params.CreateTime : null;
        this.ModifyTime = 'ModifyTime' in params ? params.ModifyTime : null;
        this.Priority = 'Priority' in params ? params.Priority : null;
        this.Description = 'Description' in params ? params.Description : null;

        if (params.ConsumerGroups) {
            this.ConsumerGroups = new Array();
            for (let z in params.ConsumerGroups) {
                let obj = new CNAPIGwConsumerGroup();
                obj.deserialize(params.ConsumerGroups[z]);
                this.ConsumerGroups.push(obj);
            }
        }
        this.SyncStatus = 'SyncStatus' in params ? params.SyncStatus : null;
        this.SourceType = 'SourceType' in params ? params.SourceType : null;
        this.SyncedVersion = 'SyncedVersion' in params ? params.SyncedVersion : null;
        this.DisplayName = 'DisplayName' in params ? params.DisplayName : null;
        this.UserName = 'UserName' in params ? params.UserName : null;
        this.Status = 'Status' in params ? params.Status : null;
        this.Origin = 'Origin' in params ? params.Origin : null;
        this.SyncSourceId = 'SyncSourceId' in params ? params.SyncSourceId : null;
        this.ExternalId = 'ExternalId' in params ? params.ExternalId : null;

        if (params.ModelScope) {
            let obj = new AIGWModelScope();
            obj.deserialize(params.ModelScope)
            this.ModelScope = obj;
        }

        if (params.EffectiveAllowedModels) {
            this.EffectiveAllowedModels = new Array();
            for (let z in params.EffectiveAllowedModels) {
                let obj = new AIGWAllowedModel();
                obj.deserialize(params.EffectiveAllowedModels[z]);
                this.EffectiveAllowedModels.push(obj);
            }
        }

        if (params.ConsumerInheritModelScope) {
            let obj = new AIGWConsumerModelScope();
            obj.deserialize(params.ConsumerInheritModelScope)
            this.ConsumerInheritModelScope = obj;
        }

    }
}

/**
 * CreateCloudNativeAPIGatewayLLMModelPrice request structure.
 * @class
 */
class CreateCloudNativeAPIGatewayLLMModelPriceRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Gateway instance ID.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>Type of the model provider.</p>
         * @type {string || null}
         */
        this.Provider = null;

        /**
         * <p>Model name.</p>
         * @type {string || null}
         */
        this.ModelName = null;

        /**
         * <p>Supported unit price types include Fixed, Tiered, and TimeBased. Multimodal pricing supports only Fixed.</p>
         * @type {string || null}
         */
        this.PriceType = null;

        /**
         * <p>Supported pricing units include Per1KTokens, Per1MTokens, PerSecond, PerMinute, Per1KCharacters, Per10KCharacters, PerImage, PerRequest, and PerCredit. All billable items in the new format share one unit from the PriceUnits catalog.</p>
         * @type {string || null}
         */
        this.PriceUnit = null;

        /**
         * <p>Currency type of the model unit price.</p><p>Valid values:</p><ul><li>CNY: Chinese Yuan</li></ul><p>Currently, only CNY is supported.</p>
         * @type {string || null}
         */
        this.Currency = null;

        /**
         * <p>Custom provider name.</p>
         * @type {string || null}
         */
        this.CustomProviderName = null;

        /**
         * <p>Custom provider ID. Only IDs with the provider- prefix are bound. If this parameter is not passed or is an empty string, no binding is performed. Other values are ignored and are neither stored nor delivered.</p>
         * @type {string || null}
         */
        this.CustomProviderId = null;

        /**
         * <p>Model input unit price.</p>
         * @type {string || null}
         */
        this.InputPrice = null;

        /**
         * <p>Model output unit price.</p>
         * @type {string || null}
         */
        this.OutputPrice = null;

        /**
         * <p>Cache hit model input unit price.</p>
         * @type {string || null}
         */
        this.CachedInputPrice = null;

        /**
         * <p>Model tiered price.</p>
         * @type {Array.<AIGWLLMModelPriceTier> || null}
         */
        this.Tiers = null;

        /**
         * <p>Time-based pricing configuration.</p>
         * @type {Array.<AIGWModelPriceTimePeriodItem> || null}
         */
        this.TimePeriods = null;

        /**
         * <p>Default unit price when time-based billing does not hit any time period.</p>
         * @type {AIGWModelPriceDefaultPrice || null}
         */
        this.DefaultPrice = null;

        /**
         * <p>Additional parameters.</p>
         * @type {Array.<KeyValue> || null}
         */
        this.ExtParams = null;

        /**
         * <p>Model scenarios support Chat, Embedding, Rerank, Video, ASR, TTS, and Image. For multimodal creation, use the scenarios returned by the directory.</p>
         * @type {string || null}
         */
        this.SceneType = null;

        /**
         * <p>Stable ID returned by the catalog API. The new ID is a 32-bit UUID without hyphens and is compatible with historical IDs, with a maximum length of 64 characters. Required for multimodal creation.</p>
         * @type {string || null}
         */
        this.CatalogId = null;

        /**
         * <p>Catalog version being enabled. Required for multimodal creation.</p>
         * @type {number || null}
         */
        this.CatalogVersion = null;

        /**
         * <p>For multimodal creation, enter 1 to 256 catalog billable items and unit prices, with a maximum of 65535 bytes after serialization.</p>
         * @type {Array.<AIGWLLMModelPriceBillingItem> || null}
         */
        this.PriceItems = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.Provider = 'Provider' in params ? params.Provider : null;
        this.ModelName = 'ModelName' in params ? params.ModelName : null;
        this.PriceType = 'PriceType' in params ? params.PriceType : null;
        this.PriceUnit = 'PriceUnit' in params ? params.PriceUnit : null;
        this.Currency = 'Currency' in params ? params.Currency : null;
        this.CustomProviderName = 'CustomProviderName' in params ? params.CustomProviderName : null;
        this.CustomProviderId = 'CustomProviderId' in params ? params.CustomProviderId : null;
        this.InputPrice = 'InputPrice' in params ? params.InputPrice : null;
        this.OutputPrice = 'OutputPrice' in params ? params.OutputPrice : null;
        this.CachedInputPrice = 'CachedInputPrice' in params ? params.CachedInputPrice : null;

        if (params.Tiers) {
            this.Tiers = new Array();
            for (let z in params.Tiers) {
                let obj = new AIGWLLMModelPriceTier();
                obj.deserialize(params.Tiers[z]);
                this.Tiers.push(obj);
            }
        }

        if (params.TimePeriods) {
            this.TimePeriods = new Array();
            for (let z in params.TimePeriods) {
                let obj = new AIGWModelPriceTimePeriodItem();
                obj.deserialize(params.TimePeriods[z]);
                this.TimePeriods.push(obj);
            }
        }

        if (params.DefaultPrice) {
            let obj = new AIGWModelPriceDefaultPrice();
            obj.deserialize(params.DefaultPrice)
            this.DefaultPrice = obj;
        }

        if (params.ExtParams) {
            this.ExtParams = new Array();
            for (let z in params.ExtParams) {
                let obj = new KeyValue();
                obj.deserialize(params.ExtParams[z]);
                this.ExtParams.push(obj);
            }
        }
        this.SceneType = 'SceneType' in params ? params.SceneType : null;
        this.CatalogId = 'CatalogId' in params ? params.CatalogId : null;
        this.CatalogVersion = 'CatalogVersion' in params ? params.CatalogVersion : null;

        if (params.PriceItems) {
            this.PriceItems = new Array();
            for (let z in params.PriceItems) {
                let obj = new AIGWLLMModelPriceBillingItem();
                obj.deserialize(params.PriceItems[z]);
                this.PriceItems.push(obj);
            }
        }

    }
}

/**
 * AI Gateway model time-based billing period.
 * @class
 */
class AIGWModelPriceTimePeriodItem extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Time period sequence number. Valid values: 1 to 10. Within the same <code>TimePeriods</code> array, the sequence numbers must be consecutive starting from 1.</p><p>Valid values: [1, 10]</p>
         * @type {number || null}
         */
        this.PeriodIndex = null;

        /**
         * <p>Display name of the billing period. Different periods can use the same name.</p>
         * @type {string || null}
         */
        this.PeriodName = null;

        /**
         * <p>Applicable days: <code>Everyday</code> (every day), <code>Weekday</code> (Monday to Friday), or <code>Weekend</code> (Saturday and Sunday). Determined by the request timestamp and the instance time zone.</p><p>Enumeration values:</p><ul><li>Everyday: every day</li><li>Weekday: workdays</li><li>Weekend: weekends</li></ul>
         * @type {string || null}
         */
        this.ApplicableDay = null;

        /**
         * <p>Start time in the time zone of the gateway instance. Strictly use the <code>HH:MM</code> format. Valid values: <code>00:00</code> to <code>23:59</code>, inclusive.</p><p>Parameter format: HH:MM</p>
         * @type {string || null}
         */
        this.StartTime = null;

        /**
         * <p>End time in the time zone of the gateway instance. Strictly use the <code>HH:MM</code> format. Valid values: <code>00:00</code> to <code>23:59</code>, exclusive. <code>00:00</code> to <code>00:00</code> indicates the whole day. Other identical start and end times are invalid. An end time earlier than the start time indicates crossing midnight.</p><p>Parameter format: HH:MM</p>
         * @type {string || null}
         */
        this.EndTime = null;

        /**
         * <p>Model input unit price.</p>
         * @type {string || null}
         */
        this.InputPrice = null;

        /**
         * <p>Model output unit price.</p>
         * @type {string || null}
         */
        this.OutputPrice = null;

        /**
         * <p>Cache hit model input unit price.</p>
         * @type {string || null}
         */
        this.CachedInputPrice = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.PeriodIndex = 'PeriodIndex' in params ? params.PeriodIndex : null;
        this.PeriodName = 'PeriodName' in params ? params.PeriodName : null;
        this.ApplicableDay = 'ApplicableDay' in params ? params.ApplicableDay : null;
        this.StartTime = 'StartTime' in params ? params.StartTime : null;
        this.EndTime = 'EndTime' in params ? params.EndTime : null;
        this.InputPrice = 'InputPrice' in params ? params.InputPrice : null;
        this.OutputPrice = 'OutputPrice' in params ? params.OutputPrice : null;
        this.CachedInputPrice = 'CachedInputPrice' in params ? params.CachedInputPrice : null;

    }
}

/**
 * DescribeAIGWCustomGuardrailBindableResources request structure.
 * @class
 */
class DescribeAIGWCustomGuardrailBindableResourcesRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Gateway instance ID.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>Resource type: model_api, mcp_server, or agent_api.</p>
         * @type {string || null}
         */
        this.ResourceType = null;

        /**
         * <p>Current policy ID, used to exclude its own occupation.</p>
         * @type {string || null}
         */
        this.PolicyId = null;

        /**
         * <p>Fuzzy search by resource name or path.</p>
         * @type {string || null}
         */
        this.Keyword = null;

        /**
         * <p>Pagination offset. Minimum value: 0.</p>
         * @type {number || null}
         */
        this.Offset = null;

        /**
         * <p>Number of items per page. Value range: 1–100. Default value: 20.</p>
         * @type {number || null}
         */
        this.Limit = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.ResourceType = 'ResourceType' in params ? params.ResourceType : null;
        this.PolicyId = 'PolicyId' in params ? params.PolicyId : null;
        this.Keyword = 'Keyword' in params ? params.Keyword : null;
        this.Offset = 'Offset' in params ? params.Offset : null;
        this.Limit = 'Limit' in params ? params.Limit : null;

    }
}

/**
 * CreateCloudNativeAPIGatewayLLMModelService request structure.
 * @class
 */
class CreateCloudNativeAPIGatewayLLMModelServiceRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Gateway ID.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>Service name, containing up to 60 characters, including Chinese characters, uppercase and lowercase English letters, digits, and separators ("-" and "_"). It cannot start with a digit or separator, or end with a separator.</p>
         * @type {string || null}
         */
        this.Name = null;

        /**
         * <p>Service type. Currently, only LLMService is supported. Enumeration values: LLMService: Large language model service.</p>
         * @type {string || null}
         */
        this.ServiceType = null;

        /**
         * <p>Specifies the model provider to be selected. Options: OpenAI, Anthropic, Azure OpenAI, and so on.</p>
         * @type {string || null}
         */
        this.ModelProvider = null;

        /**
         * <p>API protocol standard, which varies dynamically by vendor: OpenAI -> OpenAI/v1, Anthropic -> Anthropic/v1, and so on.</p>
         * @type {string || null}
         */
        this.ModelProtocol = null;

        /**
         * <p>Model selection method. Options: Specify (specified model), and PassThrough (pass-through request model).</p>
         * @type {string || null}
         */
        this.ModelSelector = null;

        /**
         * <p>Authentication token issued by the LLM vendor.</p>
         * @type {Array.<string> || null}
         */
        this.SecretKeyIds = null;

        /**
         * <p>Default model. This parameter is required when the model selection method is `Specify`.</p>
         * @type {string || null}
         */
        this.DefaultModel = null;

        /**
         * <p>Whether to enable model downgrade. It is required when the model selection method is Specify.</p>
         * @type {boolean || null}
         */
        this.EnableModelFallback = null;

        /**
         * <p>Fallback model rule that can be configured. This field is required when EnableSpecifyModelFallbackxa0 is set to true.</p>
         * @type {CloudNativeAPIGatewayLLMModelFallbackRule || null}
         */
        this.ModelFallbackRule = null;

        /**
         * <p>Whether to enable model parameter validation and validate the model parameter passed by the client. This field is required when the model selection mode is PassThrough.</p>
         * @type {boolean || null}
         */
        this.EnableModelParamCheck = null;

        /**
         * <p>Model validation information. It is required when EnableModelParamCheckxa0 is set to true.</p>
         * @type {CloudNativeAPIGatewayLLMModelParamCheckInfo || null}
         */
        this.ModelParamCheckRule = null;

        /**
         * <p>Description.</p>
         * @type {string || null}
         */
        this.Description = null;

        /**
         * <p>Custom url of the service provider.</p>
         * @type {string || null}
         */
        this.UpstreamURL = null;

        /**
         * <p>Connection timeout period. Value range: [1, 3600000]. Unit: Milliseconds. Default value: 10000.</p>
         * @type {number || null}
         */
        this.ConnectTimeout = null;

        /**
         * <p>Write timeout period. Value range: [1, 3600000]. Unit: Milliseconds. Default value: 60000.</p>
         * @type {number || null}
         */
        this.WriteTimeout = null;

        /**
         * <p>Read timeout period. Value range: [1, 3600000]. Unit: Milliseconds. Default value: 60000.</p>
         * @type {number || null}
         */
        this.ReadTimeout = null;

        /**
         * <p>Number of retries. Value range: [0, 5]. Unit: count. Default value: 0.</p>
         * @type {number || null}
         */
        this.Retries = null;

        /**
         * <p>Path concatenation mode. Valid values: FixedPath: fixed address; AutoConcat: automatic concatenation.</p>
         * @type {string || null}
         */
        this.UpstreamUrlMode = null;

        /**
         * <p>sni</p>
         * @type {string || null}
         */
        this.SNI = null;

        /**
         * <p>Model service-level quota limit (RPM/TPM). Requires gateway version 3.9.4 or later.</p>
         * @type {AIGWLLMQuotaLimit || null}
         */
        this.QuotaLimit = null;

        /**
         * <p>Tag.</p>
         * @type {Array.<string> || null}
         */
        this.Tags = null;

        /**
         * <p>Parameter rewrite rule.</p>
         * @type {Array.<AIGWModelRewriteRule> || null}
         */
        this.ModelRewriteRules = null;

        /**
         * <p>Custom model provider name.</p>
         * @type {string || null}
         */
        this.CustomProviderName = null;

        /**
         * <p>Custom model provider ID.</p>
         * @type {string || null}
         */
        this.CustomProviderId = null;

        /**
         * <p>External service source ID.</p>
         * @type {string || null}
         */
        this.ExternalInstanceId = null;

        /**
         * <p>Other parameters.</p>
         * @type {Array.<KeyValue> || null}
         */
        this.ExtParams = null;

        /**
         * <p>Key rotation switch.</p>
         * @type {boolean || null}
         */
        this.KeyRotationEnabled = null;

        /**
         * <p>Key rotation period. Unit: Days.</p>
         * @type {number || null}
         */
        this.KeyRotationPeriodDays = null;

        /**
         * <p>Source service ID.</p>
         * @type {string || null}
         */
        this.SourceId = null;

        /**
         * <p>Namespace.</p>
         * @type {string || null}
         */
        this.Namespace = null;

        /**
         * <p>Service name.</p>
         * @type {string || null}
         */
        this.ServiceName = null;

        /**
         * <p>Protocol type, such as OpenAI and Custom.</p>
         * @type {string || null}
         */
        this.Protocol = null;

        /**
         * <p>CLB configuration.</p>
         * @type {AIGWLoadBalanceConfig || null}
         */
        this.LoadBalanceConfig = null;

        /**
         * <p>Intelligent CLB configuration.</p>
         * @type {AIGWSmartBalanceConfig || null}
         */
        this.SmartBalance = null;

        /**
         * <p>Content length limit configuration.</p>
         * @type {AIGWLengthLimitConfig || null}
         */
        this.LengthLimitConfig = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.Name = 'Name' in params ? params.Name : null;
        this.ServiceType = 'ServiceType' in params ? params.ServiceType : null;
        this.ModelProvider = 'ModelProvider' in params ? params.ModelProvider : null;
        this.ModelProtocol = 'ModelProtocol' in params ? params.ModelProtocol : null;
        this.ModelSelector = 'ModelSelector' in params ? params.ModelSelector : null;
        this.SecretKeyIds = 'SecretKeyIds' in params ? params.SecretKeyIds : null;
        this.DefaultModel = 'DefaultModel' in params ? params.DefaultModel : null;
        this.EnableModelFallback = 'EnableModelFallback' in params ? params.EnableModelFallback : null;

        if (params.ModelFallbackRule) {
            let obj = new CloudNativeAPIGatewayLLMModelFallbackRule();
            obj.deserialize(params.ModelFallbackRule)
            this.ModelFallbackRule = obj;
        }
        this.EnableModelParamCheck = 'EnableModelParamCheck' in params ? params.EnableModelParamCheck : null;

        if (params.ModelParamCheckRule) {
            let obj = new CloudNativeAPIGatewayLLMModelParamCheckInfo();
            obj.deserialize(params.ModelParamCheckRule)
            this.ModelParamCheckRule = obj;
        }
        this.Description = 'Description' in params ? params.Description : null;
        this.UpstreamURL = 'UpstreamURL' in params ? params.UpstreamURL : null;
        this.ConnectTimeout = 'ConnectTimeout' in params ? params.ConnectTimeout : null;
        this.WriteTimeout = 'WriteTimeout' in params ? params.WriteTimeout : null;
        this.ReadTimeout = 'ReadTimeout' in params ? params.ReadTimeout : null;
        this.Retries = 'Retries' in params ? params.Retries : null;
        this.UpstreamUrlMode = 'UpstreamUrlMode' in params ? params.UpstreamUrlMode : null;
        this.SNI = 'SNI' in params ? params.SNI : null;

        if (params.QuotaLimit) {
            let obj = new AIGWLLMQuotaLimit();
            obj.deserialize(params.QuotaLimit)
            this.QuotaLimit = obj;
        }
        this.Tags = 'Tags' in params ? params.Tags : null;

        if (params.ModelRewriteRules) {
            this.ModelRewriteRules = new Array();
            for (let z in params.ModelRewriteRules) {
                let obj = new AIGWModelRewriteRule();
                obj.deserialize(params.ModelRewriteRules[z]);
                this.ModelRewriteRules.push(obj);
            }
        }
        this.CustomProviderName = 'CustomProviderName' in params ? params.CustomProviderName : null;
        this.CustomProviderId = 'CustomProviderId' in params ? params.CustomProviderId : null;
        this.ExternalInstanceId = 'ExternalInstanceId' in params ? params.ExternalInstanceId : null;

        if (params.ExtParams) {
            this.ExtParams = new Array();
            for (let z in params.ExtParams) {
                let obj = new KeyValue();
                obj.deserialize(params.ExtParams[z]);
                this.ExtParams.push(obj);
            }
        }
        this.KeyRotationEnabled = 'KeyRotationEnabled' in params ? params.KeyRotationEnabled : null;
        this.KeyRotationPeriodDays = 'KeyRotationPeriodDays' in params ? params.KeyRotationPeriodDays : null;
        this.SourceId = 'SourceId' in params ? params.SourceId : null;
        this.Namespace = 'Namespace' in params ? params.Namespace : null;
        this.ServiceName = 'ServiceName' in params ? params.ServiceName : null;
        this.Protocol = 'Protocol' in params ? params.Protocol : null;

        if (params.LoadBalanceConfig) {
            let obj = new AIGWLoadBalanceConfig();
            obj.deserialize(params.LoadBalanceConfig)
            this.LoadBalanceConfig = obj;
        }

        if (params.SmartBalance) {
            let obj = new AIGWSmartBalanceConfig();
            obj.deserialize(params.SmartBalance)
            this.SmartBalance = obj;
        }

        if (params.LengthLimitConfig) {
            let obj = new AIGWLengthLimitConfig();
            obj.deserialize(params.LengthLimitConfig)
            this.LengthLimitConfig = obj;
        }

    }
}

/**
 * ModifyCloudNativeAPIGatewayAIQuota response structure.
 * @class
 */
class ModifyCloudNativeAPIGatewayAIQuotaResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Response result of quota modification.</p>
         * @type {AIGWModifyAIQuotaResult || null}
         */
        this.Result = null;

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

        if (params.Result) {
            let obj = new AIGWModifyAIQuotaResult();
            obj.deserialize(params.Result)
            this.Result = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * List filter criteria, fuzzy matching.
 * @class
 */
class ListFilter extends  AbstractModel {
    constructor(){
        super();

        /**
         * Filter field
         * @type {string || null}
         */
        this.Key = null;

        /**
         * Values after filtering
         * @type {string || null}
         */
        this.Value = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Key = 'Key' in params ? params.Key : null;
        this.Value = 'Value' in params ? params.Value : null;

    }
}

/**
 * MCP tool parameters.
 * @class
 */
class CNAPIGwMCPToolParam extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Name.</p>
         * @type {string || null}
         */
        this.Name = null;

        /**
         * <p>Parameter type.</p><p>Valid values:</p><ul><li>string: String</li><li>number: Number</li><li>boolean: Boolean</li><li>array: Array</li><li>object: Object</li></ul>
         * @type {string || null}
         */
        this.Type = null;

        /**
         * <p>Required.</p>
         * @type {boolean || null}
         */
        this.Required = null;

        /**
         * <p>Location.</p><p>Enumeration values:</p><ul><li>query</li><li>path</li><li>header</li><li>body</li></ul>
         * @type {string || null}
         */
        this.Position = null;

        /**
         * <p>Description.</p>
         * @type {string || null}
         */
        this.Description = null;

        /**
         * <p>Default value.</p>
         * @type {string || null}
         */
        this.Default = null;

        /**
         * <p>Array elements.</p>
         * @type {CNAPIGwMCPToolParam || null}
         */
        this.Items = null;

        /**
         * <p>Object properties.</p>
         * @type {Array.<CNAPIGwMCPToolParam> || null}
         */
        this.Properties = null;

        /**
         * <p>Name for forwarding to the backend.</p><p>If not specified, the original name is used.</p>
         * @type {string || null}
         */
        this.BackendName = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Name = 'Name' in params ? params.Name : null;
        this.Type = 'Type' in params ? params.Type : null;
        this.Required = 'Required' in params ? params.Required : null;
        this.Position = 'Position' in params ? params.Position : null;
        this.Description = 'Description' in params ? params.Description : null;
        this.Default = 'Default' in params ? params.Default : null;

        if (params.Items) {
            let obj = new CNAPIGwMCPToolParam();
            obj.deserialize(params.Items)
            this.Items = obj;
        }

        if (params.Properties) {
            this.Properties = new Array();
            for (let z in params.Properties) {
                let obj = new CNAPIGwMCPToolParam();
                obj.deserialize(params.Properties[z]);
                this.Properties.push(obj);
            }
        }
        this.BackendName = 'BackendName' in params ? params.BackendName : null;

    }
}

/**
 * ModifyCloudNativeAPIGatewayMCPServerACL response structure.
 * @class
 */
class ModifyCloudNativeAPIGatewayMCPServerACLResponse extends  AbstractModel {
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
 * CreateOrModifyCloudNativeAPIGatewayIPRestriction response structure.
 * @class
 */
class CreateOrModifyCloudNativeAPIGatewayIPRestrictionResponse extends  AbstractModel {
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
 * JWT authentication plugin configuration
 * @class
 */
class AIGWJWTAuthPluginConfig extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>List of signed header names.</p>
         * @type {Array.<string> || null}
         */
        this.HeaderNames = null;

        /**
         * <p>List of signed cookie names.</p>
         * @type {Array.<string> || null}
         */
        this.CookieNames = null;

        /**
         * <p>List of signed URL parameter names.</p>
         * @type {Array.<string> || null}
         */
        this.URIParamNames = null;

        /**
         * <p>Consumer identifier.</p>
         * @type {string || null}
         */
        this.KeyClaimName = null;

        /**
         * <p>Standard consumer validation.</p><p>Enumeration values:</p><ul><li>exp: exp</li><li>nbf: nbf</li></ul>
         * @type {Array.<string> || null}
         */
        this.ClaimsToVerify = null;

        /**
         * <p>Maximum validity period.</p>
         * @type {number || null}
         */
        this.MaximumExpiration = null;

        /**
         * <p>Whether Base64 encoding is used.</p>
         * @type {boolean || null}
         */
        this.SecretIsBase64 = null;

        /**
         * <p>CORS preflight verification.</p>
         * @type {boolean || null}
         */
        this.RunOnPreFlight = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.HeaderNames = 'HeaderNames' in params ? params.HeaderNames : null;
        this.CookieNames = 'CookieNames' in params ? params.CookieNames : null;
        this.URIParamNames = 'URIParamNames' in params ? params.URIParamNames : null;
        this.KeyClaimName = 'KeyClaimName' in params ? params.KeyClaimName : null;
        this.ClaimsToVerify = 'ClaimsToVerify' in params ? params.ClaimsToVerify : null;
        this.MaximumExpiration = 'MaximumExpiration' in params ? params.MaximumExpiration : null;
        this.SecretIsBase64 = 'SecretIsBase64' in params ? params.SecretIsBase64 : null;
        this.RunOnPreFlight = 'RunOnPreFlight' in params ? params.RunOnPreFlight : null;

    }
}

/**
 * Progress of the MCP Tools import task.
 * @class
 */
class CNAPIGwMCPToolImportTaskResult extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Number of failed imports.</p>
         * @type {number || null}
         */
        this.FailedCount = null;

        /**
         * <p>Total number of processed imported tools.</p>
         * @type {number || null}
         */
        this.ProcessedCount = null;

        /**
         * <p>Number of successfully imported tools.</p>
         * @type {number || null}
         */
        this.SuccessCount = null;

        /**
         * <p>Task end time.</p>
         * @type {string || null}
         */
        this.TaskEndTime = null;

        /**
         * <p>Task ID</p>
         * @type {string || null}
         */
        this.TaskId = null;

        /**
         * <p>Task start time.</p>
         * @type {string || null}
         */
        this.TaskStartTime = null;

        /**
         * <p>Task status.</p><p>Enumeration values:</p><ul><li>Running: Running</li><li>End: Ended</li></ul>
         * @type {string || null}
         */
        this.TaskStatus = null;

        /**
         * <p>Import result details.</p>
         * @type {Array.<CNAPIGwMCPToolImportResult> || null}
         */
        this.ToolsImportResult = null;

        /**
         * <p>Total number of Tools to be imported.</p>
         * @type {number || null}
         */
        this.TotalCount = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.FailedCount = 'FailedCount' in params ? params.FailedCount : null;
        this.ProcessedCount = 'ProcessedCount' in params ? params.ProcessedCount : null;
        this.SuccessCount = 'SuccessCount' in params ? params.SuccessCount : null;
        this.TaskEndTime = 'TaskEndTime' in params ? params.TaskEndTime : null;
        this.TaskId = 'TaskId' in params ? params.TaskId : null;
        this.TaskStartTime = 'TaskStartTime' in params ? params.TaskStartTime : null;
        this.TaskStatus = 'TaskStatus' in params ? params.TaskStatus : null;

        if (params.ToolsImportResult) {
            this.ToolsImportResult = new Array();
            for (let z in params.ToolsImportResult) {
                let obj = new CNAPIGwMCPToolImportResult();
                obj.deserialize(params.ToolsImportResult[z]);
                this.ToolsImportResult.push(obj);
            }
        }
        this.TotalCount = 'TotalCount' in params ? params.TotalCount : null;

    }
}

/**
 * Model name rewrite rule.
 * @class
 */
class AIGWModelRewriteRule extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Original model.</p>
         * @type {string || null}
         */
        this.SourceModel = null;

        /**
         * <p>Target model.</p>
         * @type {string || null}
         */
        this.TargetModel = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.SourceModel = 'SourceModel' in params ? params.SourceModel : null;
        this.TargetModel = 'TargetModel' in params ? params.TargetModel : null;

    }
}

/**
 * ModifyCloudNativeAPIGatewayLLMModelPrice response structure.
 * @class
 */
class ModifyCloudNativeAPIGatewayLLMModelPriceResponse extends  AbstractModel {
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
 * Custom guardrail moderation service configuration.
 * @class
 */
class CustomGuardrailServiceConfigInput extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Source of the moderation service address. You must explicitly select service (existing service) or manual (manual URL). It cannot be omitted, empty, or null. If service is selected, ServiceId is required. If manual is selected, Endpoint is required. The two address types are mutually exclusive.</p>
         * @type {string || null}
         */
        this.AddressMode = null;

        /**
         * <p>Required when AddressMode=service. Enter the Kong Service ID corresponding to the moderation engine, not the ID of the model API, MCP Server, or Agent API being moderated. The moderation URL is constructed based on the protocol, host, port, and path of this service. The URL is requested directly, not through the gateway Route of this service, and does not automatically inherit its Route plugins or business authentication. Do not enter this parameter in manual mode.</p>
         * @type {string || null}
         */
        this.ServiceId = null;

        /**
         * <p>Required when AddressMode=manual. The complete HTTP/HTTPS URL that the moderation engine accepts POST requests on, for example, https://audit.example.com/v2/audit. The path is subject to the actual engine and will not be automatically appended with /v2/audit. Do not enter this parameter in service mode. Enter the URL as plain text, not as a Markdown link.</p>
         * @type {string || null}
         */
        this.Endpoint = null;

        /**
         * <p>Indicates whether to verify the HTTPS certificate of the moderation engine. Default value upon creation: true. This only affects moderation HTTP calls, not the TLS settings for client access to the gateway.</p>
         * @type {boolean || null}
         */
        this.SSLVerify = null;

        /**
         * <p>Indicates whether to include the complete Query string of the original business request in the moderation request body. Default value upon creation: false. If enabled, credentials or personal information in the Query string may be sent to the moderation service. Ensure that the receiving party is trusted. This is not a switch for the Query string of the moderation service URL itself.</p>
         * @type {boolean || null}
         */
        this.QueryPassthroughEnabled = null;

        /**
         * <p>Names of original HTTP headers that are allowed to be additionally written into the moderation request body. Up to 64 entries, each up to 128 bytes. Names are case-insensitive. Default value: []. Built-in reserved headers include content-type, accept, mcp-protocol-version, and a2a-version. Restricted headers such as Authorization, Cookie, API Key, MCP session identifiers, and internal Relay headers will not be allowed even if added to this list. Use AuthConfig for authentication of the moderation service itself.</p>
         * @type {Array.<string> || null}
         */
        this.HeaderAllowList = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.AddressMode = 'AddressMode' in params ? params.AddressMode : null;
        this.ServiceId = 'ServiceId' in params ? params.ServiceId : null;
        this.Endpoint = 'Endpoint' in params ? params.Endpoint : null;
        this.SSLVerify = 'SSLVerify' in params ? params.SSLVerify : null;
        this.QueryPassthroughEnabled = 'QueryPassthroughEnabled' in params ? params.QueryPassthroughEnabled : null;
        this.HeaderAllowList = 'HeaderAllowList' in params ? params.HeaderAllowList : null;

    }
}

/**
 * CreateCloudNativeAPIGatewayAIQuota response structure.
 * @class
 */
class CreateCloudNativeAPIGatewayAIQuotaResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Creation result.</p>
         * @type {CNAPIGwCreateCommonResult || null}
         */
        this.Result = null;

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

        if (params.Result) {
            let obj = new CNAPIGwCreateCommonResult();
            obj.deserialize(params.Result)
            this.Result = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * ModifyCloudNativeAPIGatewayConsumer request structure.
 * @class
 */
class ModifyCloudNativeAPIGatewayConsumerRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Gateway instance id.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>Consumer ID.</p>
         * @type {string || null}
         */
        this.ConsumerId = null;

        /**
         * <p>Consumer name, up to 60 characters.</p>
         * @type {string || null}
         */
        this.Name = null;

        /**
         * <p>Consumer priority.</p><p>Enumeration values:</p><ul><li>High: High priority</li><li>Medium: Medium priority</li><li>Low: Low priority</li></ul>
         * @type {string || null}
         */
        this.Priority = null;

        /**
         * <p>Consumer description, up to 200 characters.</p>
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
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.ConsumerId = 'ConsumerId' in params ? params.ConsumerId : null;
        this.Name = 'Name' in params ? params.Name : null;
        this.Priority = 'Priority' in params ? params.Priority : null;
        this.Description = 'Description' in params ? params.Description : null;

    }
}

/**
 * Custom guardrail filtering and sampling configuration.
 * @class
 */
class CustomGuardrailFilterConfigInput extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Streaming filter for the request direction: all (default at creation), streaming, or non_streaming. It is identified based on the streaming intent/protocol of the request. When it cannot be reliably determined, the request conservatively remains eligible for review. This field should not be relied upon for strong isolation.</p>
         * @type {string || null}
         */
        this.RequestStreamMode = null;

        /**
         * <p>Streaming filter for the response direction: all (default at creation), streaming, or non_streaming. Enabling output review and selecting streaming can be used for SSE response review. This field does not set the window size or chunking step.</p>
         * @type {string || null}
         */
        this.ResponseStreamMode = null;

        /**
         * <p>Keywords that trigger request review. A maximum of 64 items is allowed. Each item must be non-empty and can contain up to 128 characters. Default []. When empty, no keyword filtering is applied. When non-empty, review is triggered only when the conditions of KeywordMatchMode are met. This is not a local blocklist of prohibited words.</p>
         * @type {Array.<string> || null}
         */
        this.RequestKeywords = null;

        /**
         * <p>Keywords that trigger response review. A maximum of 64 items is allowed. Each item must be non-empty and can contain up to 128 characters. Default []. When empty, no keyword filtering is applied. Streaming review performs filtering by incremental review units, and does not mean waiting for the complete response before making a unified judgment.</p>
         * @type {Array.<string> || null}
         */
        this.ResponseKeywords = null;

        /**
         * <p>Keyword match mode: any means any keyword is matched (default at creation); all means all keywords are matched. Matching is performed by literal substring, not regular expressions.</p>
         * @type {string || null}
         */
        this.KeywordMatchMode = null;

        /**
         * <p>Whether keyword matching is case-sensitive. Default value at creation: false.</p>
         * @type {boolean || null}
         */
        this.KeywordCaseSensitive = null;

        /**
         * <p>Whether to enable review sampling. Default value at creation: false (no skipping based on the sampling rate). Sampling is applied together with direction, streaming, and keyword filtering. Enabling low-rate sampling means that content not selected by sampling will not be sent for review.</p>
         * @type {boolean || null}
         */
        this.SamplingEnabled = null;

        /**
         * <p>Sampling ratio for request review. Value range: 0–1. Default value at creation: 1. Used when SamplingEnabled=true. 0 means no sampling, 1 means full sampling, and 0.1 means 10%. Do not enter the integer 10.</p>
         * @type {number || null}
         */
        this.RequestSamplingRate = null;

        /**
         * <p>Sampling ratio for response review. Value range: 0–1. Default value at creation: 1. Used when SamplingEnabled=true. The same sampling decision is maintained for the entire response stream of a request, rather than sampling each SSE network chunk independently.</p>
         * @type {number || null}
         */
        this.ResponseSamplingRate = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.RequestStreamMode = 'RequestStreamMode' in params ? params.RequestStreamMode : null;
        this.ResponseStreamMode = 'ResponseStreamMode' in params ? params.ResponseStreamMode : null;
        this.RequestKeywords = 'RequestKeywords' in params ? params.RequestKeywords : null;
        this.ResponseKeywords = 'ResponseKeywords' in params ? params.ResponseKeywords : null;
        this.KeywordMatchMode = 'KeywordMatchMode' in params ? params.KeywordMatchMode : null;
        this.KeywordCaseSensitive = 'KeywordCaseSensitive' in params ? params.KeywordCaseSensitive : null;
        this.SamplingEnabled = 'SamplingEnabled' in params ? params.SamplingEnabled : null;
        this.RequestSamplingRate = 'RequestSamplingRate' in params ? params.RequestSamplingRate : null;
        this.ResponseSamplingRate = 'ResponseSamplingRate' in params ? params.ResponseSamplingRate : null;

    }
}

/**
 * AI gateway MCP Server authentication configuration details
 * @class
 */
class AIGWMCPServerAuthResult extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>MCP server authentication type.</p><p>Valid values:</p><ul><li>None: no authentication.</li><li>ApiKey: API Key authentication.</li></ul>
         * @type {string || null}
         */
        this.AuthType = null;

        /**
         * <p>JWT authentication configuration.</p>
         * @type {AIGWJWTAuthPluginConfig || null}
         */
        this.JWTAuthConfig = null;

        /**
         * <p>OAuth2 authentication configuration.</p>
         * @type {AIGWOAuthAuthPluginConfig || null}
         */
        this.OAuthAuthConfig = null;

        /**
         * <p>OIDC authentication configuration.</p>
         * @type {AIGWOIDCAuthPluginConfig || null}
         */
        this.OIDCAuthConfig = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.AuthType = 'AuthType' in params ? params.AuthType : null;

        if (params.JWTAuthConfig) {
            let obj = new AIGWJWTAuthPluginConfig();
            obj.deserialize(params.JWTAuthConfig)
            this.JWTAuthConfig = obj;
        }

        if (params.OAuthAuthConfig) {
            let obj = new AIGWOAuthAuthPluginConfig();
            obj.deserialize(params.OAuthAuthConfig)
            this.OAuthAuthConfig = obj;
        }

        if (params.OIDCAuthConfig) {
            let obj = new AIGWOIDCAuthPluginConfig();
            obj.deserialize(params.OIDCAuthConfig)
            this.OIDCAuthConfig = obj;
        }

    }
}

/**
 * DescribeCloudNativeAPIGatewayMCPToolList request structure.
 * @class
 */
class DescribeCloudNativeAPIGatewayMCPToolListRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Instance id.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>MCP service id.</p>
         * @type {string || null}
         */
        this.ServerId = null;

        /**
         * <p>Number of items.</p><p>Value range: [1, 100].</p>
         * @type {number || null}
         */
        this.Limit = null;

        /**
         * <p>Start position.</p><p>Value range: [1, 100000].</p>
         * @type {number || null}
         */
        this.Offset = null;

        /**
         * <p>Filters Tool types. If not specified, no filtering is performed.</p><p>Enumeration values:</p><ul><li>DB: Database table mapping</li><li>HTTP: Others</li></ul>
         * @type {string || null}
         */
        this.Type = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.ServerId = 'ServerId' in params ? params.ServerId : null;
        this.Limit = 'Limit' in params ? params.Limit : null;
        this.Offset = 'Offset' in params ? params.Offset : null;
        this.Type = 'Type' in params ? params.Type : null;

    }
}

/**
 * DeleteCloudNativeAPIGatewayMCPServer response structure.
 * @class
 */
class DeleteCloudNativeAPIGatewayMCPServerResponse extends  AbstractModel {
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
 * Available scope of AI gateway models
 * @class
 */
class AIGWModelScope extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Scope type.</p><p>Enumeration values:</p><ul><li>ALL: Allow all access</li><li>ALLOWLIST: List of models allowed to access</li><li>MAG: Model access group</li></ul>
         * @type {string || null}
         */
        this.ScopeType = null;

        /**
         * <p>List of models allowed to access. Set this parameter when ScopeType=ALLOWLIST.</p>
         * @type {Array.<string> || null}
         */
        this.AllowList = null;

        /**
         * <p>Model access group. Set this parameter when ScopeType=MAG.</p>
         * @type {Array.<string> || null}
         */
        this.MagRefs = null;

        /**
         * <p>List of models and providers allowed to access. If set, this list is used as the model scope.</p>
         * @type {Array.<AIGWAllowedModel> || null}
         */
        this.AllowedModels = null;

        /**
         * <p>Unified time window for the ALL or MAG scope. This parameter is mutually exclusive with ModelTimeWindows.</p>
         * @type {AIGWTimeWindowConfig || null}
         */
        this.TimeWindow = null;

        /**
         * <p>Time window for each model and provider combination within the ALLOWLIST scope.</p>
         * @type {Array.<AIGWModelTimeWindow> || null}
         */
        this.ModelTimeWindows = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.ScopeType = 'ScopeType' in params ? params.ScopeType : null;
        this.AllowList = 'AllowList' in params ? params.AllowList : null;
        this.MagRefs = 'MagRefs' in params ? params.MagRefs : null;

        if (params.AllowedModels) {
            this.AllowedModels = new Array();
            for (let z in params.AllowedModels) {
                let obj = new AIGWAllowedModel();
                obj.deserialize(params.AllowedModels[z]);
                this.AllowedModels.push(obj);
            }
        }

        if (params.TimeWindow) {
            let obj = new AIGWTimeWindowConfig();
            obj.deserialize(params.TimeWindow)
            this.TimeWindow = obj;
        }

        if (params.ModelTimeWindows) {
            this.ModelTimeWindows = new Array();
            for (let z in params.ModelTimeWindows) {
                let obj = new AIGWModelTimeWindow();
                obj.deserialize(params.ModelTimeWindows[z]);
                this.ModelTimeWindows.push(obj);
            }
        }

    }
}

/**
 * Output parameters of the DescribeCloudNativeAPIGatewayMCPToolsFromFile API.
 * @class
 */
class CNAPIGwParseMCPToolsResult extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>List of MCP Tools.</p>
         * @type {Array.<CNAPIGwMCPToolPreview> || null}
         */
        this.DataList = null;

        /**
         * <p>Number of MCP tools.</p>
         * @type {number || null}
         */
        this.TotalCount = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }

        if (params.DataList) {
            this.DataList = new Array();
            for (let z in params.DataList) {
                let obj = new CNAPIGwMCPToolPreview();
                obj.deserialize(params.DataList[z]);
                this.DataList.push(obj);
            }
        }
        this.TotalCount = 'TotalCount' in params ? params.TotalCount : null;

    }
}

/**
 * DescribeAIGWMAGList response structure.
 * @class
 */
class DescribeAIGWMAGListResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Group list.</p>
         * @type {AIGWMAGList || null}
         */
        this.Result = null;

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

        if (params.Result) {
            let obj = new AIGWMAGList();
            obj.deserialize(params.Result)
            this.Result = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * List of LLM ModelAPIs.
 * @class
 */
class ListCloudNativeAPIGatewayLLMModelAPI extends  AbstractModel {
    constructor(){
        super();

        /**
         * Total number.
         * @type {number || null}
         */
        this.TotalCount = null;

        /**
         * List of AI gateway model APIs.
         * @type {Array.<CloudNativeAPIGatewayLLMModelAPI> || null}
         */
        this.DataList = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.TotalCount = 'TotalCount' in params ? params.TotalCount : null;

        if (params.DataList) {
            this.DataList = new Array();
            for (let z in params.DataList) {
                let obj = new CloudNativeAPIGatewayLLMModelAPI();
                obj.deserialize(params.DataList[z]);
                this.DataList.push(obj);
            }
        }

    }
}

/**
 * DescribeCloudNativeAPIGatewayMCPRouteList response structure.
 * @class
 */
class DescribeCloudNativeAPIGatewayMCPRouteListResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Route list information.</p>
         * @type {AIGWMCPRouteListResult || null}
         */
        this.Result = null;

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

        if (params.Result) {
            let obj = new AIGWMCPRouteListResult();
            obj.deserialize(params.Result)
            this.Result = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Parameter body for automatically generating a key when binding an API key to a consumer during consumer creation. Required only when SecretBindType="AutoGenerate". Do not include this parameter in other cases; otherwise, InvalidParameterValue.CreateError is returned.
 * @class
 */
class AutoSecretKey extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Secret key name, 2-60 characters.</p><p>The character set is the same as that in "Key Management-Create Key" (Chinese, English, digits, underscores, and hyphens). The -share suffix is not allowed, and duplicate names are not allowed within the same gateway.</p>
         * @type {string || null}
         */
        this.Name = null;

        /**
         * <p>Secret key description. Length ≤ 200. Can be empty.</p>
         * @type {string || null}
         */
        this.Description = null;

        /**
         * <p>Validity configuration for consumer private API keys. Supported only when the gateway version is &gt;= 3.9.9. If omitted, the default is 90 days in Asia/Shanghai (subject to server-side policy limits). For older versions, omission still means permanent, while explicitly passing this parameter is rejected. Cannot be null. Client-side expiration timestamps are not accepted.</p>
         * @type {APIKeyValidity || null}
         */
        this.Validity = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Name = 'Name' in params ? params.Name : null;
        this.Description = 'Description' in params ? params.Description : null;

        if (params.Validity) {
            let obj = new APIKeyValidity();
            obj.deserialize(params.Validity)
            this.Validity = obj;
        }

    }
}

/**
 * Cache configuration summary
 * @class
 */
class AIGWLLMCacheConfigStatistics extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Total number of enabled items.</p>
         * @type {number || null}
         */
        this.EnabledCount = null;

        /**
         * <p>Number of precise caches.</p>
         * @type {number || null}
         */
        this.ExactCacheCount = null;

        /**
         * <p>Number of semantic caches.</p>
         * @type {number || null}
         */
        this.SemanticCacheCount = null;

        /**
         * <p>Total number of cache configurations.</p>
         * @type {number || null}
         */
        this.TotalCount = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.EnabledCount = 'EnabledCount' in params ? params.EnabledCount : null;
        this.ExactCacheCount = 'ExactCacheCount' in params ? params.ExactCacheCount : null;
        this.SemanticCacheCount = 'SemanticCacheCount' in params ? params.SemanticCacheCount : null;
        this.TotalCount = 'TotalCount' in params ? params.TotalCount : null;

    }
}

/**
 * ModifyCloudNativeAPIGatewayMCPServerStatus response structure.
 * @class
 */
class ModifyCloudNativeAPIGatewayMCPServerStatusResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Creation result.</p>
         * @type {boolean || null}
         */
        this.Result = null;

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
        this.Result = 'Result' in params ? params.Result : null;
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * DescribeAIGWConsumerGroupAIQuotaAllocation request structure.
 * @class
 */
class DescribeAIGWConsumerGroupAIQuotaAllocationRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Gateway instance ID.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>Organization UUID of the current consumer group, which is the same as ResourceId of the quota with ResourceType=ConsumerGroup.</p>
         * @type {string || null}
         */
        this.ConsumerGroupId = null;

        /**
         * <p>Quota type: RequestCount, TotalToken, Cost.</p>
         * @type {string || null}
         */
        this.QuotaType = null;

        /**
         * <p>Quota period: Day, Week, Month, Year, or Unlimit (not reset by period; does not mean unlimited quota).</p>
         * @type {string || null}
         */
        this.PeriodUnit = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.ConsumerGroupId = 'ConsumerGroupId' in params ? params.ConsumerGroupId : null;
        this.QuotaType = 'QuotaType' in params ? params.QuotaType : null;
        this.PeriodUnit = 'PeriodUnit' in params ? params.PeriodUnit : null;

    }
}

/**
 * AI Gateway cost report list dimension information.
 * @class
 */
class AIGWLLMResourceDimension extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Dimension Key.</p>
         * @type {string || null}
         */
        this.Key = null;

        /**
         * <p>Dimension value.</p>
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
        this.Key = 'Key' in params ? params.Key : null;
        this.Values = 'Values' in params ? params.Values : null;

    }
}

/**
 * DescribeCloudNativeAPIGatewaySecretKeyList request structure.
 * @class
 */
class DescribeCloudNativeAPIGatewaySecretKeyListRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Instance ID.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>Number of items per page. Value range: [1, 100]. Default value: 10.</p>
         * @type {number || null}
         */
        this.Limit = null;

        /**
         * <p>Start position, starting from 0.</p>
         * @type {number || null}
         */
        this.Offset = null;

        /**
         * <p>Filter conditions. Supports Status, GenerateType, SecretType, CredentialGenerateType, CreationSource, and ExpirationStatus. ExpirationStatus values: Permanent, Valid, ExpiringSoon, and Expired. Values cannot be empty. NotApplicable is not accepted. Only supported when ResourceType=Consumer or omitted. Different fields are combined with AND, and multiple values for the same field are combined with OR.</p>
         * @type {Array.<Filter> || null}
         */
        this.Filters = null;

        /**
         * <p>Fuzzy match by secret key name.</p>
         * @type {string || null}
         */
        this.Keyword = null;

        /**
         * <p>ID of the corresponding resource (consumer ID or model service ID).</p>
         * @type {string || null}
         */
        this.ResourceId = null;

        /**
         * <p>Resource type to which the key belongs. Required when UseToBind=true.</p><p>Enumeration values:</p><ul><li>Consumer: Consumer</li><li>ModelService: Model service</li></ul>
         * @type {string || null}
         */
        this.ResourceType = null;

        /**
         * <p>Indicates whether the key is used for binding scenarios. If true, returns keys that can be bound to the specified resource.</p>
         * @type {boolean || null}
         */
        this.UseToBind = null;

        /**
         * <p>Optional Boolean. Default value: false. Only when true is passed and the returned record has ResourceType=Consumer, CredentialGenerateType, CreationSource, and BatchId are additionally returned. If omitted or false, these three fields are not returned, and the original fields and response structure remain unchanged. This parameter only controls the displayed fields and does not control whether Filters take effect.</p>
         * @type {boolean || null}
         */
        this.IncludeCreationInfo = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.Limit = 'Limit' in params ? params.Limit : null;
        this.Offset = 'Offset' in params ? params.Offset : null;

        if (params.Filters) {
            this.Filters = new Array();
            for (let z in params.Filters) {
                let obj = new Filter();
                obj.deserialize(params.Filters[z]);
                this.Filters.push(obj);
            }
        }
        this.Keyword = 'Keyword' in params ? params.Keyword : null;
        this.ResourceId = 'ResourceId' in params ? params.ResourceId : null;
        this.ResourceType = 'ResourceType' in params ? params.ResourceType : null;
        this.UseToBind = 'UseToBind' in params ? params.UseToBind : null;
        this.IncludeCreationInfo = 'IncludeCreationInfo' in params ? params.IncludeCreationInfo : null;

    }
}

/**
 * AI gateway Bearer Token credential configuration
 * @class
 */
class AIGWBearerTokenCredentialConfig extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Token credential.</p>
         * @type {string || null}
         */
        this.Token = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Token = 'Token' in params ? params.Token : null;

    }
}

/**
 * AI service source authorization information.
 * @class
 */
class CNAPIGwAIServiceSourceAuth extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Account.</p>
         * @type {string || null}
         */
        this.Username = null;

        /**
         * <p>Password.</p>
         * @type {string || null}
         */
        this.Password = null;

        /**
         * <p>Access Token.</p>
         * @type {string || null}
         */
        this.AccessToken = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Username = 'Username' in params ? params.Username : null;
        this.Password = 'Password' in params ? params.Password : null;
        this.AccessToken = 'AccessToken' in params ? params.AccessToken : null;

    }
}

/**
 * Response parameters for querying cloud-native gateway access control configurations.
 * @class
 */
class DescribeKongIpRestrictionResult extends  AbstractModel {
    constructor(){
        super();

        /**
         * cidr｜ip
         * @type {Array.<string> || null}
         */
        this.AddressList = null;

        /**
         * Whether to enable the plugin.
         * @type {boolean || null}
         */
        this.Enabled = null;

        /**
         * Access control type. Valid values: whiteList and blackList.
         * @type {string || null}
         */
        this.RestrictionType = null;

        /**
         * id of the route or service.
         * @type {string || null}
         */
        this.SourceId = null;

        /**
         * Type of the resource bound to the access control plugin: route | service.
         * @type {string || null}
         */
        this.SourceType = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.AddressList = 'AddressList' in params ? params.AddressList : null;
        this.Enabled = 'Enabled' in params ? params.Enabled : null;
        this.RestrictionType = 'RestrictionType' in params ? params.RestrictionType : null;
        this.SourceId = 'SourceId' in params ? params.SourceId : null;
        this.SourceType = 'SourceType' in params ? params.SourceType : null;

    }
}

/**
 * vdb configuration information.
 * @class
 */
class AIGWVDBConfig extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Request URL.</p>
         * @type {string || null}
         */
        this.Host = null;

        /**
         * <p>API key</p>
         * @type {string || null}
         */
        this.ApiKey = null;

        /**
         * <p>vdb database.</p>
         * @type {string || null}
         */
        this.Database = null;

        /**
         * <p>vdb account.</p>
         * @type {string || null}
         */
        this.Account = null;

        /**
         * <p>Vector database type.</p><p>Valid values:</p><ul><li>ExternalVDB: Fixed to an external VDB cluster.</li></ul>
         * @type {string || null}
         */
        this.Type = null;

        /**
         * <p>VDB reference ID.</p>
         * @type {string || null}
         */
        this.VDBConfigId = null;

        /**
         * <p>VDB reference configuration name.</p>
         * @type {string || null}
         */
        this.VDBConfigName = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Host = 'Host' in params ? params.Host : null;
        this.ApiKey = 'ApiKey' in params ? params.ApiKey : null;
        this.Database = 'Database' in params ? params.Database : null;
        this.Account = 'Account' in params ? params.Account : null;
        this.Type = 'Type' in params ? params.Type : null;
        this.VDBConfigId = 'VDBConfigId' in params ? params.VDBConfigId : null;
        this.VDBConfigName = 'VDBConfigName' in params ? params.VDBConfigName : null;

    }
}

/**
 * General response result.
 * @class
 */
class AIGWCommonResult extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Whether it is successful.</p>
         * @type {boolean || null}
         */
        this.Success = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Success = 'Success' in params ? params.Success : null;

    }
}

/**
 * Unit price of AI gateway models.
 * @class
 */
class AIGWLLMModelPrice extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Model unit price UUID.</p>
         * @type {string || null}
         */
        this.ModelPriceId = null;

        /**
         * <p>Model provider name.</p>
         * @type {string || null}
         */
        this.ProviderName = null;

        /**
         * <p>Custom model provider name.</p>
         * @type {string || null}
         */
        this.CustomProviderName = null;

        /**
         * <p>Bound custom provider ID. This parameter is not returned if no provider is bound.</p>
         * @type {string || null}
         */
        this.CustomProviderId = null;

        /**
         * <p>Model name.</p>
         * @type {string || null}
         */
        this.ModelName = null;

        /**
         * <p>Currency unit of the model unit price.</p><p>Valid values:</p><ul><li>CNY: Chinese Yuan</li></ul><p>Currently, only CNY is supported.</p>
         * @type {string || null}
         */
        this.Currency = null;

        /**
         * <p>Model input unit price.</p>
         * @type {string || null}
         */
        this.InputPrice = null;

        /**
         * <p>Model output unit price.</p>
         * @type {string || null}
         */
        this.OutputPrice = null;

        /**
         * <p>Supported pricing units include Per1KTokens, Per1MTokens, PerSecond, PerMinute, Per1KCharacters, Per10KCharacters, PerImage, PerRequest, and PerCredit. All billable items in the new format share one unit from the PriceUnits catalog.</p>
         * @type {string || null}
         */
        this.PriceUnit = null;

        /**
         * <p>Supported unit price types include Fixed, Tiered, and TimeBased. Multimodal pricing uses Fixed.</p>
         * @type {string || null}
         */
        this.PriceType = null;

        /**
         * <p>Model cache hit input unit price.</p>
         * @type {string || null}
         */
        this.CachedInputPrice = null;

        /**
         * <p>Creation time of the model unit price configuration.</p>
         * @type {string || null}
         */
        this.CreateTime = null;

        /**
         * <p>Update time of the model unit price configuration.</p>
         * @type {string || null}
         */
        this.UpdateTime = null;

        /**
         * <p>Model tiered price configuration.</p>
         * @type {Array.<AIGWLLMModelPriceTier> || null}
         */
        this.Tiers = null;

        /**
         * <p>Official current price status.</p>
         * @type {AIGWOfficialModelPriceItem || null}
         */
        this.OfficialPriceStatus = null;

        /**
         * <p>Additional parameters.</p>
         * @type {Array.<KeyValue> || null}
         */
        this.ExtParams = null;

        /**
         * <p>Model provider.</p>
         * @type {string || null}
         */
        this.Provider = null;

        /**
         * <p>Time-based unit price configuration.</p>
         * @type {Array.<AIGWModelPriceTimePeriodItem> || null}
         */
        this.TimePeriods = null;

        /**
         * <p>Default price used when time-based billing does not hit any time period.</p>
         * @type {AIGWModelPriceDefaultPrice || null}
         */
        this.DefaultPrice = null;

        /**
         * <p>Model billing scenarios include Chat, Embedding, Rerank, Video, ASR, TTS, and Image.</p>
         * @type {string || null}
         */
        this.SceneType = null;

        /**
         * <p>ID of the billing catalog bound to the model unit price.</p>
         * @type {string || null}
         */
        this.CatalogId = null;

        /**
         * <p>Billing catalog version bound to the model unit price.</p>
         * @type {number || null}
         */
        this.CatalogVersion = null;

        /**
         * <p>Configured billable items and unit prices. All billable items share the same PriceUnit.</p>
         * @type {Array.<AIGWLLMModelPriceBillingItem> || null}
         */
        this.PriceItems = null;

        /**
         * <p>Provider ID. The bound custom provider ID is returned first. If no custom provider ID is bound, the catalog ID is returned. This parameter is omitted if no catalog ID is found.</p>
         * @type {string || null}
         */
        this.ProviderId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.ModelPriceId = 'ModelPriceId' in params ? params.ModelPriceId : null;
        this.ProviderName = 'ProviderName' in params ? params.ProviderName : null;
        this.CustomProviderName = 'CustomProviderName' in params ? params.CustomProviderName : null;
        this.CustomProviderId = 'CustomProviderId' in params ? params.CustomProviderId : null;
        this.ModelName = 'ModelName' in params ? params.ModelName : null;
        this.Currency = 'Currency' in params ? params.Currency : null;
        this.InputPrice = 'InputPrice' in params ? params.InputPrice : null;
        this.OutputPrice = 'OutputPrice' in params ? params.OutputPrice : null;
        this.PriceUnit = 'PriceUnit' in params ? params.PriceUnit : null;
        this.PriceType = 'PriceType' in params ? params.PriceType : null;
        this.CachedInputPrice = 'CachedInputPrice' in params ? params.CachedInputPrice : null;
        this.CreateTime = 'CreateTime' in params ? params.CreateTime : null;
        this.UpdateTime = 'UpdateTime' in params ? params.UpdateTime : null;

        if (params.Tiers) {
            this.Tiers = new Array();
            for (let z in params.Tiers) {
                let obj = new AIGWLLMModelPriceTier();
                obj.deserialize(params.Tiers[z]);
                this.Tiers.push(obj);
            }
        }

        if (params.OfficialPriceStatus) {
            let obj = new AIGWOfficialModelPriceItem();
            obj.deserialize(params.OfficialPriceStatus)
            this.OfficialPriceStatus = obj;
        }

        if (params.ExtParams) {
            this.ExtParams = new Array();
            for (let z in params.ExtParams) {
                let obj = new KeyValue();
                obj.deserialize(params.ExtParams[z]);
                this.ExtParams.push(obj);
            }
        }
        this.Provider = 'Provider' in params ? params.Provider : null;

        if (params.TimePeriods) {
            this.TimePeriods = new Array();
            for (let z in params.TimePeriods) {
                let obj = new AIGWModelPriceTimePeriodItem();
                obj.deserialize(params.TimePeriods[z]);
                this.TimePeriods.push(obj);
            }
        }

        if (params.DefaultPrice) {
            let obj = new AIGWModelPriceDefaultPrice();
            obj.deserialize(params.DefaultPrice)
            this.DefaultPrice = obj;
        }
        this.SceneType = 'SceneType' in params ? params.SceneType : null;
        this.CatalogId = 'CatalogId' in params ? params.CatalogId : null;
        this.CatalogVersion = 'CatalogVersion' in params ? params.CatalogVersion : null;

        if (params.PriceItems) {
            this.PriceItems = new Array();
            for (let z in params.PriceItems) {
                let obj = new AIGWLLMModelPriceBillingItem();
                obj.deserialize(params.PriceItems[z]);
                this.PriceItems.push(obj);
            }
        }
        this.ProviderId = 'ProviderId' in params ? params.ProviderId : null;

    }
}

/**
 * DescribeCloudNativeAPIGatewayMCPToolACLList response structure.
 * @class
 */
class DescribeCloudNativeAPIGatewayMCPToolACLListResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>MCP service Tool ACL list result.</p>
         * @type {AIGWMCPToolACLListResult || null}
         */
        this.Result = null;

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

        if (params.Result) {
            let obj = new AIGWMCPToolACLListResult();
            obj.deserialize(params.Result)
            this.Result = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Custom audit response field mapping.
 * @class
 */
class CustomGuardrailFieldMapping extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Required. Dot-separated object path of the matched field, for example, decision or result.blocked. Array indexes, JSONPath, and wildcards are not supported.</p>
         * @type {string || null}
         */
        this.HitFieldPath = null;

        /**
         * <p>Required. The API type is string. You can enter a JSON string, number, or boolean scalar text. Non-empty plain text such as block is also accepted and normalized to a JSON string. Example: block or "block" matches a string, true matches a boolean, and 0 matches a number. null, objects, arrays, and blank text are not supported. Different types are not considered as normal misses.</p>
         * @type {string || null}
         */
        this.HitValue = null;

        /**
         * <p>Required when BlockMessageMode=response, for example, message or result.message. The read result must be a string of 1 to 512 characters. Otherwise, the fallback text is used.</p>
         * @type {string || null}
         */
        this.MessageFieldPath = null;

        /**
         * <p>Required when RewriteEnabled=true, for example, content.body. Only the output is read for moderation. If the field exists, replace takes priority regardless of whether the matched value is equal. The JSON replacement value must be complete business JSON. For SSE, it must be a complete event text ending with a blank line, replacing the current unsent event_batch, not the entire stream or a TCP chunk. Input is not replaced.</p>
         * @type {string || null}
         */
        this.RewriteFieldPath = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.HitFieldPath = 'HitFieldPath' in params ? params.HitFieldPath : null;
        this.HitValue = 'HitValue' in params ? params.HitValue : null;
        this.MessageFieldPath = 'MessageFieldPath' in params ? params.MessageFieldPath : null;
        this.RewriteFieldPath = 'RewriteFieldPath' in params ? params.RewriteFieldPath : null;

    }
}

/**
 * AI gateway token consumption statistics summary response result
 * @class
 */
class AIGWLLMTokenUsageStatisticsResult extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Total number of requests within the query time range.</p>
         * @type {number || null}
         */
        this.TotalRequestCount = null;

        /**
         * <p>Total number of input tokens within the query time range (including cached tokens).</p>
         * @type {number || null}
         */
        this.TotalInputTokens = null;

        /**
         * <p>Total number of output tokens within the query time range.</p>
         * @type {number || null}
         */
        this.TotalOutputTokens = null;

        /**
         * <p>Total number of cached input tokens within the query time range.</p>
         * @type {number || null}
         */
        this.TotalCachedReadInputTokens = null;

        /**
         * <p>Total cost within the query time range.</p>
         * @type {string || null}
         */
        this.TotalCost = null;

        /**
         * <p>Currency unit of the cost.</p>
         * @type {string || null}
         */
        this.Currency = null;

        /**
         * <p>Consumer with the highest cost within the query time range.</p>
         * @type {Array.<AIGWTopConsumersItem> || null}
         */
        this.TopConsumers = null;

        /**
         * <p>Cumulative raw total_tokens within the query time range.</p>
         * @type {number || null}
         */
        this.TotalTokens = null;

        /**
         * <p>Indicates whether the organization attribution is incomplete. Returned when the gateway version is 3.9.8 or later and the ConsumerGroup dimension or ConsumerGroupId/ConsumerGroupName filter is used. Omitted for other requests. true indicates that logs with unknown group attribution exist within the time and business filter range. The check is not affected by group filter conditions and is performed even when the result is empty. Group-scoped statistics include only attributable logs.</p>
         * @type {boolean || null}
         */
        this.OrgAttributionIncomplete = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.TotalRequestCount = 'TotalRequestCount' in params ? params.TotalRequestCount : null;
        this.TotalInputTokens = 'TotalInputTokens' in params ? params.TotalInputTokens : null;
        this.TotalOutputTokens = 'TotalOutputTokens' in params ? params.TotalOutputTokens : null;
        this.TotalCachedReadInputTokens = 'TotalCachedReadInputTokens' in params ? params.TotalCachedReadInputTokens : null;
        this.TotalCost = 'TotalCost' in params ? params.TotalCost : null;
        this.Currency = 'Currency' in params ? params.Currency : null;

        if (params.TopConsumers) {
            this.TopConsumers = new Array();
            for (let z in params.TopConsumers) {
                let obj = new AIGWTopConsumersItem();
                obj.deserialize(params.TopConsumers[z]);
                this.TopConsumers.push(obj);
            }
        }
        this.TotalTokens = 'TotalTokens' in params ? params.TotalTokens : null;
        this.OrgAttributionIncomplete = 'OrgAttributionIncomplete' in params ? params.OrgAttributionIncomplete : null;

    }
}

/**
 * Partial update configuration. Only explicitly provided fields are updated. Fields not passed are retained. Conditional required fields are validated against the merged complete policy, and you are not required to resend all configurations each time.
 * @class
 */
class CustomGuardrailServiceConfigPatch extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Partial update: If this field is omitted, the original value is retained. If explicitly specified, it must meet the enum and conditional required constraints. Source of the moderation service address. You must explicitly select service (existing service) or manual (manual URL). It cannot be omitted, empty, or null. If service is selected, ServiceId is required. If manual is selected, Endpoint is required. The two address types are mutually exclusive.</p>
         * @type {string || null}
         */
        this.AddressMode = null;

        /**
         * <p>Required when AddressMode=service. Enter the Kong Service ID corresponding to the moderation engine, not the ID of the model API, MCP Server, or Agent API being moderated. The moderation URL is constructed based on the protocol, host, port, and path of this service. The URL is requested directly, not through the gateway Route of this service, and does not automatically inherit its Route plugins or business authentication. Do not enter this parameter in manual mode.</p><p>If this field is omitted during modification, the original value is retained.</p>
         * @type {string || null}
         */
        this.ServiceId = null;

        /**
         * <p>Required when AddressMode=manual. The complete HTTP/HTTPS URL that the moderation engine accepts POST requests on, for example, https://audit.example.com/v2/audit. The path is subject to the actual engine and will not be automatically appended with /v2/audit. Do not enter this parameter in service mode. Enter the URL as plain text, not as a Markdown link.</p><p>If this field is omitted during modification, the original value is retained.</p>
         * @type {string || null}
         */
        this.Endpoint = null;

        /**
         * <p>Indicates whether to verify the HTTPS certificate of the moderation engine. Default value upon creation: true. This only affects moderation HTTP calls, not the TLS settings for client access to the gateway.</p><p>If this field is omitted during modification, the original value is retained.</p>
         * @type {boolean || null}
         */
        this.SSLVerify = null;

        /**
         * <p>Indicates whether to include the complete Query string of the original business request in the moderation request body. Default value upon creation: false. If enabled, credentials or personal information in the Query string may be sent to the moderation service. Ensure that the receiving party is trusted. This is not a switch for the Query string of the moderation service URL itself.</p><p>If this field is omitted during modification, the original value is retained.</p>
         * @type {boolean || null}
         */
        this.QueryPassthroughEnabled = null;

        /**
         * <p>Names of original HTTP headers that are allowed to be additionally written into the moderation request body. Up to 64 entries, each up to 128 bytes. Names are case-insensitive. Default value: []. Built-in reserved headers include content-type, accept, mcp-protocol-version, and a2a-version. Restricted headers such as Authorization, Cookie, API Key, MCP session identifiers, and internal Relay headers will not be allowed even if added to this list. Use AuthConfig for authentication of the moderation service itself.</p><p>If this field is omitted during modification, the original value is retained.</p>
         * @type {Array.<string> || null}
         */
        this.HeaderAllowList = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.AddressMode = 'AddressMode' in params ? params.AddressMode : null;
        this.ServiceId = 'ServiceId' in params ? params.ServiceId : null;
        this.Endpoint = 'Endpoint' in params ? params.Endpoint : null;
        this.SSLVerify = 'SSLVerify' in params ? params.SSLVerify : null;
        this.QueryPassthroughEnabled = 'QueryPassthroughEnabled' in params ? params.QueryPassthroughEnabled : null;
        this.HeaderAllowList = 'HeaderAllowList' in params ? params.HeaderAllowList : null;

    }
}

/**
 * DescribeAIGWMAG response structure.
 * @class
 */
class DescribeAIGWMAGResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>MAG details.</p>
         * @type {AIGWMAGDetail || null}
         */
        this.Result = null;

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

        if (params.Result) {
            let obj = new AIGWMAGDetail();
            obj.deserialize(params.Result)
            this.Result = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * AI gateway AUTO intelligent routing rule
 * @class
 */
class AIGWAutoRouteRule extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Target model service ID. It must belong to ListModelServiceId of this model API.</p>
         * @type {string || null}
         */
        this.ModelServiceId = null;

        /**
         * <p>Built-in intent code. Use either this parameter or IntentId.</p><p>Enumeration values:</p><ul><li>Coder: Code writing</li><li>Math: Mathematical calculation</li><li>Translation: Translation</li><li>Flash: Quick Q&A</li><li>Complex: Complex reasoning</li></ul>
         * @type {string || null}
         */
        this.IntentCode = null;

        /**
         * <p>Custom intent ID. Use either this parameter or IntentCode.</p>
         * @type {string || null}
         */
        this.IntentId = null;

        /**
         * <p>Display name of the intent. Returned only in query responses and ignored during saving.</p>
         * @type {string || null}
         */
        this.IntentName = null;

        /**
         * <p>Name of the target model service. Returned only in query responses and ignored during saving.</p>
         * @type {string || null}
         */
        this.ModelServiceName = null;

        /**
         * <p>Current specified model name of the target service. Returned only in query responses and ignored during saving.</p>
         * @type {string || null}
         */
        this.ModelName = null;

        /**
         * <p>Rule source. If not specified, Manual is saved. Valid values: Recommend (intelligent recommendation) and Manual (manually added).</p>
         * @type {string || null}
         */
        this.Source = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.ModelServiceId = 'ModelServiceId' in params ? params.ModelServiceId : null;
        this.IntentCode = 'IntentCode' in params ? params.IntentCode : null;
        this.IntentId = 'IntentId' in params ? params.IntentId : null;
        this.IntentName = 'IntentName' in params ? params.IntentName : null;
        this.ModelServiceName = 'ModelServiceName' in params ? params.ModelServiceName : null;
        this.ModelName = 'ModelName' in params ? params.ModelName : null;
        this.Source = 'Source' in params ? params.Source : null;

    }
}

/**
 * Time window configured for a single model.
 * @class
 */
class AIGWModelTimeWindow extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Model name.</p>
         * @type {string || null}
         */
        this.Model = null;

        /**
         * <p>Model provider identifier. Fill in as required by the corresponding API. It may be omitted in historical responses.</p>
         * @type {string || null}
         */
        this.Provider = null;

        /**
         * <p>Whether to enable the time window. false indicates that the time is not limited.</p>
         * @type {boolean || null}
         */
        this.Enabled = null;

        /**
         * <p>Time window rules within the same mount point. The time window is valid if any rule is met. A maximum of 3 rules is supported.</p>
         * @type {Array.<AIGWTimeWindowRule> || null}
         */
        this.Rules = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Model = 'Model' in params ? params.Model : null;
        this.Provider = 'Provider' in params ? params.Provider : null;
        this.Enabled = 'Enabled' in params ? params.Enabled : null;

        if (params.Rules) {
            this.Rules = new Array();
            for (let z in params.Rules) {
                let obj = new AIGWTimeWindowRule();
                obj.deserialize(params.Rules[z]);
                this.Rules.push(obj);
            }
        }

    }
}

/**
 * DeleteAIGWMAG response structure.
 * @class
 */
class DeleteAIGWMAGResponse extends  AbstractModel {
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
 * DescribeCloudNativeAPIGatewayLLMCache request structure.
 * @class
 */
class DescribeCloudNativeAPIGatewayLLMCacheRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Gateway instance ID.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>Resource type.</p><p>Enumeration values:</p><ul><li>ModelAPI: model API</li></ul>
         * @type {string || null}
         */
        this.ResourceType = null;

        /**
         * <p>Resource ID.</p>
         * @type {string || null}
         */
        this.ResourceId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.ResourceType = 'ResourceType' in params ? params.ResourceType : null;
        this.ResourceId = 'ResourceId' in params ? params.ResourceId : null;

    }
}

/**
 * CompareCloudNativeAPIGatewayMCPToolVersion request structure.
 * @class
 */
class CompareCloudNativeAPIGatewayMCPToolVersionRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Source version number for comparison.</p>
         * @type {string || null}
         */
        this.BaseVersion = null;

        /**
         * <p>Gateway instance id.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>MCPserverId</p>
         * @type {string || null}
         */
        this.ServerId = null;

        /**
         * <p>Target version number for comparison.</p>
         * @type {string || null}
         */
        this.TargetVersion = null;

        /**
         * <p>Tool id.</p>
         * @type {string || null}
         */
        this.ToolId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.BaseVersion = 'BaseVersion' in params ? params.BaseVersion : null;
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.ServerId = 'ServerId' in params ? params.ServerId : null;
        this.TargetVersion = 'TargetVersion' in params ? params.TargetVersion : null;
        this.ToolId = 'ToolId' in params ? params.ToolId : null;

    }
}

/**
 * ES configuration
 * @class
 */
class AIGWESConfig extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>ip address.</p>
         * @type {string || null}
         */
        this.Host = null;

        /**
         * <p>Port.</p>
         * @type {number || null}
         */
        this.Port = null;

        /**
         * <p>ES username.</p>
         * @type {string || null}
         */
        this.Username = null;

        /**
         * <p>ES password.</p>
         * @type {string || null}
         */
        this.Password = null;

        /**
         * <p>Id of the ES inference model.</p>
         * @type {string || null}
         */
        this.ModelId = null;

        /**
         * <p>ES configuration ID.</p>
         * @type {string || null}
         */
        this.ESConfigId = null;

        /**
         * <p>ES configuration name.</p>
         * @type {string || null}
         */
        this.ESConfigName = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Host = 'Host' in params ? params.Host : null;
        this.Port = 'Port' in params ? params.Port : null;
        this.Username = 'Username' in params ? params.Username : null;
        this.Password = 'Password' in params ? params.Password : null;
        this.ModelId = 'ModelId' in params ? params.ModelId : null;
        this.ESConfigId = 'ESConfigId' in params ? params.ESConfigId : null;
        this.ESConfigName = 'ESConfigName' in params ? params.ESConfigName : null;

    }
}

/**
 * AddCloudNativeAPIGatewayConsumerInGroup request structure.
 * @class
 */
class AddCloudNativeAPIGatewayConsumerInGroupRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * Gateway instance ID
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>Consumer group ID (starting with cg-).</p>
         * @type {string || null}
         */
        this.ConsumerGroupId = null;

        /**
         * <p>List of consumer IDs, with a length of 1 to 10.</p>
         * @type {Array.<string> || null}
         */
        this.ConsumerIds = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.ConsumerGroupId = 'ConsumerGroupId' in params ? params.ConsumerGroupId : null;
        this.ConsumerIds = 'ConsumerIds' in params ? params.ConsumerIds : null;

    }
}

/**
 * CreateCloudNativeAPIGatewayConsumer response structure.
 * @class
 */
class CreateCloudNativeAPIGatewayConsumerResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Creation result. It contains the success flag and the ID of the created resource.</p>
         * @type {CNAPIGwCreateCommonResult || null}
         */
        this.Result = null;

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

        if (params.Result) {
            let obj = new CNAPIGwCreateCommonResult();
            obj.deserialize(params.Result)
            this.Result = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Result of querying the custom guardrail policy list.
 * @class
 */
class DescribeAIGWCustomGuardrailPolicyListResult extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Total number of policies that meet the criteria.</p>
         * @type {number || null}
         */
        this.TotalCount = null;

        /**
         * <p>Policy list.</p>
         * @type {Array.<CustomGuardrailPolicy> || null}
         */
        this.DataList = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.TotalCount = 'TotalCount' in params ? params.TotalCount : null;

        if (params.DataList) {
            this.DataList = new Array();
            for (let z in params.DataList) {
                let obj = new CustomGuardrailPolicy();
                obj.deserialize(params.DataList[z]);
                this.DataList.push(obj);
            }
        }

    }
}

/**
 * ModelService model name routing policy.
 * @class
 */
class CloudNativeAPIGatewayLLMModelServiceRouteModelNameStrategy extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>ModelService ID.</p>
         * @type {string || null}
         */
        this.ModelServiceId = null;

        /**
         * <p>Matched ModelService.</p>
         * @type {string || null}
         */
        this.MatchModelName = null;

        /**
         * <p>Rewrite model.</p>
         * @type {string || null}
         */
        this.RewriteModelName = null;

        /**
         * <p>Standard model name corresponding to ModelServiceId in the current model name matching routing entry. An empty value indicates that it is not configured. It can be configured only for TIONE model services. A non-empty value can contain up to 256 bytes and supports Chinese characters, English letters, digits, underscores, and hyphens. It must start with a Chinese character, English letter, or digit. Different model APIs within the same gateway cannot use the same standard model name. If the same model service is configured in multiple places within the same model API, the standard model name must be consistent.</p>
         * @type {string || null}
         */
        this.StandardModelName = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.ModelServiceId = 'ModelServiceId' in params ? params.ModelServiceId : null;
        this.MatchModelName = 'MatchModelName' in params ? params.MatchModelName : null;
        this.RewriteModelName = 'RewriteModelName' in params ? params.RewriteModelName : null;
        this.StandardModelName = 'StandardModelName' in params ? params.StandardModelName : null;

    }
}

/**
 * DeleteCloudNativeAPIGatewayLLMModelAPI response structure.
 * @class
 */
class DeleteCloudNativeAPIGatewayLLMModelAPIResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Whether it is successful.</p>
         * @type {boolean || null}
         */
        this.Result = null;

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
        this.Result = 'Result' in params ? params.Result : null;
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * UnbindCloudNativeAPIGatewaySecretKey response structure.
 * @class
 */
class UnbindCloudNativeAPIGatewaySecretKeyResponse extends  AbstractModel {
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
 * Token usage statistics result.
 * @class
 */
class AIGWLLMTokenUsageListResult extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>List of Token usage details return results.</p>
         * @type {Array.<AIGWLLMTokenUsageItem> || null}
         */
        this.DataList = null;

        /**
         * <p>Total number of results.</p>
         * @type {number || null}
         */
        this.TotalCount = null;

        /**
         * <p>Indicates whether the organization attribution is incomplete. Returned when the gateway version is 3.9.8 or later and the ConsumerGroup dimension or ConsumerGroupId/ConsumerGroupName filter is used. Omitted for other requests. true indicates that logs with unknown group attribution exist within the time and business filter range. The check is not affected by group filter conditions and is performed even when the result is empty. Group-scoped statistics include only attributable logs.</p>
         * @type {boolean || null}
         */
        this.OrgAttributionIncomplete = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }

        if (params.DataList) {
            this.DataList = new Array();
            for (let z in params.DataList) {
                let obj = new AIGWLLMTokenUsageItem();
                obj.deserialize(params.DataList[z]);
                this.DataList.push(obj);
            }
        }
        this.TotalCount = 'TotalCount' in params ? params.TotalCount : null;
        this.OrgAttributionIncomplete = 'OrgAttributionIncomplete' in params ? params.OrgAttributionIncomplete : null;

    }
}

/**
 * Preview content of MCP tools imported through an OpenAPI file.
 * @class
 */
class CNAPIGwMCPToolPreview extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>ContentType of MCP Tool input parameters.</p><p>Enumeration values:</p><ul><li>application/json: json format</li><li>application/x-www-form-urlencoded: form format</li></ul>
         * @type {string || null}
         */
        this.ContentType = null;

        /**
         * <p>Description of the MCP Tool.</p>
         * @type {string || null}
         */
        this.Description = null;

        /**
         * <p>Parameters of the MCP Tool.</p>
         * @type {Array.<CNAPIGwMCPToolParam> || null}
         */
        this.InputParams = null;

        /**
         * <p>Request method of the MCP Tool.</p>
         * @type {string || null}
         */
        this.Method = null;

        /**
         * <p>MCP Tool name.</p>
         * @type {string || null}
         */
        this.Name = null;

        /**
         * <p>Request path of the MCP Tool.</p>
         * @type {string || null}
         */
        this.Path = null;

        /**
         * <p>Status of the MCP Tool.</p><p>Enumeration values:</p><ul><li>Valid: importable</li><li>Invalid: not importable</li></ul>
         * @type {string || null}
         */
        this.Status = null;

        /**
         * <p>Reason why the import is not possible.</p>
         * @type {string || null}
         */
        this.StatusMessage = null;

        /**
         * <p>Full url path of the tools of the virtual MCP Server.</p>
         * @type {string || null}
         */
        this.UpstreamUrl = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.ContentType = 'ContentType' in params ? params.ContentType : null;
        this.Description = 'Description' in params ? params.Description : null;

        if (params.InputParams) {
            this.InputParams = new Array();
            for (let z in params.InputParams) {
                let obj = new CNAPIGwMCPToolParam();
                obj.deserialize(params.InputParams[z]);
                this.InputParams.push(obj);
            }
        }
        this.Method = 'Method' in params ? params.Method : null;
        this.Name = 'Name' in params ? params.Name : null;
        this.Path = 'Path' in params ? params.Path : null;
        this.Status = 'Status' in params ? params.Status : null;
        this.StatusMessage = 'StatusMessage' in params ? params.StatusMessage : null;
        this.UpstreamUrl = 'UpstreamUrl' in params ? params.UpstreamUrl : null;

    }
}

/**
 * Response result of querying the AI gateway model unit price list.
 * @class
 */
class AIGWLLMModelPriceListResult extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>List of model unit price configurations.</p>
         * @type {Array.<AIGWLLMModelPrice> || null}
         */
        this.DataList = null;

        /**
         * <p>List of suppliers before pagination under the current filter conditions, in ascending order by supplier type.</p>
         * @type {Array.<AIGWLLMModelPriceProvider> || null}
         */
        this.ProviderList = null;

        /**
         * <p>Total number of records.</p>
         * @type {number || null}
         */
        this.TotalCount = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }

        if (params.DataList) {
            this.DataList = new Array();
            for (let z in params.DataList) {
                let obj = new AIGWLLMModelPrice();
                obj.deserialize(params.DataList[z]);
                this.DataList.push(obj);
            }
        }

        if (params.ProviderList) {
            this.ProviderList = new Array();
            for (let z in params.ProviderList) {
                let obj = new AIGWLLMModelPriceProvider();
                obj.deserialize(params.ProviderList[z]);
                this.ProviderList.push(obj);
            }
        }
        this.TotalCount = 'TotalCount' in params ? params.TotalCount : null;

    }
}

/**
 * ModifyCloudNativeAPIGatewayConsumerGroup response structure.
 * @class
 */
class ModifyCloudNativeAPIGatewayConsumerGroupResponse extends  AbstractModel {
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
 * DescribeCloudNativeAPIGatewayLLMModelService response structure.
 * @class
 */
class DescribeCloudNativeAPIGatewayLLMModelServiceResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Model service.</p>
         * @type {CloudNativeAPIGatewayLLMModelService || null}
         */
        this.Result = null;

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

        if (params.Result) {
            let obj = new CloudNativeAPIGatewayLLMModelService();
            obj.deserialize(params.Result)
            this.Result = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * DescribeCloudNativeAPIGatewayAIQuota request structure.
 * @class
 */
class DescribeCloudNativeAPIGatewayAIQuotaRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Gateway instance ID.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>Quota id.</p>
         * @type {string || null}
         */
        this.Id = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.Id = 'Id' in params ? params.Id : null;

    }
}

/**
 * DescribeCloudNativeAPIGatewaySecretKey request structure.
 * @class
 */
class DescribeCloudNativeAPIGatewaySecretKeyRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Instance ID.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>Secret key id.</p>
         * @type {string || null}
         */
        this.SecretKeyId = null;

        /**
         * <p>Optional Boolean. Default value: false. Only when true is passed and the returned record has ResourceType=Consumer, CredentialGenerateType, CreationSource, and BatchId are additionally returned. If omitted or false, these three fields are not returned, and the original fields and response structure remain unchanged. This parameter only controls the displayed fields and does not control whether Filters take effect.</p>
         * @type {boolean || null}
         */
        this.IncludeCreationInfo = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.SecretKeyId = 'SecretKeyId' in params ? params.SecretKeyId : null;
        this.IncludeCreationInfo = 'IncludeCreationInfo' in params ? params.IncludeCreationInfo : null;

    }
}

/**
 * AI gateway HTTP-to-MCP request-stage parameter rewriting configuration
 * @class
 */
class AIGWMCPServerRequestRewriteConfig extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Header rewriting rule.</p>
         * @type {Array.<AIGWMCPServerParamRewriteRule> || null}
         */
        this.Headers = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }

        if (params.Headers) {
            this.Headers = new Array();
            for (let z in params.Headers) {
                let obj = new AIGWMCPServerParamRewriteRule();
                obj.deserialize(params.Headers[z]);
                this.Headers.push(obj);
            }
        }

    }
}

/**
 * ModifyCloudNativeAPIGatewayMCPToolStatus response structure.
 * @class
 */
class ModifyCloudNativeAPIGatewayMCPToolStatusResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Creation result.</p>
         * @type {boolean || null}
         */
        this.Result = null;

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
        this.Result = 'Result' in params ? params.Result : null;
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Partial update configuration. Only explicitly provided fields are updated. Fields not passed are retained. Conditional required fields are validated against the merged complete policy, and you are not required to resend all configurations each time.
 * @class
 */
class CustomGuardrailBehaviorConfigPatch extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Detection direction. Valid values: input, output, and both.</p>
         * @type {string || null}
         */
        this.Direction = null;

        /**
         * <p>Partial update: if this field is omitted, the original value is retained. If explicitly specified, it must meet the enum and conditional required constraints. Required. observe only observes records, while block performs blocking on hits or output replacement that meets the conditions. Default values are no longer automatically filled. Review exceptions are handled by FailureMode.</p>
         * @type {string || null}
         */
        this.HandleAction = null;

        /**
         * <p>Partial update: If this field is omitted, the original value is retained. If explicitly specified, it must meet the enum and conditional required constraints. Required integer, 50–5000 milliseconds. 0 is invalid and no longer represents the default value. The console initially displays 500, but API callers must still pass this parameter. This is the timeout for each review HTTP call, not the duration of the entire model generation or SSE connection.</p>
         * @type {number || null}
         */
        this.TimeoutMs = null;

        /**
         * <p>When errors occur in the review service or review relay, they are handled according to this policy. open allows the request, while closed blocks it.</p>
         * @type {string || null}
         */
        this.FailureMode = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Direction = 'Direction' in params ? params.Direction : null;
        this.HandleAction = 'HandleAction' in params ? params.HandleAction : null;
        this.TimeoutMs = 'TimeoutMs' in params ? params.TimeoutMs : null;
        this.FailureMode = 'FailureMode' in params ? params.FailureMode : null;

    }
}

/**
 * ModifyCloudNativeAPIGatewayMCPRouteStatus request structure.
 * @class
 */
class ModifyCloudNativeAPIGatewayMCPRouteStatusRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Gateway ID.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>Route ID.</p>
         * @type {string || null}
         */
        this.RouteId = null;

        /**
         * <p>MCP Server ID</p>
         * @type {string || null}
         */
        this.ServerId = null;

        /**
         * <p>Enablement/disablement status.</p><p>Enumeration values:</p><ul><li>Enabled: Enable</li><li>Disabled: Disable</li></ul>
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
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.RouteId = 'RouteId' in params ? params.RouteId : null;
        this.ServerId = 'ServerId' in params ? params.ServerId : null;
        this.Status = 'Status' in params ? params.Status : null;

    }
}

/**
 * Quota limit information of the cloud-native gateway model LLM.
 * @class
 */
class AIGWLLMQuotaLimit extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Maximum number of requests per minute for this ModelService. 0 indicates no limit are imposed on this dimension.</p>
         * @type {number || null}
         */
        this.RPMLimit = null;

        /**
         * <p>Maximum number of tokens per minute for this ModelService. The value 0 indicates no limit is imposed from this dimension.</p>
         * @type {number || null}
         */
        this.TPMLimit = null;

        /**
         * <p>Concurrency rate limiting.</p>
         * @type {number || null}
         */
        this.ConcurrentCountLimit = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.RPMLimit = 'RPMLimit' in params ? params.RPMLimit : null;
        this.TPMLimit = 'TPMLimit' in params ? params.TPMLimit : null;
        this.ConcurrentCountLimit = 'ConcurrentCountLimit' in params ? params.ConcurrentCountLimit : null;

    }
}

/**
 * AI gateway custom desensitization rule
 * @class
 */
class AIGWCustomDesensitizeRule extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Rule name, which must be unique within the same configuration. The maximum length is 64 characters.</p>
         * @type {string || null}
         */
        this.Name = null;

        /**
         * <p>RE2-compatible regular expression.</p>
         * @type {string || null}
         */
        this.Pattern = null;

        /**
         * <p>Masking format in log scenarios and placeholder in forwarding scenarios. The maximum length is 64 characters.</p>
         * @type {string || null}
         */
        this.MaskFormat = null;

        /**
         * <p>Whether to enable a single custom rule.</p>
         * @type {boolean || null}
         */
        this.Enabled = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Name = 'Name' in params ? params.Name : null;
        this.Pattern = 'Pattern' in params ? params.Pattern : null;
        this.MaskFormat = 'MaskFormat' in params ? params.MaskFormat : null;
        this.Enabled = 'Enabled' in params ? params.Enabled : null;

    }
}

/**
 * Result of creating a custom guardrail policy.
 * @class
 */
class CreateAIGWCustomGuardrailPolicyResult extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Whether this configuration synchronization is fully successful. Even if the TencentCloud API does not return Response.Error, you still need to check this value, SyncStatus, and FailedResources.</p>
         * @type {boolean || null}
         */
        this.Success = null;

        /**
         * <p>ID of the created policy.</p>
         * @type {string || null}
         */
        this.PolicyId = null;

        /**
         * <p>Business resource references successfully synchronized this time. The Modify response does not return a strict incremental difference set.</p>
         * @type {Array.<CustomGuardrailResourceRef> || null}
         */
        this.AddedResources = null;

        /**
         * <p>Failed resources and reasons. If this field is not empty, configuration synchronization still needs to be processed. Do not determine that all operations are successful based on HTTP 200.</p>
         * @type {Array.<CustomGuardrailSyncFailure> || null}
         */
        this.FailedResources = null;

        /**
         * <p>Synchronization status. pending: pending synchronization. synced: this configuration synchronization is completed. partial: some resources failed. failed: failed. This field needs to be used together with FailedResources/SyncError. synced does not mean that end-to-end service verification is completed for all data plane instances.</p>
         * @type {string || null}
         */
        this.SyncStatus = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Success = 'Success' in params ? params.Success : null;
        this.PolicyId = 'PolicyId' in params ? params.PolicyId : null;

        if (params.AddedResources) {
            this.AddedResources = new Array();
            for (let z in params.AddedResources) {
                let obj = new CustomGuardrailResourceRef();
                obj.deserialize(params.AddedResources[z]);
                this.AddedResources.push(obj);
            }
        }

        if (params.FailedResources) {
            this.FailedResources = new Array();
            for (let z in params.FailedResources) {
                let obj = new CustomGuardrailSyncFailure();
                obj.deserialize(params.FailedResources[z]);
                this.FailedResources.push(obj);
            }
        }
        this.SyncStatus = 'SyncStatus' in params ? params.SyncStatus : null;

    }
}

/**
 * AI gateway AUTO intelligent routing configuration
 * @class
 */
class AIGWAutoRouteConfig extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Default ModelService ID that belongs to this instance. Requests are forwarded to this service when no intent is matched, the confidence is below the threshold, or recognition fails.</p>
         * @type {string || null}
         */
        this.DefaultModelServiceId = null;

        /**
         * <p>ModelService ID used for intent recognition at runtime. It must belong to the current gateway.</p>
         * @type {string || null}
         */
        this.IntentModelServiceId = null;

        /**
         * <p>At least 2 rules are required. Intents cannot be duplicated, and targets must cover at least 2 different model services. The maximum number of rules is validated against the AutoRouteRuleCount quota of the gateway instance.</p>
         * @type {Array.<AIGWAutoRouteRule> || null}
         */
        this.Rules = null;

        /**
         * <p>Required for creation and modification. Valid range: 0–1.</p>
         * @type {number || null}
         */
        this.ConfidenceThreshold = null;

        /**
         * <p>Name of the default model service. Returned only in query responses and ignored during saving.</p>
         * @type {string || null}
         */
        this.DefaultModelServiceName = null;

        /**
         * <p>Name of the intent recognition model service. Returned only in query responses and ignored during saving.</p>
         * @type {string || null}
         */
        this.IntentModelServiceName = null;

        /**
         * <p>Whether to enable intelligent compression. Defaults to false. When enabled, the platform compresses tool result content based on built-in configurations and automatically selects a compressor based on the content type. CCR can retrieve the original text. The instance must be eligible for context compression. Otherwise, OperationDenied.OperationDenied is returned. When modifying the model API, full replacement is used. If this field is not passed, it is equivalent to disabling. When the routing policy is changed to a non-AUTO policy, this feature is automatically disabled. Query returns the current switch. For the effective progress, see CompressionStatus.</p>
         * @type {boolean || null}
         */
        this.CompressionEnabled = null;

        /**
         * <p>Intelligent compression status. Read-only. Returned only in query responses and ignored during submission. Valid values: Disabled: Not enabled. Enabling: Being enabled (resource preparation and configuration delivery are in progress). Enabled: Effective. Disabling: Being disabled. Failed: Failed (see CompressionError for the reason).</p>
         * @type {string || null}
         */
        this.CompressionStatus = null;

        /**
         * <p>Reason for intelligent compression failure. Read-only. Returned only in query responses and ignored during submission. When CompressionStatus is Failed, this field contains the desensitized failure reason, up to 256 characters. Otherwise, it is an empty string.</p>
         * @type {string || null}
         */
        this.CompressionError = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.DefaultModelServiceId = 'DefaultModelServiceId' in params ? params.DefaultModelServiceId : null;
        this.IntentModelServiceId = 'IntentModelServiceId' in params ? params.IntentModelServiceId : null;

        if (params.Rules) {
            this.Rules = new Array();
            for (let z in params.Rules) {
                let obj = new AIGWAutoRouteRule();
                obj.deserialize(params.Rules[z]);
                this.Rules.push(obj);
            }
        }
        this.ConfidenceThreshold = 'ConfidenceThreshold' in params ? params.ConfidenceThreshold : null;
        this.DefaultModelServiceName = 'DefaultModelServiceName' in params ? params.DefaultModelServiceName : null;
        this.IntentModelServiceName = 'IntentModelServiceName' in params ? params.IntentModelServiceName : null;
        this.CompressionEnabled = 'CompressionEnabled' in params ? params.CompressionEnabled : null;
        this.CompressionStatus = 'CompressionStatus' in params ? params.CompressionStatus : null;
        this.CompressionError = 'CompressionError' in params ? params.CompressionError : null;

    }
}

/**
 * CreateCloudNativeAPIGatewayAIServiceSource request structure.
 * @class
 */
class CreateCloudNativeAPIGatewayAIServiceSourceRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Instance ID.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>Source type.</p><p>Enumeration values:</p><ul><li>MCPRegistry: mcp registry</li><li>Database: Database</li></ul>
         * @type {string || null}
         */
        this.SourceType = null;

        /**
         * <p>Service source name.</p>
         * @type {string || null}
         */
        this.SourceName = null;

        /**
         * <p>Source product: - TSFNacos: TSF Nacos</p>
         * @type {string || null}
         */
        this.SourceProduct = null;

        /**
         * <p>Source details.</p>
         * @type {CNAPIGwAIServiceSourceInfo || null}
         */
        this.SourceInfo = null;

        /**
         * <p>Description.</p>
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
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.SourceType = 'SourceType' in params ? params.SourceType : null;
        this.SourceName = 'SourceName' in params ? params.SourceName : null;
        this.SourceProduct = 'SourceProduct' in params ? params.SourceProduct : null;

        if (params.SourceInfo) {
            let obj = new CNAPIGwAIServiceSourceInfo();
            obj.deserialize(params.SourceInfo)
            this.SourceInfo = obj;
        }
        this.Description = 'Description' in params ? params.Description : null;

    }
}

/**
 * Result of deleting a custom guardrail policy.
 * @class
 */
class DeleteAIGWCustomGuardrailPolicyResult extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Whether plugin projection cleanup is completed and the policy is deleted. If false, the policy is retained for retry, and FailedResources should be checked.</p>
         * @type {boolean || null}
         */
        this.Success = null;

        /**
         * <p>Business resources that failed projection cleanup.</p>
         * @type {Array.<CustomGuardrailSyncFailure> || null}
         */
        this.FailedResources = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Success = 'Success' in params ? params.Success : null;

        if (params.FailedResources) {
            this.FailedResources = new Array();
            for (let z in params.FailedResources) {
                let obj = new CustomGuardrailSyncFailure();
                obj.deserialize(params.FailedResources[z]);
                this.FailedResources.push(obj);
            }
        }

    }
}

/**
 * DeleteCloudNativeAPIGatewayLLMModelPrice response structure.
 * @class
 */
class DeleteCloudNativeAPIGatewayLLMModelPriceResponse extends  AbstractModel {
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
 * UnbindCloudNativeAPIGatewaySecretKey request structure.
 * @class
 */
class UnbindCloudNativeAPIGatewaySecretKeyRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * Gateway instance ID
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * Resource type.
         * @type {string || null}
         */
        this.ResourceType = null;

        /**
         * Resource ID. Currently, at most one is supported.
         * @type {Array.<string> || null}
         */
        this.ResourceIds = null;

        /**
         * Key id
         * @type {string || null}
         */
        this.SecretKeyId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.ResourceType = 'ResourceType' in params ? params.ResourceType : null;
        this.ResourceIds = 'ResourceIds' in params ? params.ResourceIds : null;
        this.SecretKeyId = 'SecretKeyId' in params ? params.SecretKeyId : null;

    }
}

/**
 * Single time window rule.
 * @class
 */
class AIGWTimeWindowRule extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Time window rule name.</p>
         * @type {string || null}
         */
        this.Name = null;

        /**
         * <p>Time window rule priority. If not specified, the default value 100 is used.</p>
         * @type {number || null}
         */
        this.Priority = null;

        /**
         * <p>List of days when the rule takes effect. 1 indicates Monday and 7 indicates Sunday.</p>
         * @type {Array.<number> || null}
         */
        this.Weekdays = null;

        /**
         * <p>Rule start time, in the format of HH:mm.</p>
         * @type {string || null}
         */
        this.StartTime = null;

        /**
         * <p>Rule end time, in the format of HH:mm.</p>
         * @type {string || null}
         */
        this.EndTime = null;

        /**
         * <p>Read-only. Indicates whether the current time in the gateway time zone matches the rule. This field is ignored when passed in a request.</p>
         * @type {boolean || null}
         */
        this.CurrentHit = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Name = 'Name' in params ? params.Name : null;
        this.Priority = 'Priority' in params ? params.Priority : null;
        this.Weekdays = 'Weekdays' in params ? params.Weekdays : null;
        this.StartTime = 'StartTime' in params ? params.StartTime : null;
        this.EndTime = 'EndTime' in params ? params.EndTime : null;
        this.CurrentHit = 'CurrentHit' in params ? params.CurrentHit : null;

    }
}

/**
 * DescribeCloudNativeAPIGatewayMCPToolList response structure.
 * @class
 */
class DescribeCloudNativeAPIGatewayMCPToolListResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>tool list.</p>
         * @type {CNAPIGwMCPToolList || null}
         */
        this.Result = null;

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

        if (params.Result) {
            let obj = new CNAPIGwMCPToolList();
            obj.deserialize(params.Result)
            this.Result = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Model access group details.
 * @class
 */
class AIGWMAGDetail extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>MAG basic information.</p>
         * @type {AIGWMAGInfo || null}
         */
        this.MagInfo = null;

        /**
         * <p>List of consumer group IDs that reference this MAG.</p>
         * @type {Array.<string> || null}
         */
        this.ReferencedByConsumerGroups = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }

        if (params.MagInfo) {
            let obj = new AIGWMAGInfo();
            obj.deserialize(params.MagInfo)
            this.MagInfo = obj;
        }
        this.ReferencedByConsumerGroups = 'ReferencedByConsumerGroups' in params ? params.ReferencedByConsumerGroups : null;

    }
}

/**
 * DescribeCloudNativeAPIGatewayConsumer request structure.
 * @class
 */
class DescribeCloudNativeAPIGatewayConsumerRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Gateway instance id.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>Consumer ID.</p>
         * @type {string || null}
         */
        this.ConsumerId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.ConsumerId = 'ConsumerId' in params ? params.ConsumerId : null;

    }
}

/**
 * Consumer with the highest Token usage.
 * @class
 */
class AIGWTopConsumersItem extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Consumer Id.</p>
         * @type {string || null}
         */
        this.ConsumerId = null;

        /**
         * <p>Consumer name.</p>
         * @type {string || null}
         */
        this.ConsumerName = null;

        /**
         * <p>Number of tokens consumed by this consumer.</p>
         * @type {number || null}
         */
        this.TotalTokens = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.ConsumerId = 'ConsumerId' in params ? params.ConsumerId : null;
        this.ConsumerName = 'ConsumerName' in params ? params.ConsumerName : null;
        this.TotalTokens = 'TotalTokens' in params ? params.TotalTokens : null;

    }
}

/**
 * DescribeCloudNativeAPIGatewayMCPServer request structure.
 * @class
 */
class DescribeCloudNativeAPIGatewayMCPServerRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Cloud Native Gateway instance ID.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>MCP service ID.</p>
         * @type {string || null}
         */
        this.ServerId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.ServerId = 'ServerId' in params ? params.ServerId : null;

    }
}

/**
 * Result of querying the resources that can be bound to the custom guardrail.
 * @class
 */
class DescribeAIGWCustomGuardrailBindableResourcesResult extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Total number of resources that meet the criteria.</p>
         * @type {number || null}
         */
        this.TotalCount = null;

        /**
         * <p>List of bindable resources.</p>
         * @type {Array.<CustomGuardrailBindableResource> || null}
         */
        this.DataList = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.TotalCount = 'TotalCount' in params ? params.TotalCount : null;

        if (params.DataList) {
            this.DataList = new Array();
            for (let z in params.DataList) {
                let obj = new CustomGuardrailBindableResource();
                obj.deserialize(params.DataList[z]);
                this.DataList.push(obj);
            }
        }

    }
}

/**
 * DescribeCloudNativeAPIGatewayAIQuotaList response structure.
 * @class
 */
class DescribeCloudNativeAPIGatewayAIQuotaListResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Quota list.</p>
         * @type {AIGWQuotaList || null}
         */
        this.Result = null;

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

        if (params.Result) {
            let obj = new AIGWQuotaList();
            obj.deserialize(params.Result)
            this.Result = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * DescribeCloudNativeAPIGatewaySecretKeyValue response structure.
 * @class
 */
class DescribeCloudNativeAPIGatewaySecretKeyValueResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * Key value
         * @type {string || null}
         */
        this.Result = null;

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
        this.Result = 'Result' in params ? params.Result : null;
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Custom guardrail moderation response judgment configuration.
 * @class
 */
class CustomGuardrailDecisionConfig extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Saved judgment mode. New configurations support only field_mapping. Existing policies may return standard_v2. Migration is not required for querying, deleting, or disabling. Migration is required before modifying the judgment configuration or re-enabling.</p>
         * @type {string || null}
         */
        this.ContractMode = null;

        /**
         * <p>You must explicitly specify default or response. Default uses BlockMessage. response uses FieldMapping.MessageFieldPath to read the message. If the value is missing or invalid, the default text is used. When set to default, BlockMessage is required. When set to response, MessageFieldPath is required.</p>
         * @type {string || null}
         */
        this.BlockMessageMode = null;

        /**
         * <p>Default/fallback block message for this policy, up to 512 characters. If not configured or empty, the system default message selected based on the request language is used. It is not the replaced business response Body.</p>
         * @type {string || null}
         */
        this.BlockMessage = null;

        /**
         * <p>Whether to allow output content replacement. Defaults to false when omitted. When enabled and RewriteFieldPath is configured, if the field exists in the output moderation response, replace takes priority. It does not require HitFieldPath/HitValue to match, nor does it require the engine decision=replace. Only when the replacement field does not exist is the hit rule processed. Input is never replaced. observe only records and does not block or replace. An invalid replacement body is a moderation exception. For streaming, only the current unsent batch is replaced. Content that has already been sent cannot be withdrawn.</p>
         * @type {boolean || null}
         */
        this.RewriteEnabled = null;

        /**
         * <p>Response field mapping required for custom mode. HitFieldPath and HitValue are required. When output replacement is enabled and the replacement field exists, replace takes priority. Otherwise, the hit field must exist and be a valid scalar of the same type. If the values are equal, block is applied. If they are not equal, allow is applied. A missing or invalid hit field is an invalid moderation response and cannot be treated as a safe pass.</p>
         * @type {CustomGuardrailFieldMapping || null}
         */
        this.FieldMapping = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.ContractMode = 'ContractMode' in params ? params.ContractMode : null;
        this.BlockMessageMode = 'BlockMessageMode' in params ? params.BlockMessageMode : null;
        this.BlockMessage = 'BlockMessage' in params ? params.BlockMessage : null;
        this.RewriteEnabled = 'RewriteEnabled' in params ? params.RewriteEnabled : null;

        if (params.FieldMapping) {
            let obj = new CustomGuardrailFieldMapping();
            obj.deserialize(params.FieldMapping)
            this.FieldMapping = obj;
        }

    }
}

/**
 * CreateCloudNativeAPIGatewayLLMModelAPI response structure.
 * @class
 */
class CreateCloudNativeAPIGatewayLLMModelAPIResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Whether it is successful.</p>
         * @type {boolean || null}
         */
        this.Result = null;

        /**
         * <p>ModelAPI ID, which is a globally unique identifier.</p>
         * @type {string || null}
         */
        this.ModelAPIId = null;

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
        this.Result = 'Result' in params ? params.Result : null;
        this.ModelAPIId = 'ModelAPIId' in params ? params.ModelAPIId : null;
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * MCP Server details.
 * @class
 */
class AIGWMCPServer extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>MCP Server ID</p>
         * @type {string || null}
         */
        this.ServerId = null;

        /**
         * <p>MCP Server name.</p>
         * @type {string || null}
         */
        this.Name = null;

        /**
         * <p>MCP Server type. Valid values: MCP/Rest2MCP.</p>
         * @type {string || null}
         */
        this.ServerType = null;

        /**
         * <p>Protocol type. Valid values: StreamableHttp.</p>
         * @type {string || null}
         */
        this.Transport = null;

        /**
         * <p>Backend type.</p><p>Enumeration values:</p><ul><li>MCPRegistry: MCP registry</li><li>Registry: Common registry</li><li>HostIP: Domain name or ip</li><li>VirtualMCPServer: Virtual MCP server</li><li>DNS: Private domain name</li><li>Kubernetes: Kubernetes service</li></ul>
         * @type {string || null}
         */
        this.UpstreamType = null;

        /**
         * <p>Display name.</p>
         * @type {string || null}
         */
        this.DisplayName = null;

        /**
         * <p>Endpoint provided by MCP to clients.</p>
         * @type {string || null}
         */
        this.MCPEndpoint = null;

        /**
         * <p>Registry source information.</p>
         * @type {AIGWMCPUpstreamInfoDetail || null}
         */
        this.UpstreamInfo = null;

        /**
         * <p>Session configuration.</p>
         * @type {AIGWMCPSessionConfig || null}
         */
        this.SessionConfig = null;

        /**
         * <p>Timeout period, in milliseconds.</p>
         * @type {number || null}
         */
        this.Timeout = null;

        /**
         * <p>Number of retries after failure.</p>
         * @type {number || null}
         */
        this.RetryCount = null;

        /**
         * <p>Creation time.</p>
         * @type {string || null}
         */
        this.CreateTime = null;

        /**
         * <p>Update time.</p>
         * @type {string || null}
         */
        this.UpdateTime = null;

        /**
         * <p>Description.</p>
         * @type {string || null}
         */
        this.Description = null;

        /**
         * <p>Running status.</p><p>Enumeration values:</p><ul><li>Online: Online</li><li>Offline: Offline</li><li>Error: Error</li></ul>
         * @type {string || null}
         */
        this.Status = null;

        /**
         * <p>Whether to enable health check.</p>
         * @type {boolean || null}
         */
        this.EnableHealthCheck = null;

        /**
         * <p>Health check configuration.</p>
         * @type {AIGWHealthCheckSetting || null}
         */
        this.HealthCheck = null;

        /**
         * <p>Limit on the number of tools in a Tool group.</p>
         * @type {number || null}
         */
        this.ToolCountLimit = null;

        /**
         * <p>Policy for handling tool naming conflicts within a Tool group.</p><p>Enumeration values:</p><ul><li>AutoPrefix: Auto prefix</li><li>Reject: Reject</li></ul>
         * @type {string || null}
         */
        this.ConflictStrategy = null;

        /**
         * <p>MCP market publishing status.</p><p>Enumeration values:</p><ul><li>None: Unpublished</li><li>Published: Published</li></ul>
         * @type {string || null}
         */
        this.MarketStatus = null;

        /**
         * <p>Whether to enable the feature of retaining the original Host.</p>
         * @type {boolean || null}
         */
        this.PreserveHost = null;

        /**
         * <p>Log collection configuration.</p>
         * @type {AIGWLogConfig || null}
         */
        this.LogConfig = null;

        /**
         * <p>Service-level parameter rewriting rule.</p>
         * @type {AIGWMCPServerParamRewriteConfig || null}
         */
        this.ParamRewriteConfig = null;

        /**
         * <p>Gateway signature verification configuration.</p>
         * @type {AIGWGatewayVerifyConfig || null}
         */
        this.GatewayVerifyConfig = null;

        /**
         * <p>Response format of the Rest2MCP service.</p><p>Enumeration values:</p><ul><li>application/json: json format</li><li>text/event-stream: Streaming transmission</li></ul>
         * @type {string || null}
         */
        this.ResponseContentType = null;

        /**
         * <p>Database mapping configuration.</p>
         * @type {AIGWDBMappingConfig || null}
         */
        this.MappingConfig = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.ServerId = 'ServerId' in params ? params.ServerId : null;
        this.Name = 'Name' in params ? params.Name : null;
        this.ServerType = 'ServerType' in params ? params.ServerType : null;
        this.Transport = 'Transport' in params ? params.Transport : null;
        this.UpstreamType = 'UpstreamType' in params ? params.UpstreamType : null;
        this.DisplayName = 'DisplayName' in params ? params.DisplayName : null;
        this.MCPEndpoint = 'MCPEndpoint' in params ? params.MCPEndpoint : null;

        if (params.UpstreamInfo) {
            let obj = new AIGWMCPUpstreamInfoDetail();
            obj.deserialize(params.UpstreamInfo)
            this.UpstreamInfo = obj;
        }

        if (params.SessionConfig) {
            let obj = new AIGWMCPSessionConfig();
            obj.deserialize(params.SessionConfig)
            this.SessionConfig = obj;
        }
        this.Timeout = 'Timeout' in params ? params.Timeout : null;
        this.RetryCount = 'RetryCount' in params ? params.RetryCount : null;
        this.CreateTime = 'CreateTime' in params ? params.CreateTime : null;
        this.UpdateTime = 'UpdateTime' in params ? params.UpdateTime : null;
        this.Description = 'Description' in params ? params.Description : null;
        this.Status = 'Status' in params ? params.Status : null;
        this.EnableHealthCheck = 'EnableHealthCheck' in params ? params.EnableHealthCheck : null;

        if (params.HealthCheck) {
            let obj = new AIGWHealthCheckSetting();
            obj.deserialize(params.HealthCheck)
            this.HealthCheck = obj;
        }
        this.ToolCountLimit = 'ToolCountLimit' in params ? params.ToolCountLimit : null;
        this.ConflictStrategy = 'ConflictStrategy' in params ? params.ConflictStrategy : null;
        this.MarketStatus = 'MarketStatus' in params ? params.MarketStatus : null;
        this.PreserveHost = 'PreserveHost' in params ? params.PreserveHost : null;

        if (params.LogConfig) {
            let obj = new AIGWLogConfig();
            obj.deserialize(params.LogConfig)
            this.LogConfig = obj;
        }

        if (params.ParamRewriteConfig) {
            let obj = new AIGWMCPServerParamRewriteConfig();
            obj.deserialize(params.ParamRewriteConfig)
            this.ParamRewriteConfig = obj;
        }

        if (params.GatewayVerifyConfig) {
            let obj = new AIGWGatewayVerifyConfig();
            obj.deserialize(params.GatewayVerifyConfig)
            this.GatewayVerifyConfig = obj;
        }
        this.ResponseContentType = 'ResponseContentType' in params ? params.ResponseContentType : null;

        if (params.MappingConfig) {
            let obj = new AIGWDBMappingConfig();
            obj.deserialize(params.MappingConfig)
            this.MappingConfig = obj;
        }

    }
}

/**
 * DeleteAIGWCustomGuardrailPolicy request structure.
 * @class
 */
class DeleteAIGWCustomGuardrailPolicyRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Gateway instance ID.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>Policy ID.</p>
         * @type {string || null}
         */
        this.PolicyId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.PolicyId = 'PolicyId' in params ? params.PolicyId : null;

    }
}

/**
 * ModifyCloudNativeAPIGatewayLLMModelAPI request structure.
 * @class
 */
class ModifyCloudNativeAPIGatewayLLMModelAPIRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Gateway ID.</p>
         * @type {string || null}
         */
        this.GatewayId = null;

        /**
         * <p>ModelAPI ID, which is a globally unique identifier.</p>
         * @type {string || null}
         */
        this.ModelAPIId = null;

        /**
         * <p>Model API name, containing up to 60 characters.</p>
         * @type {string || null}
         */
        this.Name = null;

        /**
         * <p>Unified prefix path (optional). For example, /v1/openai.</p>
         * @type {string || null}
         */
        this.BasePath = null;

        /**
         * <p>Model API description, containing up to 200 characters.</p>
         * @type {string || null}
         */
        this.Description = null;

        /**
         * <p>List of associated ModelService IDs, 1 to 10 items. When modifying ModelService routes, you must pass in both non-empty ListModelServiceId and ModelServiceRoute, or omit both fields at the same time.</p>
         * @type {Array.<string> || null}
         */
        this.ListModelServiceId = null;

        /**
         * <p>Multi-model service routing policy. AUTO intelligent compression is controlled by AutoRouteConfig.CompressionEnabled. Route modification is a full replacement, and if this switch is not passed, intelligent compression is considered disabled. When modifying ModelService routes, you must pass in both ModelServiceRoute and non-empty ListModelServiceId, or omit both fields at the same time.</p>
         * @type {CloudNativeAPIGatewayLLMModelServiceRoute || null}
         */
        this.ModelServiceRoute = null;

        /**
         * <p>Header route matching rule. Currently, only Operator=exact is supported.</p>
         * @type {Array.<AIGWKVMatch> || null}
         */
        this.MatchHeaders = null;

        /**
         * <p>Full final state configuration for matching the model API by the top-level model field in the request body. To retain the current value, you must submit the complete object. Omission or null indicates clearing.</p>
         * @type {AIGWModelNameRoute || null}
         */
        this.ModelNameRoute = null;

        /**
         * <p>Whether to enable cross-service Fallback.</p>
         * @type {boolean || null}
         */
        this.EnableCrossServiceFallback = null;

        /**
         * <p>Cross-service Fallback configuration. Required when EnableCrossServiceFallback=true.</p>
         * @type {AIGWCrossServiceFallbackConfig || null}
         */
        this.CrossServiceFallbackConfig = null;

        /**
         * <p>Tag filtering policy. Requires gateway version 3.9.4 or later.</p>
         * @type {AIGWTagFilter || null}
         */
        this.TagFilter = null;

        /**
         * <p>Log output configuration. Requires gateway version 3.9.4 or later.</p>
         * @type {AIGWLogConfig || null}
         */
        this.LogConfig = null;

        /**
         * <p>Configuration for the maximum document count limit in the AI Gateway Rerank scenario.</p>
         * @type {AIGWRerankMaxDocumentsConfig || null}
         */
        this.MaxDocumentsConfig = null;

        /**
         * Sensitive information routing configuration. PolicyIds can select up to 10 unique content security policies that are enabled and whose effective scope covers this model API.
         * @type {AIGWSensitiveWordRoute || null}
         */
        this.SensitiveWordRoute = null;

        /**
         * <p>Request priority configuration.</p>
         * @type {AIGWPriorityScheduleConfig || null}
         */
        this.PriorityScheduleConfig = null;

        /**
         * <p>Top-level standard model name of a single-model API. If not passed, the original value is retained. Pass an empty string to clear it, or pass a non-empty string to set a new value. It can be set only in single-model scenarios. If a top-level standard model name is already configured, clear this field before switching to multi-model routing. It can be configured only for TIONE model services. A non-empty value can contain up to 256 bytes and supports Chinese characters, English letters, digits, underscores, and hyphens. It must start with a Chinese character, English letter, or digit. Different model APIs within the same gateway cannot use the same standard model name. If the same model service is configured in multiple places within the same model API, the standard model name must be consistent.</p>
         * @type {string || null}
         */
        this.StandardModelName = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GatewayId = 'GatewayId' in params ? params.GatewayId : null;
        this.ModelAPIId = 'ModelAPIId' in params ? params.ModelAPIId : null;
        this.Name = 'Name' in params ? params.Name : null;
        this.BasePath = 'BasePath' in params ? params.BasePath : null;
        this.Description = 'Description' in params ? params.Description : null;
        this.ListModelServiceId = 'ListModelServiceId' in params ? params.ListModelServiceId : null;

        if (params.ModelServiceRoute) {
            let obj = new CloudNativeAPIGatewayLLMModelServiceRoute();
            obj.deserialize(params.ModelServiceRoute)
            this.ModelServiceRoute = obj;
        }

        if (params.MatchHeaders) {
            this.MatchHeaders = new Array();
            for (let z in params.MatchHeaders) {
                let obj = new AIGWKVMatch();
                obj.deserialize(params.MatchHeaders[z]);
                this.MatchHeaders.push(obj);
            }
        }

        if (params.ModelNameRoute) {
            let obj = new AIGWModelNameRoute();
            obj.deserialize(params.ModelNameRoute)
            this.ModelNameRoute = obj;
        }
        this.EnableCrossServiceFallback = 'EnableCrossServiceFallback' in params ? params.EnableCrossServiceFallback : null;

        if (params.CrossServiceFallbackConfig) {
            let obj = new AIGWCrossServiceFallbackConfig();
            obj.deserialize(params.CrossServiceFallbackConfig)
            this.CrossServiceFallbackConfig = obj;
        }

        if (params.TagFilter) {
            let obj = new AIGWTagFilter();
            obj.deserialize(params.TagFilter)
            this.TagFilter = obj;
        }

        if (params.LogConfig) {
            let obj = new AIGWLogConfig();
            obj.deserialize(params.LogConfig)
            this.LogConfig = obj;
        }

        if (params.MaxDocumentsConfig) {
            let obj = new AIGWRerankMaxDocumentsConfig();
            obj.deserialize(params.MaxDocumentsConfig)
            this.MaxDocumentsConfig = obj;
        }

        if (params.SensitiveWordRoute) {
            let obj = new AIGWSensitiveWordRoute();
            obj.deserialize(params.SensitiveWordRoute)
            this.SensitiveWordRoute = obj;
        }

        if (params.PriorityScheduleConfig) {
            let obj = new AIGWPriorityScheduleConfig();
            obj.deserialize(params.PriorityScheduleConfig)
            this.PriorityScheduleConfig = obj;
        }
        this.StandardModelName = 'StandardModelName' in params ? params.StandardModelName : null;

    }
}

/**
 * CAM-type key
 * @class
 */
class AIGWCAMCredentialConfig extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>SecretId</p>
         * @type {string || null}
         */
        this.SecretId = null;

        /**
         * <p>SecretKey</p>
         * @type {string || null}
         */
        this.SecretKey = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.SecretId = 'SecretId' in params ? params.SecretId : null;
        this.SecretKey = 'SecretKey' in params ? params.SecretKey : null;

    }
}

/**
 * CreateCloudNativeAPIGatewaySecretKey response structure.
 * @class
 */
class CreateCloudNativeAPIGatewaySecretKeyResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Creation result. It contains the success flag and the ID of the created resource.</p>
         * @type {CNAPIGwCreateCommonResult || null}
         */
        this.Result = null;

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

        if (params.Result) {
            let obj = new CNAPIGwCreateCommonResult();
            obj.deserialize(params.Result)
            this.Result = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

module.exports = {
    CreateOrModifyCloudNativeAPIGatewayIPRestrictionRequest: CreateOrModifyCloudNativeAPIGatewayIPRestrictionRequest,
    CustomGuardrailPolicyBinding: CustomGuardrailPolicyBinding,
    AIGWRedisConfig: AIGWRedisConfig,
    CustomGuardrailBindableResource: CustomGuardrailBindableResource,
    DescribeAIGWLLMModelBillingCatalogsResponse: DescribeAIGWLLMModelBillingCatalogsResponse,
    AIGWIntentRoute: AIGWIntentRoute,
    AIGWTimeWindowConfig: AIGWTimeWindowConfig,
    AIGWBasicCredentialConfig: AIGWBasicCredentialConfig,
    AIGWGatewayVerifyOAuthConfig: AIGWGatewayVerifyOAuthConfig,
    AIGWConsumerGroupBrief: AIGWConsumerGroupBrief,
    DescribeCloudNativeAPIGatewayLLMTokenUsageStatisticsRequest: DescribeCloudNativeAPIGatewayLLMTokenUsageStatisticsRequest,
    RemoveCloudNativeAPIGatewayConsumerGroupAuthResponse: RemoveCloudNativeAPIGatewayConsumerGroupAuthResponse,
    AIGWRerankMaxDocumentsConfig: AIGWRerankMaxDocumentsConfig,
    AIGWMCPToolDBConfig: AIGWMCPToolDBConfig,
    KeyValue: KeyValue,
    AIGWLLMCacheConfig: AIGWLLMCacheConfig,
    CNAPIGwAIServiceSourceList: CNAPIGwAIServiceSourceList,
    AIGWACLSubject: AIGWACLSubject,
    AIGWDBMappingConfig: AIGWDBMappingConfig,
    CreateCloudNativeAPIGatewayMCPRouteRequest: CreateCloudNativeAPIGatewayMCPRouteRequest,
    ModifyCloudNativeAPIGatewayLLMModelServiceRequest: ModifyCloudNativeAPIGatewayLLMModelServiceRequest,
    ModifyCloudNativeAPIGatewayMCPServerRequest: ModifyCloudNativeAPIGatewayMCPServerRequest,
    AIGWMCPServerList: AIGWMCPServerList,
    AIGWJWTCredentialConfig: AIGWJWTCredentialConfig,
    DescribeCloudNativeAPIGatewayLLMModelPriceListRequest: DescribeCloudNativeAPIGatewayLLMModelPriceListRequest,
    DescribeCloudNativeAPIGatewayLLMCacheOverviewRequest: DescribeCloudNativeAPIGatewayLLMCacheOverviewRequest,
    AIGWOIDCAuthPluginConfig: AIGWOIDCAuthPluginConfig,
    ModifyCloudNativeAPIGatewayMCPToolRequest: ModifyCloudNativeAPIGatewayMCPToolRequest,
    CustomGuardrailPolicyFilter: CustomGuardrailPolicyFilter,
    CreateCloudNativeAPIGatewayLLMModelAPIRequest: CreateCloudNativeAPIGatewayLLMModelAPIRequest,
    DescribeAIGWCustomGuardrailCapabilitiesResponse: DescribeAIGWCustomGuardrailCapabilitiesResponse,
    KongServiceWithRoutes: KongServiceWithRoutes,
    CreateCloudNativeAPIGatewayConsumerRequest: CreateCloudNativeAPIGatewayConsumerRequest,
    CloudNativeAPIGatewayLLMModelAPI: CloudNativeAPIGatewayLLMModelAPI,
    CustomGuardrailResourceRefInput: CustomGuardrailResourceRefInput,
    AIGWQuota: AIGWQuota,
    AIGWLogDesensitizeConfig: AIGWLogDesensitizeConfig,
    AIGWQuotaSubItem: AIGWQuotaSubItem,
    AIGWMCPSessionConfig: AIGWMCPSessionConfig,
    DeleteCloudNativeAPIGatewayLLMModelServiceResponse: DeleteCloudNativeAPIGatewayLLMModelServiceResponse,
    AIGWIntentRouteRule: AIGWIntentRouteRule,
    DescribeCloudNativeAPIGatewayMCPToolImportTaskResponse: DescribeCloudNativeAPIGatewayMCPToolImportTaskResponse,
    AIGWQuotaList: AIGWQuotaList,
    DescribeCloudNativeAPIGatewayMCPToolsFromFileRequest: DescribeCloudNativeAPIGatewayMCPToolsFromFileRequest,
    KongTarget: KongTarget,
    CustomGuardrailFieldMappingInput: CustomGuardrailFieldMappingInput,
    AIGWCreateMCPRouteResult: AIGWCreateMCPRouteResult,
    KVMapping: KVMapping,
    ApplyCloudNativeAPIGatewayLLMCacheRequest: ApplyCloudNativeAPIGatewayLLMCacheRequest,
    DescribeAIGWMAGListRequest: DescribeAIGWMAGListRequest,
    AIGWTokenLengthRoute: AIGWTokenLengthRoute,
    CreateAIGWLLMAutoRouteRecommendationResponse: CreateAIGWLLMAutoRouteRecommendationResponse,
    DescribeCloudNativeAPIGatewayMCPToolVersionListRequest: DescribeCloudNativeAPIGatewayMCPToolVersionListRequest,
    CNAPIGwAIServiceSource: CNAPIGwAIServiceSource,
    DescribeCloudNativeAPIGatewayAIQuotaResponse: DescribeCloudNativeAPIGatewayAIQuotaResponse,
    RollbackCloudNativeAPIGatewayMCPToolVersionRequest: RollbackCloudNativeAPIGatewayMCPToolVersionRequest,
    CreateAIGWCustomGuardrailPolicyRequest: CreateAIGWCustomGuardrailPolicyRequest,
    DeleteCloudNativeAPIGatewaySecretKeyResponse: DeleteCloudNativeAPIGatewaySecretKeyResponse,
    AIGWLLMModelPriceCreationResult: AIGWLLMModelPriceCreationResult,
    DescribeCloudNativeAPIGatewayMCPToolRequest: DescribeCloudNativeAPIGatewayMCPToolRequest,
    AIGWQuotaDetail: AIGWQuotaDetail,
    AIGWCacheAwareRouteConfig: AIGWCacheAwareRouteConfig,
    AIGWModifyAIServiceSourceResult: AIGWModifyAIServiceSourceResult,
    AIGWConsumerGroupAIQuotaAllocationResult: AIGWConsumerGroupAIQuotaAllocationResult,
    ModifyCloudNativeAPIGatewayMCPServerStatusRequest: ModifyCloudNativeAPIGatewayMCPServerStatusRequest,
    AIGWIntentRouteTarget: AIGWIntentRouteTarget,
    AIGWUpstreamTLSConfig: AIGWUpstreamTLSConfig,
    CustomGuardrailFilterConfigPatch: CustomGuardrailFilterConfigPatch,
    CustomGuardrailHit: CustomGuardrailHit,
    DescribeAIGWCustomGuardrailPolicyResult: DescribeAIGWCustomGuardrailPolicyResult,
    AIGWSimpleSecretKey: AIGWSimpleSecretKey,
    ModifyAIGWLLMModelAPIIPRestrictionRequest: ModifyAIGWLLMModelAPIIPRestrictionRequest,
    AIGWOfficialModelPriceItem: AIGWOfficialModelPriceItem,
    DescribeCloudNativeAPIGatewayLLMModelPriceListResponse: DescribeCloudNativeAPIGatewayLLMModelPriceListResponse,
    DescribeAIGWCustomGuardrailCapabilitiesRequest: DescribeAIGWCustomGuardrailCapabilitiesRequest,
    CNAPIGwMCPToolImportResult: CNAPIGwMCPToolImportResult,
    DescribeAIGWCustomGuardrailHitsRequest: DescribeAIGWCustomGuardrailHitsRequest,
    DescribeCNGWServicesWithRoutesRequest: DescribeCNGWServicesWithRoutesRequest,
    DescribeCloudNativeAPIGatewayMCPRouteListRequest: DescribeCloudNativeAPIGatewayMCPRouteListRequest,
    ModifyCloudNativeAPIGatewayMCPServerResponse: ModifyCloudNativeAPIGatewayMCPServerResponse,
    CheckCloudNativeAPIGatewayMCPRouteMatchRequest: CheckCloudNativeAPIGatewayMCPRouteMatchRequest,
    AIGWModelNameRoute: AIGWModelNameRoute,
    DeleteCloudNativeAPIGatewayConsumerRequest: DeleteCloudNativeAPIGatewayConsumerRequest,
    AIGWConsumerGroupAIQuotaListResult: AIGWConsumerGroupAIQuotaListResult,
    KongServiceRoute: KongServiceRoute,
    CNAPIGwMCPToolList: CNAPIGwMCPToolList,
    AIGWOAuthCredentialConfig: AIGWOAuthCredentialConfig,
    AIGWLLMModelBillingItemDefinition: AIGWLLMModelBillingItemDefinition,
    DescribeAIGWConsumerGroupAIQuotaListResponse: DescribeAIGWConsumerGroupAIQuotaListResponse,
    DescribeAIGWLLMModelBillingCatalogsRequest: DescribeAIGWLLMModelBillingCatalogsRequest,
    AIGWExactCacheConfig: AIGWExactCacheConfig,
    DescribeCloudNativeAPIGatewayMCPToolVersionListResponse: DescribeCloudNativeAPIGatewayMCPToolVersionListResponse,
    DescribeCloudNativeAPIGatewayMCPServerListRequest: DescribeCloudNativeAPIGatewayMCPServerListRequest,
    DescribeCloudNativeAPIGatewayConsumerGroupResponse: DescribeCloudNativeAPIGatewayConsumerGroupResponse,
    DescribeCloudNativeAPIGatewayAIServiceSourceListRequest: DescribeCloudNativeAPIGatewayAIServiceSourceListRequest,
    DescribeCloudNativeAPIGatewayLLMTokenUsageListRequest: DescribeCloudNativeAPIGatewayLLMTokenUsageListRequest,
    BindCloudNativeAPIGatewaySecretKeyRequest: BindCloudNativeAPIGatewaySecretKeyRequest,
    AIGWLLMModelServiceSubRoute: AIGWLLMModelServiceSubRoute,
    AIGWForwardDesensitizeConfig: AIGWForwardDesensitizeConfig,
    KongUserTagKV: KongUserTagKV,
    AIGWQuotaRelationListItem: AIGWQuotaRelationListItem,
    DescribeCloudNativeAPIGatewayMCPServerListResponse: DescribeCloudNativeAPIGatewayMCPServerListResponse,
    ModifyAIGWLLMModelAPIIPRestrictionResponse: ModifyAIGWLLMModelAPIIPRestrictionResponse,
    DeleteCloudNativeAPIGatewayLLMCacheResponse: DeleteCloudNativeAPIGatewayLLMCacheResponse,
    DescribeAIGWCustomGuardrailPolicyListRequest: DescribeAIGWCustomGuardrailPolicyListRequest,
    DescribeAIGWCustomGuardrailPolicyResponse: DescribeAIGWCustomGuardrailPolicyResponse,
    AIGWGatewayVerifyConfig: AIGWGatewayVerifyConfig,
    CreateCloudNativeAPIGatewayMCPToolRequest: CreateCloudNativeAPIGatewayMCPToolRequest,
    DescribeCloudNativeAPIGatewayLLMModelServicesResponse: DescribeCloudNativeAPIGatewayLLMModelServicesResponse,
    DescribeCloudNativeAPIGatewaySecretKeyListResponse: DescribeCloudNativeAPIGatewaySecretKeyListResponse,
    AIGWLLMTokenUsageItem: AIGWLLMTokenUsageItem,
    AIGWRouteSessionAffinityConfig: AIGWRouteSessionAffinityConfig,
    AIGWFallbackServiceItem: AIGWFallbackServiceItem,
    DescribeCloudNativeAPIGatewayIPRestrictionRequest: DescribeCloudNativeAPIGatewayIPRestrictionRequest,
    DeleteCloudNativeAPIGatewayConsumerResponse: DeleteCloudNativeAPIGatewayConsumerResponse,
    AIGWKVMatch: AIGWKVMatch,
    DescribeCloudNativeAPIGatewayMCPServerAuthResponse: DescribeCloudNativeAPIGatewayMCPServerAuthResponse,
    ModifyCloudNativeAPIGatewayLLMModelPriceRequest: ModifyCloudNativeAPIGatewayLLMModelPriceRequest,
    RemoveCloudNativeAPIGatewayConsumerGroupAuthRequest: RemoveCloudNativeAPIGatewayConsumerGroupAuthRequest,
    CloudNativeAPIGatewayLLMModelServiceRouteWeightedStrategy: CloudNativeAPIGatewayLLMModelServiceRouteWeightedStrategy,
    AddCloudNativeAPIGatewayConsumerInGroupResponse: AddCloudNativeAPIGatewayConsumerInGroupResponse,
    AIGWRouteModelServiceConfig: AIGWRouteModelServiceConfig,
    AIGWTagFilter: AIGWTagFilter,
    DescribeAIGWCustomGuardrailPolicyRequest: DescribeAIGWCustomGuardrailPolicyRequest,
    AIGWMCPToolVersionList: AIGWMCPToolVersionList,
    CNAPIGwSecretKey: CNAPIGwSecretKey,
    ModifyCloudNativeAPIGatewayLLMModelAPIResponse: ModifyCloudNativeAPIGatewayLLMModelAPIResponse,
    KongServicePreview: KongServicePreview,
    AIGWMAGList: AIGWMAGList,
    CreateCloudNativeAPIGatewayLLMModelServiceResponse: CreateCloudNativeAPIGatewayLLMModelServiceResponse,
    UpdateCloudNativeAPIGatewayMCPToolsRequest: UpdateCloudNativeAPIGatewayMCPToolsRequest,
    RemoveCloudNativeAPIGatewayConsumerInGroupRequest: RemoveCloudNativeAPIGatewayConsumerInGroupRequest,
    AIGWHeaderRule: AIGWHeaderRule,
    AIGWLLMModelPriceBillingItem: AIGWLLMModelPriceBillingItem,
    DescribeCloudNativeAPIGatewayLLMCacheOverviewResponse: DescribeCloudNativeAPIGatewayLLMCacheOverviewResponse,
    AIGWCustomHeaderCredentialConfig: AIGWCustomHeaderCredentialConfig,
    KongUpstreamInfo: KongUpstreamInfo,
    ModifyCloudNativeAPIGatewayMCPServerACLRequest: ModifyCloudNativeAPIGatewayMCPServerACLRequest,
    CustomGuardrailPolicy: CustomGuardrailPolicy,
    DeleteCloudNativeAPIGatewayMCPRouteResponse: DeleteCloudNativeAPIGatewayMCPRouteResponse,
    DescribeAIGWCustomGuardrailPolicyListResponse: DescribeAIGWCustomGuardrailPolicyListResponse,
    DescribeCloudNativeAPIGatewayConsumerResponse: DescribeCloudNativeAPIGatewayConsumerResponse,
    DefaultKongRoute: DefaultKongRoute,
    DeleteCloudNativeAPIGatewayMCPToolVersionResponse: DeleteCloudNativeAPIGatewayMCPToolVersionResponse,
    ModifyCloudNativeAPIGatewayMCPToolACLResponse: ModifyCloudNativeAPIGatewayMCPToolACLResponse,
    KongRoutePreview: KongRoutePreview,
    AIGWLoadBalanceConfig: AIGWLoadBalanceConfig,
    CustomGuardrailSyncFailure: CustomGuardrailSyncFailure,
    AIGWMCPUpstreamInfoDetail: AIGWMCPUpstreamInfoDetail,
    CustomGuardrailAuthConfigPatch: CustomGuardrailAuthConfigPatch,
    CustomGuardrailFilterConfig: CustomGuardrailFilterConfig,
    AIGWModelPriceDefaultPrice: AIGWModelPriceDefaultPrice,
    DescribeAIGWConsumerGroupAIQuotaAllocationResponse: DescribeAIGWConsumerGroupAIQuotaAllocationResponse,
    AIGWMCPToolVersion: AIGWMCPToolVersion,
    CustomGuardrailResourceRef: CustomGuardrailResourceRef,
    ModifyCloudNativeAPIGatewayAIServiceSourceResponse: ModifyCloudNativeAPIGatewayAIServiceSourceResponse,
    AIGWLLMHealthCheckSetting: AIGWLLMHealthCheckSetting,
    AIGWSensitiveWordRoute: AIGWSensitiveWordRoute,
    DescribeCloudNativeAPIGatewayMCPServerACLRequest: DescribeCloudNativeAPIGatewayMCPServerACLRequest,
    AIGWCrossServiceFallbackConfig: AIGWCrossServiceFallbackConfig,
    AIGWLLMIPRestrictionResult: AIGWLLMIPRestrictionResult,
    CreateCloudNativeAPIGatewaySecretKeyRequest: CreateCloudNativeAPIGatewaySecretKeyRequest,
    ModifyAIGWCustomGuardrailPolicyRequest: ModifyAIGWCustomGuardrailPolicyRequest,
    ModifyCloudNativeAPIGatewayMCPToolACLRequest: ModifyCloudNativeAPIGatewayMCPToolACLRequest,
    AIGWHealthCheckSetting: AIGWHealthCheckSetting,
    DeleteCloudNativeAPIGatewayMCPRouteRequest: DeleteCloudNativeAPIGatewayMCPRouteRequest,
    DeleteCloudNativeAPIGatewayLLMModelPriceRequest: DeleteCloudNativeAPIGatewayLLMModelPriceRequest,
    AIGWModifyAIQuotaResult: AIGWModifyAIQuotaResult,
    DescribeCloudNativeAPIGatewayMCPToolVersionResponse: DescribeCloudNativeAPIGatewayMCPToolVersionResponse,
    DeleteCloudNativeAPIGatewayAIQuotaRequest: DeleteCloudNativeAPIGatewayAIQuotaRequest,
    ModifyCloudNativeAPIGatewayLLMModelServiceResponse: ModifyCloudNativeAPIGatewayLLMModelServiceResponse,
    CNAPIGwMCPTool: CNAPIGwMCPTool,
    ModifyCloudNativeAPIGatewayAIServiceSourceRequest: ModifyCloudNativeAPIGatewayAIServiceSourceRequest,
    ModifyCloudNativeAPIGatewayMCPRouteRequest: ModifyCloudNativeAPIGatewayMCPRouteRequest,
    DescribeCloudNativeAPIGatewayMCPToolsFromFileResponse: DescribeCloudNativeAPIGatewayMCPToolsFromFileResponse,
    DescribeCloudNativeAPIGatewayAIServiceSourceListResponse: DescribeCloudNativeAPIGatewayAIServiceSourceListResponse,
    AIGWMCPRoute: AIGWMCPRoute,
    AIGWMCPToolACLListResult: AIGWMCPToolACLListResult,
    ExportAIGWCustomGuardrailHitsResponse: ExportAIGWCustomGuardrailHitsResponse,
    AIGWAuthModelScopeItem: AIGWAuthModelScopeItem,
    CustomGuardrailDecisionConfigInput: CustomGuardrailDecisionConfigInput,
    CreateCloudNativeAPIGatewayLLMModelPriceResponse: CreateCloudNativeAPIGatewayLLMModelPriceResponse,
    CreateCloudNativeAPIGatewayAIQuotaRequest: CreateCloudNativeAPIGatewayAIQuotaRequest,
    CustomGuardrailAuthConfigInput: CustomGuardrailAuthConfigInput,
    AIGWTokenLengthRouteRule: AIGWTokenLengthRouteRule,
    CloudNativeAPIGatewayLLMModelService: CloudNativeAPIGatewayLLMModelService,
    RollbackCloudNativeAPIGatewayMCPToolVersionResponse: RollbackCloudNativeAPIGatewayMCPToolVersionResponse,
    CheckCloudNativeAPIGatewayMCPToolVersionExistResponse: CheckCloudNativeAPIGatewayMCPToolVersionExistResponse,
    CheckCloudNativeAPIGatewayMCPRouteMatchResponse: CheckCloudNativeAPIGatewayMCPRouteMatchResponse,
    ModifyCloudNativeAPIGatewayMCPServerAuthRequest: ModifyCloudNativeAPIGatewayMCPServerAuthRequest,
    DescribeAIGWConsumerGroupAIQuotaListRequest: DescribeAIGWConsumerGroupAIQuotaListRequest,
    AddCloudNativeAPIGatewayConsumerGroupAuthRequest: AddCloudNativeAPIGatewayConsumerGroupAuthRequest,
    AIGWLLMModelPriceProvider: AIGWLLMModelPriceProvider,
    CreateCloudNativeAPIGatewayMCPToolResponse: CreateCloudNativeAPIGatewayMCPToolResponse,
    DeleteCloudNativeAPIGatewayAIQuotaResponse: DeleteCloudNativeAPIGatewayAIQuotaResponse,
    DeleteAIGWCustomGuardrailPolicyResponse: DeleteAIGWCustomGuardrailPolicyResponse,
    DescribeAIGWLLMModelAPIIPRestrictionResponse: DescribeAIGWLLMModelAPIIPRestrictionResponse,
    DeleteCloudNativeAPIGatewayIPRestrictionResponse: DeleteCloudNativeAPIGatewayIPRestrictionResponse,
    DescribeCloudNativeAPIGatewayLLMTokenUsageListResponse: DescribeCloudNativeAPIGatewayLLMTokenUsageListResponse,
    CustomGuardrailScopeInput: CustomGuardrailScopeInput,
    CompareCloudNativeAPIGatewayMCPToolVersionResponse: CompareCloudNativeAPIGatewayMCPToolVersionResponse,
    AIGWMCPUpstreamInfo: AIGWMCPUpstreamInfo,
    DeleteCloudNativeAPIGatewayMCPToolRequest: DeleteCloudNativeAPIGatewayMCPToolRequest,
    CreateAIGWMAGRequest: CreateAIGWMAGRequest,
    DescribeAIGWCustomGuardrailCapabilitiesResult: DescribeAIGWCustomGuardrailCapabilitiesResult,
    DescribeCloudNativeAPIGatewaySecretKeyValueRequest: DescribeCloudNativeAPIGatewaySecretKeyValueRequest,
    AIGWLatencyPriorityRouteRule: AIGWLatencyPriorityRouteRule,
    AIGWChangeSummary: AIGWChangeSummary,
    DescribeAIGWLLMModelAPIIPRestrictionRequest: DescribeAIGWLLMModelAPIIPRestrictionRequest,
    DescribeCloudNativeAPIGatewaySecretKeyResponse: DescribeCloudNativeAPIGatewaySecretKeyResponse,
    AIGWLLMCacheConfigList: AIGWLLMCacheConfigList,
    CreateCloudNativeAPIGatewayMCPServerRequest: CreateCloudNativeAPIGatewayMCPServerRequest,
    ModifyCloudNativeAPIGatewaySecretKeyResponse: ModifyCloudNativeAPIGatewaySecretKeyResponse,
    AIGWAllowedModel: AIGWAllowedModel,
    CreateCloudNativeAPIGatewayConsumerGroupRequest: CreateCloudNativeAPIGatewayConsumerGroupRequest,
    AIGWMCPToolDBParam: AIGWMCPToolDBParam,
    DescribeAIGWCustomGuardrailBindableResourcesResponse: DescribeAIGWCustomGuardrailBindableResourcesResponse,
    AIGWLogConfig: AIGWLogConfig,
    CNAPIGwAIServiceSourceInfo: CNAPIGwAIServiceSourceInfo,
    DescribeCloudNativeAPIGatewayLLMCacheListRequest: DescribeCloudNativeAPIGatewayLLMCacheListRequest,
    ExportAIGWCustomGuardrailHitsResult: ExportAIGWCustomGuardrailHitsResult,
    DescribeAIGWCustomGuardrailHitsResponse: DescribeAIGWCustomGuardrailHitsResponse,
    ModifyCloudNativeAPIGatewayMCPRouteResponse: ModifyCloudNativeAPIGatewayMCPRouteResponse,
    CheckCloudNativeAPIGatewayAIQuotaConflictResponse: CheckCloudNativeAPIGatewayAIQuotaConflictResponse,
    DescribeCloudNativeAPIGatewayConsumerGroupRequest: DescribeCloudNativeAPIGatewayConsumerGroupRequest,
    AIGWQuotaAlarmStatistics: AIGWQuotaAlarmStatistics,
    DeleteCloudNativeAPIGatewayLLMModelAPIRequest: DeleteCloudNativeAPIGatewayLLMModelAPIRequest,
    DescribeCNGWServicesWithRoutesResponse: DescribeCNGWServicesWithRoutesResponse,
    CustomGuardrailScope: CustomGuardrailScope,
    DescribeCloudNativeAPIGatewayLLMModelAPIsRequest: DescribeCloudNativeAPIGatewayLLMModelAPIsRequest,
    CNAPIGwCreateCommonResult: CNAPIGwCreateCommonResult,
    CloudNativeAPIGatewayLLMModelServiceRoute: CloudNativeAPIGatewayLLMModelServiceRoute,
    DeleteAIGWLLMCustomModelResponse: DeleteAIGWLLMCustomModelResponse,
    CNAPIGwConsumerGroup: CNAPIGwConsumerGroup,
    AIGWMCPServerACLResult: AIGWMCPServerACLResult,
    CustomGuardrailCapabilityLimits: CustomGuardrailCapabilityLimits,
    CheckCloudNativeAPIGatewayAIQuotaConflictRequest: CheckCloudNativeAPIGatewayAIQuotaConflictRequest,
    CreateCloudNativeAPIGatewayAIServiceSourceResponse: CreateCloudNativeAPIGatewayAIServiceSourceResponse,
    AIGWLLMModelPriceTier: AIGWLLMModelPriceTier,
    ModifyCloudNativeAPIGatewayMCPRouteStatusResponse: ModifyCloudNativeAPIGatewayMCPRouteStatusResponse,
    AIGWSmartBalanceConfig: AIGWSmartBalanceConfig,
    DescribeCloudNativeAPIGatewayMCPToolACLListRequest: DescribeCloudNativeAPIGatewayMCPToolACLListRequest,
    CustomGuardrailAuthConfig: CustomGuardrailAuthConfig,
    ApplyCloudNativeAPIGatewayLLMCacheResponse: ApplyCloudNativeAPIGatewayLLMCacheResponse,
    CustomGuardrailHitFilter: CustomGuardrailHitFilter,
    AIGWOIDCCredentialConfig: AIGWOIDCCredentialConfig,
    CreateCloudNativeAPIGatewayConsumerGroupResponse: CreateCloudNativeAPIGatewayConsumerGroupResponse,
    UpdateCloudNativeAPIGatewayMCPToolsResponse: UpdateCloudNativeAPIGatewayMCPToolsResponse,
    DescribeCloudNativeAPIGatewayLLMModelAPIResponse: DescribeCloudNativeAPIGatewayLLMModelAPIResponse,
    AIGWMCPRouteListResult: AIGWMCPRouteListResult,
    ModifyAIGWCustomGuardrailPolicyResult: ModifyAIGWCustomGuardrailPolicyResult,
    CustomGuardrailBehaviorConfig: CustomGuardrailBehaviorConfig,
    DescribeCloudNativeAPIGatewayLLMCacheResponse: DescribeCloudNativeAPIGatewayLLMCacheResponse,
    AIGWCacheAwareRouteCandidate: AIGWCacheAwareRouteCandidate,
    CheckCloudNativeAPIGatewayMCPToolVersionExistRequest: CheckCloudNativeAPIGatewayMCPToolVersionExistRequest,
    CustomGuardrailServiceConfig: CustomGuardrailServiceConfig,
    DescribeCloudNativeAPIGatewayLLMCacheListResponse: DescribeCloudNativeAPIGatewayLLMCacheListResponse,
    DescribeCloudNativeAPIGatewayIPRestrictionResponse: DescribeCloudNativeAPIGatewayIPRestrictionResponse,
    DescribeCloudNativeAPIGatewayMCPToolVersionRequest: DescribeCloudNativeAPIGatewayMCPToolVersionRequest,
    DescribeCloudNativeAPIGatewayMCPServerResponse: DescribeCloudNativeAPIGatewayMCPServerResponse,
    DescribeCloudNativeAPIGatewayLLMModelServicesRequest: DescribeCloudNativeAPIGatewayLLMModelServicesRequest,
    CreateCloudNativeAPIGatewayMCPServerResponse: CreateCloudNativeAPIGatewayMCPServerResponse,
    ModifyCloudNativeAPIGatewayMCPToolResponse: ModifyCloudNativeAPIGatewayMCPToolResponse,
    RemoveCloudNativeAPIGatewayConsumerInGroupResponse: RemoveCloudNativeAPIGatewayConsumerInGroupResponse,
    AIGWConsumerModelScope: AIGWConsumerModelScope,
    DescribeCloudNativeAPIGatewayLLMModelAPIsResponse: DescribeCloudNativeAPIGatewayLLMModelAPIsResponse,
    AIGWSemanticCacheConfig: AIGWSemanticCacheConfig,
    DescribeCloudNativeAPIGatewayMCPServerACLResponse: DescribeCloudNativeAPIGatewayMCPServerACLResponse,
    ModifyCloudNativeAPIGatewayAIQuotaRequest: ModifyCloudNativeAPIGatewayAIQuotaRequest,
    ModifyAIGWCustomGuardrailPolicyResponse: ModifyAIGWCustomGuardrailPolicyResponse,
    ModifyCloudNativeAPIGatewaySecretKeyRequest: ModifyCloudNativeAPIGatewaySecretKeyRequest,
    CreateAIGWLLMAutoRouteRecommendationRequest: CreateAIGWLLMAutoRouteRecommendationRequest,
    DeleteAIGWMAGRequest: DeleteAIGWMAGRequest,
    AIGWMCPToolACLItem: AIGWMCPToolACLItem,
    DescribeCloudNativeAPIGatewayLLMTokenUsageStatisticsResponse: DescribeCloudNativeAPIGatewayLLMTokenUsageStatisticsResponse,
    DescribeCloudNativeAPIGatewayAIQuotaListRequest: DescribeCloudNativeAPIGatewayAIQuotaListRequest,
    ListCloudNativeAPIGatewayLLMModelService: ListCloudNativeAPIGatewayLLMModelService,
    AIGWLLMQuotaFallbackTrigger: AIGWLLMQuotaFallbackTrigger,
    CustomGuardrailFieldMappingPatch: CustomGuardrailFieldMappingPatch,
    AddCloudNativeAPIGatewayConsumerGroupAuthResponse: AddCloudNativeAPIGatewayConsumerGroupAuthResponse,
    AIGWMCPRouteCheckResult: AIGWMCPRouteCheckResult,
    DeleteCloudNativeAPIGatewayMCPServerRequest: DeleteCloudNativeAPIGatewayMCPServerRequest,
    CloudNativeAPIGatewayLLMModelFallbackRule: CloudNativeAPIGatewayLLMModelFallbackRule,
    ExportAIGWCustomGuardrailHitsRequest: ExportAIGWCustomGuardrailHitsRequest,
    CreateCloudNativeAPIGatewayMCPRouteResponse: CreateCloudNativeAPIGatewayMCPRouteResponse,
    DescribeAIGWMAGRequest: DescribeAIGWMAGRequest,
    DeleteCloudNativeAPIGatewayAIServiceSourceResponse: DeleteCloudNativeAPIGatewayAIServiceSourceResponse,
    DescribeCloudNativeAPIGatewayLLMModelAPIRequest: DescribeCloudNativeAPIGatewayLLMModelAPIRequest,
    DeleteCloudNativeAPIGatewayLLMCacheRequest: DeleteCloudNativeAPIGatewayLLMCacheRequest,
    CreateAIGWCustomGuardrailPolicyResponse: CreateAIGWCustomGuardrailPolicyResponse,
    ModifyCloudNativeAPIGatewayConsumerGroupRequest: ModifyCloudNativeAPIGatewayConsumerGroupRequest,
    AIGWQueryParamCredentialConfig: AIGWQueryParamCredentialConfig,
    AIGWPriorityScheduleConfig: AIGWPriorityScheduleConfig,
    AIGWMCPServerParamRewriteConfig: AIGWMCPServerParamRewriteConfig,
    AIGWLatencyPriorityConfig: AIGWLatencyPriorityConfig,
    AIGWAISourceProbeInfo: AIGWAISourceProbeInfo,
    DeleteAIGWLLMCustomModelRequest: DeleteAIGWLLMCustomModelRequest,
    ModifyCloudNativeAPIGatewayMCPToolStatusRequest: ModifyCloudNativeAPIGatewayMCPToolStatusRequest,
    ModifyCloudNativeAPIGatewayConsumerResponse: ModifyCloudNativeAPIGatewayConsumerResponse,
    CloudNativeAPIGatewayLLMModelParamCheckInfo: CloudNativeAPIGatewayLLMModelParamCheckInfo,
    AIGWAKSKCredentialConfig: AIGWAKSKCredentialConfig,
    DeleteCloudNativeAPIGatewayAIServiceSourceRequest: DeleteCloudNativeAPIGatewayAIServiceSourceRequest,
    ModifyAIGWMAGResponse: ModifyAIGWMAGResponse,
    DescribeCloudNativeAPIGatewayMCPServerAuthRequest: DescribeCloudNativeAPIGatewayMCPServerAuthRequest,
    DeleteCloudNativeAPIGatewayLLMModelServiceRequest: DeleteCloudNativeAPIGatewayLLMModelServiceRequest,
    AIGWLLMModelBillingCatalog: AIGWLLMModelBillingCatalog,
    DescribeCloudNativeAPIGatewayMCPToolImportTaskRequest: DescribeCloudNativeAPIGatewayMCPToolImportTaskRequest,
    DeleteCloudNativeAPIGatewayConsumerGroupResponse: DeleteCloudNativeAPIGatewayConsumerGroupResponse,
    AIGWMAGInfo: AIGWMAGInfo,
    DeleteCloudNativeAPIGatewayMCPToolVersionRequest: DeleteCloudNativeAPIGatewayMCPToolVersionRequest,
    BindCloudNativeAPIGatewaySecretKeyResponse: BindCloudNativeAPIGatewaySecretKeyResponse,
    CNAPIGwSecretKeyList: CNAPIGwSecretKeyList,
    DeleteCloudNativeAPIGatewayMCPToolResponse: DeleteCloudNativeAPIGatewayMCPToolResponse,
    DescribeAIGWCustomGuardrailHitsResult: DescribeAIGWCustomGuardrailHitsResult,
    AIGWLLMModelBillingCatalogsResult: AIGWLLMModelBillingCatalogsResult,
    ModifyAIGWMAGRequest: ModifyAIGWMAGRequest,
    AIGWOAuthAuthPluginConfig: AIGWOAuthAuthPluginConfig,
    DescribeCloudNativeAPIGatewayMCPToolResponse: DescribeCloudNativeAPIGatewayMCPToolResponse,
    CustomGuardrailBehaviorConfigInput: CustomGuardrailBehaviorConfigInput,
    Filter: Filter,
    DeleteCloudNativeAPIGatewayIPRestrictionRequest: DeleteCloudNativeAPIGatewayIPRestrictionRequest,
    CustomGuardrailDecisionConfigPatch: CustomGuardrailDecisionConfigPatch,
    AIGWLengthLimitConfig: AIGWLengthLimitConfig,
    DeleteCloudNativeAPIGatewayConsumerGroupRequest: DeleteCloudNativeAPIGatewayConsumerGroupRequest,
    DescribeCloudNativeAPIGatewayLLMModelServiceRequest: DescribeCloudNativeAPIGatewayLLMModelServiceRequest,
    APIKeyValidity: APIKeyValidity,
    AIGWMCPServerParamRewriteRule: AIGWMCPServerParamRewriteRule,
    ModifyCloudNativeAPIGatewayMCPServerAuthResponse: ModifyCloudNativeAPIGatewayMCPServerAuthResponse,
    DeleteCloudNativeAPIGatewaySecretKeyRequest: DeleteCloudNativeAPIGatewaySecretKeyRequest,
    CreateAIGWMAGResponse: CreateAIGWMAGResponse,
    CNAPIGwConsumer: CNAPIGwConsumer,
    CreateCloudNativeAPIGatewayLLMModelPriceRequest: CreateCloudNativeAPIGatewayLLMModelPriceRequest,
    AIGWModelPriceTimePeriodItem: AIGWModelPriceTimePeriodItem,
    DescribeAIGWCustomGuardrailBindableResourcesRequest: DescribeAIGWCustomGuardrailBindableResourcesRequest,
    CreateCloudNativeAPIGatewayLLMModelServiceRequest: CreateCloudNativeAPIGatewayLLMModelServiceRequest,
    ModifyCloudNativeAPIGatewayAIQuotaResponse: ModifyCloudNativeAPIGatewayAIQuotaResponse,
    ListFilter: ListFilter,
    CNAPIGwMCPToolParam: CNAPIGwMCPToolParam,
    ModifyCloudNativeAPIGatewayMCPServerACLResponse: ModifyCloudNativeAPIGatewayMCPServerACLResponse,
    CreateOrModifyCloudNativeAPIGatewayIPRestrictionResponse: CreateOrModifyCloudNativeAPIGatewayIPRestrictionResponse,
    AIGWJWTAuthPluginConfig: AIGWJWTAuthPluginConfig,
    CNAPIGwMCPToolImportTaskResult: CNAPIGwMCPToolImportTaskResult,
    AIGWModelRewriteRule: AIGWModelRewriteRule,
    ModifyCloudNativeAPIGatewayLLMModelPriceResponse: ModifyCloudNativeAPIGatewayLLMModelPriceResponse,
    CustomGuardrailServiceConfigInput: CustomGuardrailServiceConfigInput,
    CreateCloudNativeAPIGatewayAIQuotaResponse: CreateCloudNativeAPIGatewayAIQuotaResponse,
    ModifyCloudNativeAPIGatewayConsumerRequest: ModifyCloudNativeAPIGatewayConsumerRequest,
    CustomGuardrailFilterConfigInput: CustomGuardrailFilterConfigInput,
    AIGWMCPServerAuthResult: AIGWMCPServerAuthResult,
    DescribeCloudNativeAPIGatewayMCPToolListRequest: DescribeCloudNativeAPIGatewayMCPToolListRequest,
    DeleteCloudNativeAPIGatewayMCPServerResponse: DeleteCloudNativeAPIGatewayMCPServerResponse,
    AIGWModelScope: AIGWModelScope,
    CNAPIGwParseMCPToolsResult: CNAPIGwParseMCPToolsResult,
    DescribeAIGWMAGListResponse: DescribeAIGWMAGListResponse,
    ListCloudNativeAPIGatewayLLMModelAPI: ListCloudNativeAPIGatewayLLMModelAPI,
    DescribeCloudNativeAPIGatewayMCPRouteListResponse: DescribeCloudNativeAPIGatewayMCPRouteListResponse,
    AutoSecretKey: AutoSecretKey,
    AIGWLLMCacheConfigStatistics: AIGWLLMCacheConfigStatistics,
    ModifyCloudNativeAPIGatewayMCPServerStatusResponse: ModifyCloudNativeAPIGatewayMCPServerStatusResponse,
    DescribeAIGWConsumerGroupAIQuotaAllocationRequest: DescribeAIGWConsumerGroupAIQuotaAllocationRequest,
    AIGWLLMResourceDimension: AIGWLLMResourceDimension,
    DescribeCloudNativeAPIGatewaySecretKeyListRequest: DescribeCloudNativeAPIGatewaySecretKeyListRequest,
    AIGWBearerTokenCredentialConfig: AIGWBearerTokenCredentialConfig,
    CNAPIGwAIServiceSourceAuth: CNAPIGwAIServiceSourceAuth,
    DescribeKongIpRestrictionResult: DescribeKongIpRestrictionResult,
    AIGWVDBConfig: AIGWVDBConfig,
    AIGWCommonResult: AIGWCommonResult,
    AIGWLLMModelPrice: AIGWLLMModelPrice,
    DescribeCloudNativeAPIGatewayMCPToolACLListResponse: DescribeCloudNativeAPIGatewayMCPToolACLListResponse,
    CustomGuardrailFieldMapping: CustomGuardrailFieldMapping,
    AIGWLLMTokenUsageStatisticsResult: AIGWLLMTokenUsageStatisticsResult,
    CustomGuardrailServiceConfigPatch: CustomGuardrailServiceConfigPatch,
    DescribeAIGWMAGResponse: DescribeAIGWMAGResponse,
    AIGWAutoRouteRule: AIGWAutoRouteRule,
    AIGWModelTimeWindow: AIGWModelTimeWindow,
    DeleteAIGWMAGResponse: DeleteAIGWMAGResponse,
    DescribeCloudNativeAPIGatewayLLMCacheRequest: DescribeCloudNativeAPIGatewayLLMCacheRequest,
    CompareCloudNativeAPIGatewayMCPToolVersionRequest: CompareCloudNativeAPIGatewayMCPToolVersionRequest,
    AIGWESConfig: AIGWESConfig,
    AddCloudNativeAPIGatewayConsumerInGroupRequest: AddCloudNativeAPIGatewayConsumerInGroupRequest,
    CreateCloudNativeAPIGatewayConsumerResponse: CreateCloudNativeAPIGatewayConsumerResponse,
    DescribeAIGWCustomGuardrailPolicyListResult: DescribeAIGWCustomGuardrailPolicyListResult,
    CloudNativeAPIGatewayLLMModelServiceRouteModelNameStrategy: CloudNativeAPIGatewayLLMModelServiceRouteModelNameStrategy,
    DeleteCloudNativeAPIGatewayLLMModelAPIResponse: DeleteCloudNativeAPIGatewayLLMModelAPIResponse,
    UnbindCloudNativeAPIGatewaySecretKeyResponse: UnbindCloudNativeAPIGatewaySecretKeyResponse,
    AIGWLLMTokenUsageListResult: AIGWLLMTokenUsageListResult,
    CNAPIGwMCPToolPreview: CNAPIGwMCPToolPreview,
    AIGWLLMModelPriceListResult: AIGWLLMModelPriceListResult,
    ModifyCloudNativeAPIGatewayConsumerGroupResponse: ModifyCloudNativeAPIGatewayConsumerGroupResponse,
    DescribeCloudNativeAPIGatewayLLMModelServiceResponse: DescribeCloudNativeAPIGatewayLLMModelServiceResponse,
    DescribeCloudNativeAPIGatewayAIQuotaRequest: DescribeCloudNativeAPIGatewayAIQuotaRequest,
    DescribeCloudNativeAPIGatewaySecretKeyRequest: DescribeCloudNativeAPIGatewaySecretKeyRequest,
    AIGWMCPServerRequestRewriteConfig: AIGWMCPServerRequestRewriteConfig,
    ModifyCloudNativeAPIGatewayMCPToolStatusResponse: ModifyCloudNativeAPIGatewayMCPToolStatusResponse,
    CustomGuardrailBehaviorConfigPatch: CustomGuardrailBehaviorConfigPatch,
    ModifyCloudNativeAPIGatewayMCPRouteStatusRequest: ModifyCloudNativeAPIGatewayMCPRouteStatusRequest,
    AIGWLLMQuotaLimit: AIGWLLMQuotaLimit,
    AIGWCustomDesensitizeRule: AIGWCustomDesensitizeRule,
    CreateAIGWCustomGuardrailPolicyResult: CreateAIGWCustomGuardrailPolicyResult,
    AIGWAutoRouteConfig: AIGWAutoRouteConfig,
    CreateCloudNativeAPIGatewayAIServiceSourceRequest: CreateCloudNativeAPIGatewayAIServiceSourceRequest,
    DeleteAIGWCustomGuardrailPolicyResult: DeleteAIGWCustomGuardrailPolicyResult,
    DeleteCloudNativeAPIGatewayLLMModelPriceResponse: DeleteCloudNativeAPIGatewayLLMModelPriceResponse,
    UnbindCloudNativeAPIGatewaySecretKeyRequest: UnbindCloudNativeAPIGatewaySecretKeyRequest,
    AIGWTimeWindowRule: AIGWTimeWindowRule,
    DescribeCloudNativeAPIGatewayMCPToolListResponse: DescribeCloudNativeAPIGatewayMCPToolListResponse,
    AIGWMAGDetail: AIGWMAGDetail,
    DescribeCloudNativeAPIGatewayConsumerRequest: DescribeCloudNativeAPIGatewayConsumerRequest,
    AIGWTopConsumersItem: AIGWTopConsumersItem,
    DescribeCloudNativeAPIGatewayMCPServerRequest: DescribeCloudNativeAPIGatewayMCPServerRequest,
    DescribeAIGWCustomGuardrailBindableResourcesResult: DescribeAIGWCustomGuardrailBindableResourcesResult,
    DescribeCloudNativeAPIGatewayAIQuotaListResponse: DescribeCloudNativeAPIGatewayAIQuotaListResponse,
    DescribeCloudNativeAPIGatewaySecretKeyValueResponse: DescribeCloudNativeAPIGatewaySecretKeyValueResponse,
    CustomGuardrailDecisionConfig: CustomGuardrailDecisionConfig,
    CreateCloudNativeAPIGatewayLLMModelAPIResponse: CreateCloudNativeAPIGatewayLLMModelAPIResponse,
    AIGWMCPServer: AIGWMCPServer,
    DeleteAIGWCustomGuardrailPolicyRequest: DeleteAIGWCustomGuardrailPolicyRequest,
    ModifyCloudNativeAPIGatewayLLMModelAPIRequest: ModifyCloudNativeAPIGatewayLLMModelAPIRequest,
    AIGWCAMCredentialConfig: AIGWCAMCredentialConfig,
    CreateCloudNativeAPIGatewaySecretKeyResponse: CreateCloudNativeAPIGatewaySecretKeyResponse,

}
