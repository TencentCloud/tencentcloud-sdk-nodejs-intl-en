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
 * DeleteProtection request structure.
 * @class
 */
class DeleteProtectionRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>ID of the protection instance.</p>
         * @type {string || null}
         */
        this.ProtectionId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.ProtectionId = 'ProtectionId' in params ? params.ProtectionId : null;

    }
}

/**
 * ModifyProtectionResource request structure.
 * @class
 */
class ModifyProtectionResourceRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>ID of the protection instance.</p>
         * @type {string || null}
         */
        this.ProtectionId = null;

        /**
         * <p>Operation type.</p><p>Valid values:</p><ul><li>APPEND: Adds new protected resources to the protection instance.</li><li>UPDATE: Replaces all protected resources in the protection instance.</li><li>REMOVE: Removes specified protected resources from the protection instance.</li></ul><p>Default value: APPEND</p>
         * @type {string || null}
         */
        this.Mode = null;

        /**
         * <p>Protected resources, which must be in the six-segment resource format. The specific formats are as follows:<ul><li>CVM: <code>qcs::cvm:${region}:uin/${uin}:instance/${InstanceId}</code></li><li>Lighthouse: <code>qcs::lighthouse:${region}:uin/${uin}:instance/${InstanceId}</code></li><li>CLB: <code>qcs::clb:${region}:uin/${uin}:clb/${LoadBalancerId}</code></li><li>EIP: <code>qcs::cvm:${region}:uin/${uin}:eip/${AddressId}</code></li><li>WAF: <code>qcs::waf:${region}:uin/${uin}:waf/${InstanceId}</code></li><li>EdgeOne domain: <code>qcs::teo::uin/${uin}:zone/${ZoneId}/Domain/${Domain}</code></li><li>EdgeOne L4 proxy: <code>qcs::teo::uin/${uin}:zone/${ZoneId}/L4Proxy/${InstanceId}</code></li></ul></p><p>For valid values, see <a href="https://www.tencentcloud.com/document/product/598/67350?from_cn_redirect=1">CAM-supported APIs</a></p>
         * @type {Array.<string> || null}
         */
        this.Resources = null;

        /**
         * <p>Conflict policy.</p><p>Valid values:</p><ul><li>REJECT: Rejects the operation if any protected resource already exists in another protection instance.</li><li>FORCE: Forcibly adds the protected resource to the current instance if it already exists in another protection instance.</li></ul><p>Default value: REJECT</p>
         * @type {string || null}
         */
        this.ConflictStrategy = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.ProtectionId = 'ProtectionId' in params ? params.ProtectionId : null;
        this.Mode = 'Mode' in params ? params.Mode : null;
        this.Resources = 'Resources' in params ? params.Resources : null;
        this.ConflictStrategy = 'ConflictStrategy' in params ? params.ConflictStrategy : null;

    }
}

/**
 * Used to filter query results by specified fields, such as protection instance ID, name, and status. Multiple filters are combined with a logical AND relationship. Multiple Values within the same Filter are combined with a logical OR relationship.
 * @class
 */
class ProtectionFilter extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Name of the field to filter by.</p>
         * @type {string || null}
         */
        this.Name = null;

        /**
         * <p>Filter value of the corresponding field.</p>
         * @type {Array.<string> || null}
         */
        this.Values = null;

        /**
         * <p>Whether to enable fuzzy query.</p>
         * @type {boolean || null}
         */
        this.Fuzzy = null;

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
        this.Fuzzy = 'Fuzzy' in params ? params.Fuzzy : null;

    }
}

/**
 * ModifyProtection response structure.
 * @class
 */
class ModifyProtectionResponse extends  AbstractModel {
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
 * DeleteProtection response structure.
 * @class
 */
class DeleteProtectionResponse extends  AbstractModel {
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
 * Protected resources and their bound protection instances.
 * @class
 */
class ResourceProtection extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Six-segment resource identifier of the protected resource.</p>
         * @type {string || null}
         */
        this.Resource = null;

        /**
         * <p>ID of the protection instance bound to the resource.</p>
         * @type {string || null}
         */
        this.ProtectionId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Resource = 'Resource' in params ? params.Resource : null;
        this.ProtectionId = 'ProtectionId' in params ? params.ProtectionId : null;

    }
}

/**
 * DDoS protection instance information.
 * @class
 */
class ProtectionInfo extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>ID of the protection instance.</p>
         * @type {string || null}
         */
        this.ProtectionId = null;

        /**
         * <p>Name of the protection instance.</p>
         * @type {string || null}
         */
        this.Name = null;

        /**
         * <p>Protection level of the protection instance.</p><p>Valid values:</p><ul><li>advanced: Advanced protection;</li><li>ultimate: Ultimate protection.</li></ul>
         * @type {string || null}
         */
        this.ProtectionLevel = null;

        /**
         * <p>Status of the protection instance.</p><p>Valid values:</p><ul><li>protecting: Protecting;</li><li>processing: Processing;</li><li>disabling: Disabling;</li><li>disabled: Disabled.</li></ul>
         * @type {string || null}
         */
        this.Status = null;

        /**
         * <p>List of resource tags.</p>
         * @type {Array.<TagInfo> || null}
         */
        this.Tags = null;

        /**
         * <p>Number of protected resources in the protection instance.</p>
         * @type {number || null}
         */
        this.ResourceCount = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.ProtectionId = 'ProtectionId' in params ? params.ProtectionId : null;
        this.Name = 'Name' in params ? params.Name : null;
        this.ProtectionLevel = 'ProtectionLevel' in params ? params.ProtectionLevel : null;
        this.Status = 'Status' in params ? params.Status : null;

        if (params.Tags) {
            this.Tags = new Array();
            for (let z in params.Tags) {
                let obj = new TagInfo();
                obj.deserialize(params.Tags[z]);
                this.Tags.push(obj);
            }
        }
        this.ResourceCount = 'ResourceCount' in params ? params.ResourceCount : null;

    }
}

/**
 * DescribeProtectionResources request structure.
 * @class
 */
class DescribeProtectionResourcesRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>ID of the protection instance.</p>
         * @type {string || null}
         */
        this.ProtectionId = null;

        /**
         * <p>Pagination query offset. Default value: 0.</p>
         * @type {number || null}
         */
        this.Offset = null;

        /**
         * <p>Maximum number of results returned by pagination query. Default value: 20. Maximum value: 100.</p>
         * @type {number || null}
         */
        this.Limit = null;

        /**
         * <p>Filter conditions.<p>The maximum number of elements in the <code>Filters</code> array is 20. If this parameter is not specified, all protected resources under the protection instance are returned.</p><p>Supported filter fields:</p><ul><li><code>ResourceType</code>: Filters by protected resource type. Valid values:<ul><li><code>cvm</code>: CVM instance.</li><li><code>lighthouse</code>: Lighthouse instance.</li><li><code>clb</code>: CLB instance.</li><li><code>eip</code>: EIP.</li><li><code>waf</code>: WAF instance.</li><li><code>teo_l7_domain</code>: EdgeOne domain.</li><li><code>teo_l4_proxy</code>: EdgeOne L4 proxy.</li></ul></li></ul></p>
         * @type {Array.<ProtectionFilter> || null}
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
        this.ProtectionId = 'ProtectionId' in params ? params.ProtectionId : null;
        this.Offset = 'Offset' in params ? params.Offset : null;
        this.Limit = 'Limit' in params ? params.Limit : null;

        if (params.Filters) {
            this.Filters = new Array();
            for (let z in params.Filters) {
                let obj = new ProtectionFilter();
                obj.deserialize(params.Filters[z]);
                this.Filters.push(obj);
            }
        }

    }
}

/**
 * DescribeProtections response structure.
 * @class
 */
class DescribeProtectionsResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Number of protection instances that meet the conditions.</p>
         * @type {number || null}
         */
        this.TotalCount = null;

        /**
         * <p>Detailed information list of protection instances.</p>
         * @type {Array.<ProtectionInfo> || null}
         */
        this.Protections = null;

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
        this.TotalCount = 'TotalCount' in params ? params.TotalCount : null;

        if (params.Protections) {
            this.Protections = new Array();
            for (let z in params.Protections) {
                let obj = new ProtectionInfo();
                obj.deserialize(params.Protections[z]);
                this.Protections.push(obj);
            }
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Unconsumed unblocking quota info of the current account. Users who purchase Anti-DDoS products have a default unblocking quota of 3 resources. The system will reset the unblocking quota count at zero point (UTC+8) time zone each day. Unused unblocking quota on the day will not accumulate to the next day. The unblocking quota for Anti-DDoS Package (Lite) is 3 resources per month and resets monthly.
 * @class
 */
class DDoSUnblockQuota extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Total quota of the number of unblocking times.</p>
         * @type {number || null}
         */
        this.TotalQuota = null;

        /**
         * <p>Total quota used.</p>
         * @type {number || null}
         */
        this.UsedQuota = null;

        /**
         * <p>Start time when the quota takes effect.</p>
         * @type {string || null}
         */
        this.QuotaStartTime = null;

        /**
         * <p>End time when the quota takes effect.</p>
         * @type {string || null}
         */
        this.QuotaEndTime = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.TotalQuota = 'TotalQuota' in params ? params.TotalQuota : null;
        this.UsedQuota = 'UsedQuota' in params ? params.UsedQuota : null;
        this.QuotaStartTime = 'QuotaStartTime' in params ? params.QuotaStartTime : null;
        this.QuotaEndTime = 'QuotaEndTime' in params ? params.QuotaEndTime : null;

    }
}

/**
 * CreateProtection response structure.
 * @class
 */
class CreateProtectionResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Protection instance ID.</p>
         * @type {string || null}
         */
        this.ProtectionId = null;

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
        this.ProtectionId = 'ProtectionId' in params ? params.ProtectionId : null;
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Tag configuration.
 * @class
 */
class TagInfo extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Tag key.</p>
         * @type {string || null}
         */
        this.TagKey = null;

        /**
         * <p>Tag value.</p>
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
        this.TagKey = 'TagKey' in params ? params.TagKey : null;
        this.TagValue = 'TagValue' in params ? params.TagValue : null;

    }
}

/**
 * Detailed information of the protected resource.
 * @class
 */
class ResourceInfo extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Six-segment resource identifier of the protected resource.</p>
         * @type {string || null}
         */
        this.Resource = null;

        /**
         * <p>Protected resource type.</p><p>Valid values:</p><ul><li>cvm: Cloud Virtual Machine</li><li>lighthouse: Lighthouse</li><li>clb: Cloud Load Balancer</li><li>eip: Elastic IP</li><li>waf: Web Application Firewall</li><li>teo_l7_domain: EdgeOne domain</li><li>teo_l4_proxy: EdgeOne L4 proxy</li></ul>
         * @type {string || null}
         */
        this.ResourceType = null;

        /**
         * <p>Protection status of the protected resource.</p><p>Valid values:</p><ul><li>protecting: Protection in progress</li><li>processing: Protection change in progress</li><li>disabling: Protection being disabled</li><li>disabled: Protection disabled</li><li>process_failed: Protection change failed</li><li>disabled_failed: Protection disabling failed</li></ul>
         * @type {string || null}
         */
        this.Status = null;

        /**
         * <p>Region to which the protected resource belongs, for example, <code>ap-beijing</code>.</p><p>If the resource type is EdgeOne-related, valid values of Region are as follows:</p><ul><li>global: Global area.</li><li>mainland: Chinese mainland area.</li><li>overseas: Global area (excluding the Chinese mainland).</li></ul>
         * @type {string || null}
         */
        this.Region = null;

        /**
         * <p>Public access address.</p><ul><li>If the resource type is a cloud asset that provides access through a public IP, the corresponding public IP is returned.</li><li>If the resource type is a cloud asset that provides access through a domain name, the corresponding domain name is returned, for example, <a href="https://www.tencentcloud.com/document/product/214/86948?from_cn_redirect=1">domain-based load balancer instances</a>.</li><li>If the resource type is an EdgeOne L4 proxy or L7 domain, this field is not returned.</li></ul>
         * @type {Array.<string> || null}
         */
        this.PublicAddresses = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Resource = 'Resource' in params ? params.Resource : null;
        this.ResourceType = 'ResourceType' in params ? params.ResourceType : null;
        this.Status = 'Status' in params ? params.Status : null;
        this.Region = 'Region' in params ? params.Region : null;
        this.PublicAddresses = 'PublicAddresses' in params ? params.PublicAddresses : null;

    }
}

/**
 * UnblockResources response structure.
 * @class
 */
class UnblockResourcesResponse extends  AbstractModel {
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
 * DescribeProtectionResources response structure.
 * @class
 */
class DescribeProtectionResourcesResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Total number of protected resources that meet the conditions.</p>
         * @type {number || null}
         */
        this.TotalCount = null;

        /**
         * <p>List of detailed protected resource information.</p>
         * @type {Array.<ResourceInfo> || null}
         */
        this.ResourceInfos = null;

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
        this.TotalCount = 'TotalCount' in params ? params.TotalCount : null;

        if (params.ResourceInfos) {
            this.ResourceInfos = new Array();
            for (let z in params.ResourceInfos) {
                let obj = new ResourceInfo();
                obj.deserialize(params.ResourceInfos[z]);
                this.ResourceInfos.push(obj);
            }
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * DescribeDDoSBlockRecords response structure.
 * @class
 */
class DescribeDDoSBlockRecordsResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Total number of block and unblock records.</p>
         * @type {number || null}
         */
        this.TotalCount = null;

        /**
         * <p>Unblock record.</p>
         * @type {Array.<DDoSBlockRecord> || null}
         */
        this.BlockRecords = null;

        /**
         * <p>Quota information of the number of unblocking times.</p>
         * @type {DDoSUnblockQuota || null}
         */
        this.UnblockQuotaInfo = null;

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
        this.TotalCount = 'TotalCount' in params ? params.TotalCount : null;

        if (params.BlockRecords) {
            this.BlockRecords = new Array();
            for (let z in params.BlockRecords) {
                let obj = new DDoSBlockRecord();
                obj.deserialize(params.BlockRecords[z]);
                this.BlockRecords.push(obj);
            }
        }

        if (params.UnblockQuotaInfo) {
            let obj = new DDoSUnblockQuota();
            obj.deserialize(params.UnblockQuotaInfo)
            this.UnblockQuotaInfo = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * CreateProtection request structure.
 * @class
 */
class CreateProtectionRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Protection instance name.</p><p>Input limit: The protection instance name can contain up to 60 characters and must be unique under the same root account.</p>
         * @type {string || null}
         */
        this.Name = null;

        /**
         * <p>Protection level of the protection instance.</p><p>Valid values:</p><ul><li>advanced: Advanced protection;</li><li>ultimate: Ultimate protection, available only when the current root account has subscribed to any protection capacity add-on.</li></ul><p>Available protection levels vary by subscription plan, and the types of protected resources and protection capacity that can be connected also vary accordingly. For details, see <a href="https://www.tencentcloud.com/document/product/297/137986?from_cn_redirect=1">DDoS Protection Capacity Description</a>.</p>
         * @type {string || null}
         */
        this.ProtectionLevel = null;

        /**
         * <p>Tag. It is used for permission control and cost allocation of protection instances.<p>You need to first create the corresponding tag in the <a href="https://console.tencentcloud.com/tag/taglist">Tag Console</a> before you can pass in the tag key and tag value here.</p></p>
         * @type {Array.<TagInfo> || null}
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
        this.Name = 'Name' in params ? params.Name : null;
        this.ProtectionLevel = 'ProtectionLevel' in params ? params.ProtectionLevel : null;

        if (params.Tags) {
            this.Tags = new Array();
            for (let z in params.Tags) {
                let obj = new TagInfo();
                obj.deserialize(params.Tags[z]);
                this.Tags.push(obj);
            }
        }

    }
}

/**
 * ModifyProtectionResource response structure.
 * @class
 */
class ModifyProtectionResourceResponse extends  AbstractModel {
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
 * Describe key-value pair filter, used for condition filtering query, such as filtering ID, name, status. When multiple Filters exist, the relationship between Filters is logical AND. When the same Filter has multiple Values, the relationship between Values under the same Filter is logical OR.
 * @class
 */
class Filter extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Fields to be filtered. Check corresponding API for specific available values.</p>
         * @type {string || null}
         */
        this.Name = null;

        /**
         * <p>Field's filter value.</p>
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
 * DescribeDDoSBlockRecords request structure.
 * @class
 */
class DescribeDDoSBlockRecordsRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Start time of the query. Support up to data query for the past one year.</p><p>Parameter format: 2026-02-04T11:30:00+08:00.</p>
         * @type {string || null}
         */
        this.StartTime = null;

        /**
         * <p>End time of query. The query time range (EndTime - StartTime) must be less than or equal to 31 days.</p><p>Parameter format: 2026-03-04T11:30:00+08:00.</p>
         * @type {string || null}
         */
        this.EndTime = null;

        /**
         * <p>Filter criteria. The maximum number of Filters.Values is 20. If this parameter is left empty, return the current list of resources blocked under the appid. Detailed filter criteria:</p><ul><li> Resource: Filter by blocked IP or six-segment resource format;</li><li> Status: Filter by blocked resource status.</li></ul><p>When Filters.Name value is Status, Filters.Values valid values:</p><ul><li>Blocked: blocked;</li><li>Unblocking: unblocking;</li><li>Unblocked: unblocked.</li></ul>
         * @type {Array.<Filter> || null}
         */
        this.Filters = null;

        /**
         * <p>Paginated query limit count. Maximum value: 100.</p><p>Default value: 20</p>
         * @type {number || null}
         */
        this.Limit = null;

        /**
         * <p>Paginated query offset.</p><p>Default value: 0.</p>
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
        this.StartTime = 'StartTime' in params ? params.StartTime : null;
        this.EndTime = 'EndTime' in params ? params.EndTime : null;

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
 * Block history
 * @class
 */
class DDoSBlockRecord extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Blocked resources, public IP address, for example:</p><ul><li>Public IP address: 117.175.94.231.</li></ul>
         * @type {string || null}
         */
        this.Resource = null;

        /**
         * <p>The time when it was blocked.</p>
         * @type {string || null}
         */
        this.BlockTime = null;

        /**
         * <p>Blocking and unblocking status.</p><p>Enumeration value:</p><ul><li>Blocked: Blocked;</li><li>Unblocking: Unblocking;</li><li>Unblocked: Unblocked.</li></ul>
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
        this.Resource = 'Resource' in params ? params.Resource : null;
        this.BlockTime = 'BlockTime' in params ? params.BlockTime : null;
        this.Status = 'Status' in params ? params.Status : null;

    }
}

/**
 * ModifyProtection request structure.
 * @class
 */
class ModifyProtectionRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>ID of the protection instance.</p>
         * @type {string || null}
         */
        this.ProtectionId = null;

        /**
         * <p>Name of the protection instance.</p><p>Input limit: The name can contain up to 60 characters and must be unique under the same root account.</p>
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
        this.ProtectionId = 'ProtectionId' in params ? params.ProtectionId : null;
        this.Name = 'Name' in params ? params.Name : null;

    }
}

/**
 * DescribeResourceProtections request structure.
 * @class
 */
class DescribeResourceProtectionsRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Protected resource, which must be in the six-segment resource format. The specific formats are as follows:<ul><li>CVM: <code>qcs::cvm:${region}:uin/${uin}:instance/${InstanceId}</code></li><li>Lighthouse: <code>qcs::lighthouse:${region}:uin/${uin}:instance/${InstanceId}</code></li><li>CLB: <code>qcs::clb:${region}:uin/${uin}:clb/${LoadBalancerId}</code></li><li>EIP: <code>qcs::cvm:${region}:uin/${uin}:eip/${AddressId}</code></li><li>WAF: <code>qcs::waf:${region}:uin/${uin}:waf/${InstanceId}</code></li><li>EdgeOne domain: <code>qcs::teo::uin/${uin}:zone/${ZoneId}/Domain/${Domain}</code></li><li>EdgeOne L4 proxy: <code>qcs::teo::uin/${uin}:zone/${ZoneId}/L4Proxy/${InstanceId}</code></li></ul></p><p>For valid values, see <a href="https://www.tencentcloud.com/document/product/598/67350?from_cn_redirect=1">CAM-enabled APIs</a></p>
         * @type {Array.<string> || null}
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
        this.Resources = 'Resources' in params ? params.Resources : null;

    }
}

/**
 * DescribeResourceProtections response structure.
 * @class
 */
class DescribeResourceProtectionsResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>List of protection instances corresponding to the protected resource. If the resource is not bound to any protection instance, an empty array is returned.</p>
         * @type {Array.<ResourceProtection> || null}
         */
        this.ResourceProtections = null;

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

        if (params.ResourceProtections) {
            this.ResourceProtections = new Array();
            for (let z in params.ResourceProtections) {
                let obj = new ResourceProtection();
                obj.deserialize(params.ResourceProtections[z]);
                this.ResourceProtections.push(obj);
            }
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * UnblockResources request structure.
 * @class
 */
class UnblockResourcesRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>List of resources to apply for unblocking. Supports unblocking based on public IP. You can obtain detailed resource information of blocked resources through the DescribeDDoSBlockRecords API. Parameter example:</p><ul><li>Public IP: 117.175.94.230.</li></ul><p>Input parameter limit: Maximum list length is 10.</p>
         * @type {Array.<string> || null}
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
        this.Resources = 'Resources' in params ? params.Resources : null;

    }
}

/**
 * DescribeProtections request structure.
 * @class
 */
class DescribeProtectionsRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Filter conditions.<p>The maximum number of elements in the <code>Filters</code> array is 20. If this parameter is not specified, all protection instances that the current account has permission to access are returned.</p><p>Supported filter fields:</p><ul><li><code>Name</code>: Filter by protection instance name.</li><li><code>ProtectionId</code>: Filter by protection instance ID.</li><li><code>ProtectionLevel</code>: Filter by protection instance level. Valid values: <ul><li><code>advanced</code>: Advanced protection.</li><li><code>ultimate</code>: Ultimate protection.</li></ul></li><li><code>Status</code>: Filter by protection instance status. Valid values: <ul><li><code>protecting</code>: Protecting.</li><li><code>processing</code>: Changing.</li><li><code>disabling</code>: Isolating or deleting.</li><li><code>disabled</code>: Isolated.</li></ul></li><li><code>TagKey</code>: Filter by tag key.</li><li><code>TagValue</code>: Filter by tag value.</li></ul><p>Filter field names supported for fuzzy query include <code>Name</code>, <code>ProtectionId</code>, <code>ProtectionLevel</code>, <code>Status</code>, <code>TagKey</code>, and <code>TagValue</code>.</p></p>
         * @type {Array.<ProtectionFilter> || null}
         */
        this.Filters = null;

        /**
         * <p>Pagination query offset. Default value: 0.</p>
         * @type {number || null}
         */
        this.Offset = null;

        /**
         * <p>Maximum number of results per page for pagination query. Default value: 20. Maximum value: 100.</p>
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

        if (params.Filters) {
            this.Filters = new Array();
            for (let z in params.Filters) {
                let obj = new ProtectionFilter();
                obj.deserialize(params.Filters[z]);
                this.Filters.push(obj);
            }
        }
        this.Offset = 'Offset' in params ? params.Offset : null;
        this.Limit = 'Limit' in params ? params.Limit : null;

    }
}

module.exports = {
    DeleteProtectionRequest: DeleteProtectionRequest,
    ModifyProtectionResourceRequest: ModifyProtectionResourceRequest,
    ProtectionFilter: ProtectionFilter,
    ModifyProtectionResponse: ModifyProtectionResponse,
    DeleteProtectionResponse: DeleteProtectionResponse,
    ResourceProtection: ResourceProtection,
    ProtectionInfo: ProtectionInfo,
    DescribeProtectionResourcesRequest: DescribeProtectionResourcesRequest,
    DescribeProtectionsResponse: DescribeProtectionsResponse,
    DDoSUnblockQuota: DDoSUnblockQuota,
    CreateProtectionResponse: CreateProtectionResponse,
    TagInfo: TagInfo,
    ResourceInfo: ResourceInfo,
    UnblockResourcesResponse: UnblockResourcesResponse,
    DescribeProtectionResourcesResponse: DescribeProtectionResourcesResponse,
    DescribeDDoSBlockRecordsResponse: DescribeDDoSBlockRecordsResponse,
    CreateProtectionRequest: CreateProtectionRequest,
    ModifyProtectionResourceResponse: ModifyProtectionResourceResponse,
    Filter: Filter,
    DescribeDDoSBlockRecordsRequest: DescribeDDoSBlockRecordsRequest,
    DDoSBlockRecord: DDoSBlockRecord,
    ModifyProtectionRequest: ModifyProtectionRequest,
    DescribeResourceProtectionsRequest: DescribeResourceProtectionsRequest,
    DescribeResourceProtectionsResponse: DescribeResourceProtectionsResponse,
    UnblockResourcesRequest: UnblockResourcesRequest,
    DescribeProtectionsRequest: DescribeProtectionsRequest,

}
