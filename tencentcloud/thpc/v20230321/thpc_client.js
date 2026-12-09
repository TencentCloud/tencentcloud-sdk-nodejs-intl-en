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
const InquirePriceModifyWorkspacesChargeTypeRequest = models.InquirePriceModifyWorkspacesChargeTypeRequest;
const LoginSettings = models.LoginSettings;
const EnhancedService = models.EnhancedService;
const RunAutomationServiceEnabled = models.RunAutomationServiceEnabled;
const CreateWorkspacesResponse = models.CreateWorkspacesResponse;
const ModifyWorkspacesRenewFlagRequest = models.ModifyWorkspacesRenewFlagRequest;
const SpaceVirtualPrivateCloud = models.SpaceVirtualPrivateCloud;
const RunSecurityServiceEnabled = models.RunSecurityServiceEnabled;
const SpacePlacement = models.SpacePlacement;
const ItemPrice = models.ItemPrice;
const InquirePriceModifyWorkspacesChargeTypeResponse = models.InquirePriceModifyWorkspacesChargeTypeResponse;
const Price = models.Price;
const CreateWorkspacesRequest = models.CreateWorkspacesRequest;
const ModifyWorkspacesRenewFlagResponse = models.ModifyWorkspacesRenewFlagResponse;
const SpaceSystemDisk = models.SpaceSystemDisk;
const TagSpecification = models.TagSpecification;
const Placement = models.Placement;
const ModifyWorkspacesAttributeRequest = models.ModifyWorkspacesAttributeRequest;
const Filter = models.Filter;
const TerminateWorkspacesResponse = models.TerminateWorkspacesResponse;
const RunMonitorServiceEnabled = models.RunMonitorServiceEnabled;
const ModifyWorkspacesChargeTypeResponse = models.ModifyWorkspacesChargeTypeResponse;
const ModifyWorkspacesChargeTypeRequest = models.ModifyWorkspacesChargeTypeRequest;
const SpaceInfo = models.SpaceInfo;
const TerminateWorkspacesRequest = models.TerminateWorkspacesRequest;
const ModifyWorkspacesAttributeResponse = models.ModifyWorkspacesAttributeResponse;
const SpaceChargePrepaid = models.SpaceChargePrepaid;
const DescribeWorkspacesResponse = models.DescribeWorkspacesResponse;
const Tag = models.Tag;
const SpaceInternetAccessible = models.SpaceInternetAccessible;
const SpaceDataDisk = models.SpaceDataDisk;
const DescribeWorkspacesRequest = models.DescribeWorkspacesRequest;


/**
 * thpc client
 * @class
 */
class ThpcClient extends AbstractClient {

    constructor(credential, region, profile) {
        super("thpc.intl.tencentcloudapi.com", "2023-03-21", credential, region, profile);
    }
    
    /**
     * This API is used to modify the attributes of a workspace. Currently, only the name of a workspace can be modified.
     * @param {ModifyWorkspacesRenewFlagRequest} req
     * @param {function(string, ModifyWorkspacesRenewFlagResponse):void} cb
     * @public
     */
    ModifyWorkspacesRenewFlag(req, cb) {
        let resp = new ModifyWorkspacesRenewFlagResponse();
        this.request("ModifyWorkspacesRenewFlag", req, resp, cb);
    }

    /**
     * This API is used to actively return workspaces.
     * @param {TerminateWorkspacesRequest} req
     * @param {function(string, TerminateWorkspacesResponse):void} cb
     * @public
     */
    TerminateWorkspaces(req, cb) {
        let resp = new TerminateWorkspacesResponse();
        this.request("TerminateWorkspaces", req, resp, cb);
    }

    /**
     * This API is used to modify workspace attributes. Currently, only the workspace name can be modified.
     * @param {ModifyWorkspacesAttributeRequest} req
     * @param {function(string, ModifyWorkspacesAttributeResponse):void} cb
     * @public
     */
    ModifyWorkspacesAttribute(req, cb) {
        let resp = new ModifyWorkspacesAttributeResponse();
        this.request("ModifyWorkspacesAttribute", req, resp, cb);
    }

    /**
     * This API is used to query the workspace list.
     * @param {DescribeWorkspacesRequest} req
     * @param {function(string, DescribeWorkspacesResponse):void} cb
     * @public
     */
    DescribeWorkspaces(req, cb) {
        let resp = new DescribeWorkspacesResponse();
        this.request("DescribeWorkspaces", req, resp, cb);
    }

    /**
     * This API is used to submit an order for converting a pay-as-you-go workspace to monthly subscription. Only workspaces in the ONLINE state with the POSTPAID_BY_HOUR billing mode are supported.
     * @param {ModifyWorkspacesChargeTypeRequest} req
     * @param {function(string, ModifyWorkspacesChargeTypeResponse):void} cb
     * @public
     */
    ModifyWorkspacesChargeType(req, cb) {
        let resp = new ModifyWorkspacesChargeTypeResponse();
        this.request("ModifyWorkspacesChargeType", req, resp, cb);
    }

    /**
     * This API is used to query the price of converting pay-as-you-go workspaces to monthly subscription. It does not create orders or change resources.
     * @param {InquirePriceModifyWorkspacesChargeTypeRequest} req
     * @param {function(string, InquirePriceModifyWorkspacesChargeTypeResponse):void} cb
     * @public
     */
    InquirePriceModifyWorkspacesChargeType(req, cb) {
        let resp = new InquirePriceModifyWorkspacesChargeTypeResponse();
        this.request("InquirePriceModifyWorkspacesChargeType", req, resp, cb);
    }

    /**
     * This API is used to create workspaces.
     * @param {CreateWorkspacesRequest} req
     * @param {function(string, CreateWorkspacesResponse):void} cb
     * @public
     */
    CreateWorkspaces(req, cb) {
        let resp = new CreateWorkspacesResponse();
        this.request("CreateWorkspaces", req, resp, cb);
    }


}
module.exports = ThpcClient;
