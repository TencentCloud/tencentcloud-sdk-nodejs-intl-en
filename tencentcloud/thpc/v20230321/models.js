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
 * InquirePriceModifyWorkspacesChargeType request structure.
 * @class
 */
class InquirePriceModifyWorkspacesChargeTypeRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>List of workspace IDs. The billing mode of workspaces in each request must be the same.</p>
         * @type {Array.<string> || null}
         */
        this.SpaceIds = null;

        /**
         * <p>Target billing mode to convert to. Currently, only `PREPAID` (converting from pay-as-you-go to monthly subscription) is supported.</p>
         * @type {string || null}
         */
        this.SpaceChargeType = null;

        /**
         * <p>Whether to only perform parameter and resource precheck. `true`: Do not initiate price inquiry, order grouping, or formal order placement; `false`: Perform the corresponding operations. Default value: `false`.</p>
         * @type {boolean || null}
         */
        this.DryRun = null;

        /**
         * <p>Prepaid parameters. `Period` and `RenewFlag` are optional fields. If not specified, the backend uses the default values `Period=1` and `RenewFlag=NOTIFY_AND_MANUAL_RENEW`.</p>
         * @type {SpaceChargePrepaid || null}
         */
        this.SpaceChargePrepaid = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.SpaceIds = 'SpaceIds' in params ? params.SpaceIds : null;
        this.SpaceChargeType = 'SpaceChargeType' in params ? params.SpaceChargeType : null;
        this.DryRun = 'DryRun' in params ? params.DryRun : null;

        if (params.SpaceChargePrepaid) {
            let obj = new SpaceChargePrepaid();
            obj.deserialize(params.SpaceChargePrepaid)
            this.SpaceChargePrepaid = obj;
        }

    }
}

/**
 * Describe the instance login related configuration and information.
 * @class
 */
class LoginSettings extends  AbstractModel {
    constructor(){
        super();

        /**
         * Instance login password. Password complexity requirements vary with the operating system type, as detailed below: <br><li>For Linux instances, the password must be 8 to 30 characters long and contain at least two of the following types: lowercase letters [a-z], uppercase letters [A-Z], digits [0-9], and special characters [( ) ` ~ ! @ # $ % ^ & * - + = | { } [ ] : ; ' , . ? / ].</li><br><li>For Windows instances, the password must be 12 to 30 characters long and contain at least three of the following types: lowercase letters [a-z], uppercase letters [A-Z], digits [0-9], and special characters [( ) ` ~ ! @ # $ % ^ & * - + = | { } [ ] : ; ' , . ? /].</li><br><br>If this parameter is not specified, the system randomly generates a password and sends it to the user via internal message.
         * @type {string || null}
         */
        this.Password = null;

        /**
         * Instance login key
         * @type {Array.<string> || null}
         */
        this.KeyIds = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Password = 'Password' in params ? params.Password : null;
        this.KeyIds = 'KeyIds' in params ? params.KeyIds : null;

    }
}

/**
 * Describes the enablement status and settings of enhanced services for the instance, such as Cloud Security, Tencent Cloud Observability Platform, and other instance agents.
 * @class
 */
class EnhancedService extends  AbstractModel {
    constructor(){
        super();

        /**
         * Enable Cloud Security Service. If this parameter is not specified, Cloud Security Service is enabled by default.
         * @type {RunSecurityServiceEnabled || null}
         */
        this.SecurityService = null;

        /**
         * Enable Tencent Cloud Observability Platform Service. If this parameter is not specified, Tencent Cloud Observability Platform Service is enabled by default.
         * @type {RunMonitorServiceEnabled || null}
         */
        this.MonitorService = null;

        /**
         * Enable TencentCloud Automation Tools (TAT). If this parameter is not specified, TencentCloud Automation Tools is enabled by default.
         * @type {RunAutomationServiceEnabled || null}
         */
        this.AutomationService = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }

        if (params.SecurityService) {
            let obj = new RunSecurityServiceEnabled();
            obj.deserialize(params.SecurityService)
            this.SecurityService = obj;
        }

        if (params.MonitorService) {
            let obj = new RunMonitorServiceEnabled();
            obj.deserialize(params.MonitorService)
            this.MonitorService = obj;
        }

        if (params.AutomationService) {
            let obj = new RunAutomationServiceEnabled();
            obj.deserialize(params.AutomationService)
            this.AutomationService = obj;
        }

    }
}

/**
 * Describes information related to the "Cloud Automation Assistant" service.
 * @class
 */
class RunAutomationServiceEnabled extends  AbstractModel {
    constructor(){
        super();

        /**
         * Whether to enable Cloud Automation Assistant. Valid values: <br><li>TRUE: Enable Cloud Automation Assistant</li><br><li>FALSE: Do not enable Cloud Automation Assistant</li><br><br>Default value: TRUE.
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
 * CreateWorkspaces response structure.
 * @class
 */
class CreateWorkspacesResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * Workspace ID
         * @type {Array.<string> || null}
         */
        this.SpaceIdSet = null;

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
        this.SpaceIdSet = 'SpaceIdSet' in params ? params.SpaceIdSet : null;
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * ModifyWorkspacesRenewFlag request structure.
 * @class
 */
class ModifyWorkspacesRenewFlagRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * List of workspaces
         * @type {Array.<string> || null}
         */
        this.SpaceIds = null;

        /**
         * Auto-renewal flag. Valid values: <br><li>notify_and_auto_renew: Notifies of expiration and performs auto-renewal.</li><li>notify_and_manual_renew: Notifies of expiration but does not perform auto-renewal.</li><li>disable_notify_and_manual_renew: Not notifies of expiration nor perform auto-renewal.</li><br>If this parameter is specified to notify_and_auto_renew, the instance will be automatically renewed on a monthly basis after it expires when there is sufficient account balance.
         * @type {string || null}
         */
        this.RenewFlag = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.SpaceIds = 'SpaceIds' in params ? params.SpaceIds : null;
        this.RenewFlag = 'RenewFlag' in params ? params.RenewFlag : null;

    }
}

/**
 * Describes the VPC information of the workspace, including subnet and IP information.
 * @class
 */
class SpaceVirtualPrivateCloud extends  AbstractModel {
    constructor(){
        super();

        /**
         * VPC ID.
         * @type {string || null}
         */
        this.VpcId = null;

        /**
         * Subnet ID of VPC.
         * @type {string || null}
         */
        this.SubnetId = null;

        /**
         * Indicates whether it is used as a public network gateway.
         * @type {boolean || null}
         */
        this.AsVpcGateway = null;

        /**
         * Array of subnet IPs in VPC.
         * @type {Array.<string> || null}
         */
        this.PrivateIpAddresses = null;

        /**
         * Specifies random generation for the ENI.
         * @type {number || null}
         */
        this.Ipv6AddressCount = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.VpcId = 'VpcId' in params ? params.VpcId : null;
        this.SubnetId = 'SubnetId' in params ? params.SubnetId : null;
        this.AsVpcGateway = 'AsVpcGateway' in params ? params.AsVpcGateway : null;
        this.PrivateIpAddresses = 'PrivateIpAddresses' in params ? params.PrivateIpAddresses : null;
        this.Ipv6AddressCount = 'Ipv6AddressCount' in params ? params.Ipv6AddressCount : null;

    }
}

/**
 * Describes information related to the "Cloud Security" service.
 * @class
 */
class RunSecurityServiceEnabled extends  AbstractModel {
    constructor(){
        super();

        /**
         * Indicates whether to enable [Cloud Security](https://www.tencentcloud.com/document/product/296?from_cn_redirect=1). Valid values: <br><li>TRUE: enable Cloud Security</li><br><li>FALSE: do not enable Cloud Security</li><br><br>Default value: TRUE.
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
 * Describe the abstract location of the instance, including its availability zone, and the project to which it belongs.
 * @class
 */
class SpacePlacement extends  AbstractModel {
    constructor(){
        super();

        /**
         * AZ.
         * @type {string || null}
         */
        this.Zone = null;

        /**
         * Project. Default value: 0.
         * @type {number || null}
         */
        this.ProjectId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Zone = 'Zone' in params ? params.Zone : null;
        this.ProjectId = 'ProjectId' in params ? params.ProjectId : null;

    }
}

/**
 * Describes the price information of a single item.
 * @class
 */
class ItemPrice extends  AbstractModel {
    constructor(){
        super();

        /**
         * Original price of the total prepaid fees, used in prepaid mode, in the unit of CNY.	
         * @type {number || null}
         */
        this.OriginalPrice = null;

        /**
         * Discounted price of the total prepaid fees, used in prepaid mode, in the unit of CNY.	
         * @type {number || null}
         */
        this.DiscountPrice = null;

        /**
         * Discount, such as 20.0 representing 80% off.
         * @type {number || null}
         */
        this.Discount = null;

        /**
         * Original price of the total subsequent fees, used in postpaid mode, in the unit of CNY.

If other time range items are returned, such as UnitPriceSecondStep, this item represents the time range of (0, 96) hours; if no other time range items are returned, this item represents the full time range, that is, (0, ∞) hours.
         * @type {number || null}
         */
        this.UnitPrice = null;

        /**
         * Discounted price of the total subsequent fees, used in postpaid mode, in the unit of CNY.

If other time range items are returned, such as DiscountUnitPriceSecondStep, this item represents the time range of (0, 96) hours; if no other time range items are returned, this item represents the full time range, that is, (0, ∞) hours.
         * @type {number || null}
         */
        this.DiscountUnitPrice = null;

        /**
         * Subsequent billing unit, used in postpaid mode. Valid values:

HOUR: indicates that the billing unit is calculated on an hourly basis. Currently, the scenarios involving this billing unit include: instances billed by hour (POSTPAID_BY_HOUR) and bandwidth billed by hour (BANDWIDTH_POSTPAID_BY_HOUR):
GB: indicates that the billing unit is calculated on a per-GB basis. Currently, the scenario involving this billing unit is: traffic billed by hour (TRAFFIC_POSTPAID_BY_HOUR).
         * @type {string || null}
         */
        this.ChargeUnit = null;

        /**
         * Discounted price of the total subsequent fees, used in postpaid mode, in the unit of CNY.

If other time range items are returned, such as UnitPriceDiscount
float, this item represents the time range of (0, 96) hours; if no other time range items are returned, this item represents the full time range, that is, (0, ∞) hours.
         * @type {number || null}
         */
        this.UnitPriceDiscount = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.OriginalPrice = 'OriginalPrice' in params ? params.OriginalPrice : null;
        this.DiscountPrice = 'DiscountPrice' in params ? params.DiscountPrice : null;
        this.Discount = 'Discount' in params ? params.Discount : null;
        this.UnitPrice = 'UnitPrice' in params ? params.UnitPrice : null;
        this.DiscountUnitPrice = 'DiscountUnitPrice' in params ? params.DiscountUnitPrice : null;
        this.ChargeUnit = 'ChargeUnit' in params ? params.ChargeUnit : null;
        this.UnitPriceDiscount = 'UnitPriceDiscount' in params ? params.UnitPriceDiscount : null;

    }
}

/**
 * InquirePriceModifyWorkspacesChargeType response structure.
 * @class
 */
class InquirePriceModifyWorkspacesChargeTypeResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>This parameter indicates the price of the workspace of the corresponding specification.</p>
         * @type {Price || null}
         */
        this.Price = null;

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

        if (params.Price) {
            let obj = new Price();
            obj.deserialize(params.Price)
            this.Price = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Price.
 * @class
 */
class Price extends  AbstractModel {
    constructor(){
        super();

        /**
         * Workspace price.
         * @type {ItemPrice || null}
         */
        this.SpacePrice = null;

        /**
         * Network price.
         * @type {ItemPrice || null}
         */
        this.BandwidthPrice = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }

        if (params.SpacePrice) {
            let obj = new ItemPrice();
            obj.deserialize(params.SpacePrice)
            this.SpacePrice = obj;
        }

        if (params.BandwidthPrice) {
            let obj = new ItemPrice();
            obj.deserialize(params.BandwidthPrice)
            this.BandwidthPrice = obj;
        }

    }
}

/**
 * CreateWorkspaces request structure.
 * @class
 */
class CreateWorkspacesRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * A string used to ensure the idempotence of the request. This string is generated by the customer and should be unique across different requests, with a maximum length of 64 ASCII characters. If this parameter is not specified, the idempotence of the request cannot be guaranteed.
         * @type {string || null}
         */
        this.ClientToken = null;

        /**
         * The location of the instance. Through this parameter, you can specify the AZ, project, and host (when creating a sub-instance on a dedicated host) of the instance. <b>Note: If you do not specify the LaunchTemplate parameter, Placement is required. If both Placement and LaunchTemplate are passed, the corresponding Placement value in LaunchTemplate is overwritten by default.</b>
         * @type {SpacePlacement || null}
         */
        this.Placement = null;

        /**
         * Prepaid mode, namely setting of parameters related to monthly subscription. Through this parameter, you can specify the duration of purchase for monthly subscription instances, whether to set auto-renewal, and other attributes. This parameter is required when the specified instance is subject to a payment mode of prepaid.
         * @type {SpaceChargePrepaid || null}
         */
        this.SpaceChargePrepaid = null;

        /**
         * Workspace billing type, including: PREPAID, UNDERWRITE. Workspace billing type, including: PREPAID, UNDERWRITE.
         * @type {string || null}
         */
        this.SpaceChargeType = null;

        /**
         * Workspace specifications.
         * @type {string || null}
         */
        this.SpaceType = null;

        /**
         * Image ID.
         * @type {string || null}
         */
        this.ImageId = null;

        /**
         * Workspace system disk information.
         * @type {SpaceSystemDisk || null}
         */
        this.SystemDisk = null;

        /**
         * Workspace data disk information.
         * @type {Array.<SpaceDataDisk> || null}
         */
        this.DataDisks = null;

        /**
         * VPC-related information.
         * @type {SpaceVirtualPrivateCloud || null}
         */
        this.VirtualPrivateCloud = null;

        /**
         * Public network bandwidth configuration
         * @type {SpaceInternetAccessible || null}
         */
        this.InternetAccessible = null;

        /**
         * Number of workspace instances to purchase.
         * @type {number || null}
         */
        this.SpaceCount = null;

        /**
         * Workspace display name.
         * @type {string || null}
         */
        this.SpaceName = null;

        /**
         * Workspace login settings.
         * @type {LoginSettings || null}
         */
        this.LoginSettings = null;

        /**
         * Security group to which the workspace belongs.
         * @type {Array.<string> || null}
         */
        this.SecurityGroupIds = null;

        /**
         * Enhanced service.
         * @type {EnhancedService || null}
         */
        this.EnhancedService = null;

        /**
         * Whether to only precheck this request.
         * @type {boolean || null}
         */
        this.DryRun = null;

        /**
         * User data provided to the workspace.
         * @type {string || null}
         */
        this.UserData = null;

        /**
         * Placement Group ID
         * @type {Array.<string> || null}
         */
        this.DisasterRecoverGroupIds = null;

        /**
         * Tag description list.
         * @type {Array.<TagSpecification> || null}
         */
        this.TagSpecification = null;

        /**
         * High-performance computing cluster ID.
         * @type {string || null}
         */
        this.HpcClusterId = null;

        /**
         * CAM role name.
         * @type {string || null}
         */
        this.CamRoleName = null;

        /**
         * Hostname of an instance.<br><li>Period (.) and hyphen (-) should not be used as the first or last character of the hostname, and should not be used consecutively.</li><br><li>Windows instances: The hostname should contain 2 to 15 characters, including letters (case insensitive), digits, and hyphens (-), does not support periods (.), and should not be all digits.</li><br><li>Instances of other types (such as Linux instances): The hostname should contain 2 to 60 characters, including multiple periods (.), with each segment between periods considered as one section. Each section can contain letters (case insensitive), digits, and hyphens (-).</li><br><li>If you purchase multiple instances and specify a pattern string `{R:x}`, numbers `[x, x+n-1]` will be generated, where `n` represents the number of instances purchased. For example, you specify a pattern string `server{R:3}`. If you purchase only one instance, the hostname will be `server3`; if you purchase two, they will be `server3` and `server4`. You can specify multiple pattern strings in the format of `{R:x}`.</li><br><li>If you purchase multiple instances without specifying a pattern string, the hostnames will be suffixed with `1, 2...n`, where `n` represents the number of instances purchased. For example, if you purchase two instances with the name `server`, the hostnames will be `server1` and `server2`.</li>
         * @type {string || null}
         */
        this.HostName = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.ClientToken = 'ClientToken' in params ? params.ClientToken : null;

        if (params.Placement) {
            let obj = new SpacePlacement();
            obj.deserialize(params.Placement)
            this.Placement = obj;
        }

        if (params.SpaceChargePrepaid) {
            let obj = new SpaceChargePrepaid();
            obj.deserialize(params.SpaceChargePrepaid)
            this.SpaceChargePrepaid = obj;
        }
        this.SpaceChargeType = 'SpaceChargeType' in params ? params.SpaceChargeType : null;
        this.SpaceType = 'SpaceType' in params ? params.SpaceType : null;
        this.ImageId = 'ImageId' in params ? params.ImageId : null;

        if (params.SystemDisk) {
            let obj = new SpaceSystemDisk();
            obj.deserialize(params.SystemDisk)
            this.SystemDisk = obj;
        }

        if (params.DataDisks) {
            this.DataDisks = new Array();
            for (let z in params.DataDisks) {
                let obj = new SpaceDataDisk();
                obj.deserialize(params.DataDisks[z]);
                this.DataDisks.push(obj);
            }
        }

        if (params.VirtualPrivateCloud) {
            let obj = new SpaceVirtualPrivateCloud();
            obj.deserialize(params.VirtualPrivateCloud)
            this.VirtualPrivateCloud = obj;
        }

        if (params.InternetAccessible) {
            let obj = new SpaceInternetAccessible();
            obj.deserialize(params.InternetAccessible)
            this.InternetAccessible = obj;
        }
        this.SpaceCount = 'SpaceCount' in params ? params.SpaceCount : null;
        this.SpaceName = 'SpaceName' in params ? params.SpaceName : null;

        if (params.LoginSettings) {
            let obj = new LoginSettings();
            obj.deserialize(params.LoginSettings)
            this.LoginSettings = obj;
        }
        this.SecurityGroupIds = 'SecurityGroupIds' in params ? params.SecurityGroupIds : null;

        if (params.EnhancedService) {
            let obj = new EnhancedService();
            obj.deserialize(params.EnhancedService)
            this.EnhancedService = obj;
        }
        this.DryRun = 'DryRun' in params ? params.DryRun : null;
        this.UserData = 'UserData' in params ? params.UserData : null;
        this.DisasterRecoverGroupIds = 'DisasterRecoverGroupIds' in params ? params.DisasterRecoverGroupIds : null;

        if (params.TagSpecification) {
            this.TagSpecification = new Array();
            for (let z in params.TagSpecification) {
                let obj = new TagSpecification();
                obj.deserialize(params.TagSpecification[z]);
                this.TagSpecification.push(obj);
            }
        }
        this.HpcClusterId = 'HpcClusterId' in params ? params.HpcClusterId : null;
        this.CamRoleName = 'CamRoleName' in params ? params.CamRoleName : null;
        this.HostName = 'HostName' in params ? params.HostName : null;

    }
}

/**
 * ModifyWorkspacesRenewFlag response structure.
 * @class
 */
class ModifyWorkspacesRenewFlagResponse extends  AbstractModel {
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
 * Workspace system disk configuration
 * @class
 */
class SpaceSystemDisk extends  AbstractModel {
    constructor(){
        super();

        /**
         * System disk type. For restrictions on system disk types, see [Storage Overview](https://www.tencentcloud.com/document/product/213/4952?from_cn_redirect=1). Valid values: <ul><li>LOCAL_BASIC: local disk</li><li>LOCAL_SSD: local SSD disk</li><li>CLOUD_BASIC: basic cloud disk</li><li>CLOUD_SSD: SSD cloud disk</li><li>CLOUD_PREMIUM: premium cloud disk</li><li>CLOUD_BSSD: general-purpose SSD cloud disk</li><li>CLOUD_HSSD: enhanced SSD cloud disk</li><li>CLOUD_TSSD: ultra-fast SSD cloud disk</li></ul>Default value: the disk type currently in stock.
         * @type {string || null}
         */
        this.DiskType = null;

        /**
         * System disk size, in GB. Default value: 50.
         * @type {number || null}
         */
        this.DiskSize = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.DiskType = 'DiskType' in params ? params.DiskType : null;
        this.DiskSize = 'DiskSize' in params ? params.DiskSize : null;

    }
}

/**
 * Description of tag pairs bound when creating a resource workspace.
 * @class
 */
class TagSpecification extends  AbstractModel {
    constructor(){
        super();

        /**
         * Resource Type Associated with Tag
         * @type {string || null}
         */
        this.ResourceType = null;

        /**
         * List of Tag Pairs
         * @type {Array.<Tag> || null}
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
        this.ResourceType = 'ResourceType' in params ? params.ResourceType : null;

        if (params.Tags) {
            this.Tags = new Array();
            for (let z in params.Tags) {
                let obj = new Tag();
                obj.deserialize(params.Tags[z]);
                this.Tags.push(obj);
            }
        }

    }
}

/**
 * Describes the abstract location of the instance.
 * @class
 */
class Placement extends  AbstractModel {
    constructor(){
        super();

        /**
         * Name of the AZ where the instance resides. This parameter can be obtained from the Zone field in the return value of [DescribeZones](https://www.tencentcloud.com/document/product/213/15707?from_cn_redirect=1).
         * @type {string || null}
         */
        this.Zone = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Zone = 'Zone' in params ? params.Zone : null;

    }
}

/**
 * ModifyWorkspacesAttribute request structure.
 * @class
 */
class ModifyWorkspacesAttributeRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * List of workspaces
         * @type {Array.<string> || null}
         */
        this.SpaceIds = null;

        /**
         * New workspace name. It can be any name, but cannot exceed 60 characters.
         * @type {string || null}
         */
        this.SpaceName = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.SpaceIds = 'SpaceIds' in params ? params.SpaceIds : null;
        this.SpaceName = 'SpaceName' in params ? params.SpaceName : null;

    }
}

/**
 * >Describes key-value pair filters used for conditional filtering queries, such as filtering by ID, name, status, etc.
> * If multiple `Filter` parameters exist, the relationship between them is logical AND (`AND`).
> * If multiple `Values` exist for the same `Filter`, the relationship between the `Values` under the same `Filter` is logical OR (`OR`).
 * @class
 */
class Filter extends  AbstractModel {
    constructor(){
        super();

        /**
         * Fields to be filtered.
         * @type {string || null}
         */
        this.Name = null;

        /**
         * Filter value of the field.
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
 * TerminateWorkspaces response structure.
 * @class
 */
class TerminateWorkspacesResponse extends  AbstractModel {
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
 * Describes information related to the "Tencent Cloud Observability Platform" service.
 * @class
 */
class RunMonitorServiceEnabled extends  AbstractModel {
    constructor(){
        super();

        /**
         * Indicates whether to enable the [Tencent Cloud Observability Platform](https://www.tencentcloud.com/document/product/248?from_cn_redirect=1) service. Valid values: <br><li>TRUE: Enable the Tencent Cloud Observability Platform service.</li><br><li>FALSE: Do not enable the Tencent Cloud Observability Platform service.</li><br><br>Default value: TRUE.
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
 * ModifyWorkspacesChargeType response structure.
 * @class
 */
class ModifyWorkspacesChargeTypeResponse extends  AbstractModel {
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
 * ModifyWorkspacesChargeType request structure.
 * @class
 */
class ModifyWorkspacesChargeTypeRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>List of workspace IDs. The billing mode of workspaces in each request must be the same.</p>
         * @type {Array.<string> || null}
         */
        this.SpaceIds = null;

        /**
         * <p>Target billing mode to convert to. Currently, only PREPAID (converting from pay-as-you-go to monthly subscription) is supported.</p>
         * @type {string || null}
         */
        this.SpaceChargeType = null;

        /**
         * <p>Whether to only perform parameter and resource precheck. true: no price inquiry, order grouping, or formal order placement is initiated; false: the corresponding operation is performed. Default value: false.</p>
         * @type {boolean || null}
         */
        this.DryRun = null;

        /**
         * <p>Prepaid parameters. Both Period and RenewFlag are optional fields; If not passed in, the backend uses the default values Period=1 and RenewFlag=NOTIFY_AND_MANUAL_RENEW.</p>
         * @type {SpaceChargePrepaid || null}
         */
        this.SpaceChargePrepaid = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.SpaceIds = 'SpaceIds' in params ? params.SpaceIds : null;
        this.SpaceChargeType = 'SpaceChargeType' in params ? params.SpaceChargeType : null;
        this.DryRun = 'DryRun' in params ? params.DryRun : null;

        if (params.SpaceChargePrepaid) {
            let obj = new SpaceChargePrepaid();
            obj.deserialize(params.SpaceChargePrepaid)
            this.SpaceChargePrepaid = obj;
        }

    }
}

/**
 * Describes the workspace information.
 * @class
 */
class SpaceInfo extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Workspace ID.</p>
         * @type {string || null}
         */
        this.SpaceId = null;

        /**
         * <p>Workspace category.</p>
         * @type {string || null}
         */
        this.SpaceClass = null;

        /**
         * <p>Workspace type.</p>
         * @type {string || null}
         */
        this.SpaceFamily = null;

        /**
         * <p>Workspace specifications.</p>
         * @type {string || null}
         */
        this.SpaceType = null;

        /**
         * <p>Workspace name.</p>
         * @type {string || null}
         */
        this.SpaceName = null;

        /**
         * <p>Workspace status. Valid values: <br><li>PENDING: Creating<br></li><li>LAUNCH_FAILED: Failed to create<br></li><li>ONLINE: Running<br></li><li>ARREARS: Isolated<br></li><li>TERMINATING: Terminating<br></li></p>
         * @type {string || null}
         */
        this.SpaceState = null;

        /**
         * <p>Workspace billing mode.</p>
         * @type {string || null}
         */
        this.SpaceChargeType = null;

        /**
         * <p>ID of the resource corresponding to the workspace.</p>
         * @type {string || null}
         */
        this.ResourceId = null;

        /**
         * <p>Auto-renewal flag.</p>
         * @type {string || null}
         */
        this.RenewFlag = null;

        /**
         * <p>List of jobs associated with the workspace.</p>
         * @type {Array.<Tag> || null}
         */
        this.Tags = null;

        /**
         * <p>Creation time.</p>
         * @type {string || null}
         */
        this.CreatedTime = null;

        /**
         * <p>Expiration time.</p>
         * @type {string || null}
         */
        this.ExpiredTime = null;

        /**
         * <p>Location of the workspace.</p>
         * @type {Placement || null}
         */
        this.Placement = null;

        /**
         * <p>Latest operation on the workspace.</p>
         * @type {string || null}
         */
        this.LatestOperation = null;

        /**
         * <p>Latest operation status of the workspace.</p>
         * @type {string || null}
         */
        this.LatestOperationState = null;

        /**
         * <p>Private IP of the instance.</p>
         * @type {Array.<string> || null}
         */
        this.PrivateIpAddresses = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.SpaceId = 'SpaceId' in params ? params.SpaceId : null;
        this.SpaceClass = 'SpaceClass' in params ? params.SpaceClass : null;
        this.SpaceFamily = 'SpaceFamily' in params ? params.SpaceFamily : null;
        this.SpaceType = 'SpaceType' in params ? params.SpaceType : null;
        this.SpaceName = 'SpaceName' in params ? params.SpaceName : null;
        this.SpaceState = 'SpaceState' in params ? params.SpaceState : null;
        this.SpaceChargeType = 'SpaceChargeType' in params ? params.SpaceChargeType : null;
        this.ResourceId = 'ResourceId' in params ? params.ResourceId : null;
        this.RenewFlag = 'RenewFlag' in params ? params.RenewFlag : null;

        if (params.Tags) {
            this.Tags = new Array();
            for (let z in params.Tags) {
                let obj = new Tag();
                obj.deserialize(params.Tags[z]);
                this.Tags.push(obj);
            }
        }
        this.CreatedTime = 'CreatedTime' in params ? params.CreatedTime : null;
        this.ExpiredTime = 'ExpiredTime' in params ? params.ExpiredTime : null;

        if (params.Placement) {
            let obj = new Placement();
            obj.deserialize(params.Placement)
            this.Placement = obj;
        }
        this.LatestOperation = 'LatestOperation' in params ? params.LatestOperation : null;
        this.LatestOperationState = 'LatestOperationState' in params ? params.LatestOperationState : null;
        this.PrivateIpAddresses = 'PrivateIpAddresses' in params ? params.PrivateIpAddresses : null;

    }
}

/**
 * TerminateWorkspaces request structure.
 * @class
 */
class TerminateWorkspacesRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * Workspace ID
         * @type {Array.<string> || null}
         */
        this.SpaceIds = null;

        /**
         * Releases the monthly-subscribed data disks attached to the workspace. true indicates that the monthly-subscribed data disks are released when the workspace is terminated, and false indicates that only the workspace is terminated.</p>
         * @type {boolean || null}
         */
        this.ReleasePrepaidDataDisks = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.SpaceIds = 'SpaceIds' in params ? params.SpaceIds : null;
        this.ReleasePrepaidDataDisks = 'ReleasePrepaidDataDisks' in params ? params.ReleasePrepaidDataDisks : null;

    }
}

/**
 * ModifyWorkspacesAttribute response structure.
 * @class
 */
class ModifyWorkspacesAttributeResponse extends  AbstractModel {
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
 * Describes the billing mode of the workspace.
 * @class
 */
class SpaceChargePrepaid extends  AbstractModel {
    constructor(){
        super();

        /**
         * Purchase duration of the instance, in months. Valid values: 1, 2, 3, 12, 24, and 36. Default value: 1.
         * @type {number || null}
         */
        this.Period = null;

        /**
         * Auto-renewal flag. Valid values:

NOTIFY_AND_AUTO_RENEW: Notify on expiration and auto-renew

NOTIFY_AND_MANUAL_RENEW: Notify on expiration without auto-renewal

DISABLE_NOTIFY_AND_MANUAL_RENEW: No notification on expiration and no auto-renewal


Default value: NOTIFY_AND_MANUAL_RENEW. If this parameter is set to NOTIFY_AND_AUTO_RENEW, the instance will be automatically renewed on a monthly basis upon expiration if the account balance is sufficient.
         * @type {string || null}
         */
        this.RenewFlag = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Period = 'Period' in params ? params.Period : null;
        this.RenewFlag = 'RenewFlag' in params ? params.RenewFlag : null;

    }
}

/**
 * DescribeWorkspaces response structure.
 * @class
 */
class DescribeWorkspacesResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>List of cluster overview information.</p>
         * @type {Array.<SpaceInfo> || null}
         */
        this.SpaceSet = null;

        /**
         * <p>Number of clusters</p>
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

        if (params.SpaceSet) {
            this.SpaceSet = new Array();
            for (let z in params.SpaceSet) {
                let obj = new SpaceInfo();
                obj.deserialize(params.SpaceSet[z]);
                this.SpaceSet.push(obj);
            }
        }
        this.TotalCount = 'TotalCount' in params ? params.TotalCount : null;
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Tag key-value pair.
 * @class
 */
class Tag extends  AbstractModel {
    constructor(){
        super();

        /**
         * Tag key.
         * @type {string || null}
         */
        this.Key = null;

        /**
         * Tag value.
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
 * Describes the public network accessibility of the workspace, and declares the billing mode and maximum bandwidth for public network usage of the workspace.
 * @class
 */
class SpaceInternetAccessible extends  AbstractModel {
    constructor(){
        super();

        /**
         * Network billing type
         * @type {string || null}
         */
        this.InternetChargeType = null;

        /**
         * Maximum public network outbound bandwidth. Default value: 0.
         * @type {number || null}
         */
        this.InternetMaxBandwidthOut = null;

        /**
         * Whether to assign a public IP address.
         * @type {boolean || null}
         */
        this.PublicIpAssigned = null;

        /**
         * BWP ID
         * @type {string || null}
         */
        this.BandwidthPackageId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.InternetChargeType = 'InternetChargeType' in params ? params.InternetChargeType : null;
        this.InternetMaxBandwidthOut = 'InternetMaxBandwidthOut' in params ? params.InternetMaxBandwidthOut : null;
        this.PublicIpAssigned = 'PublicIpAssigned' in params ? params.PublicIpAssigned : null;
        this.BandwidthPackageId = 'BandwidthPackageId' in params ? params.BandwidthPackageId : null;

    }
}

/**
 * Workspace data disk configuration
 * @class
 */
class SpaceDataDisk extends  AbstractModel {
    constructor(){
        super();

        /**
         * Data disk type. For restrictions on data disk types, see [Storage Overview](https://www.tencentcloud.com/document/product/213/4952?from_cn_redirect=1). Valid values: <br />
<li>
  LOCAL_BASIC: local disk<br />
  <li>
    LOCAL_SSD: local SSD disk<br />
    <li>
      LOCAL_NVME: local NVME disk, which is strongly associated with InstanceType and cannot be specified<br />
      <li>
        LOCAL_PRO: local HDD disk, which is strongly associated with InstanceType and cannot be specified<br />
        <li>
          CLOUD_BASIC: basic cloud disk<br />
          <li>
            CLOUD_PREMIUM: premium cloud disk<br />
            <li>
              CLOUD_SSD: SSD cloud disk<br />
              <li>
                CLOUD_HSSD: enhanced SSD cloud disk<br />
                <li>
                  CLOUD_TSSD: ultra-fast SSD cloud disk<br />
                  <li>
                    CLOUD_BSSD: general-purpose SSD cloud disk<br /><br />Default value: LOCAL_BASIC.<br /><br />This parameter is invalid for the `ResizeInstanceDisk` API.
                  </li>
                </li>
              </li>
            </li>
          </li>
        </li>
      </li>
    </li>
  </li>
</li>
         * @type {string || null}
         */
        this.DiskType = null;

        /**
         * Data disk
         * @type {string || null}
         */
        this.DiskId = null;

        /**
         * Data disk size, in the unit of GB. The minimum adjustment step is 10 GB. The value range varies by data disk type. For specific limits, see [Storage Overview](https://www.tencentcloud.com/document/product/213/4952?from_cn_redirect=1). The default value is 0, indicating that no data disk is purchased. For more limits, see the product documentation.
         * @type {number || null}
         */
        this.DiskSize = null;

        /**
         * Indicates whether the data disk is terminated along with the instance. Valid values:
<li>TRUE: The data disk is terminated when the instance is terminated. Only postpaid hourly cloud disks are supported.</li>
<li>
  FALSE: The data disk is retained when the instance is terminated.<br />
  Default value: TRUE.<br />
  This parameter is currently only used for the `RunInstances` API.
</li>
         * @type {boolean || null}
         */
        this.DeleteWithInstance = null;

        /**
         * Data disk snapshot ID. The size of the selected data disk snapshot must be smaller than the data disk size.
         * @type {string || null}
         */
        this.SnapshotId = null;

        /**
         * Indicates whether the data disk is encrypted. Valid values:
<li>true: encrypted</li>
<li>
  false: not encrypted<br />
  Default value: false.<br />
  This parameter is currently only used for the `RunInstances` API.
</li>
         * @type {boolean || null}
         */
        this.Encrypt = null;

        /**
         * ID of the custom CMK, which is a UUID or a string similar to kms-abcd1234. It is used to encrypt cloud disks.

This parameter is currently only used for the `CreateWorkspaces` API.
         * @type {string || null}
         */
        this.KmsKeyId = null;

        /**
         * Cloud disk performance, in MB/s.
         * @type {number || null}
         */
        this.ThroughputPerformance = null;

        /**
         * Burst performance

Note: This feature is in beta.
         * @type {boolean || null}
         */
        this.BurstPerformance = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.DiskType = 'DiskType' in params ? params.DiskType : null;
        this.DiskId = 'DiskId' in params ? params.DiskId : null;
        this.DiskSize = 'DiskSize' in params ? params.DiskSize : null;
        this.DeleteWithInstance = 'DeleteWithInstance' in params ? params.DeleteWithInstance : null;
        this.SnapshotId = 'SnapshotId' in params ? params.SnapshotId : null;
        this.Encrypt = 'Encrypt' in params ? params.Encrypt : null;
        this.KmsKeyId = 'KmsKeyId' in params ? params.KmsKeyId : null;
        this.ThroughputPerformance = 'ThroughputPerformance' in params ? params.ThroughputPerformance : null;
        this.BurstPerformance = 'BurstPerformance' in params ? params.BurstPerformance : null;

    }
}

/**
 * DescribeWorkspaces request structure.
 * @class
 */
class DescribeWorkspacesRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>List of cluster IDs. This parameter can be used to specify the list of clusters to query.<br>If this parameter is not specified, information of clusters within the Limit quantity is returned.</p>
         * @type {Array.<string> || null}
         */
        this.SpaceIds = null;

        /**
         * <p>Offset. Default value: 0. For more information about <code>Offset</code>, see the relevant section in API <a href="https://www.tencentcloud.com/document/api/213/15688?from_cn_redirect=1">Overview</a>.</p>
         * @type {number || null}
         */
        this.Offset = null;

        /**
         * <p>Number of returned results. Default value: 20. Maximum value: 100. For more information about <code>Limit</code>, see the relevant section in API <a href="https://www.tencentcloud.com/document/api/213/15688?from_cn_redirect=1">Overview</a>.</p>
         * @type {number || null}
         */
        this.Limit = null;

        /**
         * <ul>   <li>     <strong>zone</strong>     <p style="padding-left: 30px;">Filter by <strong>AZ</strong>.</p>     <p style="padding-left: 30px;">Type: String</p>     <p style="padding-left: 30px;">Required: No</p></li>     <li>     <strong>space-id</strong>     <p style="padding-left: 30px;">Filter by <strong>workspace instance ID</strong>.</p>     <p style="padding-left: 30px;">Type: String</p>     <p style="padding-left: 30px;">Required: No</p></li>     <li>     <strong>cvm-instance-id</strong>     <p style="padding-left: 30px;">Filter by <strong>CVM instance ID</strong>.</p>     <p style="padding-left: 30px;">Type: String</p>     <p style="padding-left: 30px;">Required: No</p></li>     <li>     <strong>space-state</strong>     <p style="padding-left: 30px;">Filter by <strong>workspace status</strong>.</p>     <p style="padding-left: 30px;">Type: String</p>     <p style="padding-left: 30px;">Required: No</p></li>     <li>     <strong>space-name</strong>     <p style="padding-left: 30px;">Filter by <strong>workspace alias</strong>.</p>     <p style="padding-left: 30px;">Type: String</p>     <p style="padding-left: 30px;">Required: No</p></li>     <li>     <strong>space-charge-type</strong>     <p style="padding-left: 30px;">Filter by <strong>workspace instance billing mode</strong>.</p>     <p style="padding-left: 30px;">Type: String</p>     <p style="padding-left: 30px;">Required: No</p></li>     <li>     <strong>tag-key</strong>     <p style="padding-left: 30px;">Filter by <strong>tag key</strong>.</p>     <p style="padding-left: 30px;">Type: String</p>     <p style="padding-left: 30px;">Required: No</p></li>     <li>     <strong>tag-value</strong>     <p style="padding-left: 30px;">Filter by <strong>tag value</strong>.</p>     <p style="padding-left: 30px;">Type: String</p>     <p style="padding-left: 30px;">Required: No</p></li> </ul> <p style="padding-left: 30px;">The maximum number of <code>Filters</code> per request is 10, and the maximum number of <code>Filter.Values</code> is 5.</p>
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
        this.SpaceIds = 'SpaceIds' in params ? params.SpaceIds : null;
        this.Offset = 'Offset' in params ? params.Offset : null;
        this.Limit = 'Limit' in params ? params.Limit : null;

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

module.exports = {
    InquirePriceModifyWorkspacesChargeTypeRequest: InquirePriceModifyWorkspacesChargeTypeRequest,
    LoginSettings: LoginSettings,
    EnhancedService: EnhancedService,
    RunAutomationServiceEnabled: RunAutomationServiceEnabled,
    CreateWorkspacesResponse: CreateWorkspacesResponse,
    ModifyWorkspacesRenewFlagRequest: ModifyWorkspacesRenewFlagRequest,
    SpaceVirtualPrivateCloud: SpaceVirtualPrivateCloud,
    RunSecurityServiceEnabled: RunSecurityServiceEnabled,
    SpacePlacement: SpacePlacement,
    ItemPrice: ItemPrice,
    InquirePriceModifyWorkspacesChargeTypeResponse: InquirePriceModifyWorkspacesChargeTypeResponse,
    Price: Price,
    CreateWorkspacesRequest: CreateWorkspacesRequest,
    ModifyWorkspacesRenewFlagResponse: ModifyWorkspacesRenewFlagResponse,
    SpaceSystemDisk: SpaceSystemDisk,
    TagSpecification: TagSpecification,
    Placement: Placement,
    ModifyWorkspacesAttributeRequest: ModifyWorkspacesAttributeRequest,
    Filter: Filter,
    TerminateWorkspacesResponse: TerminateWorkspacesResponse,
    RunMonitorServiceEnabled: RunMonitorServiceEnabled,
    ModifyWorkspacesChargeTypeResponse: ModifyWorkspacesChargeTypeResponse,
    ModifyWorkspacesChargeTypeRequest: ModifyWorkspacesChargeTypeRequest,
    SpaceInfo: SpaceInfo,
    TerminateWorkspacesRequest: TerminateWorkspacesRequest,
    ModifyWorkspacesAttributeResponse: ModifyWorkspacesAttributeResponse,
    SpaceChargePrepaid: SpaceChargePrepaid,
    DescribeWorkspacesResponse: DescribeWorkspacesResponse,
    Tag: Tag,
    SpaceInternetAccessible: SpaceInternetAccessible,
    SpaceDataDisk: SpaceDataDisk,
    DescribeWorkspacesRequest: DescribeWorkspacesRequest,

}
