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
const DeleteProtectionRequest = models.DeleteProtectionRequest;
const ModifyProtectionResourceRequest = models.ModifyProtectionResourceRequest;
const AbnormalConnectionLimit = models.AbnormalConnectionLimit;
const AbnormalConnectCondition = models.AbnormalConnectCondition;
const ProtectionFilter = models.ProtectionFilter;
const SpeedLimitRules = models.SpeedLimitRules;
const ModifyProtectionResponse = models.ModifyProtectionResponse;
const ResourceProtection = models.ResourceProtection;
const ModifyDDoSProtectionPolicyRequest = models.ModifyDDoSProtectionPolicyRequest;
const DeleteProtectionResponse = models.DeleteProtectionResponse;
const DescribeDDoSProtectionPolicyRequest = models.DescribeDDoSProtectionPolicyRequest;
const PacketFilterRule = models.PacketFilterRule;
const ProtocolBlockingConfig = models.ProtocolBlockingConfig;
const PacketFilterCondition = models.PacketFilterCondition;
const ProtectionInfo = models.ProtectionInfo;
const TagInfo = models.TagInfo;
const DescribeProtectionResourcesRequest = models.DescribeProtectionResourcesRequest;
const SizeRange = models.SizeRange;
const DescribeProtectionsResponse = models.DescribeProtectionsResponse;
const DDoSUnblockQuota = models.DDoSUnblockQuota;
const CreateProtectionResponse = models.CreateProtectionResponse;
const DescribeDDoSProtectionPolicyResponse = models.DescribeDDoSProtectionPolicyResponse;
const DefaultProtectionConfig = models.DefaultProtectionConfig;
const ResourceInfo = models.ResourceInfo;
const ProtectionPolicy = models.ProtectionPolicy;
const DescribeProtectionResourcesResponse = models.DescribeProtectionResourcesResponse;
const DescribeDDoSBlockRecordsResponse = models.DescribeDDoSBlockRecordsResponse;
const GeoBlockingConfig = models.GeoBlockingConfig;
const PortACLRule = models.PortACLRule;
const PacketMatchContent = models.PacketMatchContent;
const PortRange = models.PortRange;
const CreateProtectionRequest = models.CreateProtectionRequest;
const DescribeProtectionsRequest = models.DescribeProtectionsRequest;
const Filter = models.Filter;
const UnblockResourcesResponse = models.UnblockResourcesResponse;
const ModifyProtectionResourceResponse = models.ModifyProtectionResourceResponse;
const PortACLRules = models.PortACLRules;
const DescribeDDoSBlockRecordsRequest = models.DescribeDDoSBlockRecordsRequest;
const ConnectionProtectionConfig = models.ConnectionProtectionConfig;
const TrafficSignatureConfig = models.TrafficSignatureConfig;
const IPACLRules = models.IPACLRules;
const IPACLRule = models.IPACLRule;
const PacketFilterRules = models.PacketFilterRules;
const ModifyDDoSProtectionPolicyResponse = models.ModifyDDoSProtectionPolicyResponse;
const DDoSBlockRecord = models.DDoSBlockRecord;
const ModifyProtectionRequest = models.ModifyProtectionRequest;
const DescribeResourceProtectionsRequest = models.DescribeResourceProtectionsRequest;
const UnblockResourcesRequest = models.UnblockResourcesRequest;
const SpeedLimitRule = models.SpeedLimitRule;
const DescribeResourceProtectionsResponse = models.DescribeResourceProtectionsResponse;


/**
 * antiddos client
 * @class
 */
class AntiddosClient extends AbstractClient {

    constructor(credential, region, profile) {
        super("antiddos.intl.tencentcloudapi.com", "2025-09-03", credential, region, profile);
    }
    
    /**
     * Query block unblock records and unblocking quota info.
     * @param {DescribeDDoSBlockRecordsRequest} req
     * @param {function(string, DescribeDDoSBlockRecordsResponse):void} cb
     * @public
     */
    DescribeDDoSBlockRecords(req, cb) {
        let resp = new DescribeDDoSBlockRecordsResponse();
        this.request("DescribeDDoSBlockRecords", req, resp, cb);
    }

    /**
     * <p>This API is used to delete a protection instance.</p>
<p>After deletion, the protection instance and its bound protection policies will no longer take effect. Ensure that no protected resources are in use in the protection instance, or rebind the protected resources to another protection instance in advance.</p>
     * @param {DeleteProtectionRequest} req
     * @param {function(string, DeleteProtectionResponse):void} cb
     * @public
     */
    DeleteProtection(req, cb) {
        let resp = new DeleteProtectionResponse();
        this.request("DeleteProtection", req, resp, cb);
    }

    /**
     * <p>This API is used to query the DDoS Defender protection instance currently bound to a cloud resource by the six-segment resource format.</p>
     * @param {DescribeResourceProtectionsRequest} req
     * @param {function(string, DescribeResourceProtectionsResponse):void} cb
     * @public
     */
    DescribeResourceProtections(req, cb) {
        let resp = new DescribeResourceProtectionsResponse();
        this.request("DescribeResourceProtections", req, resp, cb);
    }

    /**
     * <p>This API is used to query the DDoS Defender protection instances that the current account has permission to access by filter conditions, with pagination supported.</p>
     * @param {DescribeProtectionsRequest} req
     * @param {function(string, DescribeProtectionsResponse):void} cb
     * @public
     */
    DescribeProtections(req, cb) {
        let resp = new DescribeProtectionsResponse();
        this.request("DescribeProtections", req, resp, cb);
    }

    /**
     * Apply for unblocking resources. You can obtain the unblocking status of resources through the DescribeDDoSBlockRecords API.
     * @param {UnblockResourcesRequest} req
     * @param {function(string, UnblockResourcesResponse):void} cb
     * @public
     */
    UnblockResources(req, cb) {
        let resp = new UnblockResourcesResponse();
        this.request("UnblockResources", req, resp, cb);
    }

    /**
     * <p>This API is used to create a DDoS Defender protection instance.</p><p>A protection instance is the basic unit that carries protection policies and protected resources in DDoS Defender. After creation, you can configure protection policies in the instance and bind cloud resources that need protection.</p><p><strong>Prerequisites:</strong> The current Tencent Cloud root account has subscribed to a DDoS Defender plan. For details, see <a href="https://www.tencentcloud.com/document/product/297/137989?from_cn_redirect=1">Purchase Guide</a>.</p>
     * @param {CreateProtectionRequest} req
     * @param {function(string, CreateProtectionResponse):void} cb
     * @public
     */
    CreateProtection(req, cb) {
        let resp = new CreateProtectionResponse();
        this.request("CreateProtection", req, resp, cb);
    }

    /**
     * <p>This API is used to query the details of L3/4 DDoS protection policies under a protection instance by instance ID.</p>
     * @param {DescribeDDoSProtectionPolicyRequest} req
     * @param {function(string, DescribeDDoSProtectionPolicyResponse):void} cb
     * @public
     */
    DescribeDDoSProtectionPolicy(req, cb) {
        let resp = new DescribeDDoSProtectionPolicyResponse();
        this.request("DescribeDDoSProtectionPolicy", req, resp, cb);
    }

    /**
     * <p>This API is used to modify the protected resources of a protection instance.</p><p>This API is used to add, replace, or remove protected resources (that is, cloud resources bound to the instance for protection) in a protection instance.</p>
     * @param {ModifyProtectionResourceRequest} req
     * @param {function(string, ModifyProtectionResourceResponse):void} cb
     * @public
     */
    ModifyProtectionResource(req, cb) {
        let resp = new ModifyProtectionResourceResponse();
        this.request("ModifyProtectionResource", req, resp, cb);
    }

    /**
     * This API is used to modify a protection instance. You can modify the name of the protection instance.
     * @param {ModifyProtectionRequest} req
     * @param {function(string, ModifyProtectionResponse):void} cb
     * @public
     */
    ModifyProtection(req, cb) {
        let resp = new ModifyProtectionResponse();
        this.request("ModifyProtection", req, resp, cb);
    }

    /**
     * <p>This API is used to query the protected resources bound to a protection instance by the protection instance ID. Pagination and filtering by resource type are supported.</p>
     * @param {DescribeProtectionResourcesRequest} req
     * @param {function(string, DescribeProtectionResourcesResponse):void} cb
     * @public
     */
    DescribeProtectionResources(req, cb) {
        let resp = new DescribeProtectionResourcesResponse();
        this.request("DescribeProtectionResources", req, resp, cb);
    }

    /**
     * <p>This API is used to modify the L3/4 DDoS protection policy of a protection instance by the protection instance ID.</p>
     * @param {ModifyDDoSProtectionPolicyRequest} req
     * @param {function(string, ModifyDDoSProtectionPolicyResponse):void} cb
     * @public
     */
    ModifyDDoSProtectionPolicy(req, cb) {
        let resp = new ModifyDDoSProtectionPolicyResponse();
        this.request("ModifyDDoSProtectionPolicy", req, resp, cb);
    }


}
module.exports = AntiddosClient;
