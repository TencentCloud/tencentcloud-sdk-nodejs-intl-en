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
 * Abnormal connection protection configuration.
 * @class
 */
class AbnormalConnectionLimit extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Limit on the number of abnormal connections, which limits the number of abnormal connections from a single source IP at the same time. 0 indicates that the limit is disabled. Value range: 0-4294967295.</p><p>Valid range: [0, 4294967295]</p>
         * @type {number || null}
         */
        this.AbnormalConnectThreshold = null;

        /**
         * <p>Conditions for determining abnormal connections. If any condition is met, it is counted as one abnormal connection.</p>
         * @type {AbnormalConnectCondition || null}
         */
        this.AbnormalConnectCondition = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.AbnormalConnectThreshold = 'AbnormalConnectThreshold' in params ? params.AbnormalConnectThreshold : null;

        if (params.AbnormalConnectCondition) {
            let obj = new AbnormalConnectCondition();
            obj.deserialize(params.AbnormalConnectCondition)
            this.AbnormalConnectCondition = obj;
        }

    }
}

/**
 * Abnormal connection conditions.
 * @class
 */
class AbnormalConnectCondition extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>SYN packet ratio threshold (percentage). 0 indicates that the check is disabled. If the SYN packet ratio in a connection exceeds the configured threshold, the connection is considered abnormal.</p><p>Valid range: [0, 100]</p>
         * @type {number || null}
         */
        this.SynRatioThreshold = null;

        /**
         * <p>SYN packet ratio threshold (percentage). 0 indicates that the check is disabled. If the SYN packet ratio in a connection exceeds the configured threshold, the connection is considered abnormal.</p><p>Valid range: [0, 65535]</p>
         * @type {number || null}
         */
        this.SynCountThreshold = null;

        /**
         * <p>Connection timeout (in seconds). 0 indicates that the check is disabled. If no data is received within the configured timeout period, the connection is considered abnormal.</p><p>Valid range: [0, 65535]</p>
         * @type {number || null}
         */
        this.ConnectTimeout = null;

        /**
         * <p>Whether to enable empty connection protection. If a large number of empty connections are associated with the same client, they are considered abnormal connections.</p><p>Valid values:</p><ul><li>on: Enable</li><li>off: Disable</li></ul>
         * @type {string || null}
         */
        this.EmptyConnection = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.SynRatioThreshold = 'SynRatioThreshold' in params ? params.SynRatioThreshold : null;
        this.SynCountThreshold = 'SynCountThreshold' in params ? params.SynCountThreshold : null;
        this.ConnectTimeout = 'ConnectTimeout' in params ? params.ConnectTimeout : null;
        this.EmptyConnection = 'EmptyConnection' in params ? params.EmptyConnection : null;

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
 * List of port rate limiting rules.
 * @class
 */
class SpeedLimitRules extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>List of port rate limiting rules.</p>
         * @type {Array.<SpeedLimitRule> || null}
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

        if (params.Rules) {
            this.Rules = new Array();
            for (let z in params.Rules) {
                let obj = new SpeedLimitRule();
                obj.deserialize(params.Rules[z]);
                this.Rules.push(obj);
            }
        }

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
 * ModifyDDoSProtectionPolicy request structure.
 * @class
 */
class ModifyDDoSProtectionPolicyRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Protected instance ID.</p>
         * @type {string || null}
         */
        this.ProtectionId = null;

        /**
         * <p>Protection policy.</p><p>Partial modification is supported: For each sub-policy under <code>ProtectionPolicy</code>, sub-policies not passed in the input parameters remain unchanged.</p>
         * @type {ProtectionPolicy || null}
         */
        this.ProtectionPolicy = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.ProtectionId = 'ProtectionId' in params ? params.ProtectionId : null;

        if (params.ProtectionPolicy) {
            let obj = new ProtectionPolicy();
            obj.deserialize(params.ProtectionPolicy)
            this.ProtectionPolicy = obj;
        }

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
 * DescribeDDoSProtectionPolicy request structure.
 * @class
 */
class DescribeDDoSProtectionPolicyRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Protection instance ID.</p>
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
 * Feature filtering rule.
 * @class
 */
class PacketFilterRule extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Action to perform after a match.</p><p>Valid values:</p><ul><li>drop: Drop the traffic.</li><li>allow: Allow the traffic.</li><li>drop_and_block: Drop the traffic and block the source.</li><li>forward: Continue protection, that is, continue to execute the next protection sub-policy instead of other rules in feature filtering.</li></ul>
         * @type {string || null}
         */
        this.Action = null;

        /**
         * <p>Protocol type.</p><p>Valid values:</p><ul><li>tcp: TCP protocol.</li><li>udp: UDP protocol.</li><li>all: All protocols.</li></ul>
         * @type {string || null}
         */
        this.Protocol = null;

        /**
         * <p>Packet length range.</p>
         * @type {SizeRange || null}
         */
        this.PacketSizeRange = null;

        /**
         * <p>Source port range.</p>
         * @type {PortRange || null}
         */
        this.SourcePortRange = null;

        /**
         * <p>Destination port range.</p>
         * @type {PortRange || null}
         */
        this.DestinationPortRange = null;

        /**
         * <p>List of packet matching conditions.</p>
         * @type {Array.<PacketFilterCondition> || null}
         */
        this.PacketFilterConditions = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Action = 'Action' in params ? params.Action : null;
        this.Protocol = 'Protocol' in params ? params.Protocol : null;

        if (params.PacketSizeRange) {
            let obj = new SizeRange();
            obj.deserialize(params.PacketSizeRange)
            this.PacketSizeRange = obj;
        }

        if (params.SourcePortRange) {
            let obj = new PortRange();
            obj.deserialize(params.SourcePortRange)
            this.SourcePortRange = obj;
        }

        if (params.DestinationPortRange) {
            let obj = new PortRange();
            obj.deserialize(params.DestinationPortRange)
            this.DestinationPortRange = obj;
        }

        if (params.PacketFilterConditions) {
            this.PacketFilterConditions = new Array();
            for (let z in params.PacketFilterConditions) {
                let obj = new PacketFilterCondition();
                obj.deserialize(params.PacketFilterConditions[z]);
                this.PacketFilterConditions.push(obj);
            }
        }

    }
}

/**
 * Protocol blocking configuration.
 * @class
 */
class ProtocolBlockingConfig extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>TCP protocol blocking.</p><p>Valid values:</p><ul><li>on: Enable</li><li>off: Disable</li></ul>
         * @type {string || null}
         */
        this.TCPProtocol = null;

        /**
         * <p>UDP protocol blocking.</p><p>Valid values:</p><ul><li>on: Enable</li><li>off: Disable</li></ul>
         * @type {string || null}
         */
        this.UDPProtocol = null;

        /**
         * <p>ICMP protocol blocking.</p><p>Valid values:</p><ul><li>on: Enable</li><li>off: Disable</li></ul>
         * @type {string || null}
         */
        this.ICMPProtocol = null;

        /**
         * <p>Blocking of other protocols (protocols other than TCP/UDP/ICMP).</p><p>Valid values:</p><ul><li>on: Enable</li><li>off: Disable</li></ul>
         * @type {string || null}
         */
        this.OtherProtocol = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.TCPProtocol = 'TCPProtocol' in params ? params.TCPProtocol : null;
        this.UDPProtocol = 'UDPProtocol' in params ? params.UDPProtocol : null;
        this.ICMPProtocol = 'ICMPProtocol' in params ? params.ICMPProtocol : null;
        this.OtherProtocol = 'OtherProtocol' in params ? params.OtherProtocol : null;

    }
}

/**
 * Packet matching condition.
 * @class
 */
class PacketFilterCondition extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Start position of packet matching.</p><p>Valid values:</p><ul><li>ip_header: Match from the IP header.</li><li>transport_header: Match from the TCP/UDP header.</li><li>payload: Match from the application-layer payload.</li></ul>
         * @type {string || null}
         */
        this.MatchBegin = null;

        /**
         * <p>Packet matching content.</p>
         * @type {PacketMatchContent || null}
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
        this.MatchBegin = 'MatchBegin' in params ? params.MatchBegin : null;

        if (params.Content) {
            let obj = new PacketMatchContent();
            obj.deserialize(params.Content)
            this.Content = obj;
        }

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
 * Value range.
 * @class
 */
class SizeRange extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Minimum value.</p><p>When it is equal to <code>Max</code>, it indicates a single value.</p>
         * @type {number || null}
         */
        this.Min = null;

        /**
         * <p>Maximum value.</p>
         * @type {number || null}
         */
        this.Max = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Min = 'Min' in params ? params.Min : null;
        this.Max = 'Max' in params ? params.Max : null;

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
 * DescribeDDoSProtectionPolicy response structure.
 * @class
 */
class DescribeDDoSProtectionPolicyResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>DDoS protection policy.</p>
         * @type {ProtectionPolicy || null}
         */
        this.ProtectionPolicy = null;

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

        if (params.ProtectionPolicy) {
            let obj = new ProtectionPolicy();
            obj.deserialize(params.ProtectionPolicy)
            this.ProtectionPolicy = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * DDoS default protection configuration, which is used to set the sensitivity level of the cleansing policy.
 * @class
 */
class DefaultProtectionConfig extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>DDoS protection sensitivity level configuration, which determines the sensitivity of the cleansing policy.</p><p>Valid values:</p><ul><li>high: High sensitivity. The cleansing policy is relatively strict. It is recommended when attack traffic passes through in normal mode.</li><li>medium: Medium sensitivity (default). The cleansing policy is suitable for most services and can effectively protect against common attacks.</li><li>low: Low sensitivity. The cleansing policy is relatively loose and only protects against attack packets with clear attack characteristics.</li></ul><p>For details, see <a href="https://www.tencentcloud.com/document/product/297/139103?from_cn_redirect=1">Protection Policies for Each Protection Sensitivity Level</a>.</p>
         * @type {string || null}
         */
        this.SensitivityLevel = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.SensitivityLevel = 'SensitivityLevel' in params ? params.SensitivityLevel : null;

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
 * L3/4 DDoS protection policy of the protection instance.
 * @class
 */
class ProtectionPolicy extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Default protection configuration.</p>
         * @type {DefaultProtectionConfig || null}
         */
        this.DefaultProtection = null;

        /**
         * <p>List of IP allowlist and blocklist rules.</p>
         * @type {IPACLRules || null}
         */
        this.IPACLRules = null;

        /**
         * <p>List of port filtering rules.</p>
         * @type {PortACLRules || null}
         */
        this.PortACLRules = null;

        /**
         * <p>List of rate limiting rules.</p>
         * @type {SpeedLimitRules || null}
         */
        this.SpeedLimitRules = null;

        /**
         * <p>List of packet feature filtering rules.</p>
         * @type {PacketFilterRules || null}
         */
        this.PacketFilterRules = null;

        /**
         * <p>Region blocking configuration.</p>
         * @type {GeoBlockingConfig || null}
         */
        this.GeoBlocking = null;

        /**
         * <p>Protocol blocking configuration.</p>
         * @type {ProtocolBlockingConfig || null}
         */
        this.ProtocolBlocking = null;

        /**
         * <p>Connection attack protection configuration.</p>
         * @type {ConnectionProtectionConfig || null}
         */
        this.ConnectionProtection = null;

        /**
         * <p>Traffic signature configuration.</p>
         * @type {TrafficSignatureConfig || null}
         */
        this.TrafficSignature = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }

        if (params.DefaultProtection) {
            let obj = new DefaultProtectionConfig();
            obj.deserialize(params.DefaultProtection)
            this.DefaultProtection = obj;
        }

        if (params.IPACLRules) {
            let obj = new IPACLRules();
            obj.deserialize(params.IPACLRules)
            this.IPACLRules = obj;
        }

        if (params.PortACLRules) {
            let obj = new PortACLRules();
            obj.deserialize(params.PortACLRules)
            this.PortACLRules = obj;
        }

        if (params.SpeedLimitRules) {
            let obj = new SpeedLimitRules();
            obj.deserialize(params.SpeedLimitRules)
            this.SpeedLimitRules = obj;
        }

        if (params.PacketFilterRules) {
            let obj = new PacketFilterRules();
            obj.deserialize(params.PacketFilterRules)
            this.PacketFilterRules = obj;
        }

        if (params.GeoBlocking) {
            let obj = new GeoBlockingConfig();
            obj.deserialize(params.GeoBlocking)
            this.GeoBlocking = obj;
        }

        if (params.ProtocolBlocking) {
            let obj = new ProtocolBlockingConfig();
            obj.deserialize(params.ProtocolBlocking)
            this.ProtocolBlocking = obj;
        }

        if (params.ConnectionProtection) {
            let obj = new ConnectionProtectionConfig();
            obj.deserialize(params.ConnectionProtection)
            this.ConnectionProtection = obj;
        }

        if (params.TrafficSignature) {
            let obj = new TrafficSignatureConfig();
            obj.deserialize(params.TrafficSignature)
            this.TrafficSignature = obj;
        }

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
 * Region blocking configuration.
 * @class
 */
class GeoBlockingConfig extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>List of regions to block. Two-letter codes compliant with the <a href="https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2"> ISO 3166-1 alpha-2 </a> standard are used.</p>
         * @type {Array.<string> || null}
         */
        this.GeoCode = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GeoCode = 'GeoCode' in params ? params.GeoCode : null;

    }
}

/**
 * Port filtering rules.
 * @class
 */
class PortACLRule extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Source port range.</p>
         * @type {PortRange || null}
         */
        this.SourcePortRange = null;

        /**
         * <p>Destination port range.</p>
         * @type {PortRange || null}
         */
        this.DestinationPortRange = null;

        /**
         * <p>Protocol type.</p><p>Valid values:</p><ul><li>all: All protocols.</li><li>tcp: TCP protocol.</li><li>udp: UDP protocol.</li></ul>
         * @type {string || null}
         */
        this.Protocol = null;

        /**
         * <p>Action.</p><p>Valid values:</p><ul><li>drop: Drop.</li><li>allow: Allow.</li><li>forward: Continue protection, that is, continue to execute the next protection sub-policy module instead of other rules in port filtering.</li></ul>
         * @type {string || null}
         */
        this.Action = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }

        if (params.SourcePortRange) {
            let obj = new PortRange();
            obj.deserialize(params.SourcePortRange)
            this.SourcePortRange = obj;
        }

        if (params.DestinationPortRange) {
            let obj = new PortRange();
            obj.deserialize(params.DestinationPortRange)
            this.DestinationPortRange = obj;
        }
        this.Protocol = 'Protocol' in params ? params.Protocol : null;
        this.Action = 'Action' in params ? params.Action : null;

    }
}

/**
 * Packet matching content.
 * @class
 */
class PacketMatchContent extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Format type of the match Value.</p><p>Valid values:</p><ul><li>string: Plaintext string.</li><li>hex: Hexadecimal string.</li></ul>
         * @type {string || null}
         */
        this.Type = null;

        /**
         * <p>Match value. When Type=string, it is a plaintext string, for example, <code>GET /index</code>; When Type=hex, it is a hexadecimal string, for example, <code>0x7e2f68656c6c6f</code>.</p>
         * @type {string || null}
         */
        this.Value = null;

        /**
         * <p>Match start offset, calculated from the match start position (MatchBegin).</p><p>Value range: [0, 1500]</p><p>Unit: byte</p>
         * @type {number || null}
         */
        this.Offset = null;

        /**
         * <p>Inspection depth, that is, the maximum number of bytes to inspect starting from Offset.</p><p>Value range: [0, 1500]</p><p>Unit: byte</p>
         * @type {number || null}
         */
        this.Depth = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Type = 'Type' in params ? params.Type : null;
        this.Value = 'Value' in params ? params.Value : null;
        this.Offset = 'Offset' in params ? params.Offset : null;
        this.Depth = 'Depth' in params ? params.Depth : null;

    }
}

/**
 * Port range.
 * @class
 */
class PortRange extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Start port.</p><p>Value range: [1, 65535]</p><p>When it is the same as <code>ToPort</code>, it indicates a single port.</p>
         * @type {number || null}
         */
        this.FromPort = null;

        /**
         * <p>End port.</p><p>Value range: [1, 65535]</p>
         * @type {number || null}
         */
        this.ToPort = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.FromPort = 'FromPort' in params ? params.FromPort : null;
        this.ToPort = 'ToPort' in params ? params.ToPort : null;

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
 * List of port filtering rules.
 * @class
 */
class PortACLRules extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>List of port filtering rules.</p>
         * @type {Array.<PortACLRule> || null}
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

        if (params.Rules) {
            this.Rules = new Array();
            for (let z in params.Rules) {
                let obj = new PortACLRule();
                obj.deserialize(params.Rules[z]);
                this.Rules.push(obj);
            }
        }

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
 * Connection attack protection configuration.
 * @class
 */
class ConnectionProtectionConfig extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Limit on the number of new connections per second from a source IP. 0 indicates no limit (disabled), and a value greater than 0 enables the limit. New connections are limited after the threshold is reached.</p><p>Value range: [0, 4294967295]</p>
         * @type {number || null}
         */
        this.SourceIPNewConnectionLimit = null;

        /**
         * <p>Limit on the number of concurrent connections from a source IP. 0 indicates no limit (disabled), and a value greater than 0 enables the limit. New connections are limited after the threshold is reached.</p><p>Value range: [0, 4294967295]</p>
         * @type {number || null}
         */
        this.SourceIPConcurrentConnectionLimit = null;

        /**
         * <p>Limit on the number of new connections per second to a destination IP. 0 indicates no limit (disabled), and a value greater than 0 enables the limit. New connections are limited after the threshold is reached.</p><p>Value range: [0, 4294967295]</p>
         * @type {number || null}
         */
        this.DestinationIPNewConnectionLimit = null;

        /**
         * <p>Limit on the number of concurrent connections to a destination IP. 0 indicates no limit (disabled), and a value greater than 0 enables the limit. New connections are limited after the threshold is reached.</p><p>Value range: [0, 4294967295]</p>
         * @type {number || null}
         */
        this.DestinationIPConcurrentConnectionLimit = null;

        /**
         * <p>Limit on abnormal connections from a source IP.</p>
         * @type {AbnormalConnectionLimit || null}
         */
        this.AbnormalConnectionLimit = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.SourceIPNewConnectionLimit = 'SourceIPNewConnectionLimit' in params ? params.SourceIPNewConnectionLimit : null;
        this.SourceIPConcurrentConnectionLimit = 'SourceIPConcurrentConnectionLimit' in params ? params.SourceIPConcurrentConnectionLimit : null;
        this.DestinationIPNewConnectionLimit = 'DestinationIPNewConnectionLimit' in params ? params.DestinationIPNewConnectionLimit : null;
        this.DestinationIPConcurrentConnectionLimit = 'DestinationIPConcurrentConnectionLimit' in params ? params.DestinationIPConcurrentConnectionLimit : null;

        if (params.AbnormalConnectionLimit) {
            let obj = new AbnormalConnectionLimit();
            obj.deserialize(params.AbnormalConnectionLimit)
            this.AbnormalConnectionLimit = obj;
        }

    }
}

/**
 * Traffic signature verification configuration.
 * @class
 */
class TrafficSignatureConfig extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Switch for traffic signature configuration.</p>
         * @type {string || null}
         */
        this.Switch = null;

        /**
         * <p>Traffic signature key.</p>
         * @type {Array.<string> || null}
         */
        this.TrafficSignatureKeys = null;

        /**
         * <p>Port range for UDP protocol verification. Multiple ports or port ranges are supported.</p>
         * @type {Array.<PortRange> || null}
         */
        this.UdpCheckPortRanges = null;

        /**
         * <p>Port range for TCP protocol verification. Multiple ports or port ranges are supported.</p>
         * @type {Array.<PortRange> || null}
         */
        this.TcpCheckPortRanges = null;

        /**
         * <p>Start offset of the signature in the packet payload for the UDP protocol. The offset ranges from 0 to 100 bytes. Default value: 0.</p>
         * @type {number || null}
         */
        this.UdpTrafficSignatureOffset = null;

        /**
         * <p>Start offset of the signature in the packet payload for the TCP protocol. The offset ranges from 0 to 100 bytes. Default value: 0.</p>
         * @type {number || null}
         */
        this.TcpTrafficSignatureOffset = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Switch = 'Switch' in params ? params.Switch : null;
        this.TrafficSignatureKeys = 'TrafficSignatureKeys' in params ? params.TrafficSignatureKeys : null;

        if (params.UdpCheckPortRanges) {
            this.UdpCheckPortRanges = new Array();
            for (let z in params.UdpCheckPortRanges) {
                let obj = new PortRange();
                obj.deserialize(params.UdpCheckPortRanges[z]);
                this.UdpCheckPortRanges.push(obj);
            }
        }

        if (params.TcpCheckPortRanges) {
            this.TcpCheckPortRanges = new Array();
            for (let z in params.TcpCheckPortRanges) {
                let obj = new PortRange();
                obj.deserialize(params.TcpCheckPortRanges[z]);
                this.TcpCheckPortRanges.push(obj);
            }
        }
        this.UdpTrafficSignatureOffset = 'UdpTrafficSignatureOffset' in params ? params.UdpTrafficSignatureOffset : null;
        this.TcpTrafficSignatureOffset = 'TcpTrafficSignatureOffset' in params ? params.TcpTrafficSignatureOffset : null;

    }
}

/**
 * List of IP allowlist and blocklist rules.
 * @class
 */
class IPACLRules extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>List of IP allowlist and blocklist rules.</p>
         * @type {Array.<IPACLRule> || null}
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

        if (params.Rules) {
            this.Rules = new Array();
            for (let z in params.Rules) {
                let obj = new IPACLRule();
                obj.deserialize(params.Rules[z]);
                this.Rules.push(obj);
            }
        }

    }
}

/**
 * IP allowlist and blocklist rule.
 * @class
 */
class IPACLRule extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Action.</p><p>Valid values:</p><ul><li>drop: blocklist (block).</li><li>allow: allowlist (allow).</li></ul>
         * @type {string || null}
         */
        this.Action = null;

        /**
         * <p>IP list.</p><p>Format: IPv4, IPv6, and CIDR formats are supported.</p>
         * @type {Array.<string> || null}
         */
        this.IPs = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Action = 'Action' in params ? params.Action : null;
        this.IPs = 'IPs' in params ? params.IPs : null;

    }
}

/**
 * List of feature filtering rules.
 * @class
 */
class PacketFilterRules extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>List of feature filtering rules.</p>
         * @type {Array.<PacketFilterRule> || null}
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

        if (params.Rules) {
            this.Rules = new Array();
            for (let z in params.Rules) {
                let obj = new PacketFilterRule();
                obj.deserialize(params.Rules[z]);
                this.Rules.push(obj);
            }
        }

    }
}

/**
 * ModifyDDoSProtectionPolicy response structure.
 * @class
 */
class ModifyDDoSProtectionPolicyResponse extends  AbstractModel {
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
 * Port rate limiting rule.
 * @class
 */
class SpeedLimitRule extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>IP protocol number. For valid values, see <a href="https://en.wikipedia.org/wiki/List_of_IP_protocol_numbers">List of IP protocol numbers</a>.</p><p>Format: a number in the range of 0-255. A single IP protocol number or an IP protocol number range is supported.</p><p><code>0-255</code> indicates all protocols.</p>
         * @type {Array.<string> || null}
         */
        this.IPProtocolNumbers = null;

        /**
         * <p>List of destination port ranges.</p>
         * @type {Array.<PortRange> || null}
         */
        this.DestinationPortRanges = null;

        /**
         * <p>Rate limiting aggregation dimension.</p><p>Valid values:</p><ul><li>destination_ip: Aggregates by destination IP.</li><li>source_destination_ip: Aggregates by source IP + destination IP.</li></ul>
         * @type {string || null}
         */
        this.Mode = null;

        /**
         * <p>Traffic bandwidth limit.</p><p>Value range: [0, 4294967295]</p><p>Unit: bps</p><p>0 indicates no limit. At least one of BandwidthLimit and PacketRateLimit must be set to a value greater than 0.</p>
         * @type {number || null}
         */
        this.BandwidthLimit = null;

        /**
         * <p>Packet rate limit.</p><p>Value range: [0, 4294967295]</p><p>Unit: pps</p><p>0 indicates no limit. At least one of BandwidthLimit and PacketRateLimit must be set to a value greater than 0.</p>
         * @type {number || null}
         */
        this.PacketRateLimit = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.IPProtocolNumbers = 'IPProtocolNumbers' in params ? params.IPProtocolNumbers : null;

        if (params.DestinationPortRanges) {
            this.DestinationPortRanges = new Array();
            for (let z in params.DestinationPortRanges) {
                let obj = new PortRange();
                obj.deserialize(params.DestinationPortRanges[z]);
                this.DestinationPortRanges.push(obj);
            }
        }
        this.Mode = 'Mode' in params ? params.Mode : null;
        this.BandwidthLimit = 'BandwidthLimit' in params ? params.BandwidthLimit : null;
        this.PacketRateLimit = 'PacketRateLimit' in params ? params.PacketRateLimit : null;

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

module.exports = {
    DeleteProtectionRequest: DeleteProtectionRequest,
    ModifyProtectionResourceRequest: ModifyProtectionResourceRequest,
    AbnormalConnectionLimit: AbnormalConnectionLimit,
    AbnormalConnectCondition: AbnormalConnectCondition,
    ProtectionFilter: ProtectionFilter,
    SpeedLimitRules: SpeedLimitRules,
    ModifyProtectionResponse: ModifyProtectionResponse,
    ResourceProtection: ResourceProtection,
    ModifyDDoSProtectionPolicyRequest: ModifyDDoSProtectionPolicyRequest,
    DeleteProtectionResponse: DeleteProtectionResponse,
    DescribeDDoSProtectionPolicyRequest: DescribeDDoSProtectionPolicyRequest,
    PacketFilterRule: PacketFilterRule,
    ProtocolBlockingConfig: ProtocolBlockingConfig,
    PacketFilterCondition: PacketFilterCondition,
    ProtectionInfo: ProtectionInfo,
    TagInfo: TagInfo,
    DescribeProtectionResourcesRequest: DescribeProtectionResourcesRequest,
    SizeRange: SizeRange,
    DescribeProtectionsResponse: DescribeProtectionsResponse,
    DDoSUnblockQuota: DDoSUnblockQuota,
    CreateProtectionResponse: CreateProtectionResponse,
    DescribeDDoSProtectionPolicyResponse: DescribeDDoSProtectionPolicyResponse,
    DefaultProtectionConfig: DefaultProtectionConfig,
    ResourceInfo: ResourceInfo,
    ProtectionPolicy: ProtectionPolicy,
    DescribeProtectionResourcesResponse: DescribeProtectionResourcesResponse,
    DescribeDDoSBlockRecordsResponse: DescribeDDoSBlockRecordsResponse,
    GeoBlockingConfig: GeoBlockingConfig,
    PortACLRule: PortACLRule,
    PacketMatchContent: PacketMatchContent,
    PortRange: PortRange,
    CreateProtectionRequest: CreateProtectionRequest,
    DescribeProtectionsRequest: DescribeProtectionsRequest,
    Filter: Filter,
    UnblockResourcesResponse: UnblockResourcesResponse,
    ModifyProtectionResourceResponse: ModifyProtectionResourceResponse,
    PortACLRules: PortACLRules,
    DescribeDDoSBlockRecordsRequest: DescribeDDoSBlockRecordsRequest,
    ConnectionProtectionConfig: ConnectionProtectionConfig,
    TrafficSignatureConfig: TrafficSignatureConfig,
    IPACLRules: IPACLRules,
    IPACLRule: IPACLRule,
    PacketFilterRules: PacketFilterRules,
    ModifyDDoSProtectionPolicyResponse: ModifyDDoSProtectionPolicyResponse,
    DDoSBlockRecord: DDoSBlockRecord,
    ModifyProtectionRequest: ModifyProtectionRequest,
    DescribeResourceProtectionsRequest: DescribeResourceProtectionsRequest,
    UnblockResourcesRequest: UnblockResourcesRequest,
    SpeedLimitRule: SpeedLimitRule,
    DescribeResourceProtectionsResponse: DescribeResourceProtectionsResponse,

}
