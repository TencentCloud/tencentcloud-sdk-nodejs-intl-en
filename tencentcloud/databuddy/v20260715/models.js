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
 * Unified search response result
 * @class
 */
class SearchResult extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Asset full name</p>
         * @type {string || null}
         */
        this.FullName = null;

        /**
         * <p>Asset global ID</p>
         * @type {string || null}
         */
        this.AssetGuid = null;

        /**
         * <p>Unique ID under each asset type</p>
         * @type {string || null}
         */
        this.AssetId = null;

        /**
         * <p>Asset name</p>
         * @type {string || null}
         */
        this.AssetName = null;

        /**
         * <p>Asset type. See EntityType returned by ListEntityTypeMetas</p>
         * @type {string || null}
         */
        this.AssetType = null;

        /**
         * <p>User activity</p>
         * @type {UserActivityInfo || null}
         */
        this.UserActivityInfo = null;

        /**
         * <p>Popularity. Valid values: 1, 2, 3, and 4</p>
         * @type {string || null}
         */
        this.Popularity = null;

        /**
         * <p>Asset tag</p>
         * @type {Array.<TagInfo> || null}
         */
        this.Tags = null;

        /**
         * <p>Owner</p>
         * @type {Owner || null}
         */
        this.Owner = null;

        /**
         * <p>Last updated time, in milliseconds timestamp</p>
         * @type {string || null}
         */
        this.ModifiedTime = null;

        /**
         * <p>Description.</p>
         * @type {string || null}
         */
        this.Comment = null;

        /**
         * <p>Workspace ID</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>Workspace folder path (deprecated)</p>
         * @type {string || null}
         */
        this.WorkspaceFolderPath = null;

        /**
         * <p>Highlight (deprecated)</p>
         * @type {Array.<Highlighting> || null}
         */
        this.Highlighting = null;

        /**
         * <p>Extended information of various assets</p>
         * @type {Array.<KVPair> || null}
         */
        this.Properties = null;

        /**
         * <p>Workspace folder path</p>
         * @type {string || null}
         */
        this.WorkspacePath = null;

        /**
         * <p>Field information</p>
         * @type {Array.<FieldInfo> || null}
         */
        this.FieldInfo = null;

        /**
         * <p>Deprecated</p>
         * @type {string || null}
         */
        this.SignalLevel = null;

        /**
         * <p>Popularity</p>
         * @type {string || null}
         */
        this.PopularityQuantity = null;

        /**
         * <p>Highlight</p>
         * @type {HighlightingInfo || null}
         */
        this.HighlightingInfo = null;

        /**
         * <p>List of field labels. It returns the label information of all fields under the asset for displaying field-level labels. Each item contains LabelId, LabelName, LabelType, FieldName, and FieldType.</p>
         * @type {Array.<FieldTagInfo> || null}
         */
        this.FieldTags = null;

        /**
         * <p>List of asset aliases. Use case: Only business assets such as metrics and semantic models support multiple aliases, while other asset types return an empty list. The frontend can display aliases after the asset name in the format of [Alias1, Alias2].</p>
         * @type {Array.<string> || null}
         */
        this.Aliases = null;

        /**
         * <p>Source of asset metadata. Valid values: METALAKE (professional edition tclake) / CONNECTION (analytical edition Linked Catalog) / SETATS (Setats metadata). This field is returned only for catalog assets (CATALOG/SCHEMA/TABLE/VIEW/MODEL/VOLUME/FUNCTION/TABLE_COLUMN). For non-catalog assets, this field is an empty string.</p>
         * @type {string || null}
         */
        this.CatalogSource = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.FullName = 'FullName' in params ? params.FullName : null;
        this.AssetGuid = 'AssetGuid' in params ? params.AssetGuid : null;
        this.AssetId = 'AssetId' in params ? params.AssetId : null;
        this.AssetName = 'AssetName' in params ? params.AssetName : null;
        this.AssetType = 'AssetType' in params ? params.AssetType : null;

        if (params.UserActivityInfo) {
            let obj = new UserActivityInfo();
            obj.deserialize(params.UserActivityInfo)
            this.UserActivityInfo = obj;
        }
        this.Popularity = 'Popularity' in params ? params.Popularity : null;

        if (params.Tags) {
            this.Tags = new Array();
            for (let z in params.Tags) {
                let obj = new TagInfo();
                obj.deserialize(params.Tags[z]);
                this.Tags.push(obj);
            }
        }

        if (params.Owner) {
            let obj = new Owner();
            obj.deserialize(params.Owner)
            this.Owner = obj;
        }
        this.ModifiedTime = 'ModifiedTime' in params ? params.ModifiedTime : null;
        this.Comment = 'Comment' in params ? params.Comment : null;
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.WorkspaceFolderPath = 'WorkspaceFolderPath' in params ? params.WorkspaceFolderPath : null;

        if (params.Highlighting) {
            this.Highlighting = new Array();
            for (let z in params.Highlighting) {
                let obj = new Highlighting();
                obj.deserialize(params.Highlighting[z]);
                this.Highlighting.push(obj);
            }
        }

        if (params.Properties) {
            this.Properties = new Array();
            for (let z in params.Properties) {
                let obj = new KVPair();
                obj.deserialize(params.Properties[z]);
                this.Properties.push(obj);
            }
        }
        this.WorkspacePath = 'WorkspacePath' in params ? params.WorkspacePath : null;

        if (params.FieldInfo) {
            this.FieldInfo = new Array();
            for (let z in params.FieldInfo) {
                let obj = new FieldInfo();
                obj.deserialize(params.FieldInfo[z]);
                this.FieldInfo.push(obj);
            }
        }
        this.SignalLevel = 'SignalLevel' in params ? params.SignalLevel : null;
        this.PopularityQuantity = 'PopularityQuantity' in params ? params.PopularityQuantity : null;

        if (params.HighlightingInfo) {
            let obj = new HighlightingInfo();
            obj.deserialize(params.HighlightingInfo)
            this.HighlightingInfo = obj;
        }

        if (params.FieldTags) {
            this.FieldTags = new Array();
            for (let z in params.FieldTags) {
                let obj = new FieldTagInfo();
                obj.deserialize(params.FieldTags[z]);
                this.FieldTags.push(obj);
            }
        }
        this.Aliases = 'Aliases' in params ? params.Aliases : null;
        this.CatalogSource = 'CatalogSource' in params ? params.CatalogSource : null;

    }
}

/**
 * Response to batch query of tag names and values
 * @class
 */
class GetTagsRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * Response message
         * @type {string || null}
         */
        this.Message = null;

        /**
         * List of tag information results, corresponding to the order of the request parameter QueryItems.
         * @type {Array.<TagInfoResult> || null}
         */
        this.Items = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Message = 'Message' in params ? params.Message : null;

        if (params.Items) {
            this.Items = new Array();
            for (let z in params.Items) {
                let obj = new TagInfoResult();
                obj.deserialize(params.Items[z]);
                this.Items.push(obj);
            }
        }

    }
}

/**
 * CreateQuery request structure.
 * @class
 */
class CreateQueryRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>SQL script name, required</p>
         * @type {string || null}
         */
        this.QueryName = null;

        /**
         * <p>Workspace ID, required</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>Parent folder ID. It is an empty string for the root directory.</p>
         * @type {string || null}
         */
        this.ParentFolderId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.QueryName = 'QueryName' in params ? params.QueryName : null;
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.ParentFolderId = 'ParentFolderId' in params ? params.ParentFolderId : null;

    }
}

/**
 * Response of getting a folder
 * @class
 */
class GetFolderRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Folder information</p>
         * @type {FileNode || null}
         */
        this.Folder = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }

        if (params.Folder) {
            let obj = new FileNode();
            obj.deserialize(params.Folder)
            this.Folder = obj;
        }

    }
}

/**
 * ListTags request structure.
 * @class
 */
class ListTagsRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Workspace ID (required)</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>List of tag IDs (optional, exact filter, pass multiple IDs in an array)<br>Source: Items[].TagId returned by ListTags or TagIds[] returned by CreateTags</p>
         * @type {Array.<string> || null}
         */
        this.TagIds = null;

        /**
         * <p>List of tag names (optional, exact query, pass multiple names in an array; KeyWord takes precedence)</p>
         * @type {Array.<string> || null}
         */
        this.TagNames = null;

        /**
         * <p>Management status filter (optional, no filtering if not passed)</p><p>Enum values:</p><ul><li>1: UNCONTROLLED: Unmanaged</li><li>2: SYSTEM_CONTROLLED: System-defined and managed</li><li>3: CUSTOMER_CONTROLLED: User-defined and managed</li></ul>
         * @type {number || null}
         */
        this.Control = null;

        /**
         * <p>List of tag types (optional, multiple selection, types 1 and 2 are queried by default if not passed)</p><p>Enum values:</p><ul><li>1: GOVERNANCE_LABEL: Governance tag</li><li>2: CUSTOM_LABEL: Custom tag</li><li>3: PROPERTY_LABEL: Property tag</li><li>4: DESENSITIZATION_LABEL: Desensitization tag</li></ul>
         * @type {Array.<number> || null}
         */
        this.Types = null;

        /**
         * <p>Deprecated. Use Keyword instead. Keyword (optional, fuzzy query by tag name, takes precedence over TagNames)</p>
         * @type {string || null}
         */
        this.KeyWord = null;

        /**
         * <p>List of sorting methods (optional). By default, sorted by ID in descending order. Each item is in the format of "FieldName Direction"</p><p>Supported fields:</p><ul><li>CreateTime: Creation time</li><li>Id: Tag ID</li></ul><p>Supported directions: asc (ascending) and desc (descending), case-insensitive</p><p>⚠️ A parameter error is returned if the field name or direction is invalid</p>
         * @type {Array.<string> || null}
         */
        this.OrderBy = null;

        /**
         * <p>Source type filter (optional, no filtering if not passed)</p><p>Enum values:</p><ul><li>1: System tag (injected during system initialization)</li><li>2: Custom tag (created by users)</li></ul>
         * @type {Array.<number> || null}
         */
        this.SourceTypes = null;

        /**
         * <p>Security compliance filter (optional, only valid for Type=4 desensitization tags, no filtering if not passed, case-sensitive)</p><p>Enum values:</p><ul><li>PII: Personally identifiable information</li><li>GDPR: EU General Data Protection Regulation</li><li>HIPAA: U.S. Health Insurance Portability and Accountability Act</li><li>PCI-DSS: Payment Card Industry Data Security Standard</li><li>CCPA: California Consumer Privacy Act</li><li>PDPA: Personal Data Protection Act</li></ul>
         * @type {Array.<string> || null}
         */
        this.SecurityTypes = null;

        /**
         * <p>Policy association status filter (optional, only valid for Type=4 desensitization tags)</p><p>Enum values:</p><ul><li>0: No filtering (default)</li><li>1: Associated with a desensitization policy</li><li>2: Not associated with a desensitization policy</li></ul>
         * @type {number || null}
         */
        this.PolicyBindStatus = null;

        /**
         * <p>Whether to query tenant-shared tags (optional): true - tags shared across workspaces, false - tags in the current workspace</p>
         * @type {boolean || null}
         */
        this.Shared = null;

        /**
         * <p>Page number (optional), starting from 1. Default value: 1</p>
         * @type {number || null}
         */
        this.PageNumber = null;

        /**
         * <p>Number of returned items per page (optional). Default value: 10. Minimum value: 10. Maximum value: 200</p>
         * @type {number || null}
         */
        this.PageSize = null;

        /**
         * <p>Keyword (optional, fuzzy query by tag name, takes precedence over TagNames)</p>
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
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.TagIds = 'TagIds' in params ? params.TagIds : null;
        this.TagNames = 'TagNames' in params ? params.TagNames : null;
        this.Control = 'Control' in params ? params.Control : null;
        this.Types = 'Types' in params ? params.Types : null;
        this.KeyWord = 'KeyWord' in params ? params.KeyWord : null;
        this.OrderBy = 'OrderBy' in params ? params.OrderBy : null;
        this.SourceTypes = 'SourceTypes' in params ? params.SourceTypes : null;
        this.SecurityTypes = 'SecurityTypes' in params ? params.SecurityTypes : null;
        this.PolicyBindStatus = 'PolicyBindStatus' in params ? params.PolicyBindStatus : null;
        this.Shared = 'Shared' in params ? params.Shared : null;
        this.PageNumber = 'PageNumber' in params ? params.PageNumber : null;
        this.PageSize = 'PageSize' in params ? params.PageSize : null;
        this.Keyword = 'Keyword' in params ? params.Keyword : null;

    }
}

/**
 * ListWorkspaceGroupUsers request structure.
 * @class
 */
class ListWorkspaceGroupUsersRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Workspace id</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>User group ID, which can be obtained through the ListWorkspaceGroups API</p>
         * @type {string || null}
         */
        this.GroupId = null;

        /**
         * <p>Keyword, supports fuzzy search by username</p>
         * @type {string || null}
         */
        this.NameKeywords = null;

        /**
         * <p>List of user UINs, exact filtering by UIN</p>
         * @type {Array.<string> || null}
         */
        this.UserUins = null;

        /**
         * <p>&quot;OrderBys&quot;: [{&quot;Name&quot;: &quot;CreateTime&quot;, &quot;Direction&quot;: &quot;DESC&quot; }]</p>
         * @type {Array.<OrderBy> || null}
         */
        this.OrderBys = null;

        /**
         * <p>Page number, starting from 1. Default value: 1</p>
         * @type {number || null}
         */
        this.PageNumber = null;

        /**
         * <p>Number of entries per page</p><p>Value range: [1, 100]</p><p>Default value: 10</p>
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
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.GroupId = 'GroupId' in params ? params.GroupId : null;
        this.NameKeywords = 'NameKeywords' in params ? params.NameKeywords : null;
        this.UserUins = 'UserUins' in params ? params.UserUins : null;

        if (params.OrderBys) {
            this.OrderBys = new Array();
            for (let z in params.OrderBys) {
                let obj = new OrderBy();
                obj.deserialize(params.OrderBys[z]);
                this.OrderBys.push(obj);
            }
        }
        this.PageNumber = 'PageNumber' in params ? params.PageNumber : null;
        this.PageSize = 'PageSize' in params ? params.PageSize : null;

    }
}

/**
 * Response result of getting the SQL script run record list
 * @class
 */
class ListQueryRunsRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * List of run records
         * @type {Array.<QueryRun> || null}
         */
        this.Items = null;

        /**
         * Page number
         * @type {number || null}
         */
        this.PageNumber = null;

        /**
         * Number of entries per page.
         * @type {number || null}
         */
        this.PageSize = null;

        /**
         * Total number
         * @type {string || null}
         */
        this.TotalCount = null;

        /**
         * Total number of pages
         * @type {string || null}
         */
        this.TotalPageNumber = null;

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
                let obj = new QueryRun();
                obj.deserialize(params.Items[z]);
                this.Items.push(obj);
            }
        }
        this.PageNumber = 'PageNumber' in params ? params.PageNumber : null;
        this.PageSize = 'PageSize' in params ? params.PageSize : null;
        this.TotalCount = 'TotalCount' in params ? params.TotalCount : null;
        this.TotalPageNumber = 'TotalPageNumber' in params ? params.TotalPageNumber : null;

    }
}

/**
 * Complete workflow configuration
 * @class
 */
class Workflow extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Workspace ID, which can be obtained through ListWorkspaces.</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>Basic workflow information</p>
         * @type {WorkflowBaseInfo || null}
         */
        this.BaseInfo = null;

        /**
         * <p>Workflow scheduling configuration</p>
         * @type {Array.<WorkflowTriggerConfiguration> || null}
         */
        this.Trigger = null;

        /**
         * <p>Workflow parameter list. Parameter names are required and can only contain digits, uppercase and lowercase letters, spaces, and .$@#!%^&amp;*()-_+=&gt;. The maximum length is 128 characters.</p>
         * @type {Array.<ParamInfo> || null}
         */
        this.ParamList = null;

        /**
         * <p>Tag. Tag names are required and can only contain digits, uppercase and lowercase letters, spaces, and .$@#!%^&amp;*()-_+=&gt;'. The maximum length is 128 characters.</p>
         * @type {Array.<LabelBrief> || null}
         */
        this.LabelList = null;

        /**
         * <p>Workflow alarm configuration</p>
         * @type {AlarmBrief || null}
         */
        this.Alarm = null;

        /**
         * <p>Monitoring metric configuration</p>
         * @type {MonitorMetricBrief || null}
         */
        this.MonitorMetric = null;

        /**
         * <p>Advanced workflow settings</p>
         * @type {WorkflowAdvanceConfig || null}
         */
        this.AdvanceConfig = null;

        /**
         * <p>Workflow task list</p>
         * @type {Array.<WorkflowTask> || null}
         */
        this.TaskList = null;

        /**
         * <p>BundleId, which can be obtained through Bundle-related APIs.</p>
         * @type {string || null}
         */
        this.BundleId = null;

        /**
         * <p>Bundle information</p>
         * @type {string || null}
         */
        this.BundleInfo = null;

        /**
         * <p>GIT configuration ID, corresponding to ConfigKey in the GetWorkspaceConfig API.</p>    -
         * @type {string || null}
         */
        this.GitConfigId = null;

        /**
         * <p>Git branch information</p>
         * @type {string || null}
         */
        this.GitBranch = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;

        if (params.BaseInfo) {
            let obj = new WorkflowBaseInfo();
            obj.deserialize(params.BaseInfo)
            this.BaseInfo = obj;
        }

        if (params.Trigger) {
            this.Trigger = new Array();
            for (let z in params.Trigger) {
                let obj = new WorkflowTriggerConfiguration();
                obj.deserialize(params.Trigger[z]);
                this.Trigger.push(obj);
            }
        }

        if (params.ParamList) {
            this.ParamList = new Array();
            for (let z in params.ParamList) {
                let obj = new ParamInfo();
                obj.deserialize(params.ParamList[z]);
                this.ParamList.push(obj);
            }
        }

        if (params.LabelList) {
            this.LabelList = new Array();
            for (let z in params.LabelList) {
                let obj = new LabelBrief();
                obj.deserialize(params.LabelList[z]);
                this.LabelList.push(obj);
            }
        }

        if (params.Alarm) {
            let obj = new AlarmBrief();
            obj.deserialize(params.Alarm)
            this.Alarm = obj;
        }

        if (params.MonitorMetric) {
            let obj = new MonitorMetricBrief();
            obj.deserialize(params.MonitorMetric)
            this.MonitorMetric = obj;
        }

        if (params.AdvanceConfig) {
            let obj = new WorkflowAdvanceConfig();
            obj.deserialize(params.AdvanceConfig)
            this.AdvanceConfig = obj;
        }

        if (params.TaskList) {
            this.TaskList = new Array();
            for (let z in params.TaskList) {
                let obj = new WorkflowTask();
                obj.deserialize(params.TaskList[z]);
                this.TaskList.push(obj);
            }
        }
        this.BundleId = 'BundleId' in params ? params.BundleId : null;
        this.BundleInfo = 'BundleInfo' in params ? params.BundleInfo : null;
        this.GitConfigId = 'GitConfigId' in params ? params.GitConfigId : null;
        this.GitBranch = 'GitBranch' in params ? params.GitBranch : null;

    }
}

/**
 * UpdateWorkspaceGroupsTags response structure.
 * @class
 */
class UpdateWorkspaceGroupsTagsResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Response to modifying workspace user group tags</p>
         * @type {UpdateWorkspaceGroupsTagsRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new UpdateWorkspaceGroupsTagsRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Response to obtaining the database name list
 * @class
 */
class ListSchemaNamesRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * Database name list
         * @type {Array.<NameIdentifier> || null}
         */
        this.Items = null;

        /**
         * Pagination token for the next page (Base64-encoded, including offset, snapshotId, and other information)
         * @type {string || null}
         */
        this.NextPageToken = null;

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
                let obj = new NameIdentifier();
                obj.deserialize(params.Items[z]);
                this.Items.push(obj);
            }
        }
        this.NextPageToken = 'NextPageToken' in params ? params.NextPageToken : null;

    }
}

/**
 * GetAssetTags request structure.
 * @class
 */
class GetAssetTagsRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Workspace ID (required)</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>List of batch query items (required). Each item specifies an asset type and an asset ID.</p>
         * @type {Array.<AssetItem> || null}
         */
        this.QueryItems = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;

        if (params.QueryItems) {
            this.QueryItems = new Array();
            for (let z in params.QueryItems) {
                let obj = new AssetItem();
                obj.deserialize(params.QueryItems[z]);
                this.QueryItems.push(obj);
            }
        }

    }
}

/**
 * Data access options for controlling which additional content to return in the response to get/list requests.
 * @class
 */
class FetchOption extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Whether to return the permission list in response. Default false.</p>
         * @type {boolean || null}
         */
        this.FetchPermissions = null;

        /**
         * <p>Whether to obtain feature table details. Valid when AssetType is TABLE.</p>
         * @type {boolean || null}
         */
        this.FetchFeatureTableDetail = null;

        /**
         * <p>Filter by permission. Pass in a list of permissions to return only entities for which the current user has the specified permissions. For example, passing in ["SELECT_TABLE"] returns only entities for which the current user has the SELECT_TABLE permission. This only takes effect for the list Interface. If empty, no permission filtering is performed.</p>
         * @type {Array.<string> || null}
         */
        this.FilterPermissions = null;

        /**
         * <p>Whether to return person in charge information in response. If this parameter is not passed or is true, the person in charge information is returned by default. If it is explicitly set to false, it is not returned.</p>
         * @type {boolean || null}
         */
        this.FetchOwners = null;

        /**
         * <p>Whether to convert user Uin to userName. Impact range: CreatorName/LastModifierName in Audit, OwnerName in MetaOwner. If not passed or set to true, conversion is executed (default conversion). If explicitly set to false, do not convert</p>
         * @type {boolean || null}
         */
        this.FetchUserInfo = null;

        /**
         * <p>Whether to return field masking policy information. It is not returned by default. If true is passed in, the field masking policy information corresponding to the table fields will be queried.</p>
         * @type {boolean || null}
         */
        this.FetchMask = null;

        /**
         * <p>Whether to return tag information. By default, it is not returned. When set to true, APIs such as GetTable/ListTables/GetCatalog/ListCatalogs/GetSchema/ListSchemas/GetView/ListViews/GetFunction/ListFunctions/GetVolume/ListVolumes/GetModel/ListModels will return the Tags field in the corresponding entity.</p>
         * @type {boolean || null}
         */
        this.FetchTags = null;

        /**
         * <p>Whether to return the dictionary dimension information associated with the returned field. Default not passed, do not return</p>
         * @type {boolean || null}
         */
        this.FetchDimensions = null;

        /**
         * <p>Whether to obtain snapshot file information of the tclake table (file size, number of files, and last modified time).<br>Default behavior varies by API:</p><ul><li>GetTable: If this parameter is not passed or not set, the information is obtained by default (true). If false is explicitly passed, the information is skipped.</li><li>GetTables: If this parameter is not passed or not set, the information is not obtained by default (false). If true is explicitly passed, the information is obtained. Obtaining the information significantly increases API latency.</li></ul>
         * @type {boolean || null}
         */
        this.FetchTableFilesInfo = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.FetchPermissions = 'FetchPermissions' in params ? params.FetchPermissions : null;
        this.FetchFeatureTableDetail = 'FetchFeatureTableDetail' in params ? params.FetchFeatureTableDetail : null;
        this.FilterPermissions = 'FilterPermissions' in params ? params.FilterPermissions : null;
        this.FetchOwners = 'FetchOwners' in params ? params.FetchOwners : null;
        this.FetchUserInfo = 'FetchUserInfo' in params ? params.FetchUserInfo : null;
        this.FetchMask = 'FetchMask' in params ? params.FetchMask : null;
        this.FetchTags = 'FetchTags' in params ? params.FetchTags : null;
        this.FetchDimensions = 'FetchDimensions' in params ? params.FetchDimensions : null;
        this.FetchTableFilesInfo = 'FetchTableFilesInfo' in params ? params.FetchTableFilesInfo : null;

    }
}

/**
 * DeleteWorkflow response structure.
 * @class
 */
class DeleteWorkflowResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Response content for deleting the workflow</p>
         * @type {DeleteWorkflowRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new DeleteWorkflowRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Field information of SQL script execution results.
 * @class
 */
class QueryResultColumn extends  AbstractModel {
    constructor(){
        super();

        /**
         * Field name.
         * @type {string || null}
         */
        this.ColumnName = null;

        /**
         * Field type
         * @type {string || null}
         */
        this.ColumnType = null;

        /**
         * Field comment (optional)
         * @type {string || null}
         */
        this.Comment = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.ColumnName = 'ColumnName' in params ? params.ColumnName : null;
        this.ColumnType = 'ColumnType' in params ? params.ColumnType : null;
        this.Comment = 'Comment' in params ? params.Comment : null;

    }
}

/**
 * RevokeEntityPermission response structure.
 * @class
 */
class RevokeEntityPermissionResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Response data</p>
         * @type {RevokeEntityPermissionRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new RevokeEntityPermissionRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Model deletion result.
 * @class
 */
class DeleteVolumeRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * Whether deletion was successful
         * @type {boolean || null}
         */
        this.Result = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Result = 'Result' in params ? params.Result : null;

    }
}

/**
 * Input parameter for creating a tag value (an element of the TagValues list in the CreateTagValues API).
 * @class
 */
class CreateTagValueInfo extends  AbstractModel {
    constructor(){
        super();

        /**
         * Tag value content (required).
         * @type {string || null}
         */
        this.TagValue = null;

        /**
         * Tag value weight (optional, positive integer, default: 1). A smaller value indicates a higher ranking. If this parameter is not specified or a value less than or equal to 0 is specified, the default value 1 is used.
         * @type {number || null}
         */
        this.Weight = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.TagValue = 'TagValue' in params ? params.TagValue : null;
        this.Weight = 'Weight' in params ? params.Weight : null;

    }
}

/**
 * UpdateWorkspace response structure.
 * @class
 */
class UpdateWorkspaceResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Operation result</p>
         * @type {UpdateWorkspaceRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new UpdateWorkspaceRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * GrantEntityPermission request structure.
 * @class
 */
class GrantEntityPermissionRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Workspace ID</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>Authorization list, up to 100 entries</p>
         * @type {Array.<PermissionGrantItem> || null}
         */
        this.Grants = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;

        if (params.Grants) {
            this.Grants = new Array();
            for (let z in params.Grants) {
                let obj = new PermissionGrantItem();
                obj.deserialize(params.Grants[z]);
                this.Grants.push(obj);
            }
        }

    }
}

/**
 * UpdateWorkspaceGroupsRoles response structure.
 * @class
 */
class UpdateWorkspaceGroupsRolesResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * Indicates whether the workspace user group roles are updated successfully.
         * @type {PlatformStatusRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new PlatformStatusRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * DeleteWorkflow request structure.
 * @class
 */
class DeleteWorkflowRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Workspace ID, which can be obtained through ListWorkspaces. Required.</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>ID of the workflow to be deleted. You can obtain it through ListWorkflows. Required</p>
         * @type {string || null}
         */
        this.WorkflowId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.WorkflowId = 'WorkflowId' in params ? params.WorkflowId : null;

    }
}

/**
 * Response to schema creation
 * @class
 */
class CreateSchemaRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * schema information
         * @type {Schema || null}
         */
        this.Schema = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }

        if (params.Schema) {
            let obj = new Schema();
            obj.deserialize(params.Schema)
            this.Schema = obj;
        }

    }
}

/**
 * (This object is deprecated in TaskType. Use TaskType.TaskTypePropertyList instead.) Notebook type task extension
 * @class
 */
class TaskTypeNotebookExt extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Script source. Valid values: SCRIPT_SOURCE_LOCAL (local) / SCRIPT_SOURCE_GIT (Git repository) /<br>SCRIPT_SOURCE_CFS (CFS file system) / SCRIPT_SOURCE_COS (COS object storage) /<br>SCRIPT_SOURCE_WORKSPACE (workspace)</p>
         * @type {string || null}
         */
        this.Source = null;

        /**
         * <p>Used for frontend display only and has no meaning for the execution platform.</p>
         * @type {string || null}
         */
        this.DisplayPath = null;

        /**
         * <p>Notebook relative path</p>
         * @type {string || null}
         */
        this.NotebookPath = null;

        /**
         * <p>Notebook absolute path</p>
         * @type {string || null}
         */
        this.NotebookAbsolutePath = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Source = 'Source' in params ? params.Source : null;
        this.DisplayPath = 'DisplayPath' in params ? params.DisplayPath : null;
        this.NotebookPath = 'NotebookPath' in params ? params.NotebookPath : null;
        this.NotebookAbsolutePath = 'NotebookAbsolutePath' in params ? params.NotebookAbsolutePath : null;

    }
}

/**
 * DeleteModel response structure.
 * @class
 */
class DeleteModelResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Deletion result.</p>
         * @type {DeleteModelRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new DeleteModelRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * A single asset tagging item (an element in the Items list of the BatchAttachAssetTag API).
 * @class
 */
class AttachAssetTagItem extends  AbstractModel {
    constructor(){
        super();

        /**
         * Asset type (required), such as TABLE and VIEW. Source: Items[].AssetType returned by SearchAsset.
         * @type {string || null}
         */
        this.AssetType = null;

        /**
         * Asset global ID (required). Source: Items[].AssetGuid returned by SearchAsset.
         * @type {string || null}
         */
        this.AssetGuid = null;

        /**
         * List of asset-level tags (optional). A single asset can have up to 50 tags.
         * @type {Array.<AttachTagInfo> || null}
         */
        this.Tags = null;

        /**
         * List of field-level tags (optional). If TagId=-1, the tag is considered a clearing marker.
         * @type {Array.<AssetFieldTagInfo> || null}
         */
        this.FieldTags = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.AssetType = 'AssetType' in params ? params.AssetType : null;
        this.AssetGuid = 'AssetGuid' in params ? params.AssetGuid : null;

        if (params.Tags) {
            this.Tags = new Array();
            for (let z in params.Tags) {
                let obj = new AttachTagInfo();
                obj.deserialize(params.Tags[z]);
                this.Tags.push(obj);
            }
        }

        if (params.FieldTags) {
            this.FieldTags = new Array();
            for (let z in params.FieldTags) {
                let obj = new AssetFieldTagInfo();
                obj.deserialize(params.FieldTags[z]);
                this.FieldTags.push(obj);
            }
        }

    }
}

/**
 * CreateWorkspace response.
 * @class
 */
class CreateWorkspaceRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * ID of the created workspace.
         * @type {string || null}
         */
        this.WorkspaceId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;

    }
}

/**
 * RerunWorkflowRun response structure.
 * @class
 */
class RerunWorkflowRunResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Response content of rerunning the workflow</p>
         * @type {AsyncActionRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new AsyncActionRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Details of objects skipped during Force cascading offline due to reasons such as lack of permissions (design §3.6)
 * @class
 */
class SemanticSkippedOfflineItem extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Object type: METRIC / MODEL / DIMENSION / ENTITY</p>
         * @type {string || null}
         */
        this.ItemType = null;

        /**
         * <p>Object ID</p>
         * @type {number || null}
         */
        this.ItemId = null;

        /**
         * <p>Object name (label first, name as fallback), used for frontend display</p>
         * @type {string || null}
         */
        this.ItemName = null;

        /**
         * <p>Skip reason (for example, "The current user does not have Manage permission on this metric. Offline skipped"), a readable message for frontend prompts</p>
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
        this.ItemType = 'ItemType' in params ? params.ItemType : null;
        this.ItemId = 'ItemId' in params ? params.ItemId : null;
        this.ItemName = 'ItemName' in params ? params.ItemName : null;
        this.Reason = 'Reason' in params ? params.Reason : null;

    }
}

/**
 * Tag.
 * @class
 */
class Tag extends  AbstractModel {
    constructor(){
        super();

        /**
         * Name.
         * @type {string || null}
         */
        this.Name = null;

        /**
         * Value.
         * @type {string || null}
         */
        this.Value = null;

        /**
         * Tag type. Refer to the LabelType enum: 0=Unknown, 1=Governance tag, 2=Custom tag, 3=Attribute tag, 4=Desensitization tag.
         * @type {number || null}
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
        this.Name = 'Name' in params ? params.Name : null;
        this.Value = 'Value' in params ? params.Value : null;
        this.Type = 'Type' in params ? params.Type : null;

    }
}

/**
 * Workflow scheduling configuration.
 * @class
 */
class WorkflowTriggerConfiguration extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Scheduling configuration ID. It is generated by the server and does not need to be passed in when creating.</p>
         * @type {string || null}
         */
        this.TriggerId = null;

        /**
         * <p>Scheduling status. START: start, PAUSE: pause.</p>
         * @type {string || null}
         */
        this.SchedulerStatus = null;

        /**
         * <p>Trigger mode.</p><ul><li>Scheduled trigger: TIME_TRIGGER</li><li>Continuous run: CONTINUE_RUN</li></ul><p>Note:</p><ul><li>In TIME_TRIGGER mode, SchedulerStatus, SchedulerTimeZone, StartTime, EndTime, ConfigMode, CycleType, and CrontabExpression are required.</li><li>In CONTINUE_RUN mode, AdvancedConfig is required.</li></ul>
         * @type {string || null}
         */
        this.TriggerMode = null;

        /**
         * <p>Scheduling time zone.</p>
         * @type {string || null}
         */
        this.SchedulerTimeZone = null;

        /**
         * <p>Time when the scheduling takes effect, in milliseconds timestamp. It must be earlier than EndTime.</p>
         * @type {string || null}
         */
        this.StartTime = null;

        /**
         * <p>Time when the scheduling ends, in milliseconds timestamp. It must be later than StartTime.</p>
         * @type {string || null}
         */
        this.EndTime = null;

        /**
         * <p>Configuration mode. COMMON: common, CRON_EXPRESSION: CRON expression.</p>
         * @type {string || null}
         */
        this.ConfigMode = null;

        /**
         * <p>Cycle type. Supported types: ONEOFF_CYCLE: once, YEAR_CYCLE: year, MONTH_CYCLE: month, WEEK_CYCLE: week, DAY_CYCLE: day<br>HOUR_CYCLE: hour, MINUTE_CYCLE: minute, CRONTAB_CYCLE: crontab expression type.</p>
         * @type {string || null}
         */
        this.CycleType = null;

        /**
         * <p>cron expression.</p>
         * @type {string || null}
         */
        this.CrontabExpression = null;

        /**
         * <p>Json format, used for reconciliation.</p>
         * @type {string || null}
         */
        this.ExtraInfo = null;

        /**
         * <p>Advanced configurations.</p>
         * @type {WorkflowTriggerAdvancedConfiguration || null}
         */
        this.AdvancedConfig = null;

        /**
         * <p>Configuration of the file arrival mode for workflow scheduling.</p>
         * @type {FileArrivalConfig || null}
         */
        this.FileArrivalConfig = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.TriggerId = 'TriggerId' in params ? params.TriggerId : null;
        this.SchedulerStatus = 'SchedulerStatus' in params ? params.SchedulerStatus : null;
        this.TriggerMode = 'TriggerMode' in params ? params.TriggerMode : null;
        this.SchedulerTimeZone = 'SchedulerTimeZone' in params ? params.SchedulerTimeZone : null;
        this.StartTime = 'StartTime' in params ? params.StartTime : null;
        this.EndTime = 'EndTime' in params ? params.EndTime : null;
        this.ConfigMode = 'ConfigMode' in params ? params.ConfigMode : null;
        this.CycleType = 'CycleType' in params ? params.CycleType : null;
        this.CrontabExpression = 'CrontabExpression' in params ? params.CrontabExpression : null;
        this.ExtraInfo = 'ExtraInfo' in params ? params.ExtraInfo : null;

        if (params.AdvancedConfig) {
            let obj = new WorkflowTriggerAdvancedConfiguration();
            obj.deserialize(params.AdvancedConfig)
            this.AdvancedConfig = obj;
        }

        if (params.FileArrivalConfig) {
            let obj = new FileArrivalConfig();
            obj.deserialize(params.FileArrivalConfig)
            this.FileArrivalConfig = obj;
        }

    }
}

/**
 * ListSchemas response structure.
 * @class
 */
class ListSchemasResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Operation result.</p>
         * @type {ListSchemasRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new ListSchemasRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * CreateWorkflow request structure.
 * @class
 */
class CreateWorkflowRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Workspace ID, which can be obtained through ListWorkspaces. Required.</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>Basic workflow information. Required. WorkflowName is required and must be unique within the workspace.</p>
         * @type {WorkflowBaseInfo || null}
         */
        this.BaseInfo = null;

        /**
         * <p>Workflow scheduling configuration.</p>
         * @type {Array.<WorkflowTriggerConfiguration> || null}
         */
        this.Trigger = null;

        /**
         * <p>Workflow parameter list.</p>
         * @type {Array.<ParamInfo> || null}
         */
        this.ParamList = null;

        /**
         * <p>Tag list.</p>
         * @type {Array.<LabelBrief> || null}
         */
        this.LabelList = null;

        /**
         * <p>Workflow alarm configuration.</p>
         * @type {AlarmBrief || null}
         */
        this.Alarm = null;

        /**
         * <p>Monitoring metric configuration. This field is required if monitoring alarm is selected in the alarm conditions.</p>
         * @type {MonitorMetricBrief || null}
         */
        this.MonitorMetric = null;

        /**
         * <p>Advanced workflow settings.</p>
         * @type {WorkflowAdvanceConfig || null}
         */
        this.AdvanceConfig = null;

        /**
         * <p>Workflow task list.</p>
         * @type {Array.<WorkflowTask> || null}
         */
        this.TaskList = null;

        /**
         * <p>BundleId, which can be obtained through Bundle-related APIs.</p>
         * @type {string || null}
         */
        this.BundleId = null;

        /**
         * <p>Bundle information.</p>
         * @type {string || null}
         */
        this.BundleInfo = null;

        /**
         * <p>Git configuration ID, which can be obtained through Git configuration-related APIs.</p>
         * @type {string || null}
         */
        this.GitConfigId = null;

        /**
         * <p>Git branch information.</p>
         * @type {string || null}
         */
        this.GitBranch = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;

        if (params.BaseInfo) {
            let obj = new WorkflowBaseInfo();
            obj.deserialize(params.BaseInfo)
            this.BaseInfo = obj;
        }

        if (params.Trigger) {
            this.Trigger = new Array();
            for (let z in params.Trigger) {
                let obj = new WorkflowTriggerConfiguration();
                obj.deserialize(params.Trigger[z]);
                this.Trigger.push(obj);
            }
        }

        if (params.ParamList) {
            this.ParamList = new Array();
            for (let z in params.ParamList) {
                let obj = new ParamInfo();
                obj.deserialize(params.ParamList[z]);
                this.ParamList.push(obj);
            }
        }

        if (params.LabelList) {
            this.LabelList = new Array();
            for (let z in params.LabelList) {
                let obj = new LabelBrief();
                obj.deserialize(params.LabelList[z]);
                this.LabelList.push(obj);
            }
        }

        if (params.Alarm) {
            let obj = new AlarmBrief();
            obj.deserialize(params.Alarm)
            this.Alarm = obj;
        }

        if (params.MonitorMetric) {
            let obj = new MonitorMetricBrief();
            obj.deserialize(params.MonitorMetric)
            this.MonitorMetric = obj;
        }

        if (params.AdvanceConfig) {
            let obj = new WorkflowAdvanceConfig();
            obj.deserialize(params.AdvanceConfig)
            this.AdvanceConfig = obj;
        }

        if (params.TaskList) {
            this.TaskList = new Array();
            for (let z in params.TaskList) {
                let obj = new WorkflowTask();
                obj.deserialize(params.TaskList[z]);
                this.TaskList.push(obj);
            }
        }
        this.BundleId = 'BundleId' in params ? params.BundleId : null;
        this.BundleInfo = 'BundleInfo' in params ? params.BundleInfo : null;
        this.GitConfigId = 'GitConfigId' in params ? params.GitConfigId : null;
        this.GitBranch = 'GitBranch' in params ? params.GitBranch : null;

    }
}

/**
 * ListViews response structure.
 * @class
 */
class ListViewsResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Operation result</p>
         * @type {ListViewsRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new ListViewsRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * ListVolumes request structure.
 * @class
 */
class ListVolumesRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Data catalog name</p>
         * @type {string || null}
         */
        this.CatalogName = null;

        /**
         * <p>schema name</p>
         * @type {string || null}
         */
        this.SchemaName = null;

        /**
         * <p>Number of items to obtain</p>
         * @type {number || null}
         */
        this.MaxResults = null;

        /**
         * <p>Unique id of the workspace where the call is made</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>Pagination information</p>
         * @type {string || null}
         */
        this.PageToken = null;

        /**
         * <p>Data acquisition option. Optional. Controls whether to return permission information and filter by permission</p>
         * @type {FetchOption || null}
         */
        this.FetchOption = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.CatalogName = 'CatalogName' in params ? params.CatalogName : null;
        this.SchemaName = 'SchemaName' in params ? params.SchemaName : null;
        this.MaxResults = 'MaxResults' in params ? params.MaxResults : null;
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.PageToken = 'PageToken' in params ? params.PageToken : null;

        if (params.FetchOption) {
            let obj = new FetchOption();
            obj.deserialize(params.FetchOption)
            this.FetchOption = obj;
        }

    }
}

/**
 * DeleteModel request structure.
 * @class
 */
class DeleteModelRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Data catalog name.</p>
         * @type {string || null}
         */
        this.CatalogName = null;

        /**
         * <p>schema name.</p>
         * @type {string || null}
         */
        this.SchemaName = null;

        /**
         * <p>Model name.</p>
         * @type {string || null}
         */
        this.ModelName = null;

        /**
         * <p>Unique id of the workspace where the call is made.</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.CatalogName = 'CatalogName' in params ? params.CatalogName : null;
        this.SchemaName = 'SchemaName' in params ? params.SchemaName : null;
        this.ModelName = 'ModelName' in params ? params.ModelName : null;
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;

    }
}

/**
 * CreateFile response structure.
 * @class
 */
class CreateFileResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Response result</p>
         * @type {FileInfo || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new FileInfo();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Task scheduling parameter (custom parameter for running or rerunning a workflow)
 * @class
 */
class TaskSchedulingParameterBrief extends  AbstractModel {
    constructor(){
        super();

        /**
         * Parameter name.
         * @type {string || null}
         */
        this.ParamKey = null;

        /**
         * Parameter value.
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
        this.ParamKey = 'ParamKey' in params ? params.ParamKey : null;
        this.ParamValue = 'ParamValue' in params ? params.ParamValue : null;

    }
}

/**
 * Asset-level tag information.
 * @class
 */
class AssetTagInfo extends  AbstractModel {
    constructor(){
        super();

        /**
         * Tag ID.
         * @type {string || null}
         */
        this.TagId = null;

        /**
         * Tag name.
         * @type {string || null}
         */
        this.TagName = null;

        /**
         * Tag value ID. It can be 0 for attribute tags. This parameter is optional when TagType=4.
         * @type {string || null}
         */
        this.TagValueId = null;

        /**
         * Tag value. This parameter is optional when TagType=4.
         * @type {string || null}
         */
        this.TagValue = null;

        /**
         * Indicates whether the tag has been deleted (true = deleted, and the frontend can display it in gray based on this).
         * @type {boolean || null}
         */
        this.IsDeleted = null;

        /**
         * Tag type. Valid values: 1-governance tag, 2-custom tag, 3-attribute tag, 4-desensitization tag.
         * @type {number || null}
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
        this.TagId = 'TagId' in params ? params.TagId : null;
        this.TagName = 'TagName' in params ? params.TagName : null;
        this.TagValueId = 'TagValueId' in params ? params.TagValueId : null;
        this.TagValue = 'TagValue' in params ? params.TagValue : null;
        this.IsDeleted = 'IsDeleted' in params ? params.IsDeleted : null;
        this.Type = 'Type' in params ? params.Type : null;

    }
}

/**
 * GetQuery request structure.
 * @class
 */
class GetQueryRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Workspace ID. This parameter is required.</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>Specifies whether to return the SQL script content. true: return; false: do not return. The default value is false.</p>
         * @type {boolean || null}
         */
        this.IncludeContent = null;

        /**
         * <p>SQL script ID. Specify either this parameter or QueryPath.</p>
         * @type {string || null}
         */
        this.QueryId = null;

        /**
         * <p>SQL script path. Specify either this parameter or QueryId.</p>
         * @type {string || null}
         */
        this.QueryPath = null;

        /**
         * <p>Version id. If this parameter is not specified, the current version is read.</p>
         * @type {string || null}
         */
        this.VersionId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.IncludeContent = 'IncludeContent' in params ? params.IncludeContent : null;
        this.QueryId = 'QueryId' in params ? params.QueryId : null;
        this.QueryPath = 'QueryPath' in params ? params.QueryPath : null;
        this.VersionId = 'VersionId' in params ? params.VersionId : null;

    }
}

/**
 * Tag column information
 * @class
 */
class Label extends  AbstractModel {
    constructor(){
        super();

        /**
         * Column name.
         * @type {string || null}
         */
        this.ColumnName = null;

        /**
         * Missing value imputation.
         * @type {string || null}
         */
        this.MissingValueImputation = null;

        /**
         * Data format.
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
        this.ColumnName = 'ColumnName' in params ? params.ColumnName : null;
        this.MissingValueImputation = 'MissingValueImputation' in params ? params.MissingValueImputation : null;
        this.Format = 'Format' in params ? params.Format : null;

    }
}

/**
 * Asset-level tag item (an element in the Tags list of the BatchAttachAssetTag API)
 * @class
 */
class AttachTagInfo extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Tag ID (required). Source: Items[].TagId returned by ListTags. When Type=2 (custom tag) and CreateCustomTag=true, you can pass 0, and the server will automatically create a tag based on TagName.</p>
         * @type {number || null}
         */
        this.TagId = null;

        /**
         * <p>Tag name. Required when Type=2 and CreateCustomTag=true. The server will find or create a tag by this name. For other types, this parameter is optional and is used only for logging/display.</p>
         * @type {string || null}
         */
        this.TagName = null;

        /**
         * <p>Tag value ID. Source: Items[].TagValues[].TagValueId returned by ListTags. For Type=1, it must already exist. For Type=2, you can pass 0 (a tag value is automatically created based on TagValue, and only one is created at a time). For Type=3, it can be 0. For Type=4, pass 0.</p>
         * @type {number || null}
         */
        this.TagValueId = null;

        /**
         * <p>Tag value content. For Type=1, it must already exist. For Type=2, if it is not empty, the corresponding tag value is automatically created. For Type=3, it can be empty. For Type=4, leave it empty.</p>
         * @type {string || null}
         */
        this.TagValue = null;

        /**
         * <p>Tag type (required). Valid values: 1 - Governance tag (both the tag and tag value must already exist), 2 - Custom tag (automatically created when CreateCustomTag=true), 3 - Attribute tag (only the tag is verified to exist), 4 - Masking tag (only the tag is verified to exist, with no tag value).</p>
         * @type {number || null}
         */
        this.Type = null;

        /**
         * <p>Whether to automatically create a custom tag (only valid when Type=2). true: If TagName does not exist, it is automatically created; if TagValue is not empty, the tag value is automatically created. false: No automatic creation is performed, and TagId must already exist.</p>
         * @type {boolean || null}
         */
        this.CreateCustomTag = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.TagId = 'TagId' in params ? params.TagId : null;
        this.TagName = 'TagName' in params ? params.TagName : null;
        this.TagValueId = 'TagValueId' in params ? params.TagValueId : null;
        this.TagValue = 'TagValue' in params ? params.TagValue : null;
        this.Type = 'Type' in params ? params.Type : null;
        this.CreateCustomTag = 'CreateCustomTag' in params ? params.CreateCustomTag : null;

    }
}

/**
 * UnbindWorkflowBundle response structure.
 * @class
 */
class UnbindWorkflowBundleResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Response content of unbinding workflow Bundle information</p>
         * @type {UnbindWorkflowBundleRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new UnbindWorkflowBundleRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Response to modifying a console user group
 * @class
 */
class UpdateConsoleGroupRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * Whether the operation is successful
         * @type {boolean || null}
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
        this.Status = 'Status' in params ? params.Status : null;

    }
}

/**
 * DeleteAnalysisSpace request structure.
 * @class
 */
class DeleteAnalysisSpaceRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Unique analysis space ID. You can obtain it from the return value of CreateAnalysisSpace, the list items of ListAnalysisSpaces, or the return value of GetAnalysisSpace.</p>
         * @type {string || null}
         */
        this.AnalysisSpaceId = null;

        /**
         * <p>Workspace ID. You can obtain it from the current DataBuddy workspace context.</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.AnalysisSpaceId = 'AnalysisSpaceId' in params ? params.AnalysisSpaceId : null;
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;

    }
}

/**
 * CreateModelVersion request structure.
 * @class
 */
class CreateModelVersionRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Data catalog name.</p>
         * @type {string || null}
         */
        this.CatalogName = null;

        /**
         * <p>schema name.</p>
         * @type {string || null}
         */
        this.SchemaName = null;

        /**
         * <p>Model name.</p>
         * @type {string || null}
         */
        this.ModelName = null;

        /**
         * <p>Address.</p>
         * @type {string || null}
         */
        this.Uri = null;

        /**
         * <p>Unique id of the workspace where the call is made.</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>Alias list.</p>
         * @type {Array.<string> || null}
         */
        this.Aliases = null;

        /**
         * <p>Description.</p>
         * @type {string || null}
         */
        this.Comment = null;

        /**
         * <p>Extended information.</p>
         * @type {Array.<KVPair> || null}
         */
        this.Properties = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.CatalogName = 'CatalogName' in params ? params.CatalogName : null;
        this.SchemaName = 'SchemaName' in params ? params.SchemaName : null;
        this.ModelName = 'ModelName' in params ? params.ModelName : null;
        this.Uri = 'Uri' in params ? params.Uri : null;
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.Aliases = 'Aliases' in params ? params.Aliases : null;
        this.Comment = 'Comment' in params ? params.Comment : null;

        if (params.Properties) {
            this.Properties = new Array();
            for (let z in params.Properties) {
                let obj = new KVPair();
                obj.deserialize(params.Properties[z]);
                this.Properties.push(obj);
            }
        }

    }
}

/**
 * Response to modifying workspace user group tags.
 * @class
 */
class UpdateWorkspaceGroupsTagsRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * Whether the operation is successful
         * @type {boolean || null}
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
        this.Status = 'Status' in params ? params.Status : null;

    }
}

/**
 * Response to deleting a console user group
 * @class
 */
class DeleteConsoleGroupsRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * Whether the operation is successful
         * @type {boolean || null}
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
        this.Status = 'Status' in params ? params.Status : null;

    }
}

/**
 * Authorize entity permission response
 * @class
 */
class GrantEntityPermissionRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * Whether all authorizations succeeded
         * @type {boolean || null}
         */
        this.AllSuccess = null;

        /**
         * Failed authorization items
         * @type {Array.<PermissionFailItem> || null}
         */
        this.FailedItems = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.AllSuccess = 'AllSuccess' in params ? params.AllSuccess : null;

        if (params.FailedItems) {
            this.FailedItems = new Array();
            for (let z in params.FailedItems) {
                let obj = new PermissionFailItem();
                obj.deserialize(params.FailedItems[z]);
                this.FailedItems.push(obj);
            }
        }

    }
}

/**
 * DeleteWorkspace response structure.
 * @class
 */
class DeleteWorkspaceResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Operation result</p>
         * @type {DeleteWorkspaceRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new DeleteWorkspaceRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * GetModel response structure.
 * @class
 */
class GetModelResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Get model result</p>
         * @type {GetModelRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new GetModelRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * ### In `TaskTypePropertyList`, `TaskTypeProperty` requires different keys and values for different task types;

### 1. NOTEBOOK task type

#### Property configuration

| Property key       | Property name          | Description                               | Required                |
| ------------ | ----------------- | ---------------------------------- | ----------------------- |
| Source       | Source              | Only 2 or 5 is supported. 2: GIT, 5: Workspace    | Yes                      |
| NotebookPath | Relative path of the Notebook | When Source is 5, it must be obtained from (ListFiles) | Required when Source is 2 or 5 |

### 2. DATA_INTEGRATION task type

#### Property configuration

| Property key                | Property name             | Description                                    | Required |
| --------------------- | -------------------- | --------------------------------------- | -------- |
| Source                | Source                 | Required: 4, indicating COS as the source                    | Yes       |
| TemplatePath          | Path of the data integration task configuration | It must be obtained from the (ListBatchIngestionTasks) API | Yes       |
| DataIntegrationTaskId | Data integration task ID       | It must be obtained from the (ListBatchIngestionTasks) API | Yes       |

### 3. RUN_WORKFLOW task type

#### Property configuration

| Property key     | Property name   | Description                          | Required |
| ---------- | ---------- | ----------------------------- | -------- |
| WorkflowId | Select a workflow | It must be obtained from the (ListWorkflows) API | Yes       |

### 4. SQL task type

#### Property configuration

| Property key          | Property name    | Description                                          | Required             |
| --------------- | ----------- | --------------------------------------------- | -------------------- |
| Source          | Source        | Only 2 or 5 is supported. Source 2: GIT, 5: workspace               | Yes                   |
| SqlPath         | SQL script path | SQL script path                                   | Required when Source is 2 |
| CodeFileName    | File name    | When Source is 5, it must be obtained from the (ListReleasedQueries) API | No                |
| CodeFileId      | File ID      | When Source is 5, it must be obtained from the (ListReleasedQueries) API | Required when Source is 5 |
| CodeFileVersion | File version    | When Source is 5, it must be obtained from the (ListReleasedQueries) API | No                |

### 5. PYTHON task type

#### Property configuration

| Property key     | Property name       | Description                                   | Required |
| ---------- | -------------- | -------------------------------------- | -------- |
| Source     | Source           | Only 2 or 5 is supported. Source 2: GIT, 5: workspace        | Yes       |
| SourcePath | Python script path | When Source is 5, it must be obtained from the (ListFiles) API | Yes       |

### 6. DATA_QUALITY (quality monitoring) task type

#### Property configuration

| Property key         | Property name         | Description                                          | Required |
| -------------- | ---------------- | --------------------------------------------- | -------- |
| Source         | Source             | Required: 4, indicating the source is COS                          | Yes       |
| TemplatePath   | Quality monitoring configuration path | Must be obtained from the (ListDataQualityTaskSummaries) API  | Yes       |
| SourceUniqueId | Quality monitoring ID       | Must be obtained from the (ListDataQualityTaskSummaries) API  | Yes       |
| ExecutionType  | Execution type         | Required: SQL                                      | Yes       |
| AfterAspect    | Post-aspect of quality task | Must be obtained from the (ListDataQualityTaskSummaries) API  | No       |
| BeforeAspect   | Pre-aspect of quality task | Must be obtained from the (ListDataQualityTaskSummaries) API  | No       |

### 7. IF_ELSE task type

#### Property configuration

| Property key     | Property name | Description            | Required |
| ---------- | -------- | --------------- | -------- |
| Conditions | Condition list | IF-ELSE condition configuration | Yes       |

### 8. FOR_EACH task type

#### Property configuration

| Property key         | Property name     | Description                               | Required |
| -------------- | ------------ | ---------------------------------- | -------- |
| MaxConcurrency | Maximum concurrency   | Maximum concurrency. Default value: 1                | Yes       |
| MaxIterations  | Maximum iterations | Maximum iterations. Default value: 1000             | Yes       |
| LoopDataArray  | Loop parameter     | Array in JSON format, or variable wrapped in {{}} | Yes       |

### 9. RAY_JOB (Ray job) task type

#### Property configuration

| Property key         | Property name             | Description                               | Required |
| -------------- | -------------------- | ---------------------------------- | -------- |
| RunMode        | Running mode             | Running mode. Valid values: SERVERLESS (pull up a cluster on demand) / DEDICATED (submit to a specified cluster). Default value: DEDICATED | Yes |
| Entrypoint     | Entrypoint command             | Entrypoint command                           | Yes       |
| JobConfig      | Job configuration             | For example, storage configuration + computing environment. To pass values, refer to the frontend page that calls UpdateWorkflow when saving a Ray job task. For Image, call the DLC ListImages API and obtain the Url field | Required when RunMode is SERVERLESS |
| ClusterId      | Ray cluster             | Select from the list of Ray clusters (engines) configured under the selected computing resource. You can obtain the list through the computing resource-related APIs | Required when RunMode is DEDICATED |
| Source         | Task source             | Task source. Valid values: 1 (local file) / 5 (workspace) | Yes |
| JobPackage     | Task source file address     | Task source path: If Source is 1, store the COS address of the locally uploaded file (.zip / .py files supported); if Source is 5, store the path of the selected workspace file/folder | Yes |
| JobPackageName | Local file name of the task source   | Local file name of the task source                 | Required when Source is 1 |
| CodeFileId     | Code file ID           | If Source is 5, obtain the ID of the selected file/folder from the workspace file selection component | Required when Source is 5 |
| WorkspaceEntryType | Workspace entry type | If Source is 5, the type of the selected workspace entry: FILE (file) / FOLDER (folder). It is automatically written by the frontend selector based on the selected target | Required when Source is 5 |

### RuntimePropertyList
<p>List of task runtime parameters, used to configure computing resources for task running. It is distinguished from TaskTypePropertyList (task extended properties): TaskTypePropertyList carries the business configuration of the task itself (such as script source and path), while RuntimePropertyList carries the resource configuration for task running (such as resource mode, CU specification, and number of executors).</p>
<p>It is mainly applicable to task types that require computing resource configuration (such as NOTEBOOK and PYTHON).</p>
<p>The specific property keys that can be filled in are subject to the task type property configuration, which can be obtained through the ListWorkflowTaskTypeProperties API (property items with propertyType as RUNTIME). Description of common runtime parameter keys:</p>

| Property key | Property name | Description | Required (when the linkage condition is met) | Default value |
| ---------- | -------------- | ---------------------------------- | -------- | -------- |
| ResourceMode | Resource mode | 1: distributed; 2: single-node | Yes | 1 |
| ConfigType | Configuration type | DEFAULT: default configuration; CUSTOM: custom configuration | Yes | DEFAULT |
| ExecutorAllocation | Executor allocation mode | DYNAMIC: dynamic allocation; FIXED: fixed allocation | Yes (when distributed and custom configuration is used) | DYNAMIC |
| ExecutorMinNum | Minimum number of executors | Positive integer | Yes (when dynamic allocation is used) | 1 |
| ExecutorMaxNum | Maximum number of executors | Positive integer | Yes (when dynamic allocation is used) | 1 |
| ExecutorFixedNum | Fixed number of executors | Positive integer | No (when fixed allocation is used) | - |
| ExecutorCU | Executor resource specification | small / medium / large / xlarge / 4xlarge | No (when distributed and custom configuration is used) | - |
| DriverCU | Driver resource specification | small / medium / large / xlarge / 4xlarge | No (when distributed and custom configuration is used, or in single-node mode) | - |
| ExecutorGPU | Number of Executor GPUs | 0 indicates that no GPU is used | No (when distributed and custom configuration is used) | - |
| DriverGPU | Number of Driver GPUs | 0 indicates that no GPU is used | No (when distributed and custom configuration is used) | - |
| Style | Configuration style | UI / JSON | Yes (when custom configuration is used) | UI |

<p>Supplementary notes:</p>
<p>1. "Required" refers to the required marker in the attribute configuration. Required validation is triggered only when the attribute linkage conditions (such as ResourceMode=1 and ConfigType=CUSTOM) are met;</p>
<p>2. When ConfigType is DEFAULT, call the ListComputeResourceOptions API to obtain the default specification values of the selected compute resource, and fill them into the runtime parameters (ExecutorCU, DriverCU, ExecutorMinNum, ExecutorMaxNum, etc.) before passing them in. When ConfigType is CUSTOM, the runtime parameters are specified by the caller;</p>
 * @class
 */
class TaskType extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Task type: SQL: Used to execute SQL queries and data processing operations; DATA_INTEGRATION: Used for offline data integration operations; NOTEBOOK: Used to run Notebook scripts; RUN_WORKFLOW: Used to execute nested workflows; PYTHON: Used to run Python scripts; RAY_JOB: Used to run Ray jobs; DATA_QUALITY: Used for data quality monitoring; IF_ELSE: Used for conditional branch judgment; FOR_EACH: Used for loop traversal execution;</p>
         * @type {string || null}
         */
        this.TaskTypeName = null;

        /**
         * <p>Notebook type extension information</p>
         * @type {TaskTypeNotebookExt || null}
         */
        this.Notebook = null;

        /**
         * <p>List of task extension attributes. For details, see the description of TaskType.TaskPropertyList.</p>
         * @type {Array.<TaskTypeProperty> || null}
         */
        this.TaskTypePropertyList = null;

        /**
         * <p>List of runtime attributes. For details, see the description of TaskType.RuntimePropertyList.</p>
         * @type {Array.<TaskTypeProperty> || null}
         */
        this.RuntimePropertyList = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.TaskTypeName = 'TaskTypeName' in params ? params.TaskTypeName : null;

        if (params.Notebook) {
            let obj = new TaskTypeNotebookExt();
            obj.deserialize(params.Notebook)
            this.Notebook = obj;
        }

        if (params.TaskTypePropertyList) {
            this.TaskTypePropertyList = new Array();
            for (let z in params.TaskTypePropertyList) {
                let obj = new TaskTypeProperty();
                obj.deserialize(params.TaskTypePropertyList[z]);
                this.TaskTypePropertyList.push(obj);
            }
        }

        if (params.RuntimePropertyList) {
            this.RuntimePropertyList = new Array();
            for (let z in params.RuntimePropertyList) {
                let obj = new TaskTypeProperty();
                obj.deserialize(params.RuntimePropertyList[z]);
                this.RuntimePropertyList.push(obj);
            }
        }

    }
}

/**
 * GetFolder response structure.
 * @class
 */
class GetFolderResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Folder details result</p>
         * @type {GetFolderRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new GetFolderRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Brief information about the workflow task node in a workflow list item.
 * @class
 */
class WorkflowTaskNodeBrief extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Workflow ID</p>
         * @type {string || null}
         */
        this.WorkflowId = null;

        /**
         * <p>Task ID</p>
         * @type {string || null}
         */
        this.TaskId = null;

        /**
         * <p>Task name.</p>
         * @type {string || null}
         */
        this.TaskName = null;

        /**
         * <p>Task type name. For details, see the description of the TaskTypeName field in the TaskType data structure.</p>
         * @type {string || null}
         */
        this.TaskTypeName = null;

        /**
         * <p>List of task dependencies.</p>
         * @type {Array.<DependOnBrief> || null}
         */
        this.DependOnList = null;

        /**
         * <p>Task resource group ID.</p>
         * @type {string || null}
         */
        this.ResourceGroupId = null;

        /**
         * <p>Task resource group name.</p>
         * @type {string || null}
         */
        this.ResourceGroupName = null;

        /**
         * <p>X coordinate of the task.</p>
         * @type {number || null}
         */
        this.LeftCoordinate = null;

        /**
         * <p>Y coordinate of the task.</p>
         * @type {number || null}
         */
        this.TopCoordinate = null;

        /**
         * <p>Task retry policy.</p>
         * @type {TaskRetryStrategy || null}
         */
        this.TaskRetryStrategy = null;

        /**
         * <p>Task dependency run conditions.</p><p>ALL_SUCCESS: All upstream dependent tasks have been executed and succeeded.<br>ONE_SUCCESS: At least one upstream dependent task has succeeded.<br>NONE_FAILED: No dependent task has failed, and at least one dependent task is running.<br>ALL_DONE: All upstream dependent tasks have been executed and completed (regardless of success or failure).<br>ONE_FAILED: At least one upstream dependent task has failed.<br>ALL_FAILED: All upstream dependent tasks have failed.<br>ALL_DONE_AT_LEAST_ONE_SUCCESS: When all upstream dependent tasks reach a final state, dependency check is performed. If at least one task has succeeded, the dependency check succeeds; Otherwise, the task is skipped.<br>ALL_SKIPPED: When all upstream dependent tasks reach a final state, dependency check is performed. If all upstream states are success, failure, or upstream failure, the dependency check succeeds; Otherwise, the task is skipped.<br>ONE_DONE: When at least one upstream task is completed, dependency check is performed and succeeds; Otherwise, the task continues to wait for upstream tasks.<br>ALL_DONE_NONE_FAILED_AT_LEAST_ONE_SUCCESS: When all upstream dependent tasks reach a final state, dependency check is performed. If no upstream task has failed and at least one task has succeeded, the dependency check succeeds; Otherwise, the task is skipped.<br>NONE_SKIPPED: When all upstream dependent tasks reach a final state, dependency check is performed. If all upstream states are success, failure, or upstream failure, the dependency check succeeds; Otherwise, the task is skipped.<br>ALL_DONE_AT_LEAST_ONE_FAILED: When all upstream dependent tasks reach a final state, dependency check is performed. If at least one task has failed, the dependency check succeeds; Otherwise, the task is skipped.<br>ADVANCED: Configured when the run condition is in advanced mode.</p>
         * @type {string || null}
         */
        this.DependOnRunCondition = null;

        /**
         * <p>Advanced dependency configuration.</p>
         * @type {AdvancedDependencyConfig || null}
         */
        this.AdvancedDependencyConfig = null;

        /**
         * <p>Embedded workflow task node.</p>
         * @type {WorkflowTaskNodeBrief || null}
         */
        this.InnerTask = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.WorkflowId = 'WorkflowId' in params ? params.WorkflowId : null;
        this.TaskId = 'TaskId' in params ? params.TaskId : null;
        this.TaskName = 'TaskName' in params ? params.TaskName : null;
        this.TaskTypeName = 'TaskTypeName' in params ? params.TaskTypeName : null;

        if (params.DependOnList) {
            this.DependOnList = new Array();
            for (let z in params.DependOnList) {
                let obj = new DependOnBrief();
                obj.deserialize(params.DependOnList[z]);
                this.DependOnList.push(obj);
            }
        }
        this.ResourceGroupId = 'ResourceGroupId' in params ? params.ResourceGroupId : null;
        this.ResourceGroupName = 'ResourceGroupName' in params ? params.ResourceGroupName : null;
        this.LeftCoordinate = 'LeftCoordinate' in params ? params.LeftCoordinate : null;
        this.TopCoordinate = 'TopCoordinate' in params ? params.TopCoordinate : null;

        if (params.TaskRetryStrategy) {
            let obj = new TaskRetryStrategy();
            obj.deserialize(params.TaskRetryStrategy)
            this.TaskRetryStrategy = obj;
        }
        this.DependOnRunCondition = 'DependOnRunCondition' in params ? params.DependOnRunCondition : null;

        if (params.AdvancedDependencyConfig) {
            let obj = new AdvancedDependencyConfig();
            obj.deserialize(params.AdvancedDependencyConfig)
            this.AdvancedDependencyConfig = obj;
        }

        if (params.InnerTask) {
            let obj = new WorkflowTaskNodeBrief();
            obj.deserialize(params.InnerTask)
            this.InnerTask = obj;
        }

    }
}

/**
 * CreateWorkflowRsp
 * @class
 */
class CreateWorkflowRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * Workflow ID
         * @type {string || null}
         */
        this.WorkflowId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.WorkflowId = 'WorkflowId' in params ? params.WorkflowId : null;

    }
}

/**
 * Result of creating a single tag value
 * @class
 */
class CreateTagValueResultItem extends  AbstractModel {
    constructor(){
        super();

        /**
         * Tag value content (backfilled with the request parameter TagValues[].TagValue)
         * @type {string || null}
         */
        this.TagValue = null;

        /**
         * Tag value ID. It is non-zero when Result=1, and 0 when Result=2.
         * @type {string || null}
         */
        this.TagValueId = null;

        /**
         * Status code of the processing result. 1-Success, 2-Failure.
         * @type {number || null}
         */
        this.Result = null;

        /**
         * Indicates whether it is newly added this time. True-Newly created this time, false-Existing and reused.
         * @type {boolean || null}
         */
        this.IsNewAdd = null;

        /**
         * Error code of the failure (non-empty when Result=2)
         * @type {string || null}
         */
        this.ErrorCode = null;

        /**
         * Error message of the failure (non-empty when Result=2)
         * @type {string || null}
         */
        this.ErrorMessage = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.TagValue = 'TagValue' in params ? params.TagValue : null;
        this.TagValueId = 'TagValueId' in params ? params.TagValueId : null;
        this.Result = 'Result' in params ? params.Result : null;
        this.IsNewAdd = 'IsNewAdd' in params ? params.IsNewAdd : null;
        this.ErrorCode = 'ErrorCode' in params ? params.ErrorCode : null;
        this.ErrorMessage = 'ErrorMessage' in params ? params.ErrorMessage : null;

    }
}

/**
 * UpdateTable response structure.
 * @class
 */
class UpdateTableResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Response result.</p>
         * @type {UpdateTableRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new UpdateTableRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Result of querying file information
 * @class
 */
class ListFilesRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>File/folder node list</p>
         * @type {Array.<FileNode> || null}
         */
        this.Items = null;

        /**
         * <p>Current page</p>
         * @type {number || null}
         */
        this.PageNumber = null;

        /**
         * <p>Entries per page</p>
         * @type {number || null}
         */
        this.PageSize = null;

        /**
         * <p>Total quantity.</p>
         * @type {number || null}
         */
        this.TotalCount = null;

        /**
         * <p>Total number of pages</p>
         * @type {number || null}
         */
        this.TotalPageNumber = null;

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
                let obj = new FileNode();
                obj.deserialize(params.Items[z]);
                this.Items.push(obj);
            }
        }
        this.PageNumber = 'PageNumber' in params ? params.PageNumber : null;
        this.PageSize = 'PageSize' in params ? params.PageSize : null;
        this.TotalCount = 'TotalCount' in params ? params.TotalCount : null;
        this.TotalPageNumber = 'TotalPageNumber' in params ? params.TotalPageNumber : null;

    }
}

/**
 * Range partition policy
 * @class
 */
class RangePartitioning extends  AbstractModel {
    constructor(){
        super();

        /**
         * Partition field
         * @type {string || null}
         */
        this.FieldName = null;

        /**
         * Partition
         * @type {Array.<RangePartition> || null}
         */
        this.Assignments = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.FieldName = 'FieldName' in params ? params.FieldName : null;

        if (params.Assignments) {
            this.Assignments = new Array();
            for (let z in params.Assignments) {
                let obj = new RangePartition();
                obj.deserialize(params.Assignments[z]);
                this.Assignments.push(obj);
            }
        }

    }
}

/**
 * ListLocations request structure.
 * @class
 */
class ListLocationsRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Unique id of the workspace where the call is made. Required.</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>Storage location name matching pattern. SQL LIKE syntax is supported.</p>
         * @type {string || null}
         */
        this.LocationNamePattern = null;

        /**
         * <p>Indicates whether to paginate by snapshot.</p>
         * @type {boolean || null}
         */
        this.SnapshotBased = null;

        /**
         * <p>Snapshot ID</p>
         * @type {string || null}
         */
        this.SnapshotId = null;

        /**
         * <p>Page number, starting from 1. Optional. Default value: 1.</p>
         * @type {number || null}
         */
        this.PageNumber = null;

        /**
         * <p>Number of entries per page. Default value: 10. Value range: 1–500.</p>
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
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.LocationNamePattern = 'LocationNamePattern' in params ? params.LocationNamePattern : null;
        this.SnapshotBased = 'SnapshotBased' in params ? params.SnapshotBased : null;
        this.SnapshotId = 'SnapshotId' in params ? params.SnapshotId : null;
        this.PageNumber = 'PageNumber' in params ? params.PageNumber : null;
        this.PageSize = 'PageSize' in params ? params.PageSize : null;

    }
}

/**
 * Response to obtaining data directory details.
 * @class
 */
class GetCatalogRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * catalog details
         * @type {Catalog || null}
         */
        this.Catalog = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }

        if (params.Catalog) {
            let obj = new Catalog();
            obj.deserialize(params.Catalog)
            this.Catalog = obj;
        }

    }
}

/**
 * ListWorkflows response structure.
 * @class
 */
class ListWorkflowsResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Response content of querying the workflow list</p>
         * @type {ListWorkflowsRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new ListWorkflowsRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Response to creating a data directory.
 * @class
 */
class CreateCatalogRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * id of the newly created data directory.
         * @type {string || null}
         */
        this.CatalogId = null;

        /**
         * Indicates whether the collection task is configured properly. The value is `true` only when the task is confirmed to be persisted; it is `false` when the task is not enabled, fails to be created, or cannot be confirmed. This field does not include the first execution result, and the directory creation result is not affected by this field.
         * @type {boolean || null}
         */
        this.MetaCollectTaskConfigured = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.CatalogId = 'CatalogId' in params ? params.CatalogId : null;
        this.MetaCollectTaskConfigured = 'MetaCollectTaskConfigured' in params ? params.MetaCollectTaskConfigured : null;

    }
}

/**
 * Tag information result in GetTags output parameters.
 * @class
 */
class TagInfoResult extends  AbstractModel {
    constructor(){
        super();

        /**
         * Tag ID; Corresponds to Items[].TagId returned by ListTags.
         * @type {string || null}
         */
        this.TagId = null;

        /**
         * Tag name; Corresponds to Items[].TagName returned by ListTags.
         * @type {string || null}
         */
        this.TagName = null;

        /**
         * List of tag value results under this tag; If TagValueIds is passed in the request, only the corresponding values are returned. If not, an empty list is returned.
         * @type {Array.<TagValueResultItem> || null}
         */
        this.TagValues = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.TagId = 'TagId' in params ? params.TagId : null;
        this.TagName = 'TagName' in params ? params.TagName : null;

        if (params.TagValues) {
            this.TagValues = new Array();
            for (let z in params.TagValues) {
                let obj = new TagValueResultItem();
                obj.deserialize(params.TagValues[z]);
                this.TagValues.push(obj);
            }
        }

    }
}

/**
 * CreateAnalysisSpace request structure.
 * @class
 */
class CreateAnalysisSpaceRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Workspace ID, which can be obtained from the current DataBuddy workspace context.</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>Analysis space name (required; unique within the same workspace of the same enterprise; no more than 256 characters in length)</p>
         * @type {string || null}
         */
        this.Name = null;

        /**
         * <p>Analysis space description (optional)</p>
         * @type {string || null}
         */
        this.Description = null;

        /**
         * <p>List of resources to bind at creation, optional and no more than 30 entries. Supported types: TABLE=data table, SEMANTIC_MODEL=metric model, ENTITY=ontology entity, LOGICAL_VIEW=logical view; Pass ResourceType and ResourceId for each entry.</p>
         * @type {Array.<AnalysisSpaceResourceItem> || null}
         */
        this.Resources = null;

        /**
         * <p>List of sample questions (optional; up to 20 entries, each no more than 500 characters in length)</p>
         * @type {Array.<string> || null}
         */
        this.ExampleQuestions = null;

        /**
         * <p>Analysis space type. Valid values: 1=normal space (default), 2=temporary analysis space (temporary scenarios such as one-time DataBuddy sessions)</p>
         * @type {number || null}
         */
        this.SpaceType = null;

        /**
         * <p>TC resource selection compute resource id (if empty, the backend fills in the default value)</p>
         * @type {string || null}
         */
        this.ComputeResourceId = null;

        /**
         * <p>Compute resource type tag</p>
         * @type {string || null}
         */
        this.ClusterType = null;

        /**
         * <p>URL of the homepage image on the embedded page (optional; Wallace embedded UI optimization requirement). Display location: Brand image area in the middle of the embedded page homepage. The frontend uploads the image, obtains the URL, and then passes it to the backend. The backend only persists it and does not validate the image content. Empty string = no homepage image set.</p>
         * @type {string || null}
         */
        this.HomepageImage = null;

        /**
         * <p>Welcome message on the embedded page homepage (optional; Wallace embedded UI optimization requirement). Display location: Below the title at the top of the embedded page homepage. Recommended length: no more than 30 characters. Empty string = no welcome message displayed on the homepage.</p>
         * @type {string || null}
         */
        this.WelcomeMessage = null;

        /**
         * <p>User avatar (only accepts cos allowlist cos.wedata3.hos and random avatar CDN: cloudcache.tencent-cloud.com/qcloud/ui/static/We_Data/*.png)</p>
         * @type {string || null}
         */
        this.Avatar = null;

        /**
         * <p>Whether to prepare data assets in the background (optional, default: false): When true, the request only performs parameter validation, and the agent is set to PREPARING and returned immediately. Resource validation, writing, and knowledge base synchronization are completed in the background. The frontend polls PrepareStatus of GetAnalysisSpace. If not passed, synchronous behavior is maintained.</p>
         * @type {boolean || null}
         */
        this.AsyncPrepare = null;

        /**
         * <p>Analysis report preference: TRACEABLE=analysis traceability, PRESENTATION=reporting and sharing. If not passed, the default rule of the current tenant is used.</p>
         * @type {string || null}
         */
        this.ReportStyle = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.Name = 'Name' in params ? params.Name : null;
        this.Description = 'Description' in params ? params.Description : null;

        if (params.Resources) {
            this.Resources = new Array();
            for (let z in params.Resources) {
                let obj = new AnalysisSpaceResourceItem();
                obj.deserialize(params.Resources[z]);
                this.Resources.push(obj);
            }
        }
        this.ExampleQuestions = 'ExampleQuestions' in params ? params.ExampleQuestions : null;
        this.SpaceType = 'SpaceType' in params ? params.SpaceType : null;
        this.ComputeResourceId = 'ComputeResourceId' in params ? params.ComputeResourceId : null;
        this.ClusterType = 'ClusterType' in params ? params.ClusterType : null;
        this.HomepageImage = 'HomepageImage' in params ? params.HomepageImage : null;
        this.WelcomeMessage = 'WelcomeMessage' in params ? params.WelcomeMessage : null;
        this.Avatar = 'Avatar' in params ? params.Avatar : null;
        this.AsyncPrepare = 'AsyncPrepare' in params ? params.AsyncPrepare : null;
        this.ReportStyle = 'ReportStyle' in params ? params.ReportStyle : null;

    }
}

/**
 * Brief running information of tasks in an iteration of the built-in workflow
 * @class
 */
class InnerWorkflowTaskRunIterationBrief extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Task running ID</p>
         * @type {string || null}
         */
        this.WorkflowTaskRunId = null;

        /**
         * <p>Iteration serial number</p>
         * @type {string || null}
         */
        this.IterationIndex = null;

        /**
         * <p>Start time in milliseconds.</p>
         * @type {string || null}
         */
        this.RunStartTime = null;

        /**
         * <p>Running end time, unit: timestamp in milliseconds</p>
         * @type {string || null}
         */
        this.RunEndTime = null;

        /**
         * <p>Running state</p>
         * @type {string || null}
         */
        this.RunState = null;

        /**
         * <p>Running time, unit: seconds</p>
         * @type {string || null}
         */
        this.RunCostTime = null;

        /**
         * <p>Running parameter</p>
         * @type {string || null}
         */
        this.TaskParams = null;

        /**
         * <p>Error code</p>
         * @type {string || null}
         */
        this.ErrorCodeString = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.WorkflowTaskRunId = 'WorkflowTaskRunId' in params ? params.WorkflowTaskRunId : null;
        this.IterationIndex = 'IterationIndex' in params ? params.IterationIndex : null;
        this.RunStartTime = 'RunStartTime' in params ? params.RunStartTime : null;
        this.RunEndTime = 'RunEndTime' in params ? params.RunEndTime : null;
        this.RunState = 'RunState' in params ? params.RunState : null;
        this.RunCostTime = 'RunCostTime' in params ? params.RunCostTime : null;
        this.TaskParams = 'TaskParams' in params ? params.TaskParams : null;
        this.ErrorCodeString = 'ErrorCodeString' in params ? params.ErrorCodeString : null;

    }
}

/**
 * UpdateFolder response structure.
 * @class
 */
class UpdateFolderResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Update folder result</p>
         * @type {UpdateFolderRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new UpdateFolderRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * RerunWorkflowRun request structure.
 * @class
 */
class RerunWorkflowRunRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Workspace ID, which can be obtained through ListWorkspaces. Required.</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>Workflow ID. You can obtain it through ListWorkflows. Required</p>
         * @type {string || null}
         */
        this.WorkflowId = null;

        /**
         * <p>Workflow run ID, which can be obtained through ListWorkflowRuns. Required</p>
         * @type {string || null}
         */
        this.WorkflowRunId = null;

        /**
         * <p>Running type. Required. Value: 1 ordinary running, 2 advanced running</p>
         * @type {number || null}
         */
        this.RunType = null;

        /**
         * <p>Custom running parameter filled when the running type is advanced running</p>
         * @type {Array.<TaskSchedulingParameterBrief> || null}
         */
        this.AdvancedParams = null;

        /**
         * <p>This time, the specified task ID set needs to be rerun. You can obtain it through ListWorkflowTasks. If not passed, all tasks under the workflow will be rerun by default.</p>
         * @type {Array.<string> || null}
         */
        this.TaskIds = null;

        /**
         * <p>Scheduled dispatch time list configuration</p>
         * @type {ScheduledTimeConfig || null}
         */
        this.ScheduledTimeConfig = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.WorkflowId = 'WorkflowId' in params ? params.WorkflowId : null;
        this.WorkflowRunId = 'WorkflowRunId' in params ? params.WorkflowRunId : null;
        this.RunType = 'RunType' in params ? params.RunType : null;

        if (params.AdvancedParams) {
            this.AdvancedParams = new Array();
            for (let z in params.AdvancedParams) {
                let obj = new TaskSchedulingParameterBrief();
                obj.deserialize(params.AdvancedParams[z]);
                this.AdvancedParams.push(obj);
            }
        }
        this.TaskIds = 'TaskIds' in params ? params.TaskIds : null;

        if (params.ScheduledTimeConfig) {
            let obj = new ScheduledTimeConfig();
            obj.deserialize(params.ScheduledTimeConfig)
            this.ScheduledTimeConfig = obj;
        }

    }
}

/**
 * Tag value entry in the ListTags response parameters.
 * @class
 */
class TagValueItem extends  AbstractModel {
    constructor(){
        super();

        /**
         * Primary key ID of the tag value.
         * @type {string || null}
         */
        this.TagValueId = null;

        /**
         * ID of the tag to which it belongs.
         * @type {string || null}
         */
        this.TagId = null;

        /**
         * Tag value content.
         * @type {string || null}
         */
        this.TagValue = null;

        /**
         * Weight of the tag value, a positive integer. A smaller value indicates a higher ranking. Default value: 1.
         * @type {number || null}
         */
        this.Weight = null;

        /**
         * UIN of the Tencent Cloud sub-account that created the tag.
         * @type {string || null}
         */
        this.CreateUserUin = null;

        /**
         * UIN of the Tencent Cloud sub-account that last modified the tag.
         * @type {string || null}
         */
        this.UpdateUserUin = null;

        /**
         * Creation time (a millisecond timestamp).
         * @type {string || null}
         */
        this.CreateTime = null;

        /**
         * Update time (a millisecond timestamp).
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
        this.TagValueId = 'TagValueId' in params ? params.TagValueId : null;
        this.TagId = 'TagId' in params ? params.TagId : null;
        this.TagValue = 'TagValue' in params ? params.TagValue : null;
        this.Weight = 'Weight' in params ? params.Weight : null;
        this.CreateUserUin = 'CreateUserUin' in params ? params.CreateUserUin : null;
        this.UpdateUserUin = 'UpdateUserUin' in params ? params.UpdateUserUin : null;
        this.CreateTime = 'CreateTime' in params ? params.CreateTime : null;
        this.ModifyTime = 'ModifyTime' in params ? params.ModifyTime : null;

    }
}

/**
 * Tag information.
 * @class
 */
class LabelBrief extends  AbstractModel {
    constructor(){
        super();

        /**
         * Tag name.
         * @type {string || null}
         */
        this.LabelKey = null;

        /**
         * Tag value.
         * @type {string || null}
         */
        this.LabelValue = null;

        /**
         * Tag name ID, which can be obtained through tag-related APIs.
         * @type {string || null}
         */
        this.LabelKeyId = null;

        /**
         * Tag value ID, which can be obtained through tag-related APIs.
         * @type {string || null}
         */
        this.LabelValueId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.LabelKey = 'LabelKey' in params ? params.LabelKey : null;
        this.LabelValue = 'LabelValue' in params ? params.LabelValue : null;
        this.LabelKeyId = 'LabelKeyId' in params ? params.LabelKeyId : null;
        this.LabelValueId = 'LabelValueId' in params ? params.LabelValueId : null;

    }
}

/**
 * CreateLocation request structure.
 * @class
 */
class CreateLocationRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * COS file event subscription configuration. Optional. If not set, no subscription is made (only effective for COS-type locations). If set, subscribe to COS bucket events delivered to CKafka before creating the Location. If creation fails, the subscription is automatically rolled back.
         * @type {CosEventSubscription || null}
         */
        this.FileEventSubscription = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }

        if (params.FileEventSubscription) {
            let obj = new CosEventSubscription();
            obj.deserialize(params.FileEventSubscription)
            this.FileEventSubscription = obj;
        }

    }
}

/**
 * Response to creating a console user group.
 * @class
 */
class CreateConsoleGroupRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * ID of the created user group.
         * @type {string || null}
         */
        this.GroupId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GroupId = 'GroupId' in params ? params.GroupId : null;

    }
}

/**
 * Owner
 * @class
 */
class Owner extends  AbstractModel {
    constructor(){
        super();

        /**
         * User ID
         * @type {string || null}
         */
        this.UserId = null;

        /**
         * User name
         * @type {string || null}
         */
        this.UserName = null;

        /**
         *  0:USER, 1:GROUP
         * @type {number || null}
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
        this.UserId = 'UserId' in params ? params.UserId : null;
        this.UserName = 'UserName' in params ? params.UserName : null;
        this.Type = 'Type' in params ? params.Type : null;

    }
}

/**
 * ExportYaml response
 * @class
 */
class ExportYamlRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>YAML</p>
         * @type {string || null}
         */
        this.YamlContent = null;

        /**
         * <p>Type.</p>
         * @type {string || null}
         */
        this.AssetType = null;

        /**
         * <p>Name.</p>
         * @type {string || null}
         */
        this.AssetName = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.YamlContent = 'YamlContent' in params ? params.YamlContent : null;
        this.AssetType = 'AssetType' in params ? params.AssetType : null;
        this.AssetName = 'AssetName' in params ? params.AssetName : null;

    }
}

/**
 * Model version information
 * @class
 */
class ModelVersionInfo extends  AbstractModel {
    constructor(){
        super();

        /**
         * Version
         * @type {string || null}
         */
        this.Version = null;

        /**
         * Model version uri
         * @type {string || null}
         */
        this.Uri = null;

        /**
         * Description information
         * @type {string || null}
         */
        this.Comment = null;

        /**
         * Extension parameter.
         * @type {Array.<KVPair> || null}
         */
        this.Properties = null;

        /**
         * Alias
         * @type {Array.<string> || null}
         */
        this.Aliases = null;

        /**
         * Audit information
         * @type {Audit || null}
         */
        this.Audit = null;

        /**
         * Catalog Name
         * @type {string || null}
         */
        this.CatalogName = null;

        /**
         * Schema Name
         * @type {string || null}
         */
        this.SchemaName = null;

        /**
         * Model Name
         * @type {string || null}
         */
        this.ModelName = null;

        /**
         * Tag list.
         * @type {Array.<AssetTagVote> || null}
         */
        this.Tags = null;

        /**
         * Globally unique asset ID
         * @type {string || null}
         */
        this.AssetGuid = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Version = 'Version' in params ? params.Version : null;
        this.Uri = 'Uri' in params ? params.Uri : null;
        this.Comment = 'Comment' in params ? params.Comment : null;

        if (params.Properties) {
            this.Properties = new Array();
            for (let z in params.Properties) {
                let obj = new KVPair();
                obj.deserialize(params.Properties[z]);
                this.Properties.push(obj);
            }
        }
        this.Aliases = 'Aliases' in params ? params.Aliases : null;

        if (params.Audit) {
            let obj = new Audit();
            obj.deserialize(params.Audit)
            this.Audit = obj;
        }
        this.CatalogName = 'CatalogName' in params ? params.CatalogName : null;
        this.SchemaName = 'SchemaName' in params ? params.SchemaName : null;
        this.ModelName = 'ModelName' in params ? params.ModelName : null;

        if (params.Tags) {
            this.Tags = new Array();
            for (let z in params.Tags) {
                let obj = new AssetTagVote();
                obj.deserialize(params.Tags[z]);
                this.Tags.push(obj);
            }
        }
        this.AssetGuid = 'AssetGuid' in params ? params.AssetGuid : null;

    }
}

/**
 * GetQuery response structure.
 * @class
 */
class GetQueryResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>SQL script details response</p>
         * @type {QueryRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new QueryRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * GetAnalysisSpace response structure.
 * @class
 */
class GetAnalysisSpaceResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Response result.</p>
         * @type {GetAnalysisSpaceRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new GetAnalysisSpaceRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * GetSemanticModel request structure.
 * @class
 */
class GetSemanticModelRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Workspace ID.</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>Model ID, which can be obtained through the ListSemanticModel API.</p>
         * @type {string || null}
         */
        this.Id = null;

        /**
         * <p>Model name.</p>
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
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.Id = 'Id' in params ? params.Id : null;
        this.Name = 'Name' in params ? params.Name : null;

    }
}

/**
 * Tagging result of a single asset.
 * @class
 */
class AttachAssetTagResult extends  AbstractModel {
    constructor(){
        super();

        /**
         * Indicates whether the asset is successfully tagged.
         * @type {boolean || null}
         */
        this.Success = null;

        /**
         * Error message if failed, empty if succeeded.
         * @type {string || null}
         */
        this.Message = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Success = 'Success' in params ? params.Success : null;
        this.Message = 'Message' in params ? params.Message : null;

    }
}

/**
 * Execution result of a single operation item. It is shared by RunWorkflow / RerunWorkflowRun / KillWorkflowRun: RunWorkflow — WorkflowId / WorkflowName have values, and WorkflowRunId is empty. RerunWorkflowRun — WorkflowId / WorkflowName / WorkflowRunId all have values. KillWorkflowRun — WorkflowId / WorkflowName / WorkflowRunId all have values.
 * @class
 */
class RunActionBrief extends  AbstractModel {
    constructor(){
        super();

        /**
         * Workflow ID.
         * @type {string || null}
         */
        this.WorkflowId = null;

        /**
         * Workflow name.
         * @type {string || null}
         */
        this.WorkflowName = null;

        /**
         * Operation action ID, used to track the specific execution action.
         * @type {string || null}
         */
        this.RunActionId = null;

        /**
         * Error message returned when the operation fails.
         * @type {string || null}
         */
        this.ErrorMessage = null;

        /**
         * Operation status. true indicates success, and false indicates failure.
         * @type {boolean || null}
         */
        this.OpStatus = null;

        /**
         * Workflow run ID. In rerun/termination scenarios, returns the ID of the operated run. In the run workflow scenario, it is empty.
         * @type {string || null}
         */
        this.WorkflowRunId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.WorkflowId = 'WorkflowId' in params ? params.WorkflowId : null;
        this.WorkflowName = 'WorkflowName' in params ? params.WorkflowName : null;
        this.RunActionId = 'RunActionId' in params ? params.RunActionId : null;
        this.ErrorMessage = 'ErrorMessage' in params ? params.ErrorMessage : null;
        this.OpStatus = 'OpStatus' in params ? params.OpStatus : null;
        this.WorkflowRunId = 'WorkflowRunId' in params ? params.WorkflowRunId : null;

    }
}

/**
 * Response to the request for getting the view name list.
 * @class
 */
class ListViewNamesRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * Array of view names.
         * @type {Array.<NameIdentifier> || null}
         */
        this.Items = null;

        /**
         * Pagination token for the next page (Base64-encoded, containing offset, snapshotId, and other information).
         * @type {string || null}
         */
        this.NextPageToken = null;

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
                let obj = new NameIdentifier();
                obj.deserialize(params.Items[z]);
                this.Items.push(obj);
            }
        }
        this.NextPageToken = 'NextPageToken' in params ? params.NextPageToken : null;

    }
}

/**
 * Response to querying the list of users in a workspace user group.
 * @class
 */
class ListWorkspaceGroupUsersRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>User list.</p>
         * @type {Array.<GroupUserInfo> || null}
         */
        this.Items = null;

        /**
         * <p>Current page number.</p><p>Default value: 1.</p>
         * @type {number || null}
         */
        this.PageNumber = null;

        /**
         * <p>Page size.</p><p>Default value: 10.</p>
         * @type {number || null}
         */
        this.PageSize = null;

        /**
         * <p>Total number of records.</p>
         * @type {number || null}
         */
        this.TotalCount = null;

        /**
         * <p>Total number of pages.</p>
         * @type {number || null}
         */
        this.TotalPageNumber = null;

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
                let obj = new GroupUserInfo();
                obj.deserialize(params.Items[z]);
                this.Items.push(obj);
            }
        }
        this.PageNumber = 'PageNumber' in params ? params.PageNumber : null;
        this.PageSize = 'PageSize' in params ? params.PageSize : null;
        this.TotalCount = 'TotalCount' in params ? params.TotalCount : null;
        this.TotalPageNumber = 'TotalPageNumber' in params ? params.TotalPageNumber : null;

    }
}

/**
 * Create scheduled task response.
 * @class
 */
class CreateScheduledTaskRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * Details of the created task.
         * @type {ScheduledTaskDetail || null}
         */
        this.Task = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }

        if (params.Task) {
            let obj = new ScheduledTaskDetail();
            obj.deserialize(params.Task)
            this.Task = obj;
        }

    }
}

/**
 * Response for querying tags by asset.
 * @class
 */
class GetAssetTagsRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * List of asset tag query results.
         * @type {Array.<AssetTagsResult> || null}
         */
        this.Items = null;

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

        if (params.Items) {
            this.Items = new Array();
            for (let z in params.Items) {
                let obj = new AssetTagsResult();
                obj.deserialize(params.Items[z]);
                this.Items.push(obj);
            }
        }
        this.TotalCount = 'TotalCount' in params ? params.TotalCount : null;

    }
}

/**
 * GetWorkflowTaskRun request structure.
 * @class
 */
class GetWorkflowTaskRunRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Workspace ID, which can be obtained through ListWorkspaces. Required</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>Task running ID, which can be obtained through ListWorkflowTaskRuns. Required</p>
         * @type {string || null}
         */
        this.WorkflowTaskRunId = null;

        /**
         * <p>Built-in workflow task run list options (for FOR_EACH task use only). Optional</p>
         * @type {InnerWorkflowTaskRunListOption || null}
         */
        this.InnerWorkflowTaskRunListOption = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.WorkflowTaskRunId = 'WorkflowTaskRunId' in params ? params.WorkflowTaskRunId : null;

        if (params.InnerWorkflowTaskRunListOption) {
            let obj = new InnerWorkflowTaskRunListOption();
            obj.deserialize(params.InnerWorkflowTaskRunListOption)
            this.InnerWorkflowTaskRunListOption = obj;
        }

    }
}

/**
 * AddWorkspaceUsers request structure.
 * @class
 */
class AddWorkspaceUsersRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>uid</p>
         * @type {Array.<string> || null}
         */
        this.UserUins = null;

        /**
         * <p>Workspace ID</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>Role ID, can be obtained through the ListWorkspaceRoles API</p>
         * @type {Array.<string> || null}
         */
        this.RoleIds = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.UserUins = 'UserUins' in params ? params.UserUins : null;
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.RoleIds = 'RoleIds' in params ? params.RoleIds : null;

    }
}

/**
 * UpdateWorkspaceUsersTags response
 * @class
 */
class UpdateWorkspaceUsersTagsRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * Whether the operation is successful
         * @type {boolean || null}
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
        this.Status = 'Status' in params ? params.Status : null;

    }
}

/**
 * Response to Schema deletion
 * @class
 */
class DeleteSchemaRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * Operation result
         * @type {boolean || null}
         */
        this.Result = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Result = 'Result' in params ? params.Result : null;

    }
}

/**
 * Resource binding input parameter item. Only ResourceType and ResourceId need to be passed. Supported types: TABLE, SEMANTIC_MODEL, ENTITY, and LOGICAL_VIEW. The backend validates the format by type and queries the corresponding upstream resource.
 * @class
 */
class AnalysisSpaceResourceItem extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Resource type enumeration: TABLE=data table; SEMANTIC_MODEL=metric model; ENTITY=ontology entity; LOGICAL_VIEW=logical view. Other values return InvalidParameter.InvalidParameter.</p>
         * @type {string || null}
         */
        this.ResourceType = null;

        /**
         * <p>Stable unique identifier of the resource. For TABLE, it is the three-part full name in the format catalog.schema.table. For SEMANTIC_MODEL, it is the metric model ID string. For ENTITY, it is the entity name, for example, order_entity. For LOGICAL_VIEW, it is the int64 string form of the logical view ID.</p>
         * @type {string || null}
         */
        this.ResourceId = null;

        /**
         * <p>Data source id for directly connected TABLE type data. This field is empty for non-directly connected TABLE.</p>
         * @type {string || null}
         */
        this.ConnectionId = null;

        /**
         * <p>Indicates whether the data is external (federated/directly connected) - Table-specific.</p>
         * @type {boolean || null}
         */
        this.IsExternal = null;

        /**
         * <p>Data catalog source. METALAKE (professional edition tclake) / CONNECTION (analysis edition Linked Catalog) / SETATS (Setats metadata).</p>
         * @type {string || null}
         */
        this.CatalogSource = null;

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
        this.ConnectionId = 'ConnectionId' in params ? params.ConnectionId : null;
        this.IsExternal = 'IsExternal' in params ? params.IsExternal : null;
        this.CatalogSource = 'CatalogSource' in params ? params.CatalogSource : null;

    }
}

/**
 * Dictionary item (key-value mapping).
 * @class
 */
class DictItem extends  AbstractModel {
    constructor(){
        super();

        /**
         * Dictionary key.
         * @type {string || null}
         */
        this.Key = null;

        /**
         * Dictionary value.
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
 * ListQueryRuns response structure.
 * @class
 */
class ListQueryRunsResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Returns the list of SQL script run records.</p>
         * @type {ListQueryRunsRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new ListQueryRunsRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * DeleteConsoleGroups request structure.
 * @class
 */
class DeleteConsoleGroupsRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * List of user group IDs to delete, with a maximum of 100 at a time. You can obtain the IDs through the ListConsoleGroups API.
         * @type {Array.<string> || null}
         */
        this.GroupIds = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GroupIds = 'GroupIds' in params ? params.GroupIds : null;

    }
}

/**
 * Response for obtaining the data catalog list
 * @class
 */
class ListCatalogsRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * Data catalog list
         * @type {Array.<Catalog> || null}
         */
        this.Items = null;

        /**
         * Pagination token for the next page
         * @type {string || null}
         */
        this.NextPageToken = null;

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
                let obj = new Catalog();
                obj.deserialize(params.Items[z]);
                this.Items.push(obj);
            }
        }
        this.NextPageToken = 'NextPageToken' in params ? params.NextPageToken : null;

    }
}

/**
 * GetWorkflow request structure.
 * @class
 */
class GetWorkflowRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Workspace ID, which can be obtained through ListWorkspaces. Required</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>Workflow ID, which can be obtained through ListWorkflows. Required</p>
         * @type {string || null}
         */
        this.WorkflowId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.WorkflowId = 'WorkflowId' in params ? params.WorkflowId : null;

    }
}

/**
 * Truncate partition strategy.
 * @class
 */
class TruncatePartitioning extends  AbstractModel {
    constructor(){
        super();

        /**
         * Field name.
         * @type {string || null}
         */
        this.FiledName = null;

        /**
         * Truncation length.
         * @type {string || null}
         */
        this.Width = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.FiledName = 'FiledName' in params ? params.FiledName : null;
        this.Width = 'Width' in params ? params.Width : null;

    }
}

/**
 * Delete analysis space response.
 * @class
 */
class DeleteAnalysisSpaceRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * Unique ID of the deleted analysis space, consistent with the AnalysisSpaceId in the request.
         * @type {string || null}
         */
        this.AnalysisSpaceId = null;

        /**
         * Whether deletion was successful
         * @type {boolean || null}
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
        this.AnalysisSpaceId = 'AnalysisSpaceId' in params ? params.AnalysisSpaceId : null;
        this.Status = 'Status' in params ? params.Status : null;

    }
}

/**
 * ListAnalysisSpaces response structure.
 * @class
 */
class ListAnalysisSpacesResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Response result.</p>
         * @type {ListAnalysisSpacesRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new ListAnalysisSpacesRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Dimension brief information.
 * @class
 */
class SimpleDimensionVO extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Dimension ID</p>
         * @type {string || null}
         */
        this.Id = null;

        /**
         * <p>Dimension identifier</p>
         * @type {string || null}
         */
        this.Name = null;

        /**
         * <p>Dimension label</p>
         * @type {string || null}
         */
        this.Label = null;

        /**
         * <p>Dimension type: 0-common dimension, 1-time dimension, 2-dictionary dimension</p>
         * @type {number || null}
         */
        this.Type = null;

        /**
         * <p>Dimension description</p>
         * @type {string || null}
         */
        this.Description = null;

        /**
         * <p>Dimension field name</p>
         * @type {string || null}
         */
        this.ColName = null;

        /**
         * <p>Dimension parameter JSON</p>
         * @type {DimensionTypeParamVO || null}
         */
        this.TypeParam = null;

        /**
         * <p>Dictionary code ID</p>
         * @type {string || null}
         */
        this.DictCodeId = null;

        /**
         * <p>Source ID</p>
         * @type {string || null}
         */
        this.SourceId = null;

        /**
         * <p>Source table information</p>
         * @type {SourceVO || null}
         */
        this.Source = null;

        /**
         * <p>Owner ID</p>
         * @type {string || null}
         */
        this.OwnerId = null;

        /**
         * <p>Owner name</p>
         * @type {string || null}
         */
        this.Owner = null;

        /**
         * <p>Update time (timestamp in milliseconds)</p>
         * @type {string || null}
         */
        this.UpdateTime = null;

        /**
         * <p>Logical view ID</p>
         * @type {string || null}
         */
        this.LogicalViewId = null;

        /**
         * <p>Logical view name</p>
         * @type {string || null}
         */
        this.LogicalViewName = null;

        /**
         * <p>Source type: 0 - data table, 1 - logical view</p>
         * @type {number || null}
         */
        this.SourceCategory = null;

        /**
         * <p>Indicates whether the user has query permission for this dimension.</p>
         * @type {boolean || null}
         */
        this.HasColumnPermission = null;

        /**
         * All source fields associated with the dimension (for dimension display in metric details/model details). Both physical tables and logical views support multiple fields and can be mixed.
         * @type {Array.<DimensionSourceVO> || null}
         */
        this.SourceList = null;

        /**
         * Number of associated sources (= length of SourceList; 1 for a single-source dimension)
         * @type {number || null}
         */
        this.SourceCount = null;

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
        this.Label = 'Label' in params ? params.Label : null;
        this.Type = 'Type' in params ? params.Type : null;
        this.Description = 'Description' in params ? params.Description : null;
        this.ColName = 'ColName' in params ? params.ColName : null;

        if (params.TypeParam) {
            let obj = new DimensionTypeParamVO();
            obj.deserialize(params.TypeParam)
            this.TypeParam = obj;
        }
        this.DictCodeId = 'DictCodeId' in params ? params.DictCodeId : null;
        this.SourceId = 'SourceId' in params ? params.SourceId : null;

        if (params.Source) {
            let obj = new SourceVO();
            obj.deserialize(params.Source)
            this.Source = obj;
        }
        this.OwnerId = 'OwnerId' in params ? params.OwnerId : null;
        this.Owner = 'Owner' in params ? params.Owner : null;
        this.UpdateTime = 'UpdateTime' in params ? params.UpdateTime : null;
        this.LogicalViewId = 'LogicalViewId' in params ? params.LogicalViewId : null;
        this.LogicalViewName = 'LogicalViewName' in params ? params.LogicalViewName : null;
        this.SourceCategory = 'SourceCategory' in params ? params.SourceCategory : null;
        this.HasColumnPermission = 'HasColumnPermission' in params ? params.HasColumnPermission : null;

        if (params.SourceList) {
            this.SourceList = new Array();
            for (let z in params.SourceList) {
                let obj = new DimensionSourceVO();
                obj.deserialize(params.SourceList[z]);
                this.SourceList.push(obj);
            }
        }
        this.SourceCount = 'SourceCount' in params ? params.SourceCount : null;

    }
}

/**
 * UpdateSchema response structure.
 * @class
 */
class UpdateSchemaResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Response result</p>
         * @type {UpdateSchemaRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new UpdateSchemaRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * CreateFile request structure.
 * @class
 */
class CreateFileRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Workspace ID. Source: WorkspaceId returned by the ListWorkspaces API</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>File name with extension, up to 255 bytes. It cannot start or end with . or .., and cannot contain spaces or control characters</p>
         * @type {string || null}
         */
        this.FileName = null;

        /**
         * <p>Parent folder path. It starts with / and does not end with /. For the root directory, pass /. Source: Path returned by the ListFiles API</p>
         * @type {string || null}
         */
        this.ParentFolderPath = null;

        /**
         * <p>File type. Valid values: FILE (regular file/script), NOTEBOOK_FILE (Notebook), and SQL_FILE (SQL file). Corresponds to EntityType in common/domain/entity.proto</p>
         * @type {string || null}
         */
        this.FileType = null;

        /**
         * <p>File running configuration</p>
         * @type {FileConfig || null}
         */
        this.FileConfig = null;

        /**
         * <p>Bound BundleId. Source: BundleId returned by the ListBundles API</p>
         * @type {string || null}
         */
        this.BundleId = null;

        /**
         * <p>Bound BundleInfo, a JSON string</p>
         * @type {string || null}
         */
        this.BundleInfo = null;

        /**
         * <p>Initial file content. If not specified, default content is generated based on FileType</p>
         * @type {FileStorage || null}
         */
        this.Storage = null;

        /**
         * Whether to asynchronously decompress and create ZIP files in Storage. Default value: false. If true, the Workspace is responsible for the full lifecycle of the asynchronous job, and the response only returns job information through AsyncOperation (FileId is empty). Job progress query is implemented by the basic platform WS API and is not defined in this protocol.
         * @type {boolean || null}
         */
        this.ExtractArchive = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.FileName = 'FileName' in params ? params.FileName : null;
        this.ParentFolderPath = 'ParentFolderPath' in params ? params.ParentFolderPath : null;
        this.FileType = 'FileType' in params ? params.FileType : null;

        if (params.FileConfig) {
            let obj = new FileConfig();
            obj.deserialize(params.FileConfig)
            this.FileConfig = obj;
        }
        this.BundleId = 'BundleId' in params ? params.BundleId : null;
        this.BundleInfo = 'BundleInfo' in params ? params.BundleInfo : null;

        if (params.Storage) {
            let obj = new FileStorage();
            obj.deserialize(params.Storage)
            this.Storage = obj;
        }
        this.ExtractArchive = 'ExtractArchive' in params ? params.ExtractArchive : null;

    }
}

/**
 * Response to table information modification
 * @class
 */
class UpdateTableRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * Updated table information
         * @type {TableInfo || null}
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

        if (params.Table) {
            let obj = new TableInfo();
            obj.deserialize(params.Table)
            this.Table = obj;
        }

    }
}

/**
 * Brief metric.
 * @class
 */
class SimpleMetricVO extends  AbstractModel {
    constructor(){
        super();

        /**
         * Metric ID
         * @type {string || null}
         */
        this.Id = null;

        /**
         * Metric Name
         * @type {string || null}
         */
        this.Name = null;

        /**
         * Metric label.
         * @type {string || null}
         */
        this.Label = null;

        /**
         * Metric business caliber.
         * @type {string || null}
         */
        this.Description = null;

        /**
         * Metric technical caliber.
         * @type {string || null}
         */
        this.CalculateDescription = null;

        /**
         * Metric remarks.
         * @type {string || null}
         */
        this.Note = null;

        /**
         * Metric level: 0-Undefined 1-T1 2-T2 3-T3
         * @type {number || null}
         */
        this.MetricLevel = null;

        /**
         * Metric type: 0-Simple metric 1-Derived metric 2-Conversion metric 3-Ratio metric 4-Cumulative metric, etc.
         * @type {number || null}
         */
        this.Type = null;

        /**
         * Technical owner ID.
         * @type {string || null}
         */
        this.DevelopOwnerId = null;

        /**
         * Technical owner name.
         * @type {string || null}
         */
        this.DevelopOwnerName = null;

        /**
         * Business owner ID.
         * @type {string || null}
         */
        this.BusinessOwnerId = null;

        /**
         * Business owner name.
         * @type {string || null}
         */
        this.BusinessOwnerName = null;

        /**
         * Metadata status: 3-Draft 1-Published 2-Offline
         * @type {number || null}
         */
        this.MetadataStatus = null;

        /**
         * Metric initial index.
         * @type {string || null}
         */
        this.Index = null;

        /**
         * Offset window.
         * @type {OffsetWindowVO || null}
         */
        this.OffsetWindow = null;

        /**
         * Metric filter conditions.
         * @type {string || null}
         */
        this.Filter = null;

        /**
         * Source ID.
         * @type {string || null}
         */
        this.SourceId = null;

        /**
         * List of source IDs of dependent metrics.
         * @type {Array.<string> || null}
         */
        this.RelatedSourceIdList = null;

        /**
         * <p>Logical view ID (either this or SourceId is required; it has a value when SourceCategory=1)</p>
         * @type {string || null}
         */
        this.LogicalViewId = null;

        /**
         * <p>Source type: 0-Data source table 1-Logical view</p>
         * @type {number || null}
         */
        this.SourceCategory = null;

        /**
         * <p>List of LogicalViewIds of dependent simple metrics (only derived metrics have values; this is complementary to RelatedSourceIdList: a derived metric can depend on both data table metrics and logical view metrics, so the frontend needs to read both lists to obtain the complete set of dependency sources)</p>
         * @type {Array.<string> || null}
         */
        this.RelatedLogicalViewIdList = null;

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
        this.Label = 'Label' in params ? params.Label : null;
        this.Description = 'Description' in params ? params.Description : null;
        this.CalculateDescription = 'CalculateDescription' in params ? params.CalculateDescription : null;
        this.Note = 'Note' in params ? params.Note : null;
        this.MetricLevel = 'MetricLevel' in params ? params.MetricLevel : null;
        this.Type = 'Type' in params ? params.Type : null;
        this.DevelopOwnerId = 'DevelopOwnerId' in params ? params.DevelopOwnerId : null;
        this.DevelopOwnerName = 'DevelopOwnerName' in params ? params.DevelopOwnerName : null;
        this.BusinessOwnerId = 'BusinessOwnerId' in params ? params.BusinessOwnerId : null;
        this.BusinessOwnerName = 'BusinessOwnerName' in params ? params.BusinessOwnerName : null;
        this.MetadataStatus = 'MetadataStatus' in params ? params.MetadataStatus : null;
        this.Index = 'Index' in params ? params.Index : null;

        if (params.OffsetWindow) {
            let obj = new OffsetWindowVO();
            obj.deserialize(params.OffsetWindow)
            this.OffsetWindow = obj;
        }
        this.Filter = 'Filter' in params ? params.Filter : null;
        this.SourceId = 'SourceId' in params ? params.SourceId : null;
        this.RelatedSourceIdList = 'RelatedSourceIdList' in params ? params.RelatedSourceIdList : null;
        this.LogicalViewId = 'LogicalViewId' in params ? params.LogicalViewId : null;
        this.SourceCategory = 'SourceCategory' in params ? params.SourceCategory : null;
        this.RelatedLogicalViewIdList = 'RelatedLogicalViewIdList' in params ? params.RelatedLogicalViewIdList : null;

    }
}

/**
 * Response to scheduled task deletion
 * @class
 */
class DeleteScheduledTaskRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * Whether deletion was successful
         * @type {boolean || null}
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
        this.Status = 'Status' in params ? params.Status : null;

    }
}

/**
 * ListCatalogs response structure.
 * @class
 */
class ListCatalogsResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Operation result.</p>
         * @type {ListCatalogsRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new ListCatalogsRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Response to schema details query
 * @class
 */
class GetSchemaRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * schema details
         * @type {Schema || null}
         */
        this.Schema = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }

        if (params.Schema) {
            let obj = new Schema();
            obj.deserialize(params.Schema)
            this.Schema = obj;
        }

    }
}

/**
 * Role permission
 * @class
 */
class RolePermission extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Module ID, which must be the module ID of a feature module (leaf node) activated for the current tenant (hierarchical encoded string, for example 101=quick start, 109=workflow, 116101103=workspace management_role permission). An illegal value returns InvalidParameterValue. Method for obtaining the module list: call the ListWorkspaceModules API to query the workspace module list, and take the returned Items[].ModuleId field (leaf nodes with IsLeaf set to true). You can also view it on the "Workspace settings-Role permission" page in the console.</p>
         * @type {string || null}
         */
        this.ModuleId = null;

        /**
         * <p>Module access permission. Single value: R=read-only, RW=read-write, RWD=read and write delete, N=no permission</p>
         * @type {string || null}
         */
        this.Permissions = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.ModuleId = 'ModuleId' in params ? params.ModuleId : null;
        this.Permissions = 'Permissions' in params ? params.Permissions : null;

    }
}

/**
 * GetModelVersion response structure.
 * @class
 */
class GetModelVersionResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Get model result</p>
         * @type {GetModelVersionRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new GetModelVersionRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * ListConsoleUsers request structure.
 * @class
 */
class ListConsoleUsersRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Page number. Value range: starts from 1. Default value: 1.</p>
         * @type {number || null}
         */
        this.PageNumber = null;

        /**
         * <p>Size per page. Default: 10; Minimum: 10; Maximum: 100</p>
         * @type {number || null}
         */
        this.PageSize = null;

        /**
         * <p>Fuzzy matching between username and UIN</p>
         * @type {string || null}
         */
        this.UserKeyword = null;

        /**
         * <p>Used to filter users associated with roles</p><p>Enumeration values:</p><ul><li>2001: Console Administrator</li><li>2002: Console Member</li></ul><p>Can be obtained through the ListConsoleRoles API</p>
         * @type {Array.<string> || null}
         */
        this.RoleIds = null;

        /**
         * <p>Multi-field sorting, for example [{Name: 'CreateTime', Direction: 'Desc'}, {Name: 'UserName', Direction: 'Asc'}]. By default, it sorts in descending order by creation time.</p>
         * @type {Array.<OrderBy> || null}
         */
        this.OrderBys = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.PageNumber = 'PageNumber' in params ? params.PageNumber : null;
        this.PageSize = 'PageSize' in params ? params.PageSize : null;
        this.UserKeyword = 'UserKeyword' in params ? params.UserKeyword : null;
        this.RoleIds = 'RoleIds' in params ? params.RoleIds : null;

        if (params.OrderBys) {
            this.OrderBys = new Array();
            for (let z in params.OrderBys) {
                let obj = new OrderBy();
                obj.deserialize(params.OrderBys[z]);
                this.OrderBys.push(obj);
            }
        }

    }
}

/**
 * ModifyTag response
 * @class
 */
class UpdateTagsRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * Response message.
         * @type {string || null}
         */
        this.Message = null;

        /**
         * List of affected tag IDs.
         * @type {Array.<string> || null}
         */
        this.TagIds = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Message = 'Message' in params ? params.Message : null;
        this.TagIds = 'TagIds' in params ? params.TagIds : null;

    }
}

/**
 * GetView request structure.
 * @class
 */
class GetViewRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Data catalog name.</p>
         * @type {string || null}
         */
        this.CatalogName = null;

        /**
         * <p>Database name.</p>
         * @type {string || null}
         */
        this.SchemaName = null;

        /**
         * <p>View name.</p>
         * @type {string || null}
         */
        this.ViewName = null;

        /**
         * <p>Unique id of the workspace where the call is made.</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>Data acquisition option. Optional. Controls whether to return permission information and filter by permission.</p>
         * @type {FetchOption || null}
         */
        this.FetchOption = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.CatalogName = 'CatalogName' in params ? params.CatalogName : null;
        this.SchemaName = 'SchemaName' in params ? params.SchemaName : null;
        this.ViewName = 'ViewName' in params ? params.ViewName : null;
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;

        if (params.FetchOption) {
            let obj = new FetchOption();
            obj.deserialize(params.FetchOption)
            this.FetchOption = obj;
        }

    }
}

/**
 * Basic display information of the user.
 * @class
 */
class StandardUserInfo extends  AbstractModel {
    constructor(){
        super();

        /**
         * User UIN.
         * @type {string || null}
         */
        this.UserUin = null;

        /**
         * Username.
         * @type {string || null}
         */
        this.UserName = null;

        /**
         * Nickname.
         * @type {string || null}
         */
        this.Nickname = null;

        /**
         * 0: Regular user; 1: Entra ID user.
         * @type {string || null}
         */
        this.UserTag = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.UserUin = 'UserUin' in params ? params.UserUin : null;
        this.UserName = 'UserName' in params ? params.UserName : null;
        this.Nickname = 'Nickname' in params ? params.Nickname : null;
        this.UserTag = 'UserTag' in params ? params.UserTag : null;

    }
}

/**
 * UpdateEntityPermission response structure.
 * @class
 */
class UpdateEntityPermissionResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Response data.</p>
         * @type {UpdateEntityPermissionRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new UpdateEntityPermissionRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * UpdateWorkflowRsp
 * @class
 */
class UpdateWorkflowRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * Update status. true indicates success.
         * @type {boolean || null}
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
        this.Status = 'Status' in params ? params.Status : null;

    }
}

/**
 * ListLocations response structure.
 * @class
 */
class ListLocationsResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Returned result.</p>
         * @type {ListLocationsRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new ListLocationsRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * GetTables response structure.
 * @class
 */
class GetTablesResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Returned result.</p>
         * @type {GetTablesRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new GetTablesRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * GetSchema request structure.
 * @class
 */
class GetSchemaRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Data catalog name.</p>
         * @type {string || null}
         */
        this.CatalogName = null;

        /**
         * <p>Database name.</p>
         * @type {string || null}
         */
        this.SchemaName = null;

        /**
         * <p>Unique id of the workspace where the call is made.</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>Data acquisition options. Optional. Controls whether to return permission information and filter by permission.</p>
         * @type {FetchOption || null}
         */
        this.FetchOption = null;

        /**
         * Data source connection ID. Optional (new field in the integrated edition). If not empty, the analytics edition path is used. If empty or default, the professional edition TcLake path is used.
         * @type {string || null}
         */
        this.ConnectionId = null;

        /**
         * Data catalog source. Optional (new field in Setats integrated edition). Valid values: METALAKE (professional edition tclake) / CONNECTION (analytics edition Linked Catalog) / SETATS (Setats metadata). Routing priority: Explicit non-empty CatalogSource > non-empty ConnectionId (treated as CONNECTION) > default METALAKE. If CatalogSource is not empty, ConnectionId will be ignored.
         * @type {string || null}
         */
        this.CatalogSource = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.CatalogName = 'CatalogName' in params ? params.CatalogName : null;
        this.SchemaName = 'SchemaName' in params ? params.SchemaName : null;
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;

        if (params.FetchOption) {
            let obj = new FetchOption();
            obj.deserialize(params.FetchOption)
            this.FetchOption = obj;
        }
        this.ConnectionId = 'ConnectionId' in params ? params.ConnectionId : null;
        this.CatalogSource = 'CatalogSource' in params ? params.CatalogSource : null;

    }
}

/**
 * DeleteCompute response structure.
 * @class
 */
class DeleteComputeResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * Compute resource deletion result.
         * @type {DeleteComputeRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new DeleteComputeRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Brief information of the masking policy associated with the tag (MaskPolicy in Items[] returned by ListTags).
 * @class
 */
class TagMaskPolicyBrief extends  AbstractModel {
    constructor(){
        super();

        /**
         * Masking policy ID (used by the frontend to redirect to the masking policy details page).
         * @type {string || null}
         */
        this.PolicyId = null;

        /**
         * Masking policy name.
         * @type {string || null}
         */
        this.PolicyName = null;

        /**
         * Time when the association was established (a 13-digit timestamp).
         * @type {string || null}
         */
        this.BindTime = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.PolicyId = 'PolicyId' in params ? params.PolicyId : null;
        this.PolicyName = 'PolicyName' in params ? params.PolicyName : null;
        this.BindTime = 'BindTime' in params ? params.BindTime : null;

    }
}

/**
 * UpdateScheduledTask response structure.
 * @class
 */
class UpdateScheduledTaskResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Details of the updated scheduled task.</p>
         * @type {UpdateScheduledTaskRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new UpdateScheduledTaskRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Schema information
 * @class
 */
class Schema extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>schema name.</p>
         * @type {string || null}
         */
        this.Name = null;

        /**
         * <p>Description. Note: This field may return null, indicating that no valid value can be obtained.</p>
         * @type {string || null}
         */
        this.Comment = null;

        /**
         * <p>Attribute. Note: This field may return null, indicating that no valid value can be obtained.</p>
         * @type {Array.<KVPair> || null}
         */
        this.Properties = null;

        /**
         * <p>Audit information. Note: This field may return null, indicating that no valid value can be obtained.</p>
         * @type {Audit || null}
         */
        this.Audit = null;

        /**
         * <p>owner information.</p>
         * @type {MetaOwner || null}
         */
        this.MetaOwner = null;

        /**
         * <p>Globally unique asset ID, generated by WedataAssetUIDUtils.generateUID.</p>
         * @type {string || null}
         */
        this.AssetGuid = null;

        /**
         * <p>Permission information of the current user on this schema. Note: This field may return null and is not returned if FetchPermissions is not enabled in the request.</p>
         * @type {PermissionDetail || null}
         */
        this.PermissionDetail = null;

        /**
         * <p>List of tag information. Note: This field may return null and is not returned if FetchTags is not enabled in the request.</p>
         * @type {Array.<CommonTagInfo> || null}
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
        this.Comment = 'Comment' in params ? params.Comment : null;

        if (params.Properties) {
            this.Properties = new Array();
            for (let z in params.Properties) {
                let obj = new KVPair();
                obj.deserialize(params.Properties[z]);
                this.Properties.push(obj);
            }
        }

        if (params.Audit) {
            let obj = new Audit();
            obj.deserialize(params.Audit)
            this.Audit = obj;
        }

        if (params.MetaOwner) {
            let obj = new MetaOwner();
            obj.deserialize(params.MetaOwner)
            this.MetaOwner = obj;
        }
        this.AssetGuid = 'AssetGuid' in params ? params.AssetGuid : null;

        if (params.PermissionDetail) {
            let obj = new PermissionDetail();
            obj.deserialize(params.PermissionDetail)
            this.PermissionDetail = obj;
        }

        if (params.Tags) {
            this.Tags = new Array();
            for (let z in params.Tags) {
                let obj = new CommonTagInfo();
                obj.deserialize(params.Tags[z]);
                this.Tags.push(obj);
            }
        }

    }
}

/**
 * UpdateFolder request structure.
 * @class
 */
class UpdateFolderRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Workspace ID</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>Folder to update</p>
         * @type {FolderLocator || null}
         */
        this.Folder = null;

        /**
         * <p>Operation type</p><p>Enumeration values:</p><ul><li>1: Rename</li><li>2: Move</li></ul>
         * @type {string || null}
         */
        this.OperationType = null;

        /**
         * <p>New file name. This parameter is valid only when OperationType = 1.</p>
         * @type {string || null}
         */
        this.FolderName = null;

        /**
         * <p>Destination folder to move to. This parameter is valid only when OperationType = 2.</p>
         * @type {FolderLocator || null}
         */
        this.TargetParent = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;

        if (params.Folder) {
            let obj = new FolderLocator();
            obj.deserialize(params.Folder)
            this.Folder = obj;
        }
        this.OperationType = 'OperationType' in params ? params.OperationType : null;
        this.FolderName = 'FolderName' in params ? params.FolderName : null;

        if (params.TargetParent) {
            let obj = new FolderLocator();
            obj.deserialize(params.TargetParent)
            this.TargetParent = obj;
        }

    }
}

/**
 * Dimension source binding. A dimension can be associated with multiple table/logical view fields, and each binding describes the field information under that source. Both physical tables and logical views support multiple sources and can be mixed. Multiple sources must be under the same catalog, and the data source and catalog source are uniformly taken from the corresponding fields of the top-level DimensionVO.
 * @class
 */
class DimensionSourceVO extends  AbstractModel {
    constructor(){
        super();

        /**
         * Binding record ID.
         * @type {string || null}
         */
        this.Id = null;

        /**
         * Source type. Valid values: 0 (data table) and 1 (logical view).
         * @type {number || null}
         */
        this.SourceCategory = null;

        /**
         * Source table information (has a value when SourceCategory=0), including database name/table name/catalog.
         * @type {SourceVO || null}
         */
        this.Source = null;

        /**
         * Logical view ID (has a value when SourceCategory=1).
         * @type {string || null}
         */
        this.LogicalViewId = null;

        /**
         * Logical view name (has a value when SourceCategory=1).
         * @type {string || null}
         */
        this.LogicalViewName = null;

        /**
         * Dimension field name under this source (column names can vary across sources).
         * @type {string || null}
         */
        this.ColName = null;

        /**
         * Field type under this source.
         * @type {string || null}
         */
        this.ColType = null;

        /**
         * Field description under this source.
         * @type {string || null}
         */
        this.ColDesc = null;

        /**
         * Virtual field expression under this source. If not empty, the field is a virtual field. Multiple sources must be under the same catalog. For the data source/catalog source, see the corresponding fields of the top-level DimensionVO.
         * @type {string || null}
         */
        this.Expression = null;

        /**
         * Indicates whether the field is a partition field under this source.
         * @type {boolean || null}
         */
        this.PartitionCol = null;

        /**
         * Indicates whether it is the primary binding: the source of values for dictionary values and legacy protocol single-value fields (ColName, Source). Exactly one entry in SourceList is true.
         * @type {boolean || null}
         */
        this.PrimaryBinding = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Id = 'Id' in params ? params.Id : null;
        this.SourceCategory = 'SourceCategory' in params ? params.SourceCategory : null;

        if (params.Source) {
            let obj = new SourceVO();
            obj.deserialize(params.Source)
            this.Source = obj;
        }
        this.LogicalViewId = 'LogicalViewId' in params ? params.LogicalViewId : null;
        this.LogicalViewName = 'LogicalViewName' in params ? params.LogicalViewName : null;
        this.ColName = 'ColName' in params ? params.ColName : null;
        this.ColType = 'ColType' in params ? params.ColType : null;
        this.ColDesc = 'ColDesc' in params ? params.ColDesc : null;
        this.Expression = 'Expression' in params ? params.Expression : null;
        this.PartitionCol = 'PartitionCol' in params ? params.PartitionCol : null;
        this.PrimaryBinding = 'PrimaryBinding' in params ? params.PrimaryBinding : null;

    }
}

/**
 * DeleteAnalysisSpace response structure.
 * @class
 */
class DeleteAnalysisSpaceResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Response result.</p>
         * @type {DeleteAnalysisSpaceRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new DeleteAnalysisSpaceRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * CreateCatalog response structure.
 * @class
 */
class CreateCatalogResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * Response to catalog creation.
         * @type {CreateCatalogRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new CreateCatalogRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * DeleteConsoleGroups response structure.
 * @class
 */
class DeleteConsoleGroupsResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Returned result</p>
         * @type {DeleteConsoleGroupsRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new DeleteConsoleGroupsRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Built-in workflow task execution details (FOR_EACH tasks only)
 * @class
 */
class InnerWorkflowTaskRun extends  AbstractModel {
    constructor(){
        super();

        /**
         * Current page
         * @type {number || null}
         */
        this.PageNumber = null;

        /**
         * Page Size
         * @type {number || null}
         */
        this.PageSize = null;

        /**
         * Total number of records
         * @type {number || null}
         */
        this.TotalCount = null;

        /**
         * Total pages
         * @type {number || null}
         */
        this.TotalPageNumber = null;

        /**
         * Iteration run list
         * @type {Array.<InnerWorkflowTaskRunIteration> || null}
         */
        this.Items = null;

        /**
         * Number of iterations.
         * @type {number || null}
         */
        this.IterationCount = null;

        /**
         * Number of failures
         * @type {number || null}
         */
        this.FailureCount = null;

        /**
         * Number of successes
         * @type {number || null}
         */
        this.SuccessCount = null;

        /**
         * Built-in workflow ID, which can be obtained through ListWorkflows
         * @type {string || null}
         */
        this.InnerWorkflowId = null;

        /**
         * Built-in task ID, which can be obtained through ListWorkflowTasks.
         * @type {string || null}
         */
        this.InnerTaskId = null;

        /**
         * Statistics on the number of built-in task running statuses (list of key-value pairs for instance business enums)
         * @type {Array.<ScheduleBizEnumBrief> || null}
         */
        this.InnerTaskRunBizEnumInfos = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.PageNumber = 'PageNumber' in params ? params.PageNumber : null;
        this.PageSize = 'PageSize' in params ? params.PageSize : null;
        this.TotalCount = 'TotalCount' in params ? params.TotalCount : null;
        this.TotalPageNumber = 'TotalPageNumber' in params ? params.TotalPageNumber : null;

        if (params.Items) {
            this.Items = new Array();
            for (let z in params.Items) {
                let obj = new InnerWorkflowTaskRunIteration();
                obj.deserialize(params.Items[z]);
                this.Items.push(obj);
            }
        }
        this.IterationCount = 'IterationCount' in params ? params.IterationCount : null;
        this.FailureCount = 'FailureCount' in params ? params.FailureCount : null;
        this.SuccessCount = 'SuccessCount' in params ? params.SuccessCount : null;
        this.InnerWorkflowId = 'InnerWorkflowId' in params ? params.InnerWorkflowId : null;
        this.InnerTaskId = 'InnerTaskId' in params ? params.InnerTaskId : null;

        if (params.InnerTaskRunBizEnumInfos) {
            this.InnerTaskRunBizEnumInfos = new Array();
            for (let z in params.InnerTaskRunBizEnumInfos) {
                let obj = new ScheduleBizEnumBrief();
                obj.deserialize(params.InnerTaskRunBizEnumInfos[z]);
                this.InnerTaskRunBizEnumInfos.push(obj);
            }
        }

    }
}

/**
 * Input parameters for modifying tag values
 * @class
 */
class UpdateTagValueInfo extends  AbstractModel {
    constructor(){
        super();

        /**
         * Tag value ID (required). 0 indicates a new tag value. Source: TagValueId in Items[].TagValues[] returned by ListTags.
         * @type {number || null}
         */
        this.TagValueId = null;

        /**
         * Tag value content (optional; if not passed, the original value is retained).
         * @type {string || null}
         */
        this.TagValue = null;

        /**
         * Tag value weight (optional; if not passed, the original value is retained).
         * @type {number || null}
         */
        this.Weight = null;

        /**
         * Deletion flag: true - Deletes the tag value, false - Retains it.
         * @type {boolean || null}
         */
        this.DeleteFlag = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.TagValueId = 'TagValueId' in params ? params.TagValueId : null;
        this.TagValue = 'TagValue' in params ? params.TagValue : null;
        this.Weight = 'Weight' in params ? params.Weight : null;
        this.DeleteFlag = 'DeleteFlag' in params ? params.DeleteFlag : null;

    }
}

/**
 * SQL script execution records
 * @class
 */
class QueryRun extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>End timestamp (in milliseconds)</p>
         * @type {string || null}
         */
        this.EndTime = null;

        /**
         * <p>Error message of the execution failure</p>
         * @type {string || null}
         */
        this.ErrorMessage = null;

        /**
         * <p>Subquery execution records</p>
         * @type {Array.<QueryRunExecution> || null}
         */
        this.Executions = null;

        /**
         * <p>SQL script ID</p>
         * @type {string || null}
         */
        this.QueryId = null;

        /**
         * <p>Execution record ID</p>
         * @type {string || null}
         */
        this.RunId = null;

        /**
         * <p>Execution record name</p>
         * @type {string || null}
         */
        this.RunName = null;

        /**
         * <p>Start timestamp (in milliseconds)</p>
         * @type {string || null}
         */
        this.StartTime = null;

        /**
         * <p>Execution status</p>
         * @type {string || null}
         */
        this.Status = null;

        /**
         * <p>Execution duration (in milliseconds)</p>
         * @type {string || null}
         */
        this.TimeCost = null;

        /**
         * <p>SQL syntax tag snapshot: SPARK_SQL-Spark SQL syntax (default), DORIS_SQL-Doris SQL syntax</p><p>Valid values:</p><ul><li>SPARK_SQL: Spark SQL syntax</li><li>DORIS_SQL: Doris SQL syntax</li></ul>
         * @type {string || null}
         */
        this.SqlSyntax = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.EndTime = 'EndTime' in params ? params.EndTime : null;
        this.ErrorMessage = 'ErrorMessage' in params ? params.ErrorMessage : null;

        if (params.Executions) {
            this.Executions = new Array();
            for (let z in params.Executions) {
                let obj = new QueryRunExecution();
                obj.deserialize(params.Executions[z]);
                this.Executions.push(obj);
            }
        }
        this.QueryId = 'QueryId' in params ? params.QueryId : null;
        this.RunId = 'RunId' in params ? params.RunId : null;
        this.RunName = 'RunName' in params ? params.RunName : null;
        this.StartTime = 'StartTime' in params ? params.StartTime : null;
        this.Status = 'Status' in params ? params.Status : null;
        this.TimeCost = 'TimeCost' in params ? params.TimeCost : null;
        this.SqlSyntax = 'SqlSyntax' in params ? params.SqlSyntax : null;

    }
}

/**
 * UpdateWorkspaceGroupsRoles request structure.
 * @class
 */
class UpdateWorkspaceGroupsRolesRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * User group ID, which can be obtained through the ListWorkspaceGroups API.
         * @type {Array.<string> || null}
         */
        this.GroupIds = null;

        /**
         * Workspace ID
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * Role ID, which can be obtained through the ListWorkspaceRoles API.
         * @type {Array.<string> || null}
         */
        this.RoleIds = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GroupIds = 'GroupIds' in params ? params.GroupIds : null;
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.RoleIds = 'RoleIds' in params ? params.RoleIds : null;

    }
}

/**
 * Response to batch removal of workspace users.
 * @class
 */
class RemoveWorkspaceUsersRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Indicates whether the request has been processed. It is true even if some items failed. For individual results, refer to SuccessUins/FailItems.</p>
         * @type {boolean || null}
         */
        this.Status = null;

        /**
         * <p>List of UINs of users removed successfully.</p>
         * @type {Array.<string> || null}
         */
        this.SuccessUins = null;

        /**
         * <p>List of failed items (Item is the user UIN, and FailReason is the failure reason).</p>
         * @type {Array.<CommonFailItem> || null}
         */
        this.FailItems = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Status = 'Status' in params ? params.Status : null;
        this.SuccessUins = 'SuccessUins' in params ? params.SuccessUins : null;

        if (params.FailItems) {
            this.FailItems = new Array();
            for (let z in params.FailItems) {
                let obj = new CommonFailItem();
                obj.deserialize(params.FailItems[z]);
                this.FailItems.push(obj);
            }
        }

    }
}

/**
 * DeleteVolume response structure.
 * @class
 */
class DeleteVolumeResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Deletion result</p>
         * @type {DeleteVolumeRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new DeleteVolumeRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Metadata collection scheduling configuration.
 * @class
 */
class MetaCollectTriggerConfig extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Cycle type. Required. Valid values:</p><ul><li>ONE_TIME_CYCLE: one-time (not triggered periodically; it runs once immediately upon creation, and CrontabExpression is not specified)</li><li>HOUR_CYCLE: hourly, with CrontabExpression in the format of 0 30 * * * ?</li><li>DAY_CYCLE: daily, with CrontabExpression in the format of 0 0 2 * * ?</li><li>WEEK_CYCLE: weekly, with CrontabExpression in the format of 0 0 2 ? * MON,THU</li><li>MONTH_CYCLE: monthly, with CrontabExpression in the format of 0 0 2 1,15,L * ?</li></ul><p>Minute-level and year-level cycles are not supported. The minimum trigger interval is 1 hour.</p>
         * @type {string || null}
         */
        this.CycleType = null;

        /**
         * <p>Configuration method. Optional. Only COMMON (regular, with the cycle configured by CycleType) is supported. If not specified, COMMON is used by default.</p>
         * @type {string || null}
         */
        this.ConfigMode = null;

        /**
         * <p>Cron expression (Quartz 6 fields: second minute hour day month week). Required when CycleType is not ONE_TIME_CYCLE. It must be consistent with CycleType and the details of Minute / Hour / WeekDays / MonthDays.</p>
         * @type {string || null}
         */
        this.CrontabExpression = null;

        /**
         * <p>Scheduling time zone (IANA time zone name). Optional, for example, Asia/Shanghai or UTC. If not specified, Asia/Shanghai is used by default.</p>
         * @type {string || null}
         */
        this.SchedulerTimeZone = null;

        /**
         * <p>Start time when the schedule takes effect (timestamp in milliseconds). Optional. 0 indicates no limit.</p>
         * @type {string || null}
         */
        this.StartTime = null;

        /**
         * <p>End time when the schedule takes effect (timestamp in milliseconds). Optional. 0 indicates no limit. If not 0, it must be greater than StartTime.</p>
         * @type {string || null}
         */
        this.EndTime = null;

        /**
         * <p>Cycle details - minute (0-59). Optional. Used for frontend display when CycleType is HOUR_CYCLE. It must be consistent with the minute field of CrontabExpression.</p>
         * @type {number || null}
         */
        this.Minute = null;

        /**
         * <p>Cycle details - hour (0-23). Optional. Used for frontend display when CycleType is DAY_CYCLE / WEEK_CYCLE / MONTH_CYCLE. It must be consistent with the hour field of CrontabExpression.</p>
         * @type {number || null}
         */
        this.Hour = null;

        /**
         * <p>Cycle details - day of week. Optional. Used for frontend display when CycleType is WEEK_CYCLE. Valid values: 1-7 (1=Monday ... 7=Sunday). It must be consistent with the week field of CrontabExpression.</p>
         * @type {Array.<number> || null}
         */
        this.WeekDays = null;

        /**
         * <p>Cycle details - day of month. Optional. Used for frontend display when CycleType is MONTH_CYCLE. Valid values: 1-31. -1 indicates the end of the month (L in Cron). It must be consistent with the day field of CrontabExpression.</p>
         * @type {Array.<number> || null}
         */
        this.MonthDays = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.CycleType = 'CycleType' in params ? params.CycleType : null;
        this.ConfigMode = 'ConfigMode' in params ? params.ConfigMode : null;
        this.CrontabExpression = 'CrontabExpression' in params ? params.CrontabExpression : null;
        this.SchedulerTimeZone = 'SchedulerTimeZone' in params ? params.SchedulerTimeZone : null;
        this.StartTime = 'StartTime' in params ? params.StartTime : null;
        this.EndTime = 'EndTime' in params ? params.EndTime : null;
        this.Minute = 'Minute' in params ? params.Minute : null;
        this.Hour = 'Hour' in params ? params.Hour : null;
        this.WeekDays = 'WeekDays' in params ? params.WeekDays : null;
        this.MonthDays = 'MonthDays' in params ? params.MonthDays : null;

    }
}

/**
 * Result of updating a workspace role
 * @class
 */
class UpdateWorkspaceRoleResult extends  AbstractModel {
    constructor(){
        super();

        /**
         * Whether the workspace role is updated successfully
         * @type {boolean || null}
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
        this.Status = 'Status' in params ? params.Status : null;

    }
}

/**
 * Partition structure.
 * @class
 */
class Partitioning extends  AbstractModel {
    constructor(){
        super();

        /**
         * Conversion policy.
         * @type {string || null}
         */
        this.Strategy = null;

        /**
         * Bucket policy parameter.
         * @type {number || null}
         */
        this.NumBuckets = null;

        /**
         * Field name.
         * @type {Array.<string> || null}
         */
        this.FieldNames = null;

        /**
         * Policy parameter.
         * @type {number || null}
         */
        this.Width = null;

        /**
         * Field name.
         * @type {Array.<string> || null}
         */
        this.FieldName = null;

        /**
         * Yearly partitioning policy.
         * @type {SingleFieldPartitioning || null}
         */
        this.YearPartitioning = null;

        /**
         * Monthly partitioning policy.
         * @type {SingleFieldPartitioning || null}
         */
        this.MonthPartitioning = null;

        /**
         * Daily partitioning policy.
         * @type {SingleFieldPartitioning || null}
         */
        this.DayPartitioning = null;

        /**
         * Hourly partitioning policy.
         * @type {SingleFieldPartitioning || null}
         */
        this.HourPartitioning = null;

        /**
         * Field-based partitioning policy.
         * @type {SingleFieldPartitioning || null}
         */
        this.IdentityPartitioning = null;

        /**
         * List partitioning policy.
         * @type {ListPartitioning || null}
         */
        this.ListPartitioning = null;

        /**
         * Range partitioning policy.
         * @type {RangePartitioning || null}
         */
        this.RangePartitioning = null;

        /**
         * Bucket partitioning policy.
         * @type {BucketPartitioning || null}
         */
        this.BucketPartitioning = null;

        /**
         * Truncated partitioning policy.
         * @type {TruncatePartitioning || null}
         */
        this.TruncatePartitioning = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Strategy = 'Strategy' in params ? params.Strategy : null;
        this.NumBuckets = 'NumBuckets' in params ? params.NumBuckets : null;
        this.FieldNames = 'FieldNames' in params ? params.FieldNames : null;
        this.Width = 'Width' in params ? params.Width : null;
        this.FieldName = 'FieldName' in params ? params.FieldName : null;

        if (params.YearPartitioning) {
            let obj = new SingleFieldPartitioning();
            obj.deserialize(params.YearPartitioning)
            this.YearPartitioning = obj;
        }

        if (params.MonthPartitioning) {
            let obj = new SingleFieldPartitioning();
            obj.deserialize(params.MonthPartitioning)
            this.MonthPartitioning = obj;
        }

        if (params.DayPartitioning) {
            let obj = new SingleFieldPartitioning();
            obj.deserialize(params.DayPartitioning)
            this.DayPartitioning = obj;
        }

        if (params.HourPartitioning) {
            let obj = new SingleFieldPartitioning();
            obj.deserialize(params.HourPartitioning)
            this.HourPartitioning = obj;
        }

        if (params.IdentityPartitioning) {
            let obj = new SingleFieldPartitioning();
            obj.deserialize(params.IdentityPartitioning)
            this.IdentityPartitioning = obj;
        }

        if (params.ListPartitioning) {
            let obj = new ListPartitioning();
            obj.deserialize(params.ListPartitioning)
            this.ListPartitioning = obj;
        }

        if (params.RangePartitioning) {
            let obj = new RangePartitioning();
            obj.deserialize(params.RangePartitioning)
            this.RangePartitioning = obj;
        }

        if (params.BucketPartitioning) {
            let obj = new BucketPartitioning();
            obj.deserialize(params.BucketPartitioning)
            this.BucketPartitioning = obj;
        }

        if (params.TruncatePartitioning) {
            let obj = new TruncatePartitioning();
            obj.deserialize(params.TruncatePartitioning)
            this.TruncatePartitioning = obj;
        }

    }
}

/**
 * DeleteFile request structure.
 * @class
 */
class DeleteFileRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Workspace ID. Source: WorkspaceId returned by the ListWorkspaces API</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>File ID. Source: FileId returned by the CreateFile / ListFiles / GetFile API</p>
         * @type {string || null}
         */
        this.FileId = null;

        /**
         * <p>File type. Valid values: FILE (regular file/script), NOTEBOOK_FILE (Notebook), SQL_FILE (SQL file). Corresponds to EntityType in common/domain/entity.proto</p>
         * @type {string || null}
         */
        this.FileType = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.FileId = 'FileId' in params ? params.FileId : null;
        this.FileType = 'FileType' in params ? params.FileType : null;

    }
}

/**
 * GetCatalog response structure.
 * @class
 */
class GetCatalogResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>catalog details.</p>
         * @type {GetCatalogRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new GetCatalogRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * SQL script storage information
 * @class
 */
class QueryStorage extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>SQL script content. Content must be passed in base64.</p>
         * @type {string || null}
         */
        this.Content = null;

        /**
         * <p>Storage path</p>
         * @type {string || null}
         */
        this.StoragePath = null;

        /**
         * <p>Storage type. For details, see platform_business.Workspace.StorageType.</p>
         * @type {number || null}
         */
        this.StorageType = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Content = 'Content' in params ? params.Content : null;
        this.StoragePath = 'StoragePath' in params ? params.StoragePath : null;
        this.StorageType = 'StorageType' in params ? params.StorageType : null;

    }
}

/**
 * ListConsoleGroups response structure.
 * @class
 */
class ListConsoleGroupsResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Returned results</p>
         * @type {ListConsoleGroupsRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new ListConsoleGroupsRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * GetSemanticModel response V4
 * @class
 */
class GetSemanticModelRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * Semantic model details.
         * @type {SemanticModelVO || null}
         */
        this.Model = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }

        if (params.Model) {
            let obj = new SemanticModelVO();
            obj.deserialize(params.Model)
            this.Model = obj;
        }

    }
}

/**
 * View information
 * @class
 */
class ViewInfo extends  AbstractModel {
    constructor(){
        super();

        /**
         * Table name
         * @type {string || null}
         */
        this.Name = null;

        /**
         * Description.
         * @type {string || null}
         */
        this.Comment = null;

        /**
         * Field information
         * @type {Array.<ColumnInfo> || null}
         */
        this.Columns = null;

        /**
         * Attribute Value
         * @type {Array.<KVPair> || null}
         */
        this.Properties = null;

        /**
         * Editor
         * @type {Audit || null}
         */
        this.Audit = null;

        /**
         * owner information
         * @type {MetaOwner || null}
         */
        this.MetaOwner = null;

        /**
         * Globally unique asset ID
         * @type {string || null}
         */
        this.AssetGuid = null;

        /**
         * Permission information of the current user on this entity.
         * @type {PermissionDetail || null}
         */
        this.PermissionDetail = null;

        /**
         * List of tag information. Note: This is returned only when FetchTags=true is set in the request. By default, it is not returned.
         * @type {Array.<CommonTagInfo> || null}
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
        this.Comment = 'Comment' in params ? params.Comment : null;

        if (params.Columns) {
            this.Columns = new Array();
            for (let z in params.Columns) {
                let obj = new ColumnInfo();
                obj.deserialize(params.Columns[z]);
                this.Columns.push(obj);
            }
        }

        if (params.Properties) {
            this.Properties = new Array();
            for (let z in params.Properties) {
                let obj = new KVPair();
                obj.deserialize(params.Properties[z]);
                this.Properties.push(obj);
            }
        }

        if (params.Audit) {
            let obj = new Audit();
            obj.deserialize(params.Audit)
            this.Audit = obj;
        }

        if (params.MetaOwner) {
            let obj = new MetaOwner();
            obj.deserialize(params.MetaOwner)
            this.MetaOwner = obj;
        }
        this.AssetGuid = 'AssetGuid' in params ? params.AssetGuid : null;

        if (params.PermissionDetail) {
            let obj = new PermissionDetail();
            obj.deserialize(params.PermissionDetail)
            this.PermissionDetail = obj;
        }

        if (params.Tags) {
            this.Tags = new Array();
            for (let z in params.Tags) {
                let obj = new CommonTagInfo();
                obj.deserialize(params.Tags[z]);
                this.Tags.push(obj);
            }
        }

    }
}

/**
 * CreateScheduledTask response structure.
 * @class
 */
class CreateScheduledTaskResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Response result.</p>
         * @type {CreateScheduledTaskRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new CreateScheduledTaskRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * DisableSemanticModel request structure.
 * @class
 */
class DisableSemanticModelRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>YAML</p>
         * @type {string || null}
         */
        this.YamlContent = null;

        /**
         * <p>Workspace ID.</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.YamlContent = 'YamlContent' in params ? params.YamlContent : null;
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;

    }
}

/**
 * Response to querying the workspace list
 * @class
 */
class ListWorkspacesRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Workspace list.</p>
         * @type {Array.<WorkspaceInfo> || null}
         */
        this.Items = null;

        /**
         * <p>Current page number.</p>
         * @type {number || null}
         */
        this.PageNumber = null;

        /**
         * <p>Page size.</p>
         * @type {number || null}
         */
        this.PageSize = null;

        /**
         * <p>Total number of records.</p>
         * @type {number || null}
         */
        this.TotalCount = null;

        /**
         * <p>Total number of pages.</p>
         * @type {number || null}
         */
        this.TotalPageNumber = null;

        /**
         * <p>Indicates whether the user is a console administrator.</p>
         * @type {boolean || null}
         */
        this.IsConsoleAdmin = null;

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
                let obj = new WorkspaceInfo();
                obj.deserialize(params.Items[z]);
                this.Items.push(obj);
            }
        }
        this.PageNumber = 'PageNumber' in params ? params.PageNumber : null;
        this.PageSize = 'PageSize' in params ? params.PageSize : null;
        this.TotalCount = 'TotalCount' in params ? params.TotalCount : null;
        this.TotalPageNumber = 'TotalPageNumber' in params ? params.TotalPageNumber : null;
        this.IsConsoleAdmin = 'IsConsoleAdmin' in params ? params.IsConsoleAdmin : null;

    }
}

/**
 * Range partition.
 * @class
 */
class RangePartition extends  AbstractModel {
    constructor(){
        super();

        /**
         * Partition name
         * @type {string || null}
         */
        this.Name = null;

        /**
         * Lower bound.
         * @type {Literal || null}
         */
        this.Lower = null;

        /**
         * Upper bound.
         * @type {Literal || null}
         */
        this.Upper = null;

        /**
         * Attribute.
         * @type {Array.<KVPair> || null}
         */
        this.Properties = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Name = 'Name' in params ? params.Name : null;

        if (params.Lower) {
            let obj = new Literal();
            obj.deserialize(params.Lower)
            this.Lower = obj;
        }

        if (params.Upper) {
            let obj = new Literal();
            obj.deserialize(params.Upper)
            this.Upper = obj;
        }

        if (params.Properties) {
            this.Properties = new Array();
            for (let z in params.Properties) {
                let obj = new KVPair();
                obj.deserialize(params.Properties[z]);
                this.Properties.push(obj);
            }
        }

    }
}

/**
 * DeleteSchema request structure.
 * @class
 */
class DeleteSchemaRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * Data catalog name
         * @type {string || null}
         */
        this.CatalogName = null;

        /**
         * Database name
         * @type {string || null}
         */
        this.SchemaName = null;

        /**
         * Unique id of the workspace where the call is made.
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * Data source connection ID. Optional (new field in the integrated version). The analysis catalog does not support schema deletion. If a non-empty value is passed in, the server returns the ANA_CATALOG_NOT_SUPPORTED error.
         * @type {string || null}
         */
        this.ConnectionId = null;

        /**
         * Data catalog source. Optional (new field in the Setats integrated version). Valid values: METALAKE (professional tclake) / CONNECTION (analysis Linked Catalog) / SETATS (Setats metadata). Routing priority: Explicit non-empty CatalogSource > non-empty ConnectionId (treated as CONNECTION) > default METALAKE. If CatalogSource is non-empty, ConnectionId will be ignored.
         * @type {string || null}
         */
        this.CatalogSource = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.CatalogName = 'CatalogName' in params ? params.CatalogName : null;
        this.SchemaName = 'SchemaName' in params ? params.SchemaName : null;
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.ConnectionId = 'ConnectionId' in params ? params.ConnectionId : null;
        this.CatalogSource = 'CatalogSource' in params ? params.CatalogSource : null;

    }
}

/**
 * UpdateConsoleUsers request structure.
 * @class
 */
class UpdateConsoleUsersRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>List of user UINs. A maximum of 100 UINs can be specified at a time.</p>
         * @type {Array.<string> || null}
         */
        this.UserUins = null;

        /**
         * <p>List of role IDs</p><p>Valid values:</p><ul><li>2001: Console administrator</li><li>2002: Console member</li></ul><p>Can be obtained through the ListConsoleRoles API.</p>
         * @type {Array.<string> || null}
         */
        this.RoleIds = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.UserUins = 'UserUins' in params ? params.UserUins : null;
        this.RoleIds = 'RoleIds' in params ? params.RoleIds : null;

    }
}

/**
 * ListScheduledTaskLogs request structure.
 * @class
 */
class ListScheduledTaskLogsRequest extends  AbstractModel {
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
 * GetWorkflowTaskRunRsp
 * @class
 */
class GetWorkflowTaskRunRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Task name.</p>
         * @type {string || null}
         */
        this.TaskName = null;

        /**
         * <p>Task running ID.</p>
         * @type {string || null}
         */
        this.WorkflowTaskRunId = null;

        /**
         * <p>Running state. For parameter values, see the workflow task running status enumeration, such as Pending / Running / Succeeded / Failed / Killed</p>
         * @type {string || null}
         */
        this.RunState = null;

        /**
         * <p>Workspace ID</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>Workflow ID</p>
         * @type {string || null}
         */
        this.WorkflowId = null;

        /**
         * <p>Workflow run ID</p>
         * @type {string || null}
         */
        this.WorkflowRunId = null;

        /**
         * <p>Task ID.</p>
         * @type {string || null}
         */
        this.TaskId = null;

        /**
         * <p>Task Type Name. For details, see the TaskTypeName field description in the TaskType data structure.</p>
         * @type {string || null}
         */
        this.TaskTypeName = null;

        /**
         * <p>Task version ID.</p>
         * @type {string || null}
         */
        this.TaskVersionId = null;

        /**
         * <p>Trigger type</p><p>Enumeration values:</p><ul><li>Scheduler: Scheduling trigger</li><li>Manual: Manual triggering</li></ul>
         * @type {string || null}
         */
        this.TriggerType = null;

        /**
         * <p>Associated resource group ID</p>
         * @type {string || null}
         */
        this.ResourceGroupId = null;

        /**
         * <p>Error code</p>
         * @type {string || null}
         */
        this.ErrorCodeString = null;

        /**
         * <p>Running user UIN.</p>
         * @type {string || null}
         */
        this.RunUserUin = null;

        /**
         * <p>Running user name.</p>
         * @type {string || null}
         */
        this.RunUserName = null;

        /**
         * <p>Creator UIN</p>
         * @type {string || null}
         */
        this.CreateUserUin = null;

        /**
         * <p>Execution platform execution ID.</p>
         * @type {string || null}
         */
        this.JobId = null;

        /**
         * <p>Creation time, unit: timestamp in milliseconds</p>
         * @type {string || null}
         */
        this.CreateTime = null;

        /**
         * <p>Update time, unit: timestamp in milliseconds</p>
         * @type {string || null}
         */
        this.UpdateTime = null;

        /**
         * <p>Dependency task completion time, unit: timestamp in milliseconds</p>
         * @type {string || null}
         */
        this.DependenceFinishedTime = null;

        /**
         * <p>Start time, unit: timestamp in milliseconds</p>
         * @type {string || null}
         */
        this.RunStartTime = null;

        /**
         * <p>Running end time, unit: millisecond timestamp</p>
         * @type {string || null}
         */
        this.RunEndTime = null;

        /**
         * <p>Running time, unit: seconds</p>
         * @type {string || null}
         */
        this.RunCostTime = null;

        /**
         * <p>Waiting duration (waiting duration from dependency readiness to start), unit: seconds</p>
         * @type {string || null}
         */
        this.WaitTime = null;

        /**
         * <p>Execution platform time, unit: timestamp in milliseconds</p>
         * @type {string || null}
         */
        this.IssueTime = null;

        /**
         * <p>Time zone</p>
         * @type {string || null}
         */
        this.TimeZone = null;

        /**
         * <p>Depend on upstream Task ID list. Reserved field, temporarily returns []</p><p>Reserved field, temporarily returns []</p>
         * @type {Array.<string> || null}
         */
        this.DependOnList = null;

        /**
         * <p>Running parameter</p>
         * @type {string || null}
         */
        this.RunParams = null;

        /**
         * <p>Task extension information, including script path</p>
         * @type {string || null}
         */
        this.TaskTypeExtensions = null;

        /**
         * <p>X coordinate of the task</p>
         * @type {number || null}
         */
        this.LeftCoordinate = null;

        /**
         * <p>Task Y-axis coordinate</p>
         * @type {number || null}
         */
        this.TopCoordinate = null;

        /**
         * <p>Number of retries.</p>
         * @type {number || null}
         */
        this.RetryTimes = null;

        /**
         * <p>Workflow name</p>
         * @type {string || null}
         */
        this.WorkflowName = null;

        /**
         * <p>Rerun count</p>
         * @type {number || null}
         */
        this.RerunTimes = null;

        /**
         * <p>Whether it is the most recent run</p>
         * @type {boolean || null}
         */
        this.IsLatestRun = null;

        /**
         * <p>Resource group information list.</p>
         * @type {Array.<ResourceGroupInfo> || null}
         */
        this.ResourceGroupInfoList = null;

        /**
         * <p>Error message.</p>
         * @type {string || null}
         */
        this.ErrorMessage = null;

        /**
         * <p>Execution result</p>
         * @type {string || null}
         */
        this.RunResult = null;

        /**
         * <p>Built-in workflow task execution details (only for FOR_EACH tasks; this field is not returned for other task types)</p>
         * @type {InnerWorkflowTaskRun || null}
         */
        this.InnerWorkflowTaskRun = null;

        /**
         * <p>Scheduled dispatch time</p><p>Parameter format: timestamp in milliseconds (UTC)</p>
         * @type {string || null}
         */
        this.ScheduledTime = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.TaskName = 'TaskName' in params ? params.TaskName : null;
        this.WorkflowTaskRunId = 'WorkflowTaskRunId' in params ? params.WorkflowTaskRunId : null;
        this.RunState = 'RunState' in params ? params.RunState : null;
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.WorkflowId = 'WorkflowId' in params ? params.WorkflowId : null;
        this.WorkflowRunId = 'WorkflowRunId' in params ? params.WorkflowRunId : null;
        this.TaskId = 'TaskId' in params ? params.TaskId : null;
        this.TaskTypeName = 'TaskTypeName' in params ? params.TaskTypeName : null;
        this.TaskVersionId = 'TaskVersionId' in params ? params.TaskVersionId : null;
        this.TriggerType = 'TriggerType' in params ? params.TriggerType : null;
        this.ResourceGroupId = 'ResourceGroupId' in params ? params.ResourceGroupId : null;
        this.ErrorCodeString = 'ErrorCodeString' in params ? params.ErrorCodeString : null;
        this.RunUserUin = 'RunUserUin' in params ? params.RunUserUin : null;
        this.RunUserName = 'RunUserName' in params ? params.RunUserName : null;
        this.CreateUserUin = 'CreateUserUin' in params ? params.CreateUserUin : null;
        this.JobId = 'JobId' in params ? params.JobId : null;
        this.CreateTime = 'CreateTime' in params ? params.CreateTime : null;
        this.UpdateTime = 'UpdateTime' in params ? params.UpdateTime : null;
        this.DependenceFinishedTime = 'DependenceFinishedTime' in params ? params.DependenceFinishedTime : null;
        this.RunStartTime = 'RunStartTime' in params ? params.RunStartTime : null;
        this.RunEndTime = 'RunEndTime' in params ? params.RunEndTime : null;
        this.RunCostTime = 'RunCostTime' in params ? params.RunCostTime : null;
        this.WaitTime = 'WaitTime' in params ? params.WaitTime : null;
        this.IssueTime = 'IssueTime' in params ? params.IssueTime : null;
        this.TimeZone = 'TimeZone' in params ? params.TimeZone : null;
        this.DependOnList = 'DependOnList' in params ? params.DependOnList : null;
        this.RunParams = 'RunParams' in params ? params.RunParams : null;
        this.TaskTypeExtensions = 'TaskTypeExtensions' in params ? params.TaskTypeExtensions : null;
        this.LeftCoordinate = 'LeftCoordinate' in params ? params.LeftCoordinate : null;
        this.TopCoordinate = 'TopCoordinate' in params ? params.TopCoordinate : null;
        this.RetryTimes = 'RetryTimes' in params ? params.RetryTimes : null;
        this.WorkflowName = 'WorkflowName' in params ? params.WorkflowName : null;
        this.RerunTimes = 'RerunTimes' in params ? params.RerunTimes : null;
        this.IsLatestRun = 'IsLatestRun' in params ? params.IsLatestRun : null;

        if (params.ResourceGroupInfoList) {
            this.ResourceGroupInfoList = new Array();
            for (let z in params.ResourceGroupInfoList) {
                let obj = new ResourceGroupInfo();
                obj.deserialize(params.ResourceGroupInfoList[z]);
                this.ResourceGroupInfoList.push(obj);
            }
        }
        this.ErrorMessage = 'ErrorMessage' in params ? params.ErrorMessage : null;
        this.RunResult = 'RunResult' in params ? params.RunResult : null;

        if (params.InnerWorkflowTaskRun) {
            let obj = new InnerWorkflowTaskRun();
            obj.deserialize(params.InnerWorkflowTaskRun)
            this.InnerWorkflowTaskRun = obj;
        }
        this.ScheduledTime = 'ScheduledTime' in params ? params.ScheduledTime : null;

    }
}

/**
 * Result returned after deleting a compute resource
 * @class
 */
class DeleteComputeRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * Whether there are running tasks (returned in the forced deletion scenario)
         * @type {boolean || null}
         */
        this.HasRunningTasks = null;

        /**
         * Whether the operation is successful
         * @type {boolean || null}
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
        this.HasRunningTasks = 'HasRunningTasks' in params ? params.HasRunningTasks : null;
        this.Status = 'Status' in params ? params.Status : null;

    }
}

/**
 * Training data configuration
 * @class
 */
class TrainingData extends  AbstractModel {
    constructor(){
        super();

        /**
         * Catalog name
         * @type {string || null}
         */
        this.Catalog = null;

        /**
         * Schema name
         * @type {string || null}
         */
        this.Schema = null;

        /**
         * Table name
         * @type {string || null}
         */
        this.Table = null;

        /**
         * Target label column
         * @type {Label || null}
         */
        this.TargetLabel = null;

        /**
         * Ignored columns
         * @type {Array.<Label> || null}
         */
        this.DiscardedLabels = null;

        /**
         * Prediction column
         * @type {Label || null}
         */
        this.PredictionLabel = null;

        /**
         * Time interval unit
         * @type {string || null}
         */
        this.EvaluationInterval = null;

        /**
         * Time series step size
         * @type {number || null}
         */
        this.ForecastHorizon = null;

        /**
         * Result set Catalog name
         * @type {string || null}
         */
        this.StorageCatalog = null;

        /**
         * Result set Schema name
         * @type {string || null}
         */
        this.StorageSchema = null;

        /**
         * Result set Table name
         * @type {string || null}
         */
        this.StorageTable = null;

        /**
         * Selected columns
         * @type {Array.<Label> || null}
         */
        this.SelectedLabels = null;

        /**
         * Feature lookup configuration
         * @type {Array.<FeatureLookup> || null}
         */
        this.FeatureLookup = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Catalog = 'Catalog' in params ? params.Catalog : null;
        this.Schema = 'Schema' in params ? params.Schema : null;
        this.Table = 'Table' in params ? params.Table : null;

        if (params.TargetLabel) {
            let obj = new Label();
            obj.deserialize(params.TargetLabel)
            this.TargetLabel = obj;
        }

        if (params.DiscardedLabels) {
            this.DiscardedLabels = new Array();
            for (let z in params.DiscardedLabels) {
                let obj = new Label();
                obj.deserialize(params.DiscardedLabels[z]);
                this.DiscardedLabels.push(obj);
            }
        }

        if (params.PredictionLabel) {
            let obj = new Label();
            obj.deserialize(params.PredictionLabel)
            this.PredictionLabel = obj;
        }
        this.EvaluationInterval = 'EvaluationInterval' in params ? params.EvaluationInterval : null;
        this.ForecastHorizon = 'ForecastHorizon' in params ? params.ForecastHorizon : null;
        this.StorageCatalog = 'StorageCatalog' in params ? params.StorageCatalog : null;
        this.StorageSchema = 'StorageSchema' in params ? params.StorageSchema : null;
        this.StorageTable = 'StorageTable' in params ? params.StorageTable : null;

        if (params.SelectedLabels) {
            this.SelectedLabels = new Array();
            for (let z in params.SelectedLabels) {
                let obj = new Label();
                obj.deserialize(params.SelectedLabels[z]);
                this.SelectedLabels.push(obj);
            }
        }

        if (params.FeatureLookup) {
            this.FeatureLookup = new Array();
            for (let z in params.FeatureLookup) {
                let obj = new FeatureLookup();
                obj.deserialize(params.FeatureLookup[z]);
                this.FeatureLookup.push(obj);
            }
        }

    }
}

/**
 * ListEntityPermissions request structure.
 * @class
 */
class ListEntityPermissionsRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Workspace ID</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>Entity ID, the unique identifier of the target resource, corresponding to EntityType. It can be obtained through the list API of the corresponding resource type. For example, workflows can be obtained through ListWorkflows, files/folders through ListFiles, data connections through ListConnections, dashboards through ListDashboards, compute resources through ListComputes, and offline ingestion tasks through ListBatchIngestionTasks.</p>
         * @type {string || null}
         */
        this.EntityId = null;

        /**
         * <p>Entity type. Valid values can be queried through the ListEntityTypeMetas API (which returns all entity types supported by the current workspace). Common values include WORKFLOW (workflow), FOLDER (folder), FILE (file), and DASHBOARD (dashboard).</p><p>If a type outside the valid values is passed in, the API returns an empty list instead of an error.</p>
         * @type {string || null}
         */
        this.EntityType = null;

        /**
         * <p>Page number. Default value: 1. Values less than 1 are treated as 1.</p>
         * @type {number || null}
         */
        this.PageNumber = null;

        /**
         * <p>Number of items per page. Default value: 10. The value range is [10,200]. Values outside this range are automatically adjusted to the nearest boundary.</p>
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
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.EntityId = 'EntityId' in params ? params.EntityId : null;
        this.EntityType = 'EntityType' in params ? params.EntityType : null;
        this.PageNumber = 'PageNumber' in params ? params.PageNumber : null;
        this.PageSize = 'PageSize' in params ? params.PageSize : null;

    }
}

/**
 * GetQueryRun request structure.
 * @class
 */
class GetQueryRunRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Subquery execution ID (corresponding to the underlying JobExecutionId), required</p>
         * @type {string || null}
         */
        this.ExecutionId = null;

        /**
         * <p>Run record ID (corresponding to the underlying JobId), required</p>
         * @type {string || null}
         */
        this.RunId = null;

        /**
         * <p>Workspace ID, required</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.ExecutionId = 'ExecutionId' in params ? params.ExecutionId : null;
        this.RunId = 'RunId' in params ? params.RunId : null;
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;

    }
}

/**
 * Brief information of task dependencies.
 * @class
 */
class DependOnBrief extends  AbstractModel {
    constructor(){
        super();

        /**
         * Task ID, which can be obtained through ListWorkflowTasks.
         * @type {string || null}
         */
        this.TaskId = null;

        /**
         * Task name.
         * @type {string || null}
         */
        this.TaskName = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.TaskId = 'TaskId' in params ? params.TaskId : null;
        this.TaskName = 'TaskName' in params ? params.TaskName : null;

    }
}

/**
 * Folder locator
 * @class
 */
class FolderLocator extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Node ID.</p>
         * @type {string || null}
         */
        this.FolderId = null;

        /**
         * <p>Node path</p>
         * @type {string || null}
         */
        this.PathName = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.FolderId = 'FolderId' in params ? params.FolderId : null;
        this.PathName = 'PathName' in params ? params.PathName : null;

    }
}

/**
 * ListWorkspaceGroups response structure.
 * @class
 */
class ListWorkspaceGroupsResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Workspace user group list</p>
         * @type {ListWorkspaceGroupsRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new ListWorkspaceGroupsRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * UpdateTableColumn request structure.
 * @class
 */
class UpdateTableColumnRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Data catalog name. Required.</p>
         * @type {string || null}
         */
        this.CatalogName = null;

        /**
         * <p>Database name. Required.</p>
         * @type {string || null}
         */
        this.SchemaName = null;

        /**
         * <p>Table name. Required.</p>
         * @type {string || null}
         */
        this.TableName = null;

        /**
         * <p>Unique id of the workspace where the call is made. Required.</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>List of field descriptions. Required.</p>
         * @type {Array.<ColumnBrief> || null}
         */
        this.Columns = null;

        /**
         * <p>Data source connection ID. Optional. The analysis edition catalog does not support write operations. If a non-empty value is passed in, an error is returned. You can obtain the ID through ListConnections.</p>
         * @type {string || null}
         */
        this.ConnectionId = null;

        /**
         * <p>Data catalog source. Optional (new field added for Setats integration). Valid values: METALAKE (pro edition tclake), CONNECTION (analysis edition Linked Catalog), and SETATS (Setats metadata). Routing priority: Explicit non-empty CatalogSource > non-empty ConnectionId (treated as CONNECTION) > default METALAKE. If CatalogSource is not empty, ConnectionId is ignored.</p>
         * @type {string || null}
         */
        this.CatalogSource = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.CatalogName = 'CatalogName' in params ? params.CatalogName : null;
        this.SchemaName = 'SchemaName' in params ? params.SchemaName : null;
        this.TableName = 'TableName' in params ? params.TableName : null;
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;

        if (params.Columns) {
            this.Columns = new Array();
            for (let z in params.Columns) {
                let obj = new ColumnBrief();
                obj.deserialize(params.Columns[z]);
                this.Columns.push(obj);
            }
        }
        this.ConnectionId = 'ConnectionId' in params ? params.ConnectionId : null;
        this.CatalogSource = 'CatalogSource' in params ? params.CatalogSource : null;

    }
}

/**
 * Response to obtaining the table list
 * @class
 */
class ListTablesRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * Table list
         * @type {Array.<TableInfo> || null}
         */
        this.Items = null;

        /**
         * Pagination token for the next page
         * @type {string || null}
         */
        this.NextPageToken = null;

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
                let obj = new TableInfo();
                obj.deserialize(params.Items[z]);
                this.Items.push(obj);
            }
        }
        this.NextPageToken = 'NextPageToken' in params ? params.NextPageToken : null;

    }
}

/**
 * File storage
 * @class
 */
class FileStorage extends  AbstractModel {
    constructor(){
        super();

        /**
         * Storage type.
         * @type {number || null}
         */
        this.StorageType = null;

        /**
         * Storage path.
         * @type {string || null}
         */
        this.StoragePath = null;

        /**
         * File content.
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
        this.StorageType = 'StorageType' in params ? params.StorageType : null;
        this.StoragePath = 'StoragePath' in params ? params.StoragePath : null;
        this.Content = 'Content' in params ? params.Content : null;

    }
}

/**
 * FeatureLookup
 * @class
 */
class FeatureLookup extends  AbstractModel {
    constructor(){
        super();

        /**
         * Full name of the feature table.
         * @type {string || null}
         */
        this.TableName = null;

        /**
         * Association key.
         * @type {Array.<string> || null}
         */
        this.LookupKey = null;

        /**
         * Timestamp association key.
         * @type {string || null}
         */
        this.TimestampLookupKey = null;

        /**
         * List of feature column names.
         * @type {Array.<string> || null}
         */
        this.FeatureNames = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.TableName = 'TableName' in params ? params.TableName : null;
        this.LookupKey = 'LookupKey' in params ? params.LookupKey : null;
        this.TimestampLookupKey = 'TimestampLookupKey' in params ? params.TimestampLookupKey : null;
        this.FeatureNames = 'FeatureNames' in params ? params.FeatureNames : null;

    }
}

/**
 * Automatic metadata collection configuration after a direct-connect directory is created.
 * @class
 */
class CatalogAutoCollectConfig extends  AbstractModel {
    constructor(){
        super();

        /**
         * Compute resource ID. Required. After the directory is stored, the collection orchestration verifies the resource, and the collection process verifies resource availability and network.
         * @type {string || null}
         */
        this.ResourceGroupId = null;

        /**
         * Collection scheduling configuration. Required. Reuses the existing MetaCollectTriggerConfig. After the directory is stored, the existing collection process verifies it.
         * @type {MetaCollectTriggerConfig || null}
         */
        this.TriggerConfig = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.ResourceGroupId = 'ResourceGroupId' in params ? params.ResourceGroupId : null;

        if (params.TriggerConfig) {
            let obj = new MetaCollectTriggerConfig();
            obj.deserialize(params.TriggerConfig)
            this.TriggerConfig = obj;
        }

    }
}

/**
 * ListScheduledTaskLogs response structure.
 * @class
 */
class ListScheduledTaskLogsResponse extends  AbstractModel {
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
 * GetAssetTags response structure.
 * @class
 */
class GetAssetTagsResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Returned result.</p>
         * @type {GetAssetTagsRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new GetAssetTagsRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * UpdateQuery request structure.
 * @class
 */
class UpdateQueryRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>SQL script ID. Required.</p>
         * @type {string || null}
         */
        this.QueryId = null;

        /**
         * <p>Workspace ID. Required.</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>SQL script configuration</p>
         * @type {QueryConfig || null}
         */
        this.QueryConfig = null;

        /**
         * <p>SQL script storage information</p>
         * @type {QueryStorage || null}
         */
        this.Storage = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.QueryId = 'QueryId' in params ? params.QueryId : null;
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;

        if (params.QueryConfig) {
            let obj = new QueryConfig();
            obj.deserialize(params.QueryConfig)
            this.QueryConfig = obj;
        }

        if (params.Storage) {
            let obj = new QueryStorage();
            obj.deserialize(params.Storage)
            this.Storage = obj;
        }

    }
}

/**
 * Monitoring metric configuration.
 * @class
 */
class MonitorMetricBrief extends  AbstractModel {
    constructor(){
        super();

        /**
         * Monitoring metric ID. It is generated by the server and does not need to be passed in when creating.
         * @type {string || null}
         */
        this.MonitorMetricId = null;

        /**
         * Type of the monitored object for the alarm, such as workflow and task. Currently supported types: 1. WORKFLOW 2. TASK
         * @type {string || null}
         */
        this.AlarmMonitorType = null;

        /**
         * Monitoring Metrics List
         * @type {Array.<MonitorMetricItem> || null}
         */
        this.Metrics = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.MonitorMetricId = 'MonitorMetricId' in params ? params.MonitorMetricId : null;
        this.AlarmMonitorType = 'AlarmMonitorType' in params ? params.AlarmMonitorType : null;

        if (params.Metrics) {
            this.Metrics = new Array();
            for (let z in params.Metrics) {
                let obj = new MonitorMetricItem();
                obj.deserialize(params.Metrics[z]);
                this.Metrics.push(obj);
            }
        }

    }
}

/**
 * Parameter key-value pair.
 * @class
 */
class ParamInfo extends  AbstractModel {
    constructor(){
        super();

        /**
         * Parameter ID. It is generated by the server and does not need to be passed in when creating.
         * @type {string || null}
         */
        this.ParamId = null;

        /**
         * Parameter name.
         * @type {string || null}
         */
        this.ParamKey = null;

        /**
         * Parameter value.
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
        this.ParamId = 'ParamId' in params ? params.ParamId : null;
        this.ParamKey = 'ParamKey' in params ? params.ParamKey : null;
        this.ParamValue = 'ParamValue' in params ? params.ParamValue : null;

    }
}

/**
 * AddWorkspaceUsers response structure.
 * @class
 */
class AddWorkspaceUsersResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Result</p>
         * @type {PlatformStatusRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new PlatformStatusRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Workspace information
 * @class
 */
class WorkspaceInfo extends  AbstractModel {
    constructor(){
        super();

        /**
         * Workspace ID
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * Workspace name
         * @type {string || null}
         */
        this.WorkspaceName = null;

        /**
         * Workspace description
         * @type {string || null}
         */
        this.Description = null;

        /**
         * Workspace region (for example, ap-guangzhou)
         * @type {string || null}
         */
        this.WorkspaceRegion = null;

        /**
         * Workspace status. Valid values: 0=unspecified, 1=creating, 2=failed to create, 3=running, and 4=deleted
         * @type {number || null}
         */
        this.Status = null;

        /**
         * Failure reason (This parameter has a value only when Status=2, indicating a creation failure.)
         * @type {string || null}
         */
        this.ErrorReason = null;

        /**
         * Creator information
         * @type {StandardUserInfo || null}
         */
        this.Creator = null;

        /**
         * Creation time, a timestamp in milliseconds
         * @type {string || null}
         */
        this.CreateTime = null;

        /**
         * Update time, a timestamp in milliseconds
         * @type {string || null}
         */
        this.UpdateTime = null;

        /**
         * Indicates whether the current user has access to the workspace.
         * @type {boolean || null}
         */
        this.HasAccess = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.WorkspaceName = 'WorkspaceName' in params ? params.WorkspaceName : null;
        this.Description = 'Description' in params ? params.Description : null;
        this.WorkspaceRegion = 'WorkspaceRegion' in params ? params.WorkspaceRegion : null;
        this.Status = 'Status' in params ? params.Status : null;
        this.ErrorReason = 'ErrorReason' in params ? params.ErrorReason : null;

        if (params.Creator) {
            let obj = new StandardUserInfo();
            obj.deserialize(params.Creator)
            this.Creator = obj;
        }
        this.CreateTime = 'CreateTime' in params ? params.CreateTime : null;
        this.UpdateTime = 'UpdateTime' in params ? params.UpdateTime : null;
        this.HasAccess = 'HasAccess' in params ? params.HasAccess : null;

    }
}

/**
 * ListWorkflowTaskRuns request structure.
 * @class
 */
class ListWorkflowTaskRunsRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Workspace ID, which can be obtained through ListWorkspaces. Required.</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>Task ID, which can be obtained through the ListWorkflowTasks API. Optional, exact match. Pass at least one of this parameter and WorkflowRunId: if only TaskId is passed, all execution history of the task is queried.</p>
         * @type {string || null}
         */
        this.TaskId = null;

        /**
         * <p>Workflow run ID, which can be obtained through ListWorkflowRuns. Optional, exact match. Pass at least one of this parameter and TaskId: if only WorkflowRunId is passed, all task runs under this workflow run are queried.</p>
         * @type {string || null}
         */
        this.WorkflowRunId = null;

        /**
         * <p>Page number. Value range: starts from 1. Optional. Default value: 1.</p>
         * @type {number || null}
         */
        this.PageNumber = null;

        /**
         * <p>Size per page. Optional. Default: 10. Value range: [10, 200]</p>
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
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.TaskId = 'TaskId' in params ? params.TaskId : null;
        this.WorkflowRunId = 'WorkflowRunId' in params ? params.WorkflowRunId : null;
        this.PageNumber = 'PageNumber' in params ? params.PageNumber : null;
        this.PageSize = 'PageSize' in params ? params.PageSize : null;

    }
}

/**
 * List partition policy.
 * @class
 */
class ListPartitioning extends  AbstractModel {
    constructor(){
        super();

        /**
         * Partition field.
         * @type {Array.<string> || null}
         */
        this.FiledNames = null;

        /**
         * Partition
         * @type {Array.<ListPartition> || null}
         */
        this.Assignments = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.FiledNames = 'FiledNames' in params ? params.FiledNames : null;

        if (params.Assignments) {
            this.Assignments = new Array();
            for (let z in params.Assignments) {
                let obj = new ListPartition();
                obj.deserialize(params.Assignments[z]);
                this.Assignments.push(obj);
            }
        }

    }
}

/**
 * CreateExperiment response structure.
 * @class
 */
class CreateExperimentResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Response result</p>
         * @type {CreateExperimentRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new CreateExperimentRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * ListWorkspaces request structure.
 * @class
 */
class ListWorkspacesRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Exact match by workspace ID.</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>Fuzzy match by workspace name.</p>
         * @type {string || null}
         */
        this.WorkspaceKeyword = null;

        /**
         * <p>Filter by workspace status (multiple selection): 0=Unspecified 1=Creating 2=Failed to create 3=Running normally 4=Deleted</p>
         * @type {Array.<number> || null}
         */
        this.StatusList = null;

        /**
         * <p>Sort by multiple fields, for example, [{Name: 'CreateTime', Direction: 'Desc'}]. If a single field is passed in, sorting is performed by that field. By default, sorting is performed by creation time in descending order.</p>
         * @type {Array.<OrderBy> || null}
         */
        this.OrderBys = null;

        /**
         * <p>Page number, starting from 1. Default value: 1.</p>
         * @type {number || null}
         */
        this.PageNumber = null;

        /**
         * <p>Number of items per page. Default value: 10. Minimum value: 10. Maximum value: 100.</p>
         * @type {number || null}
         */
        this.PageSize = null;

        /**
         * <p>Filter by workspace region (multiple selection), for example, ap-guangzhou.</p>
         * @type {Array.<string> || null}
         */
        this.WorkspaceRegion = null;

        /**
         * <p>Filter by creator UIN (multiple selection).</p>
         * @type {Array.<string> || null}
         */
        this.Creator = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.WorkspaceKeyword = 'WorkspaceKeyword' in params ? params.WorkspaceKeyword : null;
        this.StatusList = 'StatusList' in params ? params.StatusList : null;

        if (params.OrderBys) {
            this.OrderBys = new Array();
            for (let z in params.OrderBys) {
                let obj = new OrderBy();
                obj.deserialize(params.OrderBys[z]);
                this.OrderBys.push(obj);
            }
        }
        this.PageNumber = 'PageNumber' in params ? params.PageNumber : null;
        this.PageSize = 'PageSize' in params ? params.PageSize : null;
        this.WorkspaceRegion = 'WorkspaceRegion' in params ? params.WorkspaceRegion : null;
        this.Creator = 'Creator' in params ? params.Creator : null;

    }
}

/**
 * CreateModelVersion response structure.
 * @class
 */
class CreateModelVersionResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Creation result</p>
         * @type {CreateModelVersionRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new CreateModelVersionRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Running status of the workflow list item.
 * @class
 */
class WorkflowRunBrief extends  AbstractModel {
    constructor(){
        super();

        /**
         * Workflow run ID.
         * @type {string || null}
         */
        this.WorkflowRunId = null;

        /**
         * Run start time, in milliseconds timestamp.
         * @type {string || null}
         */
        this.RunStartTime = null;

        /**
         * <p>Running status. Valid values: CREATE (&quot;Initializing&quot;), QUEUED (&quot;Waiting&quot;), PENDING (&quot;Preparing&quot;), RUNNING (&quot;Running&quot;), SKIPPED (&quot;Skipped&quot;), SUCCESS (&quot;Succeeded&quot;), FAILED (&quot;Failed&quot;), TERMINATING (&quot;Terminating&quot;), TERMINATED (&quot;Terminated&quot;), CANCELLED (&quot;Manually canceled&quot;), and so on.</p>
         * @type {string || null}
         */
        this.RunState = null;

        /**
         * Run error code.
         * @type {string || null}
         */
        this.ErrorCodeString = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.WorkflowRunId = 'WorkflowRunId' in params ? params.WorkflowRunId : null;
        this.RunStartTime = 'RunStartTime' in params ? params.RunStartTime : null;
        this.RunState = 'RunState' in params ? params.RunState : null;
        this.ErrorCodeString = 'ErrorCodeString' in params ? params.ErrorCodeString : null;

    }
}

/**
 * ListQueries request structure.
 * @class
 */
class ListQueriesRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Workspace ID. Required.</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>Page number of the requested data. Default value: 1. The value must be greater than or equal to 1.</p>
         * @type {number || null}
         */
        this.PageNumber = null;

        /**
         * <p>Number of data entries displayed per page. Default value: 10. Minimum value: 10. Maximum value: 200.</p>
         * @type {number || null}
         */
        this.PageSize = null;

        /**
         * <p>Start update timestamp (in milliseconds) to query. Optional.</p>
         * @type {number || null}
         */
        this.StartUpdateTime = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.PageNumber = 'PageNumber' in params ? params.PageNumber : null;
        this.PageSize = 'PageSize' in params ? params.PageSize : null;
        this.StartUpdateTime = 'StartUpdateTime' in params ? params.StartUpdateTime : null;

    }
}

/**
 * catalog feature table details.
 * @class
 */
class FeatureTableDetail extends  AbstractModel {
    constructor(){
        super();

        /**
         * List of primary key fields of the feature table.
         * @type {Array.<string> || null}
         */
        this.PrimaryKeys = null;

        /**
         * Name of the timestamp field of the feature table.
         * @type {string || null}
         */
        this.TimestampField = null;

        /**
         * Name of the source table (offline table) corresponding to the online feature table.
         * @type {string || null}
         */
        this.SourceTableName = null;

        /**
         * ID of the workflow associated with the online feature table.
         * @type {string || null}
         */
        this.WorkflowId = null;

        /**
         * Name of the online feature table generated from the offline feature table.
         * @type {string || null}
         */
        this.OnlineTableName = null;

        /**
         * <p>Type of the online feature table generated from the offline feature table. Valid values: TENCENT_POSTGRESQL | REDIS. Default value: TENCENT_POSTGRESQL.</p>
         * @type {string || null}
         */
        this.OnlineTableType = null;

        /**
         * <p>ConnectionId of the online feature table generated from the offline feature table.</p>
         * @type {string || null}
         */
        this.ConnectionId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.PrimaryKeys = 'PrimaryKeys' in params ? params.PrimaryKeys : null;
        this.TimestampField = 'TimestampField' in params ? params.TimestampField : null;
        this.SourceTableName = 'SourceTableName' in params ? params.SourceTableName : null;
        this.WorkflowId = 'WorkflowId' in params ? params.WorkflowId : null;
        this.OnlineTableName = 'OnlineTableName' in params ? params.OnlineTableName : null;
        this.OnlineTableType = 'OnlineTableType' in params ? params.OnlineTableType : null;
        this.ConnectionId = 'ConnectionId' in params ? params.ConnectionId : null;

    }
}

/**
 * Brief logical view information.
 * @class
 */
class SimpleLogicalViewVO extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Logical view ID.</p>
         * @type {string || null}
         */
        this.Id = null;

        /**
         * <p>Logical view name.</p>
         * @type {string || null}
         */
        this.Name = null;

        /**
         * <p>Logical view description.</p>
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
        this.Id = 'Id' in params ? params.Id : null;
        this.Name = 'Name' in params ? params.Name : null;
        this.Description = 'Description' in params ? params.Description : null;

    }
}

/**
 * DeleteScheduledTask response structure.
 * @class
 */
class DeleteScheduledTaskResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Returned result</p>
         * @type {DeleteScheduledTaskRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new DeleteScheduledTaskRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Resource group information
 * @class
 */
class ResourceGroupInfo extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Resource group ID.</p>
         * @type {string || null}
         */
        this.ResourceGroupId = null;

        /**
         * <p>Resource group name.</p>
         * @type {string || null}
         */
        this.ResourceGroupName = null;

        /**
         * <p>Resource group status.</p><p>Parameter format: 0 // Unspecified 1 // Pending creation 2 // Creating 3 // Running 4 // Stopped 5 // Stopping 6 // Starting 7 // Updating 8 // Deleting 9 // Deleted 10 // Started by user or automatically started (when a task is submitted and auto start/stop is enabled) 11 // Available: Only for data computing type 12 // Unavailable: Only for data computing type 13 // Failed</p>
         * @type {string || null}
         */
        this.ResourceGroupStatus = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.ResourceGroupId = 'ResourceGroupId' in params ? params.ResourceGroupId : null;
        this.ResourceGroupName = 'ResourceGroupName' in params ? params.ResourceGroupName : null;
        this.ResourceGroupStatus = 'ResourceGroupStatus' in params ? params.ResourceGroupStatus : null;

    }
}

/**
 * Console role information (external standard version, decoupled from internal Role)
 * @class
 */
class ConsoleRoleInfo extends  AbstractModel {
    constructor(){
        super();

        /**
         * Basic information about the role
         * @type {RoleBasicInfo || null}
         */
        this.BasicInfo = null;

        /**
         * Role meta-information.
         * @type {RoleMetaData || null}
         */
        this.MetaData = null;

        /**
         * Role permission
         * @type {Array.<RolePermission> || null}
         */
        this.Permissions = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }

        if (params.BasicInfo) {
            let obj = new RoleBasicInfo();
            obj.deserialize(params.BasicInfo)
            this.BasicInfo = obj;
        }

        if (params.MetaData) {
            let obj = new RoleMetaData();
            obj.deserialize(params.MetaData)
            this.MetaData = obj;
        }

        if (params.Permissions) {
            this.Permissions = new Array();
            for (let z in params.Permissions) {
                let obj = new RolePermission();
                obj.deserialize(params.Permissions[z]);
                this.Permissions.push(obj);
            }
        }

    }
}

/**
 * Console user group member info (external standard version, decoupled from internal GroupUserInfo)
 * @class
 */
class ConsoleGroupUserInfo extends  AbstractModel {
    constructor(){
        super();

        /**
         * User UIN
         * @type {string || null}
         */
        this.UserUin = null;

        /**
         * Username.
         * @type {string || null}
         */
        this.UserName = null;

        /**
         * Nickname
         * @type {string || null}
         */
        this.Nickname = null;

        /**
         * Creation time.
         * @type {string || null}
         */
        this.CreateTime = null;

        /**
         * Update time.
         * @type {string || null}
         */
        this.UpdateTime = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.UserUin = 'UserUin' in params ? params.UserUin : null;
        this.UserName = 'UserName' in params ? params.UserName : null;
        this.Nickname = 'Nickname' in params ? params.Nickname : null;
        this.CreateTime = 'CreateTime' in params ? params.CreateTime : null;
        this.UpdateTime = 'UpdateTime' in params ? params.UpdateTime : null;

    }
}

/**
 * ListScheduledTasks response structure.
 * @class
 */
class ListScheduledTasksResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * Paginated result of scheduled task list.
         * @type {ListScheduledTasksRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new ListScheduledTasksRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Name identifier. It is used as a returned entry in the name list APIs for each level (catalog/schema/table/view, and so on).
 * @class
 */
class NameIdentifier extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Name.</p>
         * @type {string || null}
         */
        this.Name = null;

        /**
         * <p>Namespace.</p>
         * @type {Array.<string> || null}
         */
        this.Namespace = null;

        /**
         * <p>Metadata source. Valid values: METALAKE (professional edition tclake), CONNECTION (analysis edition Linked Catalog), and SETATS (Setats metadata). The response body always returns the specific source value, and CATALOG_SOURCE_ALL is not returned.</p>
         * @type {string || null}
         */
        this.CatalogSource = null;

        /**
         * <p>TCLAKE Catalog values: 0 (registering), 1 (pending test), 2 (connected), 3 (connection failed), 4 (deleting), and 5 (deleted). <br>SETATS Catalog values: Creating=30, Available=31, Deleted=32, Scaling=33, Isolated=34, Failed=35, and unknown=0.</p>
         * @type {string || null}
         */
        this.Status = null;

        /**
         * Data source connection ID. It is returned only when the source is CONNECTION.
         * @type {string || null}
         */
        this.ConnectionId = null;

        /**
         * Data source connection name. It is returned only when CatalogSource=CONNECTION.
         * @type {string || null}
         */
        this.ConnectionName = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Name = 'Name' in params ? params.Name : null;
        this.Namespace = 'Namespace' in params ? params.Namespace : null;
        this.CatalogSource = 'CatalogSource' in params ? params.CatalogSource : null;
        this.Status = 'Status' in params ? params.Status : null;
        this.ConnectionId = 'ConnectionId' in params ? params.ConnectionId : null;
        this.ConnectionName = 'ConnectionName' in params ? params.ConnectionName : null;

    }
}

/**
 * ListSchemaNames response structure.
 * @class
 */
class ListSchemaNamesResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Response result.</p>
         * @type {ListSchemaNamesRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new ListSchemaNamesRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * ListWorkflowRuns request structure.
 * @class
 */
class ListWorkflowRunsRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Workspace ID, which can be obtained through ListWorkspaces. Required.</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>Page number, starting from 1. Optional. Default value: 1.</p>
         * @type {number || null}
         */
        this.PageNumber = null;

        /**
         * <p>Number of items per page. Optional. Default value: 10. Value range: [10, 200].</p>
         * @type {number || null}
         */
        this.PageSize = null;

        /**
         * <p>Workflow ID for exact match. Optional. Single value.</p><p>Value reference: <code>Data</code> returned by <a href="https://www.tencentcloud.com/document/api/1835/138002?from_cn_redirect=1">ListWorkflows</a></p>
         * @type {string || null}
         */
        this.WorkflowId = null;

        /**
         * <p>Workflow name keyword for fuzzy match on WorkflowName. Optional. Single value.</p>
         * @type {string || null}
         */
        this.WorkflowNameKeyword = null;

        /**
         * <p>Lower bound of the run creation time for range match (CreateTime &gt;= this value), in milliseconds timestamp.<br>Optional. Single value. Corresponds to the output parameter WorkflowRun.CreateTime.</p>
         * @type {string || null}
         */
        this.CreateStartTime = null;

        /**
         * <p>Upper bound of the run creation time for range match (CreateTime &lt;= this value), in milliseconds timestamp.<br>Optional. Single value. Corresponds to the output parameter WorkflowRun.CreateTime.</p>
         * @type {string || null}
         */
        this.CreateEndTime = null;

        /**
         * <p>Run status for exact match. Optional. Multiple values (OR relationship between values). Run status. CREATE("Initializing"), QUEUED("Waiting"), PENDING("Preparing"), RUNNING("Running"), SKIPPED("Skipped"), SUCCESS("Succeeded"), FAILED("Failed"), TERMINATING("Terminating"), TERMINATED("Terminated"), CANCELLED("Manually canceled"), etc.</p>
         * @type {Array.<string> || null}
         */
        this.RunStates = null;

        /**
         * <p>Error code for exact match. Optional. Multiple values (OR relationship between values).</p>
         * @type {Array.<string> || null}
         */
        this.ErrorCodeStrings = null;

        /**
         * <p>UIN of the run creator for exact match. Optional. Multiple values (OR relationship between values).</p>
         * @type {Array.<string> || null}
         */
        this.RunUserUins = null;

        /**
         * <p>Tag name ID for exact match, which can be obtained through tag-related APIs. Optional. Multiple values (OR relationship between values).</p>
         * @type {Array.<string> || null}
         */
        this.LabelKeyIds = null;

        /**
         * <p>Tag value ID for exact match, which can be obtained through tag-related APIs. Optional. Multiple values (OR relationship between values).</p>
         * @type {Array.<string> || null}
         */
        this.LabelValueIds = null;

        /**
         * <p>Sort conditions. The priority of multiple conditions follows the array order. Optional. Default: CreateTime Desc.<br>Allowlist of sortable fields: CreateTime, EndTime, RunCostTime.</p>
         * @type {Array.<OrderBy> || null}
         */
        this.OrderBys = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.PageNumber = 'PageNumber' in params ? params.PageNumber : null;
        this.PageSize = 'PageSize' in params ? params.PageSize : null;
        this.WorkflowId = 'WorkflowId' in params ? params.WorkflowId : null;
        this.WorkflowNameKeyword = 'WorkflowNameKeyword' in params ? params.WorkflowNameKeyword : null;
        this.CreateStartTime = 'CreateStartTime' in params ? params.CreateStartTime : null;
        this.CreateEndTime = 'CreateEndTime' in params ? params.CreateEndTime : null;
        this.RunStates = 'RunStates' in params ? params.RunStates : null;
        this.ErrorCodeStrings = 'ErrorCodeStrings' in params ? params.ErrorCodeStrings : null;
        this.RunUserUins = 'RunUserUins' in params ? params.RunUserUins : null;
        this.LabelKeyIds = 'LabelKeyIds' in params ? params.LabelKeyIds : null;
        this.LabelValueIds = 'LabelValueIds' in params ? params.LabelValueIds : null;

        if (params.OrderBys) {
            this.OrderBys = new Array();
            for (let z in params.OrderBys) {
                let obj = new OrderBy();
                obj.deserialize(params.OrderBys[z]);
                this.OrderBys.push(obj);
            }
        }

    }
}

/**
 * Field information
 * @class
 */
class ColVO extends  AbstractModel {
    constructor(){
        super();

        /**
         * Field name
         * @type {string || null}
         */
        this.ColName = null;

        /**
         * Field attribute type. Valid values: 0-DIMENSION and 1-MEASURE.
         * @type {number || null}
         */
        this.ColAttributeType = null;

        /**
         * Field type
         * @type {string || null}
         */
        this.ColType = null;

        /**
         * Field description
         * @type {string || null}
         */
        this.ColDesc = null;

        /**
         * Whether it is a partition field
         * @type {boolean || null}
         */
        this.PartitionCol = null;

        /**
         * Dictionary table ID
         * @type {string || null}
         */
        this.DictCodeId = null;

        /**
         * Chinese name of the dictionary table
         * @type {string || null}
         */
        this.DictCodeName = null;

        /**
         * Time precision. Valid values: 1-YEAR, 2-MONTH, 3-DAY, 4-HOUR, 5-MINUTE, 6-SECOND, 7-MILLISECOND, 8-WEEK, 9-QUARTER, and -999-UNKNOW.
         * @type {number || null}
         */
        this.TimePrecision = null;

        /**
         * Associated dimension identifier
         * @type {string || null}
         */
        this.DimensionName = null;

        /**
         * Associated dimension name
         * @type {string || null}
         */
        this.DimensionLabel = null;

        /**
         * Whether selected
         * @type {boolean || null}
         */
        this.Selected = null;

        /**
         * Whether it is an expression field
         * @type {boolean || null}
         */
        this.IsExpression = null;

        /**
         * Expression
         * @type {string || null}
         */
        this.Expression = null;

        /**
         * Expression field ID
         * @type {string || null}
         */
        this.ExpressionId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.ColName = 'ColName' in params ? params.ColName : null;
        this.ColAttributeType = 'ColAttributeType' in params ? params.ColAttributeType : null;
        this.ColType = 'ColType' in params ? params.ColType : null;
        this.ColDesc = 'ColDesc' in params ? params.ColDesc : null;
        this.PartitionCol = 'PartitionCol' in params ? params.PartitionCol : null;
        this.DictCodeId = 'DictCodeId' in params ? params.DictCodeId : null;
        this.DictCodeName = 'DictCodeName' in params ? params.DictCodeName : null;
        this.TimePrecision = 'TimePrecision' in params ? params.TimePrecision : null;
        this.DimensionName = 'DimensionName' in params ? params.DimensionName : null;
        this.DimensionLabel = 'DimensionLabel' in params ? params.DimensionLabel : null;
        this.Selected = 'Selected' in params ? params.Selected : null;
        this.IsExpression = 'IsExpression' in params ? params.IsExpression : null;
        this.Expression = 'Expression' in params ? params.Expression : null;
        this.ExpressionId = 'ExpressionId' in params ? params.ExpressionId : null;

    }
}

/**
 * Basic workflow information (for input parameters)
 * @class
 */
class WorkflowBaseInfo extends  AbstractModel {
    constructor(){
        super();

        /**
         * Workflow name, up to 1024 characters in length.
         * @type {string || null}
         */
        this.WorkflowName = null;

        /**
         * Workflow ID. This parameter is not required when creating a workflow, as it is generated by the server.
         * @type {string || null}
         */
        this.WorkflowId = null;

        /**
         * UIN of the user who runs the workflow.
         * @type {string || null}
         */
        this.RunUserUin = null;

        /**
         * Description.
         * @type {string || null}
         */
        this.Description = null;

        /**
         * Username of the workflow owner.
         * @type {string || null}
         */
        this.OwnerUserName = null;

        /**
         * <p>UIN of the creator. This is a system-generated field returned only in responses. It is not required in requests (if provided, it will be ignored by the server without an error).</p>
         * @type {string || null}
         */
        this.CreateUserUin = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.WorkflowName = 'WorkflowName' in params ? params.WorkflowName : null;
        this.WorkflowId = 'WorkflowId' in params ? params.WorkflowId : null;
        this.RunUserUin = 'RunUserUin' in params ? params.RunUserUin : null;
        this.Description = 'Description' in params ? params.Description : null;
        this.OwnerUserName = 'OwnerUserName' in params ? params.OwnerUserName : null;
        this.CreateUserUin = 'CreateUserUin' in params ? params.CreateUserUin : null;

    }
}

/**
 * GetTags response structure.
 * @class
 */
class GetTagsResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Response result.</p>
         * @type {GetTagsRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new GetTagsRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Response to deleting data catalog description
 * @class
 */
class DeleteCatalogRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * Operation result
         * @type {boolean || null}
         */
        this.Result = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Result = 'Result' in params ? params.Result : null;

    }
}

/**
 * GetFile response structure.
 * @class
 */
class GetFileResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Result</p>
         * @type {FileInfo || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new FileInfo();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * ListSemanticModels response structure.
 * @class
 */
class ListSemanticModelsResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Response result</p>
         * @type {ListSemanticModelsRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new ListSemanticModelsRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * ListEntityPermissionScopes response structure.
 * @class
 */
class ListEntityPermissionScopesResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Response result</p>
         * @type {ListEntityPermissionScopesRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new ListEntityPermissionScopesRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Offset window.
 * @class
 */
class OffsetWindowVO extends  AbstractModel {
    constructor(){
        super();

        /**
         * Offset window value.
         * @type {string || null}
         */
        this.OffsetWindowValue = null;

        /**
         * Time unit: 1-NANOSECOND 2-MICROSECOND 3-MILLISECOND 4-SECOND 5-MINUTE 6-HOUR 7-DAY 8-WEEK 9-MONTH 10-QUARTER 11-YEAR -999-UNKNOW.
         * @type {number || null}
         */
        this.OffsetWindowUnit = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.OffsetWindowValue = 'OffsetWindowValue' in params ? params.OffsetWindowValue : null;
        this.OffsetWindowUnit = 'OffsetWindowUnit' in params ? params.OffsetWindowUnit : null;

    }
}

/**
 * Modifies the wrapper associated with the masking policy (three-state semantics: not passed = keep / non-empty PolicyId = associate or replace / empty PolicyId = unbind).
 * @class
 */
class UpdatePolicyAttaching extends  AbstractModel {
    constructor(){
        super();

        /**
         * Target policy ID. Non-empty = associate or replace; empty string = unbind. Source: Items[].PolicyId returned by ListDataMaskPolicies. A masking tag can be associated with only one masking policy at a time.
         * @type {string || null}
         */
        this.PolicyId = null;

        /**
         * Workspace ID of the associated caller. Required in associate/replace scenarios, and "all" is not allowed. Optional in unbind scenarios.
         * @type {string || null}
         */
        this.WorkspaceId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.PolicyId = 'PolicyId' in params ? params.PolicyId : null;
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;

    }
}

/**
 * to the workflow running details query.
 * @class
 */
class GetWorkflowRunRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * Workflow running information
         * @type {WorkflowRun || null}
         */
        this.WorkflowRun = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }

        if (params.WorkflowRun) {
            let obj = new WorkflowRun();
            obj.deserialize(params.WorkflowRun)
            this.WorkflowRun = obj;
        }

    }
}

/**
 * Storage location details.
 * @class
 */
class LocationInfo extends  AbstractModel {
    constructor(){
        super();

        /**
         * Storage location name.
         * @type {string || null}
         */
        this.LocationName = null;

        /**
         * Storage location URI.
         * @type {string || null}
         */
        this.LocationUri = null;

        /**
         * Storage location description.
         * @type {string || null}
         */
        this.Comment = null;

        /**
         * Storage location attributes.
         * @type {Array.<KVPair> || null}
         */
        this.Properties = null;

        /**
         * Audit information.
         * @type {Audit || null}
         */
        this.Audit = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.LocationName = 'LocationName' in params ? params.LocationName : null;
        this.LocationUri = 'LocationUri' in params ? params.LocationUri : null;
        this.Comment = 'Comment' in params ? params.Comment : null;

        if (params.Properties) {
            this.Properties = new Array();
            for (let z in params.Properties) {
                let obj = new KVPair();
                obj.deserialize(params.Properties[z]);
                this.Properties.push(obj);
            }
        }

        if (params.Audit) {
            let obj = new Audit();
            obj.deserialize(params.Audit)
            this.Audit = obj;
        }

    }
}

/**
 * ListConsoleGroupUsers response structure.
 * @class
 */
class ListConsoleGroupUsersResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Returned results</p>
         * @type {ListConsoleGroupUsersRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new ListConsoleGroupUsersRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Operation unit for updating a location. The operation type is specified by UpdateType.
 * @class
 */
class LocationUpdate extends  AbstractModel {
    constructor(){
        super();

        /**
         * Update type. Valid values: modify_location_name, modify_location_comment, and modify_location_properties.
         * @type {string || null}
         */
        this.UpdateType = null;

        /**
         * New note. This parameter is optional and is used when UpdateType is modify_location_comment.
         * @type {string || null}
         */
        this.NewComment = null;

        /**
         * List of property key-value pairs to add or modify. This parameter is optional and is used when UpdateType is modify_location_properties.
         * @type {Array.<KVPair> || null}
         */
        this.SetProperties = null;

        /**
         * List of property keys to remove. This parameter is optional and is used when UpdateType is modify_location_properties.
         * @type {Array.<string> || null}
         */
        this.RemoveProperties = null;

        /**
         * New name. This parameter is optional and is used when UpdateType is modify_location_name.
         * @type {string || null}
         */
        this.NewName = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.UpdateType = 'UpdateType' in params ? params.UpdateType : null;
        this.NewComment = 'NewComment' in params ? params.NewComment : null;

        if (params.SetProperties) {
            this.SetProperties = new Array();
            for (let z in params.SetProperties) {
                let obj = new KVPair();
                obj.deserialize(params.SetProperties[z]);
                this.SetProperties.push(obj);
            }
        }
        this.RemoveProperties = 'RemoveProperties' in params ? params.RemoveProperties : null;
        this.NewName = 'NewName' in params ? params.NewName : null;

    }
}

/**
 * AddWorkspaceGroups response structure.
 * @class
 */
class AddWorkspaceGroupsResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Addition result</p>
         * @type {PlatformStatusRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new PlatformStatusRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Batch asset tagging response (output parameters only)
 * @class
 */
class BatchAttachAssetTagRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * Number of assets successfully tagged
         * @type {number || null}
         */
        this.SuccessCount = null;

        /**
         * Number of assets that failed to be tagged
         * @type {number || null}
         */
        this.FailureCount = null;

        /**
         * Detailed tagging result of each asset, corresponding to the order of the input parameter Items.
         * @type {Array.<AttachAssetTagResult> || null}
         */
        this.Results = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.SuccessCount = 'SuccessCount' in params ? params.SuccessCount : null;
        this.FailureCount = 'FailureCount' in params ? params.FailureCount : null;

        if (params.Results) {
            this.Results = new Array();
            for (let z in params.Results) {
                let obj = new AttachAssetTagResult();
                obj.deserialize(params.Results[z]);
                this.Results.push(obj);
            }
        }

    }
}

/**
 * of querying workspace details
 * @class
 */
class GetWorkspaceRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * Workspace details
         * @type {WorkspaceInfo || null}
         */
        this.WorkspaceInfo = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }

        if (params.WorkspaceInfo) {
            let obj = new WorkspaceInfo();
            obj.deserialize(params.WorkspaceInfo)
            this.WorkspaceInfo = obj;
        }

    }
}

/**
 * Scheduled task details
 * @class
 */
class ScheduledTaskDetail extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Unique identifier of the scheduled task.</p>
         * @type {string || null}
         */
        this.ScheduledTaskId = null;

        /**
         * <p>Task name.</p>
         * @type {string || null}
         */
        this.Name = null;

        /**
         * <p>Task prompt.</p>
         * @type {string || null}
         */
        this.Prompt = null;

        /**
         * <p>Six-field cron expression.</p>
         * @type {string || null}
         */
        this.Schedule = null;

        /**
         * <p>Task status: 1=ACTIVE, 2=PAUSED.</p>
         * @type {number || null}
         */
        this.Status = null;

        /**
         * <p>Session type: 1=data analysis, 2=data engineering.</p>
         * @type {number || null}
         */
        this.SessionType = null;

        /**
         * <p>Analytic space ID.</p>
         * @type {string || null}
         */
        this.AnalysisSpaceId = null;

        /**
         * <p>Workspace ID.</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>Creator UIN.</p>
         * @type {string || null}
         */
        this.CreateUserUin = null;

        /**
         * <p>Creation time, a millisecond Unix timestamp string.</p>
         * @type {string || null}
         */
        this.CreateTime = null;

        /**
         * <p>Last modification time, a millisecond Unix timestamp string.</p>
         * @type {string || null}
         */
        this.ModifyTime = null;

        /**
         * <p>Effective start time, a millisecond timestamp string of local midnight in the Shanghai time zone; 0 indicates not passing this parameter.</p>
         * @type {string || null}
         */
        this.StartTime = null;

        /**
         * <p>Effective end time, a millisecond timestamp string of local midnight in the Shanghai time zone; 0 indicates not passing this parameter.</p>
         * @type {string || null}
         */
        this.EndTime = null;

        /**
         * <p>List of skill IDs.</p>
         * @type {string || null}
         */
        this.SkillIds = null;

        /**
         * <p>Model ID.</p>
         * @type {string || null}
         */
        this.ModelId = null;

        /**
         * <p>Scheduling type: 1=daily, 2=interval, 3=once.</p>
         * @type {number || null}
         */
        this.ScheduleType = null;

        /**
         * <p>Last modified by UIN.</p>
         * @type {string || null}
         */
        this.UpdateUserUin = null;

        /**
         * <p>List of mcpIds (comma-separated).</p>
         * @type {string || null}
         */
        this.MCPIds = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.ScheduledTaskId = 'ScheduledTaskId' in params ? params.ScheduledTaskId : null;
        this.Name = 'Name' in params ? params.Name : null;
        this.Prompt = 'Prompt' in params ? params.Prompt : null;
        this.Schedule = 'Schedule' in params ? params.Schedule : null;
        this.Status = 'Status' in params ? params.Status : null;
        this.SessionType = 'SessionType' in params ? params.SessionType : null;
        this.AnalysisSpaceId = 'AnalysisSpaceId' in params ? params.AnalysisSpaceId : null;
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.CreateUserUin = 'CreateUserUin' in params ? params.CreateUserUin : null;
        this.CreateTime = 'CreateTime' in params ? params.CreateTime : null;
        this.ModifyTime = 'ModifyTime' in params ? params.ModifyTime : null;
        this.StartTime = 'StartTime' in params ? params.StartTime : null;
        this.EndTime = 'EndTime' in params ? params.EndTime : null;
        this.SkillIds = 'SkillIds' in params ? params.SkillIds : null;
        this.ModelId = 'ModelId' in params ? params.ModelId : null;
        this.ScheduleType = 'ScheduleType' in params ? params.ScheduleType : null;
        this.UpdateUserUin = 'UpdateUserUin' in params ? params.UpdateUserUin : null;
        this.MCPIds = 'MCPIds' in params ? params.MCPIds : null;

    }
}

/**
 * CreateConsoleGroup request structure.
 * @class
 */
class CreateConsoleGroupRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>User group name.</p>
         * @type {string || null}
         */
        this.GroupName = null;

        /**
         * <p>User group alias.</p>
         * @type {string || null}
         */
        this.GroupNickname = null;

        /**
         * <p>User group description.</p>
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
        this.GroupName = 'GroupName' in params ? params.GroupName : null;
        this.GroupNickname = 'GroupNickname' in params ? params.GroupNickname : null;
        this.Description = 'Description' in params ? params.Description : null;

    }
}

/**
 * Response to SQL script deletion.
 * @class
 */
class DeleteQueryRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * SQL script ID
         * @type {string || null}
         */
        this.QueryId = null;

        /**
         * Operation status: true (success) or false (failure)
         * @type {boolean || null}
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
        this.QueryId = 'QueryId' in params ? params.QueryId : null;
        this.Status = 'Status' in params ? params.Status : null;

    }
}

/**
 * Console user information (normalized, decoupled from internal UserDetailInfo)
 * @class
 */
class ConsoleUserInfo extends  AbstractModel {
    constructor(){
        super();

        /**
         * User UIN.
         * @type {string || null}
         */
        this.UserUin = null;

        /**
         * Username.
         * @type {string || null}
         */
        this.UserName = null;

        /**
         * Nickname
         * @type {string || null}
         */
        this.Nickname = null;

        /**
         * List of characters.
         * @type {Array.<RoleBasicInfo> || null}
         */
        this.Roles = null;

        /**
         * User source. group: user group, user: user
         * @type {string || null}
         */
        this.UserSource = null;

        /**
         * Creation time.
         * @type {string || null}
         */
        this.CreateTime = null;

        /**
         * Update time.
         * @type {string || null}
         */
        this.UpdateTime = null;

        /**
         * Whether it is the root account.
         * @type {boolean || null}
         */
        this.IsOwner = null;

        /**
         * 0: general user; 1: Entra ID user.
         * @type {number || null}
         */
        this.UserTag = null;

        /**
         * Whether it is a sub-account with admin permission
         * @type {boolean || null}
         */
        this.IsAdmin = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.UserUin = 'UserUin' in params ? params.UserUin : null;
        this.UserName = 'UserName' in params ? params.UserName : null;
        this.Nickname = 'Nickname' in params ? params.Nickname : null;

        if (params.Roles) {
            this.Roles = new Array();
            for (let z in params.Roles) {
                let obj = new RoleBasicInfo();
                obj.deserialize(params.Roles[z]);
                this.Roles.push(obj);
            }
        }
        this.UserSource = 'UserSource' in params ? params.UserSource : null;
        this.CreateTime = 'CreateTime' in params ? params.CreateTime : null;
        this.UpdateTime = 'UpdateTime' in params ? params.UpdateTime : null;
        this.IsOwner = 'IsOwner' in params ? params.IsOwner : null;
        this.UserTag = 'UserTag' in params ? params.UserTag : null;
        this.IsAdmin = 'IsAdmin' in params ? params.IsAdmin : null;

    }
}

/**
 * UpdateTable request structure.
 * @class
 */
class UpdateTableRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Data catalog name. Required.</p>
         * @type {string || null}
         */
        this.CatalogName = null;

        /**
         * <p>Database name. Required.</p>
         * @type {string || null}
         */
        this.SchemaName = null;

        /**
         * <p>Table name. Required.</p>
         * @type {string || null}
         */
        this.TableName = null;

        /**
         * <p>Unique id of the workspace where the call is made. Required.</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>New name. Optional. If it is empty, the name will not be modified.</p>
         * @type {string || null}
         */
        this.NewName = null;

        /**
         * <p>New description. Optional. If it is empty, the comment will not be modified.</p>
         * @type {string || null}
         */
        this.NewComment = null;

        /**
         * <p>Data source connection ID. Optional. The analytics edition catalog does not support write operations. If a non-empty value is passed, an error is returned. It can be obtained through ListConnections.</p>
         * @type {string || null}
         */
        this.ConnectionId = null;

        /**
         * <p>Catalog source. Optional (a new field added for Setats integration). Valid values: METALAKE (professional edition tclake) / CONNECTION (analytics edition Linked Catalog) / SETATS (Setats metadata). Routing priority: Explicit non-empty CatalogSource &gt; non-empty ConnectionId (treated as CONNECTION) &gt; default METALAKE. If CatalogSource is non-empty, ConnectionId will be ignored.</p>
         * @type {string || null}
         */
        this.CatalogSource = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.CatalogName = 'CatalogName' in params ? params.CatalogName : null;
        this.SchemaName = 'SchemaName' in params ? params.SchemaName : null;
        this.TableName = 'TableName' in params ? params.TableName : null;
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.NewName = 'NewName' in params ? params.NewName : null;
        this.NewComment = 'NewComment' in params ? params.NewComment : null;
        this.ConnectionId = 'ConnectionId' in params ? params.ConnectionId : null;
        this.CatalogSource = 'CatalogSource' in params ? params.CatalogSource : null;

    }
}

/**
 * Data source
 * @class
 */
class SourceVO extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>ID</p>
         * @type {string || null}
         */
        this.Id = null;

        /**
         * <p>Directory name.</p>
         * @type {string || null}
         */
        this.CatalogName = null;

        /**
         * <p>Database name.</p>
         * @type {string || null}
         */
        this.DatabaseName = null;

        /**
         * <p>Table name.</p>
         * @type {string || null}
         */
        this.TableName = null;

        /**
         * <p>Data source ID.</p>
         * @type {string || null}
         */
        this.DatasourceId = null;

        /**
         * <p>Table type. Direct connection (AccessType=1): Data source ConnectionType (MYSQL / DORIS / ...); Non-direct connection (AccessType=2): TCC / SETATS.</p>
         * @type {string || null}
         */
        this.TableType = null;

        /**
         * <p>Access type. Valid values: 1=DIRECT (direct connection to the data source); 2=PLATFORM (non-direct connection or platform access).</p>
         * @type {number || null}
         */
        this.AccessType = null;

        /**
         * <p>Data source name.</p>
         * @type {string || null}
         */
        this.DatasourceName = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Id = 'Id' in params ? params.Id : null;
        this.CatalogName = 'CatalogName' in params ? params.CatalogName : null;
        this.DatabaseName = 'DatabaseName' in params ? params.DatabaseName : null;
        this.TableName = 'TableName' in params ? params.TableName : null;
        this.DatasourceId = 'DatasourceId' in params ? params.DatasourceId : null;
        this.TableType = 'TableType' in params ? params.TableType : null;
        this.AccessType = 'AccessType' in params ? params.AccessType : null;
        this.DatasourceName = 'DatasourceName' in params ? params.DatasourceName : null;

    }
}

/**
 * Workflow task running information
 * @class
 */
class WorkflowTaskRun extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Task name.</p>
         * @type {string || null}
         */
        this.TaskName = null;

        /**
         * <p>Task running ID</p>
         * @type {string || null}
         */
        this.WorkflowTaskRunId = null;

        /**
         * <p>Running state, for example, CREATE("initialize"), QUEUED("Waiting"), PENDING("preparing"), RUNNING("running"), SKIPPED("skip running"), SUCCESS("success"), FAILED("failure"), TERMINATING("terminating"), TERMINATED("termination"), CANCELLED("manual termination")</p>
         * @type {string || null}
         */
        this.RunState = null;

        /**
         * <p>Workspace ID</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>Workflow ID</p>
         * @type {string || null}
         */
        this.WorkflowId = null;

        /**
         * <p>Workflow running ID</p>
         * @type {string || null}
         */
        this.WorkflowRunId = null;

        /**
         * <p>Task ID.</p>
         * @type {string || null}
         */
        this.TaskId = null;

        /**
         * <p>Task Type Name. For details, see the description of the TaskTypeName field in the TaskType data structure.</p>
         * @type {string || null}
         */
        this.TaskTypeName = null;

        /**
         * <p>Task version ID.</p>
         * @type {string || null}
         */
        this.TaskVersionId = null;

        /**
         * <p>Trigger type</p><p>Enumeration values:</p><ul><li>Manual: manual triggering</li><li>Scheduler: scheduling trigger</li></ul>
         * @type {string || null}
         */
        this.TriggerType = null;

        /**
         * <p>Associated resource group ID</p>
         * @type {string || null}
         */
        this.ResourceGroupId = null;

        /**
         * <p>Error code</p>
         * @type {string || null}
         */
        this.ErrorCodeString = null;

        /**
         * <p>Running user UIN</p>
         * @type {string || null}
         */
        this.RunUserUin = null;

        /**
         * <p>Username for operation</p>
         * @type {string || null}
         */
        this.RunUserName = null;

        /**
         * <p>Creator UIN</p>
         * @type {string || null}
         */
        this.CreateUserUin = null;

        /**
         * <p>Execution platform execution ID</p>
         * @type {string || null}
         */
        this.JobId = null;

        /**
         * <p>Creation time. Unit: millisecond timestamp</p>
         * @type {string || null}
         */
        this.CreateTime = null;

        /**
         * <p>Last update time. Unit: timestamp in milliseconds</p>
         * @type {string || null}
         */
        this.UpdateTime = null;

        /**
         * <p>Dependency task completion time, unit: timestamp in milliseconds</p>
         * @type {string || null}
         */
        this.DependenceFinishedTime = null;

        /**
         * <p>Start time in milliseconds.</p>
         * @type {string || null}
         */
        this.RunStartTime = null;

        /**
         * <p>Running end time, unit: timestamp in milliseconds</p>
         * @type {string || null}
         */
        this.RunEndTime = null;

        /**
         * <p>Running time, unit: seconds</p>
         * @type {string || null}
         */
        this.RunCostTime = null;

        /**
         * <p>Waiting duration (waiting duration from dependency readiness to start), unit: second</p>
         * @type {string || null}
         */
        this.WaitTime = null;

        /**
         * <p>Execution platform time, unit: timestamp in milliseconds</p>
         * @type {string || null}
         */
        this.IssueTime = null;

        /**
         * <p>Time zone</p>
         * @type {string || null}
         */
        this.TimeZone = null;

        /**
         * <p>Task ID list that it depends on. Reserved field, temporarily returns []</p><p>Reserved field, temporarily returns []</p>
         * @type {Array.<string> || null}
         */
        this.DependOnList = null;

        /**
         * <p>Running parameter</p>
         * @type {string || null}
         */
        this.RunParams = null;

        /**
         * <p>Task extension information, including script path</p>
         * @type {string || null}
         */
        this.TaskTypeExtensions = null;

        /**
         * <p>Task X coordinate</p>
         * @type {number || null}
         */
        this.LeftCoordinate = null;

        /**
         * <p>Task Y-axis coordinate</p>
         * @type {number || null}
         */
        this.TopCoordinate = null;

        /**
         * <p>Number of retries. 0 indicates the first run.</p>
         * @type {number || null}
         */
        this.RetryTimes = null;

        /**
         * <p>Workflow name</p>
         * @type {string || null}
         */
        this.WorkflowName = null;

        /**
         * <p>Number of reruns.</p>
         * @type {number || null}
         */
        this.RerunTimes = null;

        /**
         * <p>Whether it is the most recent run</p>
         * @type {boolean || null}
         */
        this.IsLatestRun = null;

        /**
         * <p>Resource group information list.</p>
         * @type {Array.<ResourceGroupInfo> || null}
         */
        this.ResourceGroupInfoList = null;

        /**
         * <p>Execution result</p>
         * @type {string || null}
         */
        this.RunResult = null;

        /**
         * <p>Task dependency run conditions</p><p>ALL_SUCCESS: All successful: All upstream dependency tasks have been executed and succeeded<br>ONE_SUCCESS: At least one successful: At least one upstream dependency task succeeded<br>NONE_FAILED: No failure currently: No dependency task failed, and at least one dependency task is running<br>ALL_DONE: All completed: All upstream dependency tasks have been executed and completed (regardless of success or failure)<br>ONE_FAILED: At least one failed: At least one upstream dependency task failed<br>ALL_FAILED: All failed: All upstream dependency tasks failed<br>ALL_DONE_AT_LEAST_ONE_SUCCESS: All upstream completed and at least one successful: When all upstream dependency tasks reach a final state, a dependency check is performed. If at least one succeeded, the dependency check passes; otherwise, the run is skipped<br>ALL_SKIPPED: All upstream completed, no skipped runs: When all upstream dependency tasks reach a final state, a dependency check is performed. If all upstream states are success, failure, or upstream failed state, the dependency check passes; otherwise, the run is skipped<br>ONE_DONE: At least one completed: Once any upstream task is completed, a dependency check is performed, and the dependency check passes; otherwise, it keeps waiting for upstream<br>ALL_DONE_NONE_FAILED_AT_LEAST_ONE_SUCCESS: All upstream completed, none failed, at least one successful: When all upstream dependency tasks reach a final state, a dependency check is performed. If no upstream task failed and at least one succeeded, the dependency check passes; otherwise, the run is skipped<br>NONE_SKIPPED: All upstream completed, no skipped runs: When all upstream dependency tasks reach a final state, a dependency check is performed. If all upstream states are success, failure, or upstream failed state, the dependency check passes; otherwise, the run is skipped<br>ALL_DONE_AT_LEAST_ONE_FAILED: All upstream completed and at least one failed: When all upstream dependency tasks reach a final state, a dependency check is performed. If at least one failed, the dependency check passes; otherwise, the run is skipped<br>ADVANCED: Configured when the run condition is in advanced mode</p>
         * @type {string || null}
         */
        this.DependOnRunCondition = null;

        /**
         * <p>Advanced dependency configuration</p>
         * @type {AdvancedDependencyConfig || null}
         */
        this.AdvancedDependencyConfig = null;

        /**
         * <p>Built-in workflow task information</p>
         * @type {InnerWorkflowTaskBrief || null}
         */
        this.InnerTask = null;

        /**
         * <p>Scheduled dispatch time</p><p>Parameter format: timestamp in milliseconds, UTC</p>
         * @type {string || null}
         */
        this.ScheduledTime = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.TaskName = 'TaskName' in params ? params.TaskName : null;
        this.WorkflowTaskRunId = 'WorkflowTaskRunId' in params ? params.WorkflowTaskRunId : null;
        this.RunState = 'RunState' in params ? params.RunState : null;
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.WorkflowId = 'WorkflowId' in params ? params.WorkflowId : null;
        this.WorkflowRunId = 'WorkflowRunId' in params ? params.WorkflowRunId : null;
        this.TaskId = 'TaskId' in params ? params.TaskId : null;
        this.TaskTypeName = 'TaskTypeName' in params ? params.TaskTypeName : null;
        this.TaskVersionId = 'TaskVersionId' in params ? params.TaskVersionId : null;
        this.TriggerType = 'TriggerType' in params ? params.TriggerType : null;
        this.ResourceGroupId = 'ResourceGroupId' in params ? params.ResourceGroupId : null;
        this.ErrorCodeString = 'ErrorCodeString' in params ? params.ErrorCodeString : null;
        this.RunUserUin = 'RunUserUin' in params ? params.RunUserUin : null;
        this.RunUserName = 'RunUserName' in params ? params.RunUserName : null;
        this.CreateUserUin = 'CreateUserUin' in params ? params.CreateUserUin : null;
        this.JobId = 'JobId' in params ? params.JobId : null;
        this.CreateTime = 'CreateTime' in params ? params.CreateTime : null;
        this.UpdateTime = 'UpdateTime' in params ? params.UpdateTime : null;
        this.DependenceFinishedTime = 'DependenceFinishedTime' in params ? params.DependenceFinishedTime : null;
        this.RunStartTime = 'RunStartTime' in params ? params.RunStartTime : null;
        this.RunEndTime = 'RunEndTime' in params ? params.RunEndTime : null;
        this.RunCostTime = 'RunCostTime' in params ? params.RunCostTime : null;
        this.WaitTime = 'WaitTime' in params ? params.WaitTime : null;
        this.IssueTime = 'IssueTime' in params ? params.IssueTime : null;
        this.TimeZone = 'TimeZone' in params ? params.TimeZone : null;
        this.DependOnList = 'DependOnList' in params ? params.DependOnList : null;
        this.RunParams = 'RunParams' in params ? params.RunParams : null;
        this.TaskTypeExtensions = 'TaskTypeExtensions' in params ? params.TaskTypeExtensions : null;
        this.LeftCoordinate = 'LeftCoordinate' in params ? params.LeftCoordinate : null;
        this.TopCoordinate = 'TopCoordinate' in params ? params.TopCoordinate : null;
        this.RetryTimes = 'RetryTimes' in params ? params.RetryTimes : null;
        this.WorkflowName = 'WorkflowName' in params ? params.WorkflowName : null;
        this.RerunTimes = 'RerunTimes' in params ? params.RerunTimes : null;
        this.IsLatestRun = 'IsLatestRun' in params ? params.IsLatestRun : null;

        if (params.ResourceGroupInfoList) {
            this.ResourceGroupInfoList = new Array();
            for (let z in params.ResourceGroupInfoList) {
                let obj = new ResourceGroupInfo();
                obj.deserialize(params.ResourceGroupInfoList[z]);
                this.ResourceGroupInfoList.push(obj);
            }
        }
        this.RunResult = 'RunResult' in params ? params.RunResult : null;
        this.DependOnRunCondition = 'DependOnRunCondition' in params ? params.DependOnRunCondition : null;

        if (params.AdvancedDependencyConfig) {
            let obj = new AdvancedDependencyConfig();
            obj.deserialize(params.AdvancedDependencyConfig)
            this.AdvancedDependencyConfig = obj;
        }

        if (params.InnerTask) {
            let obj = new InnerWorkflowTaskBrief();
            obj.deserialize(params.InnerTask)
            this.InnerTask = obj;
        }
        this.ScheduledTime = 'ScheduledTime' in params ? params.ScheduledTime : null;

    }
}

/**
 * ListFeatureTableResp response parameters structure.
 * @class
 */
class ListFeatureTableResp extends  AbstractModel {
    constructor(){
        super();

        /**
         * Total number.
         * @type {string || null}
         */
        this.TotalCount = null;

        /**
         * List of returned results.
         * @type {Array.<FeatureTable> || null}
         */
        this.Items = null;

        /**
         * token for the next page. If it is empty, there is no more data.
         * @type {string || null}
         */
        this.NextPageToken = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.TotalCount = 'TotalCount' in params ? params.TotalCount : null;

        if (params.Items) {
            this.Items = new Array();
            for (let z in params.Items) {
                let obj = new FeatureTable();
                obj.deserialize(params.Items[z]);
                this.Items.push(obj);
            }
        }
        this.NextPageToken = 'NextPageToken' in params ? params.NextPageToken : null;

    }
}

/**
 * to workspace deletion
 * @class
 */
class DeleteWorkspaceRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * Whether the operation is successful
         * @type {boolean || null}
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
        this.Status = 'Status' in params ? params.Status : null;

    }
}

/**
 * Workflow list item.
 * @class
 */
class WorkflowBrief extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Workflow name.</p>
         * @type {string || null}
         */
        this.WorkflowName = null;

        /**
         * <p>Workflow ID.</p>
         * @type {string || null}
         */
        this.WorkflowId = null;

        /**
         * <p>Description.</p>
         * @type {string || null}
         */
        this.Description = null;

        /**
         * <p>Creator UIN.</p>
         * @type {string || null}
         */
        this.CreateUserUin = null;

        /**
         * <p>Username of the workflow owner.</p>
         * @type {string || null}
         */
        this.OwnerUserName = null;

        /**
         * <p>Workflow owner UIN.</p>
         * @type {string || null}
         */
        this.OwnerUserUin = null;

        /**
         * <p>Display name of the workflow owner.</p>
         * @type {string || null}
         */
        this.OwnerDisplayName = null;

        /**
         * <p>Creation time, in milliseconds timestamp.</p>
         * @type {string || null}
         */
        this.CreateTime = null;

        /**
         * <p>Update time, in milliseconds timestamp.</p>
         * @type {string || null}
         */
        this.UpdateTime = null;

        /**
         * <p>Tag list.</p>
         * @type {Array.<LabelBrief> || null}
         */
        this.LabelList = null;

        /**
         * <p>Workflow scheduling configuration.</p>
         * @type {Array.<WorkflowTriggerConfiguration> || null}
         */
        this.Trigger = null;

        /**
         * <p>Workflow runner UIN.</p>
         * @type {string || null}
         */
        this.RunUserUin = null;

        /**
         * <p>Username of the workflow runner.</p>
         * @type {string || null}
         */
        this.RunUserName = null;

        /**
         * <p>List of workflow task nodes.</p>
         * @type {Array.<WorkflowTaskNodeBrief> || null}
         */
        this.TaskList = null;

        /**
         * <p>List of workflow runs.</p>
         * @type {Array.<WorkflowRunBrief> || null}
         */
        this.WorkflowRunList = null;

        /**
         * <p>List of resource group information.</p>
         * @type {Array.<ResourceGroupInfo> || null}
         */
        this.ResourceGroupInfoList = null;

        /**
         * <p>Authorization permission type.<br>PERMISSION_TYPE_UNSPECIFIED: Unspecified permission.<br>MANAGE: Management permission, including all operation permissions.<br>RUN: Run permission, allowing execution of the entity.<br>VIEW: View permission, allowing viewing of the entity content.</p>
         * @type {string || null}
         */
        this.Permission = null;

        /**
         * <p>Unique identifier of the bundle bound to the workflow. Empty if no bundle is bound.</p>
         * @type {string || null}
         */
        this.BundleId = null;

        /**
         * <p>Bundle information.</p>
         * @type {string || null}
         */
        this.BundleInfo = null;

        /**
         * <p>Git configuration ID.</p>
         * @type {string || null}
         */
        this.GitConfigId = null;

        /**
         * <p>Git branch information.</p>
         * @type {string || null}
         */
        this.GitBranch = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.WorkflowName = 'WorkflowName' in params ? params.WorkflowName : null;
        this.WorkflowId = 'WorkflowId' in params ? params.WorkflowId : null;
        this.Description = 'Description' in params ? params.Description : null;
        this.CreateUserUin = 'CreateUserUin' in params ? params.CreateUserUin : null;
        this.OwnerUserName = 'OwnerUserName' in params ? params.OwnerUserName : null;
        this.OwnerUserUin = 'OwnerUserUin' in params ? params.OwnerUserUin : null;
        this.OwnerDisplayName = 'OwnerDisplayName' in params ? params.OwnerDisplayName : null;
        this.CreateTime = 'CreateTime' in params ? params.CreateTime : null;
        this.UpdateTime = 'UpdateTime' in params ? params.UpdateTime : null;

        if (params.LabelList) {
            this.LabelList = new Array();
            for (let z in params.LabelList) {
                let obj = new LabelBrief();
                obj.deserialize(params.LabelList[z]);
                this.LabelList.push(obj);
            }
        }

        if (params.Trigger) {
            this.Trigger = new Array();
            for (let z in params.Trigger) {
                let obj = new WorkflowTriggerConfiguration();
                obj.deserialize(params.Trigger[z]);
                this.Trigger.push(obj);
            }
        }
        this.RunUserUin = 'RunUserUin' in params ? params.RunUserUin : null;
        this.RunUserName = 'RunUserName' in params ? params.RunUserName : null;

        if (params.TaskList) {
            this.TaskList = new Array();
            for (let z in params.TaskList) {
                let obj = new WorkflowTaskNodeBrief();
                obj.deserialize(params.TaskList[z]);
                this.TaskList.push(obj);
            }
        }

        if (params.WorkflowRunList) {
            this.WorkflowRunList = new Array();
            for (let z in params.WorkflowRunList) {
                let obj = new WorkflowRunBrief();
                obj.deserialize(params.WorkflowRunList[z]);
                this.WorkflowRunList.push(obj);
            }
        }

        if (params.ResourceGroupInfoList) {
            this.ResourceGroupInfoList = new Array();
            for (let z in params.ResourceGroupInfoList) {
                let obj = new ResourceGroupInfo();
                obj.deserialize(params.ResourceGroupInfoList[z]);
                this.ResourceGroupInfoList.push(obj);
            }
        }
        this.Permission = 'Permission' in params ? params.Permission : null;
        this.BundleId = 'BundleId' in params ? params.BundleId : null;
        this.BundleInfo = 'BundleInfo' in params ? params.BundleInfo : null;
        this.GitConfigId = 'GitConfigId' in params ? params.GitConfigId : null;
        this.GitBranch = 'GitBranch' in params ? params.GitBranch : null;

    }
}

/**
 * Index structure
 * @class
 */
class Index extends  AbstractModel {
    constructor(){
        super();

        /**
         * Field key type.
         * @type {string || null}
         */
        this.Type = null;

        /**
         * Name.
         * @type {string || null}
         */
        this.Name = null;

        /**
         * Field name.
         * @type {Array.<string> || null}
         */
        this.FieldNames = null;

        /**
         * Field key type.
         * @type {string || null}
         */
        this.IndexType = null;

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
        this.FieldNames = 'FieldNames' in params ? params.FieldNames : null;
        this.IndexType = 'IndexType' in params ? params.IndexType : null;

    }
}

/**
 * Response to the query of analysis space list. Pagination metadata comes first.
 * @class
 */
class ListAnalysisSpacesRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * Current page
         * @type {number || null}
         */
        this.PageNumber = null;

        /**
         * Current page size
         * @type {number || null}
         */
        this.PageSize = null;

        /**
         * Total number of entries that meet the condition.
         * @type {number || null}
         */
        this.TotalCount = null;

        /**
         * Total pages
         * @type {number || null}
         */
        this.TotalPageNumber = null;

        /**
         * Analysis space list
         * @type {Array.<AnalysisSpaceListItem> || null}
         */
        this.Items = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.PageNumber = 'PageNumber' in params ? params.PageNumber : null;
        this.PageSize = 'PageSize' in params ? params.PageSize : null;
        this.TotalCount = 'TotalCount' in params ? params.TotalCount : null;
        this.TotalPageNumber = 'TotalPageNumber' in params ? params.TotalPageNumber : null;

        if (params.Items) {
            this.Items = new Array();
            for (let z in params.Items) {
                let obj = new AnalysisSpaceListItem();
                obj.deserialize(params.Items[z]);
                this.Items.push(obj);
            }
        }

    }
}

/**
 * Response to storage location modification.
 * @class
 */
class UpdateLocationRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * Details of the modified storage location.
         * @type {LocationInfo || null}
         */
        this.Location = null;

        /**
         * COS file event subscription details (empty if not subscribed).
         * @type {CosEventSubscription || null}
         */
        this.FileEventSubscription = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }

        if (params.Location) {
            let obj = new LocationInfo();
            obj.deserialize(params.Location)
            this.Location = obj;
        }

        if (params.FileEventSubscription) {
            let obj = new CosEventSubscription();
            obj.deserialize(params.FileEventSubscription)
            this.FileEventSubscription = obj;
        }

    }
}

/**
 * File Metadata
 * @class
 */
class FileMeta extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>File id</p>
         * @type {string || null}
         */
        this.FileId = null;

        /**
         * <p>File/folder name</p>
         * @type {string || null}
         */
        this.FileName = null;

        /**
         * <p>File type</p>
         * @type {string || null}
         */
        this.FileType = null;

        /**
         * <p>Creation time. Millisecond unix second-level timestamp</p><p>Parameter format: timestamp</p>
         * @type {string || null}
         */
        this.CreateTime = null;

        /**
         * <p>Update time</p><p>Parameter format: timestamp string</p>
         * @type {string || null}
         */
        this.UpdateTime = null;

        /**
         * <p>acl permission type</p>
         * @type {Array.<string> || null}
         */
        this.AllowActions = null;

        /**
         * <p>Whether to collect</p>
         * @type {boolean || null}
         */
        this.IsFavorite = null;

        /**
         * <p>File path</p>
         * @type {string || null}
         */
        this.PathName = null;

        /**
         * <p>Whether it is generated by the system</p>
         * @type {boolean || null}
         */
        this.IsSystemGenerated = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.FileId = 'FileId' in params ? params.FileId : null;
        this.FileName = 'FileName' in params ? params.FileName : null;
        this.FileType = 'FileType' in params ? params.FileType : null;
        this.CreateTime = 'CreateTime' in params ? params.CreateTime : null;
        this.UpdateTime = 'UpdateTime' in params ? params.UpdateTime : null;
        this.AllowActions = 'AllowActions' in params ? params.AllowActions : null;
        this.IsFavorite = 'IsFavorite' in params ? params.IsFavorite : null;
        this.PathName = 'PathName' in params ? params.PathName : null;
        this.IsSystemGenerated = 'IsSystemGenerated' in params ? params.IsSystemGenerated : null;

    }
}

/**
 * SQL script configuration
 * @class
 */
class QueryConfig extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Advanced SQL script configuration, base64</p>
         * @type {string || null}
         */
        this.AdvanceConfig = null;

        /**
         * <p>Default catalog of the SQL script</p>
         * @type {string || null}
         */
        this.DefaultCatalog = null;

        /**
         * <p>Default schema of the SQL script</p>
         * @type {string || null}
         */
        this.DefaultSchema = null;

        /**
         * <p>Additional parameters of the SQL script, json string</p>
         * @type {string || null}
         */
        this.ExtraParams = null;

        /**
         * <p>SQL script parameter information, json string</p>
         * @type {string || null}
         */
        this.Params = null;

        /**
         * <p>ID of the resource group bound to the SQL script</p>
         * @type {string || null}
         */
        this.ResourceId = null;

        /**
         * <p>SQL script syntax tag</p>
         * @type {string || null}
         */
        this.SqlSyntax = null;

        /**
         * <p>Platform cluster id</p>
         * @type {string || null}
         */
        this.ClusterId = null;

        /**
         * <p>Source type of the default Catalog, used to distinguish which Catalog system the default Catalog belongs to. Optional. Maximum length: 32. Valid values: METALAKE - TC Catalog (metadata lake Catalog); SETATS - Setats Catalog. If the value is empty/invalid, the backend falls back to METALAKE.</p>
         * @type {string || null}
         */
        this.DefaultCatalogSource = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.AdvanceConfig = 'AdvanceConfig' in params ? params.AdvanceConfig : null;
        this.DefaultCatalog = 'DefaultCatalog' in params ? params.DefaultCatalog : null;
        this.DefaultSchema = 'DefaultSchema' in params ? params.DefaultSchema : null;
        this.ExtraParams = 'ExtraParams' in params ? params.ExtraParams : null;
        this.Params = 'Params' in params ? params.Params : null;
        this.ResourceId = 'ResourceId' in params ? params.ResourceId : null;
        this.SqlSyntax = 'SqlSyntax' in params ? params.SqlSyntax : null;
        this.ClusterId = 'ClusterId' in params ? params.ClusterId : null;
        this.DefaultCatalogSource = 'DefaultCatalogSource' in params ? params.DefaultCatalogSource : null;

    }
}

/**
 * Response to modifying model version information
 * @class
 */
class UpdateModelVersionRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * Updated model version information
         * @type {ModelVersionInfo || null}
         */
        this.ModelVersion = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }

        if (params.ModelVersion) {
            let obj = new ModelVersionInfo();
            obj.deserialize(params.ModelVersion)
            this.ModelVersion = obj;
        }

    }
}

/**
 * Response to the view deletion.
 * @class
 */
class DeleteViewRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * Operation result.
         * @type {boolean || null}
         */
        this.Result = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Result = 'Result' in params ? params.Result : null;

    }
}

/**
 * DeleteTags response structure.
 * @class
 */
class DeleteTagsResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * Result.
         * @type {DeleteTagsRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new DeleteTagsRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * DeleteScheduledTask request structure.
 * @class
 */
class DeleteScheduledTaskRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Workspace ID.</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>Unique scheduled task ID, which is obtained from the Task.ScheduledTaskId returned by the creation API.</p>
         * @type {string || null}
         */
        this.ScheduledTaskId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.ScheduledTaskId = 'ScheduledTaskId' in params ? params.ScheduledTaskId : null;

    }
}

/**
 * UpdateConsoleGroup request structure.
 * @class
 */
class UpdateConsoleGroupRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>User group ID, which can be obtained through the ListConsoleGroups API.</p>
         * @type {string || null}
         */
        this.GroupId = null;

        /**
         * <p>Modification type: USER_GROUP_OPER_TYPE_ADD_USER(1)=Add members, USER_GROUP_OPER_TYPE_DELETE_USER(2)=Delete members, USER_GROUP_OPER_TYPE_BASIC_INFO(3)=Basic information (alias and description).</p>
         * @type {number || null}
         */
        this.OperType = null;

        /**
         * <p>User group name.</p>
         * @type {string || null}
         */
        this.GroupName = null;

        /**
         * <p>User group alias.</p>
         * @type {string || null}
         */
        this.GroupNickname = null;

        /**
         * <p>User group description.</p>
         * @type {string || null}
         */
        this.Description = null;

        /**
         * <p>List of member UINs (used when OperType is Add members or Delete members). A maximum of 100 UINs can be specified at a time.</p>
         * @type {Array.<string> || null}
         */
        this.UserUins = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GroupId = 'GroupId' in params ? params.GroupId : null;
        this.OperType = 'OperType' in params ? params.OperType : null;
        this.GroupName = 'GroupName' in params ? params.GroupName : null;
        this.GroupNickname = 'GroupNickname' in params ? params.GroupNickname : null;
        this.Description = 'Description' in params ? params.Description : null;
        this.UserUins = 'UserUins' in params ? params.UserUins : null;

    }
}

/**
 * Semantic model.
 * @class
 */
class SemanticModelVO extends  AbstractModel {
    constructor(){
        super();

        /**
         * ID
         * @type {string || null}
         */
        this.Id = null;

        /**
         * Identifier
         * @type {string || null}
         */
        this.Name = null;

        /**
         * Description.
         * @type {string || null}
         */
        this.Description = null;

        /**
         * Name.
         * @type {string || null}
         */
        this.Label = null;

        /**
         * Metadata status. 3-Draft, 1-Published, 2-Offline.
         * @type {number || null}
         */
        this.MetadataStatus = null;

        /**
         * Person in Charge ID
         * @type {string || null}
         */
        this.OwnerId = null;

        /**
         * Owner.
         * @type {string || null}
         */
        this.OwnerName = null;

        /**
         * List of associated metric IDs.
         * @type {Array.<string> || null}
         */
        this.RelatedMetricIdList = null;

        /**
         * List of associated metrics.
         * @type {Array.<SimpleMetricVO> || null}
         */
        this.RelatedMetricList = null;

        /**
         * Primary node.
         * @type {SourceVO || null}
         */
        this.MainNode = null;

        /**
         * Node tree.
         * @type {NodeTreeVO || null}
         */
        this.NodeTree = null;

        /**
         * Publisher ID.
         * @type {string || null}
         */
        this.PublishUserId = null;

        /**
         * Publisher.
         * @type {string || null}
         */
        this.PublishUserName = null;

        /**
         * Publish time (a millisecond timestamp).
         * @type {string || null}
         */
        this.PublishTime = null;

        /**
         * Application ID.
         * @type {string || null}
         */
        this.TenantId = null;

        /**
         * Root account ID.
         * @type {string || null}
         */
        this.OwnerUserId = null;

        /**
         * Sub-account ID.
         * @type {string || null}
         */
        this.UserId = null;

        /**
         * Unique ID
         * @type {string || null}
         */
        this.UniqueId = null;

        /**
         * Read/write permission. Valid values: 0 (read-only) and 1 (read/write).
         * @type {number || null}
         */
        this.PermissionStatus = null;

        /**
         * Table list.
         * @type {Array.<SourceVO> || null}
         */
        this.TableList = null;

        /**
         * YAML ID
         * @type {string || null}
         */
        this.YamlId = null;

        /**
         * Creation source type. Valid values: 0 (form creation) and 1 (YAML creation).
         * @type {number || null}
         */
        this.CreateSourceType = null;

        /**
         * Creator ID.
         * @type {string || null}
         */
        this.CreateUserId = null;

        /**
         * Creator.
         * @type {string || null}
         */
        this.CreateUserName = null;

        /**
         * Creation time (a millisecond timestamp).
         * @type {string || null}
         */
        this.CreateTime = null;

        /**
         * Updater ID
         * @type {string || null}
         */
        this.UpdateUserId = null;

        /**
         * Updater
         * @type {string || null}
         */
        this.UpdateUserName = null;

        /**
         * Update time (a millisecond timestamp).
         * @type {string || null}
         */
        this.UpdateTime = null;

        /**
         * Workspace ID.
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * Workspace name.
         * @type {string || null}
         */
        this.WorkspaceName = null;

        /**
         * Directory ID.
         * @type {string || null}
         */
        this.CatalogId = null;

        /**
         * Directory name.
         * @type {string || null}
         */
        this.CatalogName = null;

        /**
         * Permission list.
         * @type {Array.<number> || null}
         */
        this.PermissionPoints = null;

        /**
         * Associated dimension list.
         * @type {Array.<SimpleDimensionVO> || null}
         */
        this.RelatedDimensionList = null;

        /**
         * Tag list.
         * @type {Array.<TagRefVO> || null}
         */
        this.Tags = null;

        /**
         * Logical view list.
         * @type {Array.<SimpleLogicalViewVO> || null}
         */
        this.LogicalViewList = null;

        /**
         * <p>Directory source: TCC / SETATS. It is an empty string in direct connection scenarios.</p>
         * @type {string || null}
         */
        this.CatalogSource = null;

        /**
         * Main table data source type: the data source type of the main table when the main table is directly connected (such as MYSQL / DORIS); the data source type of the main logical view when the main table is a logical view; an empty string for platform access (METALAKE / SETATS) or when there is no main table.
         * @type {string || null}
         */
        this.DatasourceType = null;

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
        this.Description = 'Description' in params ? params.Description : null;
        this.Label = 'Label' in params ? params.Label : null;
        this.MetadataStatus = 'MetadataStatus' in params ? params.MetadataStatus : null;
        this.OwnerId = 'OwnerId' in params ? params.OwnerId : null;
        this.OwnerName = 'OwnerName' in params ? params.OwnerName : null;
        this.RelatedMetricIdList = 'RelatedMetricIdList' in params ? params.RelatedMetricIdList : null;

        if (params.RelatedMetricList) {
            this.RelatedMetricList = new Array();
            for (let z in params.RelatedMetricList) {
                let obj = new SimpleMetricVO();
                obj.deserialize(params.RelatedMetricList[z]);
                this.RelatedMetricList.push(obj);
            }
        }

        if (params.MainNode) {
            let obj = new SourceVO();
            obj.deserialize(params.MainNode)
            this.MainNode = obj;
        }

        if (params.NodeTree) {
            let obj = new NodeTreeVO();
            obj.deserialize(params.NodeTree)
            this.NodeTree = obj;
        }
        this.PublishUserId = 'PublishUserId' in params ? params.PublishUserId : null;
        this.PublishUserName = 'PublishUserName' in params ? params.PublishUserName : null;
        this.PublishTime = 'PublishTime' in params ? params.PublishTime : null;
        this.TenantId = 'TenantId' in params ? params.TenantId : null;
        this.OwnerUserId = 'OwnerUserId' in params ? params.OwnerUserId : null;
        this.UserId = 'UserId' in params ? params.UserId : null;
        this.UniqueId = 'UniqueId' in params ? params.UniqueId : null;
        this.PermissionStatus = 'PermissionStatus' in params ? params.PermissionStatus : null;

        if (params.TableList) {
            this.TableList = new Array();
            for (let z in params.TableList) {
                let obj = new SourceVO();
                obj.deserialize(params.TableList[z]);
                this.TableList.push(obj);
            }
        }
        this.YamlId = 'YamlId' in params ? params.YamlId : null;
        this.CreateSourceType = 'CreateSourceType' in params ? params.CreateSourceType : null;
        this.CreateUserId = 'CreateUserId' in params ? params.CreateUserId : null;
        this.CreateUserName = 'CreateUserName' in params ? params.CreateUserName : null;
        this.CreateTime = 'CreateTime' in params ? params.CreateTime : null;
        this.UpdateUserId = 'UpdateUserId' in params ? params.UpdateUserId : null;
        this.UpdateUserName = 'UpdateUserName' in params ? params.UpdateUserName : null;
        this.UpdateTime = 'UpdateTime' in params ? params.UpdateTime : null;
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.WorkspaceName = 'WorkspaceName' in params ? params.WorkspaceName : null;
        this.CatalogId = 'CatalogId' in params ? params.CatalogId : null;
        this.CatalogName = 'CatalogName' in params ? params.CatalogName : null;
        this.PermissionPoints = 'PermissionPoints' in params ? params.PermissionPoints : null;

        if (params.RelatedDimensionList) {
            this.RelatedDimensionList = new Array();
            for (let z in params.RelatedDimensionList) {
                let obj = new SimpleDimensionVO();
                obj.deserialize(params.RelatedDimensionList[z]);
                this.RelatedDimensionList.push(obj);
            }
        }

        if (params.Tags) {
            this.Tags = new Array();
            for (let z in params.Tags) {
                let obj = new TagRefVO();
                obj.deserialize(params.Tags[z]);
                this.Tags.push(obj);
            }
        }

        if (params.LogicalViewList) {
            this.LogicalViewList = new Array();
            for (let z in params.LogicalViewList) {
                let obj = new SimpleLogicalViewVO();
                obj.deserialize(params.LogicalViewList[z]);
                this.LogicalViewList.push(obj);
            }
        }
        this.CatalogSource = 'CatalogSource' in params ? params.CatalogSource : null;
        this.DatasourceType = 'DatasourceType' in params ? params.DatasourceType : null;

    }
}

/**
 * GetSemanticModel response structure.
 * @class
 */
class GetSemanticModelResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Response result.</p>
         * @type {GetSemanticModelRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new GetSemanticModelRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Analysis space list item (simplified view; call GetAnalysisSpace for details)
 * @class
 */
class AnalysisSpaceListItem extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Unique identifier of the analysis space. Returned after successful creation by CreateAnalysisSpace. It can also be obtained from the list items of ListAnalysisSpaces or the return value of GetAnalysisSpace.</p>
         * @type {string || null}
         */
        this.AnalysisSpaceId = null;

        /**
         * <p>Analysis space name</p>
         * @type {string || null}
         */
        this.Name = null;

        /**
         * <p>Analysis space description</p>
         * @type {string || null}
         */
        this.Description = null;

        /**
         * <p>Creator UIN</p>
         * @type {string || null}
         */
        this.CreateUserUin = null;

        /**
         * <p>Creation time, Unix timestamp in milliseconds</p>
         * @type {string || null}
         */
        this.CreateTime = null;

        /**
         * <p>Analysis space type. Valid values: 1=normal space (default), 2=temporary analysis space (for temporary scenarios such as one-time DataBuddy sessions)</p>
         * @type {number || null}
         */
        this.SpaceType = null;

        /**
         * <p>id of the compute resource bound to the analysis space</p>
         * @type {string || null}
         */
        this.ComputeResourceId = null;

        /**
         * <p>Type label of the compute resource bound to the analysis space</p>
         * @type {string || null}
         */
        this.ClusterType = null;

        /**
         * <p>Owner name</p>
         * @type {string || null}
         */
        this.OwnerName = null;

        /**
         * <p>User avatar</p>
         * @type {string || null}
         */
        this.Avatar = null;

        /**
         * <p>uin of the latest updater</p>
         * @type {string || null}
         */
        this.UpdateUserUin = null;

        /**
         * <p>Latest update time</p>
         * @type {string || null}
         */
        this.ModifyTime = null;

        /**
         * Health summary (2026-11), used for the health status label on the list page.
         * @type {AnalysisAgentHealth || null}
         */
        this.Health = null;

        /**
         * <p>Data asset preparation status: READY / PREPARING / FAILED. When the status is PREPARING, the frontend should disable entry points such as conversation.</p>
         * @type {string || null}
         */
        this.PrepareStatus = null;

        /**
         * <p>Reason for the last preparation failure. This field has a value only when the status is FAILED.</p>
         * @type {string || null}
         */
        this.PrepareError = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.AnalysisSpaceId = 'AnalysisSpaceId' in params ? params.AnalysisSpaceId : null;
        this.Name = 'Name' in params ? params.Name : null;
        this.Description = 'Description' in params ? params.Description : null;
        this.CreateUserUin = 'CreateUserUin' in params ? params.CreateUserUin : null;
        this.CreateTime = 'CreateTime' in params ? params.CreateTime : null;
        this.SpaceType = 'SpaceType' in params ? params.SpaceType : null;
        this.ComputeResourceId = 'ComputeResourceId' in params ? params.ComputeResourceId : null;
        this.ClusterType = 'ClusterType' in params ? params.ClusterType : null;
        this.OwnerName = 'OwnerName' in params ? params.OwnerName : null;
        this.Avatar = 'Avatar' in params ? params.Avatar : null;
        this.UpdateUserUin = 'UpdateUserUin' in params ? params.UpdateUserUin : null;
        this.ModifyTime = 'ModifyTime' in params ? params.ModifyTime : null;

        if (params.Health) {
            let obj = new AnalysisAgentHealth();
            obj.deserialize(params.Health)
            this.Health = obj;
        }
        this.PrepareStatus = 'PrepareStatus' in params ? params.PrepareStatus : null;
        this.PrepareError = 'PrepareError' in params ? params.PrepareError : null;

    }
}

/**
 * Node connection
 * @class
 */
class EdgeVO extends  AbstractModel {
    constructor(){
        super();

        /**
         * Connection ID
         * @type {string || null}
         */
        this.EdgeId = null;

        /**
         * Source node ID
         * @type {string || null}
         */
        this.SourceNodeId = null;

        /**
         * Source handle
         * @type {string || null}
         */
        this.SourceHandle = null;

        /**
         * Target node ID
         * @type {string || null}
         */
        this.TargetNodeId = null;

        /**
         * Target handle
         * @type {string || null}
         */
        this.TargetHandle = null;

        /**
         * Relationship list
         * @type {Array.<EdgeRelationVO> || null}
         */
        this.EdgeRelationList = null;

        /**
         * Connection type
         * @type {string || null}
         */
        this.EdgeType = null;

        /**
         * join alias (the value materialized to edge from joins[].name in the YAML model; the ontology relationship join_ref.name is referenced by this. Empty string if not created by YAML or unnamed)
         * @type {string || null}
         */
        this.JoinName = null;

        /**
         * join description (the value materialized to edge from joins[].description in the YAML model; can be an empty string)
         * @type {string || null}
         */
        this.JoinDescription = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.EdgeId = 'EdgeId' in params ? params.EdgeId : null;
        this.SourceNodeId = 'SourceNodeId' in params ? params.SourceNodeId : null;
        this.SourceHandle = 'SourceHandle' in params ? params.SourceHandle : null;
        this.TargetNodeId = 'TargetNodeId' in params ? params.TargetNodeId : null;
        this.TargetHandle = 'TargetHandle' in params ? params.TargetHandle : null;

        if (params.EdgeRelationList) {
            this.EdgeRelationList = new Array();
            for (let z in params.EdgeRelationList) {
                let obj = new EdgeRelationVO();
                obj.deserialize(params.EdgeRelationList[z]);
                this.EdgeRelationList.push(obj);
            }
        }
        this.EdgeType = 'EdgeType' in params ? params.EdgeType : null;
        this.JoinName = 'JoinName' in params ? params.JoinName : null;
        this.JoinDescription = 'JoinDescription' in params ? params.JoinDescription : null;

    }
}

/**
 * GetWorkflow response structure.
 * @class
 */
class GetWorkflowResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Workflow details response content</p>
         * @type {GetWorkflowRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new GetWorkflowRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * UpdateTags request structure.
 * @class
 */
class UpdateTagsRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Workspace ID (required)</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>List of tags to modify (required)</p>
         * @type {Array.<UpdateTagInfo> || null}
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
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;

        if (params.Tags) {
            this.Tags = new Array();
            for (let z in params.Tags) {
                let obj = new UpdateTagInfo();
                obj.deserialize(params.Tags[z]);
                this.Tags.push(obj);
            }
        }

    }
}

/**
 * User/user group tag dimensions (independent structure in the user management domain, decoupled from common TagInfo, for use only by user/user group tag APIs)
 * @class
 */
class UserTagInfo extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Tag dimension ID. Required in ID-mode write APIs (UpdateWorkspaceUsersTags / UpdateWorkspaceGroupsTags). It can be obtained from the Items[].TagId output parameter of the ListTags API, or obtained after creating a tag through CreateTags. It does not need to be passed in for name-mode APIs (AttachWorkspaceUserTags / DetachWorkspaceUserTags). It is returned in the output parameters of query APIs. If the ID does not exist or has been deleted, the API reports the error TagNotExist.</p>
         * @type {string || null}
         */
        this.TagId = null;

        /**
         * <p>Tag name. Required in name-mode APIs (AttachWorkspaceUserTags / DetachWorkspaceUserTags). It does not need to be passed in for ID-mode write APIs (UpdateWorkspaceUsersTags / UpdateWorkspaceGroupsTags), and the server ignores it. It is returned in the output parameters of query APIs.</p>
         * @type {string || null}
         */
        this.TagName = null;

        /**
         * <p>Set of tag values bound to this tag dimension. For the element structure, see TagValueInfo. In ID-mode write APIs, the TagValueId element is required. In name-mode APIs, the TagValue element is required. It is returned in the output parameters of query APIs.</p>
         * @type {Array.<TagValueInfo> || null}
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
        this.TagId = 'TagId' in params ? params.TagId : null;
        this.TagName = 'TagName' in params ? params.TagName : null;

        if (params.Values) {
            this.Values = new Array();
            for (let z in params.Values) {
                let obj = new TagValueInfo();
                obj.deserialize(params.Values[z]);
                this.Values.push(obj);
            }
        }

    }
}

/**
 * Dimension type parameter
 * @class
 */
class DimensionTypeParamVO extends  AbstractModel {
    constructor(){
        super();

        /**
         * Time unit: 1-NANOSECOND 2-MICROSECOND 3-MILLISECOND 4-SECOND 5-MINUTE 6-HOUR 7-DAY 8-WEEK 9-MONTH 10-QUARTER 11-YEAR -999-UNKNOW
         * @type {number || null}
         */
        this.WindowUnit = null;

        /**
         * Time format
         * @type {string || null}
         */
        this.TimeFormat = null;

        /**
         * Time precision: 1-YEAR 2-MONTH 3-DAY 4-HOUR 5-MINUTE 6-SECOND 7-MILLISECOND 8-WEEK 9-QUARTER -999-UNKNOW
         * @type {number || null}
         */
        this.TimePrecision = null;

        /**
         * Dictionary ID
         * @type {string || null}
         */
        this.DictCodeId = null;

        /**
         * Whether it is the start time
         * @type {boolean || null}
         */
        this.IsStart = null;

        /**
         * Whether it is the end time
         * @type {boolean || null}
         */
        this.IsEnd = null;

        /**
         * List of dictionary entries
         * @type {Array.<DictItemVO> || null}
         */
        this.DictItems = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.WindowUnit = 'WindowUnit' in params ? params.WindowUnit : null;
        this.TimeFormat = 'TimeFormat' in params ? params.TimeFormat : null;
        this.TimePrecision = 'TimePrecision' in params ? params.TimePrecision : null;
        this.DictCodeId = 'DictCodeId' in params ? params.DictCodeId : null;
        this.IsStart = 'IsStart' in params ? params.IsStart : null;
        this.IsEnd = 'IsEnd' in params ? params.IsEnd : null;

        if (params.DictItems) {
            this.DictItems = new Array();
            for (let z in params.DictItems) {
                let obj = new DictItemVO();
                obj.deserialize(params.DictItems[z]);
                this.DictItems.push(obj);
            }
        }

    }
}

/**
 * DeleteVolume request structure.
 * @class
 */
class DeleteVolumeRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Data catalog name</p>
         * @type {string || null}
         */
        this.CatalogName = null;

        /**
         * <p>schema name</p>
         * @type {string || null}
         */
        this.SchemaName = null;

        /**
         * <p>Volume name</p>
         * @type {string || null}
         */
        this.VolumeName = null;

        /**
         * <p>Unique id of the workspace where the call is made</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.CatalogName = 'CatalogName' in params ? params.CatalogName : null;
        this.SchemaName = 'SchemaName' in params ? params.SchemaName : null;
        this.VolumeName = 'VolumeName' in params ? params.VolumeName : null;
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;

    }
}

/**
 * for querying the list of user groups in a workspace
 * @class
 */
class ListWorkspaceGroupsRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * User group list
         * @type {Array.<WorkspaceGroupInfo> || null}
         */
        this.Items = null;

        /**
         * Current page
         * @type {number || null}
         */
        this.PageNumber = null;

        /**
         * Page Size
         * @type {number || null}
         */
        this.PageSize = null;

        /**
         * Total number of records
         * @type {number || null}
         */
        this.TotalCount = null;

        /**
         * Total pages
         * @type {number || null}
         */
        this.TotalPageNumber = null;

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
                let obj = new WorkspaceGroupInfo();
                obj.deserialize(params.Items[z]);
                this.Items.push(obj);
            }
        }
        this.PageNumber = 'PageNumber' in params ? params.PageNumber : null;
        this.PageSize = 'PageSize' in params ? params.PageSize : null;
        this.TotalCount = 'TotalCount' in params ? params.TotalCount : null;
        this.TotalPageNumber = 'TotalPageNumber' in params ? params.TotalPageNumber : null;

    }
}

/**
 * Advanced dependency configuration
 * @class
 */
class AdvancedDependencyConfig extends  AbstractModel {
    constructor(){
        super();

        /**
         * Logical operator OR/AND
         * @type {string || null}
         */
        this.Operator = null;

        /**
         * List of task execution condition rules
         * @type {Array.<TaskRunConditionRule> || null}
         */
        this.Conditions = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Operator = 'Operator' in params ? params.Operator : null;

        if (params.Conditions) {
            this.Conditions = new Array();
            for (let z in params.Conditions) {
                let obj = new TaskRunConditionRule();
                obj.deserialize(params.Conditions[z]);
                this.Conditions.push(obj);
            }
        }

    }
}

/**
 * File details
 * @class
 */
class FileInfo extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Main account AppId</p>
         * @type {string || null}
         */
        this.AppId = null;

        /**
         * <p>Workspace ID</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>File ID</p>
         * @type {string || null}
         */
        this.FileId = null;

        /**
         * <p>File name, including the extension</p>
         * @type {string || null}
         */
        this.FileName = null;

        /**
         * <p>File type. Valid values: FILE (regular file/script), NOTEBOOK_FILE (Notebook), and SQL_FILE (SQL file). Corresponds to EntityType in common/domain/entity.proto</p>
         * @type {string || null}
         */
        this.FileType = null;

        /**
         * <p>Full path of the file in the workspace, starting with /, for example, /etl/daily/demo.ipynb</p>
         * @type {string || null}
         */
        this.Path = null;

        /**
         * <p>File running configuration</p>
         * @type {FileConfig || null}
         */
        this.FileConfig = null;

        /**
         * <p>Bound BundleId</p>
         * @type {string || null}
         */
        this.BundleId = null;

        /**
         * <p>Bound BundleInfo, a JSON string</p>
         * @type {string || null}
         */
        this.BundleInfo = null;

        /**
         * <p>File status. active=normal, deleted=deleted</p>
         * @type {string || null}
         */
        this.Status = null;

        /**
         * <p>Username of the file owner</p>
         * @type {string || null}
         */
        this.OwnerUserName = null;

        /**
         * <p>Creator sub-account Uin</p>
         * @type {string || null}
         */
        this.CreateUserUin = null;

        /**
         * <p>Uin of the sub-account that last updated the file</p>
         * @type {string || null}
         */
        this.UpdateUserUin = null;

        /**
         * <p>Creation time, a millisecond timestamp</p>
         * @type {string || null}
         */
        this.CreateTime = null;

        /**
         * <p>Last update time, a millisecond timestamp</p>
         * @type {string || null}
         */
        this.UpdateTime = null;

        /**
         * <p>File storage information. Returned only when IncludeContent=true is set in the request.</p>
         * @type {FileStorage || null}
         */
        this.Storage = null;

        /**
         * <p>List of permission points that the current caller has on the file</p>
         * @type {string || null}
         */
        this.Permissions = null;

        /**
         * <p>Whether it is published</p>
         * @type {boolean || null}
         */
        this.ReleaseStatus = null;

        /**
         * <p>Resource mode. 1=distributed, 2=single-node</p>
         * @type {number || null}
         */
        this.ResourceMode = null;

        /**
         * <p>Passes through the Workspace job information when a ZIP file is created asynchronously. This field is not set for normal synchronous creation or other APIs that reuse this response structure.</p>
         * @type {AsyncOperation || null}
         */
        this.AsyncOperation = null;

        /**
         * <p>Script version ID</p>
         * @type {string || null}
         */
        this.VersionId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.AppId = 'AppId' in params ? params.AppId : null;
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.FileId = 'FileId' in params ? params.FileId : null;
        this.FileName = 'FileName' in params ? params.FileName : null;
        this.FileType = 'FileType' in params ? params.FileType : null;
        this.Path = 'Path' in params ? params.Path : null;

        if (params.FileConfig) {
            let obj = new FileConfig();
            obj.deserialize(params.FileConfig)
            this.FileConfig = obj;
        }
        this.BundleId = 'BundleId' in params ? params.BundleId : null;
        this.BundleInfo = 'BundleInfo' in params ? params.BundleInfo : null;
        this.Status = 'Status' in params ? params.Status : null;
        this.OwnerUserName = 'OwnerUserName' in params ? params.OwnerUserName : null;
        this.CreateUserUin = 'CreateUserUin' in params ? params.CreateUserUin : null;
        this.UpdateUserUin = 'UpdateUserUin' in params ? params.UpdateUserUin : null;
        this.CreateTime = 'CreateTime' in params ? params.CreateTime : null;
        this.UpdateTime = 'UpdateTime' in params ? params.UpdateTime : null;

        if (params.Storage) {
            let obj = new FileStorage();
            obj.deserialize(params.Storage)
            this.Storage = obj;
        }
        this.Permissions = 'Permissions' in params ? params.Permissions : null;
        this.ReleaseStatus = 'ReleaseStatus' in params ? params.ReleaseStatus : null;
        this.ResourceMode = 'ResourceMode' in params ? params.ResourceMode : null;

        if (params.AsyncOperation) {
            let obj = new AsyncOperation();
            obj.deserialize(params.AsyncOperation)
            this.AsyncOperation = obj;
        }
        this.VersionId = 'VersionId' in params ? params.VersionId : null;

    }
}

/**
 * Task run condition rules
 * @class
 */
class TaskRunConditionRule extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Upstream task ID.</p>
         * @type {string || null}
         */
        this.UpstreamTaskId = null;

        /**
         * <p>Upstream task name.</p>
         * @type {string || null}
         */
        this.UpstreamTaskName = null;

        /**
         * <p>Conditions under which the task can run.<br>Supported status values: - SUCCESS: Success - FAILED: Failure - UPSTREAM_FAILED: Upstream failure - EXCLUDED: Excluded from running</p>
         * @type {Array.<string> || null}
         */
        this.AllowedStates = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.UpstreamTaskId = 'UpstreamTaskId' in params ? params.UpstreamTaskId : null;
        this.UpstreamTaskName = 'UpstreamTaskName' in params ? params.UpstreamTaskName : null;
        this.AllowedStates = 'AllowedStates' in params ? params.AllowedStates : null;

    }
}

/**
 * ListSemanticModels response.
 * @class
 */
class ListSemanticModelsRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * This API is used to obtain the model list.
         * @type {Array.<SemanticModelVO> || null}
         */
        this.Models = null;

        /**
         * Total number.
         * @type {number || null}
         */
        this.TotalCount = null;

        /**
         * Page number.
         * @type {number || null}
         */
        this.PageNumber = null;

        /**
         * Page size
         * @type {number || null}
         */
        this.PageSize = null;

        /**
         * Total number of published items.
         * @type {number || null}
         */
        this.PublishTotalCount = null;

        /**
         * Total number of offline items.
         * @type {number || null}
         */
        this.DisableTotalCount = null;

        /**
         * Total number of pages that meet the query conditions.
         * @type {number || null}
         */
        this.TotalPageNumber = null;

        /**
         * Model list, which is the same as the Models field.
         * @type {Array.<SemanticModelVO> || null}
         */
        this.Items = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }

        if (params.Models) {
            this.Models = new Array();
            for (let z in params.Models) {
                let obj = new SemanticModelVO();
                obj.deserialize(params.Models[z]);
                this.Models.push(obj);
            }
        }
        this.TotalCount = 'TotalCount' in params ? params.TotalCount : null;
        this.PageNumber = 'PageNumber' in params ? params.PageNumber : null;
        this.PageSize = 'PageSize' in params ? params.PageSize : null;
        this.PublishTotalCount = 'PublishTotalCount' in params ? params.PublishTotalCount : null;
        this.DisableTotalCount = 'DisableTotalCount' in params ? params.DisableTotalCount : null;
        this.TotalPageNumber = 'TotalPageNumber' in params ? params.TotalPageNumber : null;

        if (params.Items) {
            this.Items = new Array();
            for (let z in params.Items) {
                let obj = new SemanticModelVO();
                obj.deserialize(params.Items[z]);
                this.Items.push(obj);
            }
        }

    }
}

/**
 * ListSchemaNames request structure.
 * @class
 */
class ListSchemaNamesRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Data catalog name. Required.</p>
         * @type {string || null}
         */
        this.CatalogName = null;

        /**
         * <p>Unique id of the workspace where the call is made. Required.</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>Maximum number of results. Optional. Default: 10.</p>
         * @type {string || null}
         */
        this.MaxResults = null;

        /**
         * <p>Pagination token (Base64-encoded, containing offset, snapshotId, etc.)</p>
         * @type {string || null}
         */
        this.PageToken = null;

        /**
         * <p>Data source connection ID. Optional. (New field in the integrated version.)</p>
         * @type {string || null}
         */
        this.ConnectionId = null;

        /**
         * <p>Data catalog source. For valid values, see CatalogSourceEnum: METALAKE/CONNECTION/SETATS.</p>
         * @type {string || null}
         */
        this.CatalogSource = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.CatalogName = 'CatalogName' in params ? params.CatalogName : null;
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.MaxResults = 'MaxResults' in params ? params.MaxResults : null;
        this.PageToken = 'PageToken' in params ? params.PageToken : null;
        this.ConnectionId = 'ConnectionId' in params ? params.ConnectionId : null;
        this.CatalogSource = 'CatalogSource' in params ? params.CatalogSource : null;

    }
}

/**
 * CreateModel request structure.
 * @class
 */
class CreateModelRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * catalog information.
         * @type {string || null}
         */
        this.CatalogName = null;

        /**
         * schema information.
         * @type {string || null}
         */
        this.SchemaName = null;

        /**
         * Model name.
         * @type {string || null}
         */
        this.ModelName = null;

        /**
         * Unique id of the workspace where the call is made.
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * Description information
         * @type {string || null}
         */
        this.Comment = null;

        /**
         * Extension parameter.
         * @type {Array.<KVPair> || null}
         */
        this.Properties = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.CatalogName = 'CatalogName' in params ? params.CatalogName : null;
        this.SchemaName = 'SchemaName' in params ? params.SchemaName : null;
        this.ModelName = 'ModelName' in params ? params.ModelName : null;
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.Comment = 'Comment' in params ? params.Comment : null;

        if (params.Properties) {
            this.Properties = new Array();
            for (let z in params.Properties) {
                let obj = new KVPair();
                obj.deserialize(params.Properties[z]);
                this.Properties.push(obj);
            }
        }

    }
}

/**
 * RemoveConsoleUsers request structure.
 * @class
 */
class RemoveConsoleUsersRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Required. List of UINs of the users to remove. A maximum of 10 UINs can be removed at a time.</p>
         * @type {Array.<string> || null}
         */
        this.UserUins = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.UserUins = 'UserUins' in params ? params.UserUins : null;

    }
}

/**
 * ListEntityPermissions response structure.
 * @class
 */
class ListEntityPermissionsResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Returned result of the list of entities that have been authorized for query.</p>
         * @type {ListEntityPermissionsRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new ListEntityPermissionsRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Delete tag response
 * @class
 */
class DeleteTagsRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * Response message
         * @type {string || null}
         */
        this.Message = null;

        /**
         * List of tag IDs that are physically deleted successfully (governance tags converted to custom tags are not included in this list)
         * @type {Array.<string> || null}
         */
        this.TagIds = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Message = 'Message' in params ? params.Message : null;
        this.TagIds = 'TagIds' in params ? params.TagIds : null;

    }
}

/**
 * GetVolume response structure.
 * @class
 */
class GetVolumeResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Gets volume details.</p>
         * @type {GetVolumeRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new GetVolumeRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Workspace role creation result
 * @class
 */
class CreateWorkspaceRoleResult extends  AbstractModel {
    constructor(){
        super();

        /**
         * Role id.
         * @type {string || null}
         */
        this.RoleId = null;

        /**
         * Whether the workspace role is created successfully
         * @type {boolean || null}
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
        this.RoleId = 'RoleId' in params ? params.RoleId : null;
        this.Status = 'Status' in params ? params.Status : null;

    }
}

/**
 * RunWorkflow response structure.
 * @class
 */
class RunWorkflowResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Run workflow response content</p>
         * @type {AsyncActionRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new AsyncActionRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * StopCompute request structure.
 * @class
 */
class StopComputeRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Workspace ID.</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>Compute resource ID, which can be obtained through the ListComputes API (response field Items[].BasicInfo.ResourceId). This parameter replaces the deprecated ResourceId. During the transition period, at least one of ComputeResourceId and ResourceId must be passed. If both are passed, they must be consistent.</p>
         * @type {string || null}
         */
        this.ComputeResourceId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.ComputeResourceId = 'ComputeResourceId' in params ? params.ComputeResourceId : null;

    }
}

/**
 * RemoveWorkspaceGroups request structure.
 * @class
 */
class RemoveWorkspaceGroupsRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>User Group ID List, which can be obtained through the ListWorkspaceGroups API</p>
         * @type {Array.<string> || null}
         */
        this.GroupIds = null;

        /**
         * <p>Workspace ID</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GroupIds = 'GroupIds' in params ? params.GroupIds : null;
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;

    }
}

/**
 * Advanced run parameters (parameters entered by users during advanced workflow runtime).
 * @class
 */
class AdvancedParameter extends  AbstractModel {
    constructor(){
        super();

        /**
         * Parameter name.
         * @type {string || null}
         */
        this.ParamKey = null;

        /**
         * Parameter value.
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
        this.ParamKey = 'ParamKey' in params ? params.ParamKey : null;
        this.ParamValue = 'ParamValue' in params ? params.ParamValue : null;

    }
}

/**
 * ListWorkspaceRoles request structure.
 * @class
 */
class ListWorkspaceRolesRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Workspace ID</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>Keyword, supports fuzzy search by role name</p>
         * @type {string || null}
         */
        this.NameKeyword = null;

        /**
         * <p>Page number, starting from 1. Default value: 1</p><p>Default value: 1</p>
         * @type {number || null}
         */
        this.PageNumber = null;

        /**
         * <p>Page size. Default value: 10. The value range is [1,100]. If the value is out of range, it is automatically adjusted to the nearest boundary value.</p><p>Default value: 10</p>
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
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.NameKeyword = 'NameKeyword' in params ? params.NameKeyword : null;
        this.PageNumber = 'PageNumber' in params ? params.PageNumber : null;
        this.PageSize = 'PageSize' in params ? params.PageSize : null;

    }
}

/**
 * UpdateWorkspaceGroupsTags request structure.
 * @class
 */
class UpdateWorkspaceGroupsTagsRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Required. List of user group IDs, with a maximum of 100 per request. You can obtain the IDs through the ListWorkspaceGroups API.</p>
         * @type {Array.<string> || null}
         */
        this.GroupIds = null;

        /**
         * <p>Required. Workspace ID.</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>Tag list. Overwrites the tags of the user group. If this parameter is specified, tags are overwritten. If it is not specified or is empty, all tags are cleared.</p>
         * @type {Array.<UserTagInfo> || null}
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
        this.GroupIds = 'GroupIds' in params ? params.GroupIds : null;
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;

        if (params.Tags) {
            this.Tags = new Array();
            for (let z in params.Tags) {
                let obj = new UserTagInfo();
                obj.deserialize(params.Tags[z]);
                this.Tags.push(obj);
            }
        }

    }
}

/**
 * UpdateLocation request structure.
 * @class
 */
class UpdateLocationRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * Storage location name. Required.
         * @type {string || null}
         */
        this.LocationName = null;

        /**
         * List of operations for updating the location. Required.
         * @type {Array.<LocationUpdate> || null}
         */
        this.Updates = null;

        /**
         * Unique id of the workspace where the call is made. Required.
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * COS file event subscription configuration. Optional. If not set, the existing subscription remains unchanged (only effective for COS-type locations). If set, the system first resubscribes with the new configuration (overwrites for the same bucket, idempotent), and then updates the Location metadata. Used together with modify_file_event_subscription in Updates to express the on/off operation: if Updates contains this type and this field has a value, the subscription is enabled or edited; if Updates contains this type and this field is not set, the subscription is disabled; if Updates does not contain this type, the default semantics apply (not set means no change, set means overwrite).
         * @type {CosEventSubscription || null}
         */
        this.FileEventSubscription = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.LocationName = 'LocationName' in params ? params.LocationName : null;

        if (params.Updates) {
            this.Updates = new Array();
            for (let z in params.Updates) {
                let obj = new LocationUpdate();
                obj.deserialize(params.Updates[z]);
                this.Updates.push(obj);
            }
        }
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;

        if (params.FileEventSubscription) {
            let obj = new CosEventSubscription();
            obj.deserialize(params.FileEventSubscription)
            this.FileEventSubscription = obj;
        }

    }
}

/**
 * ListQueryRuns request structure.
 * @class
 */
class ListQueryRunsRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>SQL script ID. Required.</p>
         * @type {string || null}
         */
        this.QueryId = null;

        /**
         * <p>Workspace ID. Required.</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>End timestamp in milliseconds. Optional.</p>
         * @type {number || null}
         */
        this.EndTime = null;

        /**
         * <p>Page number of the requested data. Default value: 1. The value must be greater than or equal to 1.</p>
         * @type {number || null}
         */
        this.PageNumber = null;

        /**
         * <p>Number of data entries displayed per page. Default value: 10. Minimum value: 10. Maximum value: 200.</p>
         * @type {number || null}
         */
        this.PageSize = null;

        /**
         * <p>List of run record IDs. Optional. If not specified, all records are returned.</p>
         * @type {Array.<string> || null}
         */
        this.RunIds = null;

        /**
         * <p>Start timestamp in milliseconds. Optional. By default, the last 30 days are queried.</p>
         * @type {number || null}
         */
        this.StartTime = null;

        /**
         * <p>SQL script version ID. Used to obtain run records of a specified version. Optional.</p>
         * @type {string || null}
         */
        this.VersionId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.QueryId = 'QueryId' in params ? params.QueryId : null;
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.EndTime = 'EndTime' in params ? params.EndTime : null;
        this.PageNumber = 'PageNumber' in params ? params.PageNumber : null;
        this.PageSize = 'PageSize' in params ? params.PageSize : null;
        this.RunIds = 'RunIds' in params ? params.RunIds : null;
        this.StartTime = 'StartTime' in params ? params.StartTime : null;
        this.VersionId = 'VersionId' in params ? params.VersionId : null;

    }
}

/**
 * CreateVolume response structure.
 * @class
 */
class CreateVolumeResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * Information of the created data volume.
         * @type {CreateVolumeRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new CreateVolumeRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * DeleteCatalog request structure.
 * @class
 */
class DeleteCatalogRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * Data catalog name.
         * @type {string || null}
         */
        this.CatalogName = null;

        /**
         * Unique id of the workspace where the call is made.
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * Data source connection ID. Optional (new field in the integrated edition). If not empty, the analysis edition path is used; if empty or default, the professional edition TcLake path is used.
         * @type {string || null}
         */
        this.ConnectionId = null;

        /**
         * Data catalog source. Optional (new field in the Setats integrated edition). Valid values: METALAKE (professional edition tclake) / CONNECTION (analysis edition Linked Catalog) / SETATS (Setats metadata). Routing priority: Explicit non-empty CatalogSource > non-empty ConnectionId (treated as CONNECTION) > default METALAKE. If CatalogSource is not empty, ConnectionId is ignored.
         * @type {string || null}
         */
        this.CatalogSource = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.CatalogName = 'CatalogName' in params ? params.CatalogName : null;
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.ConnectionId = 'ConnectionId' in params ? params.ConnectionId : null;
        this.CatalogSource = 'CatalogSource' in params ? params.CatalogSource : null;

    }
}

/**
 * Data returned by model creation
 * @class
 */
class CreateModelRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * Model information
         * @type {ModelInfo || null}
         */
        this.Model = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }

        if (params.Model) {
            let obj = new ModelInfo();
            obj.deserialize(params.Model)
            this.Model = obj;
        }

    }
}

/**
 * ListReleasedQueries request structure.
 * @class
 */
class ListReleasedQueriesRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Workspace ID. Required.</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>Page number of the request. Default value: 1. The value must be greater than or equal to 1.</p>
         * @type {number || null}
         */
        this.PageNumber = null;

        /**
         * <p>Number of data entries displayed per page. Default value: 10. Minimum value: 10. Maximum value: 200.</p>
         * @type {number || null}
         */
        this.PageSize = null;

        /**
         * <p>SQL script name. Fuzzy search. Optional.</p>
         * @type {string || null}
         */
        this.QueryName = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.PageNumber = 'PageNumber' in params ? params.PageNumber : null;
        this.PageSize = 'PageSize' in params ? params.PageSize : null;
        this.QueryName = 'QueryName' in params ? params.QueryName : null;

    }
}

/**
 * GetTags request structure.
 * @class
 */
class GetTagsRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Workspace ID. Required.</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>List of query items. Required. Each item specifies the mapping between TagId and TagValueIds. Source: Items[].TagId and Items[].TagValues[].TagValueId returned by ListTags.</p>
         * @type {Array.<TagValueQueryItem> || null}
         */
        this.QueryItems = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;

        if (params.QueryItems) {
            this.QueryItems = new Array();
            for (let z in params.QueryItems) {
                let obj = new TagValueQueryItem();
                obj.deserialize(params.QueryItems[z]);
                this.QueryItems.push(obj);
            }
        }

    }
}

/**
 * Response for creating a model version
 * @class
 */
class CreateModelVersionRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * Created successfully.
         * @type {boolean || null}
         */
        this.Created = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Created = 'Created' in params ? params.Created : null;

    }
}

/**
 * ExportSemanticModel request structure.
 * @class
 */
class ExportSemanticModelRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Workspace ID</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>Semantic model ID, which can be obtained through the ListSemanticModels API.</p>
         * @type {string || null}
         */
        this.SemanticModelId = null;

        /**
         * <p>Metric ID, which can be obtained through the ListMetrics API.</p>
         * @type {string || null}
         */
        this.MetricId = null;

        /**
         * <p>Dimension ID, which can be obtained through the ListDimensions API.</p>
         * @type {string || null}
         */
        this.DimensionId = null;

        /**
         * <p>Semantic model name</p>
         * @type {string || null}
         */
        this.SemanticModelName = null;

        /**
         * <p>Metric name</p>
         * @type {string || null}
         */
        this.MetricName = null;

        /**
         * <p>Dimension name</p>
         * @type {string || null}
         */
        this.DimensionName = null;

        /**
         * <p>Entity ID, which can be obtained through the ListEntities API of the wedata cloud API. Alternatively, you can pass EntityName (the English name of the entity).</p>
         * @type {string || null}
         */
        this.EntityId = null;

        /**
         * <p>Entity name</p>
         * @type {string || null}
         */
        this.EntityName = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.SemanticModelId = 'SemanticModelId' in params ? params.SemanticModelId : null;
        this.MetricId = 'MetricId' in params ? params.MetricId : null;
        this.DimensionId = 'DimensionId' in params ? params.DimensionId : null;
        this.SemanticModelName = 'SemanticModelName' in params ? params.SemanticModelName : null;
        this.MetricName = 'MetricName' in params ? params.MetricName : null;
        this.DimensionName = 'DimensionName' in params ? params.DimensionName : null;
        this.EntityId = 'EntityId' in params ? params.EntityId : null;
        this.EntityName = 'EntityName' in params ? params.EntityName : null;

    }
}

/**
 * SearchAsset response structure.
 * @class
 */
class SearchAssetResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Response information.</p>
         * @type {SearchAssetRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new SearchAssetRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * ListAnalysisSpaces request structure.
 * @class
 */
class ListAnalysisSpacesRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Workspace ID, which can be obtained from the current DataBuddy workspace context.</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>Filter by analysis space type. Valid values: 1 (regular space, default) and 2 (temporary analysis space). null or 0 is treated as 1.</p>
         * @type {number || null}
         */
        this.SpaceType = null;

        /**
         * <p>Page number, starting from 1. If not specified, the default value is 1. If explicitly specified, the value must be greater than or equal to 1.</p>
         * @type {number || null}
         */
        this.PageNumber = null;

        /**
         * <p>Number of items per page. If not specified, the default value is 10. If explicitly specified, the value must be between 10 and 200.</p>
         * @type {number || null}
         */
        this.PageSize = null;

        /**
         * <p>Name keyword.</p>
         * @type {string || null}
         */
        this.Keyword = null;

        /**
         * <p>List of analysis space IDs, which can be obtained through the ListAnalysisSpaces API.</p>
         * @type {Array.<string> || null}
         */
        this.AnalysisSpaceIds = null;

        /**
         * <p>Start update time, in milliseconds timestamp.</p>
         * @type {number || null}
         */
        this.StartUpdateTime = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.SpaceType = 'SpaceType' in params ? params.SpaceType : null;
        this.PageNumber = 'PageNumber' in params ? params.PageNumber : null;
        this.PageSize = 'PageSize' in params ? params.PageSize : null;
        this.Keyword = 'Keyword' in params ? params.Keyword : null;
        this.AnalysisSpaceIds = 'AnalysisSpaceIds' in params ? params.AnalysisSpaceIds : null;
        this.StartUpdateTime = 'StartUpdateTime' in params ? params.StartUpdateTime : null;

    }
}

/**
 * GetTable response structure.
 * @class
 */
class GetTableResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Table information</p>
         * @type {GetTableRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new GetTableRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Tag reference.
 * @class
 */
class TagRefVO extends  AbstractModel {
    constructor(){
        super();

        /**
         * Tag ID.
         * @type {string || null}
         */
        this.LabelId = null;

        /**
         * Tag value ID.
         * @type {string || null}
         */
        this.LabelValueId = null;

        /**
         * Tag name.
         * @type {string || null}
         */
        this.LabelName = null;

        /**
         * Tag value.
         * @type {string || null}
         */
        this.LabelValue = null;

        /**
         * Indicates whether it has expired.
         * @type {boolean || null}
         */
        this.Stale = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.LabelId = 'LabelId' in params ? params.LabelId : null;
        this.LabelValueId = 'LabelValueId' in params ? params.LabelValueId : null;
        this.LabelName = 'LabelName' in params ? params.LabelName : null;
        this.LabelValue = 'LabelValue' in params ? params.LabelValue : null;
        this.Stale = 'Stale' in params ? params.Stale : null;

    }
}

/**
 * ListConsoleRoles request structure.
 * @class
 */
class ListConsoleRolesRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Page number. Value range: starts from 1. Default value: 1.</p>
         * @type {number || null}
         */
        this.PageNumber = null;

        /**
         * <p>Size per page. Default: 10. Minimum: 10. Maximum: 100</p>
         * @type {number || null}
         */
        this.PageSize = null;

        /**
         * <p>Fuzzy matching by role name or description</p>
         * @type {string || null}
         */
        this.RoleKeyword = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.PageNumber = 'PageNumber' in params ? params.PageNumber : null;
        this.PageSize = 'PageSize' in params ? params.PageSize : null;
        this.RoleKeyword = 'RoleKeyword' in params ? params.RoleKeyword : null;

    }
}

/**
 * Response to obtaining the list of data directory names.
 * @class
 */
class ListCatalogNamesRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * List of data directory names.
         * @type {Array.<NameIdentifier> || null}
         */
        this.Items = null;

        /**
         * Pagination token for the next page (Base64-encoded, containing offset, snapshotId, and other information).
         * @type {string || null}
         */
        this.NextPageToken = null;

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
                let obj = new NameIdentifier();
                obj.deserialize(params.Items[z]);
                this.Items.push(obj);
            }
        }
        this.NextPageToken = 'NextPageToken' in params ? params.NextPageToken : null;

    }
}

/**
 * User operation information on assets.
 * @class
 */
class UserActivityInfo extends  AbstractModel {
    constructor(){
        super();

        /**
         * Whether it is collected
- true  Yes
- false No
         * @type {boolean || null}
         */
        this.IsFavorite = null;

        /**
         * Last viewed time.
         * @type {string || null}
         */
        this.LastViewTime = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.IsFavorite = 'IsFavorite' in params ? params.IsFavorite : null;
        this.LastViewTime = 'LastViewTime' in params ? params.LastViewTime : null;

    }
}

/**
 * Asset identifier (a common structure used to identify an asset)
 * @class
 */
class AssetItem extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Asset type (required, case-insensitive, and the server automatically converts it to uppercase). Source: Items[].AssetType returned by SearchAsset</p><p>Valid values:</p><ul><li>CATALOG: catalog</li><li>SCHEMA: schema</li><li>VOLUME: volume</li><li>TABLE: table</li><li>VIEW: view</li><li>FUNCTION: function</li><li>MODEL: model</li><li>MODEL_VERSION: model version</li><li>NOTEBOOK_FILE: notebook</li><li>DASHBOARD: dashboard</li><li>CHAT_BI: ChatBI space</li><li>FILE: file</li><li>FOLDER: folder</li><li>GIT_FOLDER: Git folder</li><li>SQL_FILE: SQL file</li><li>WORKFLOW: workflow</li><li>SCIENCE_EXPERIENCE: experiment</li><li>SCIENCE_ML_SERVER: model service</li><li>JOB: offline data ingestion task</li><li>STREAM_TASK: real-time data ingestion task</li><li>AGENT: agent</li><li>METRIC: metric</li><li>SEMANTIC_MODEL: semantic model</li></ul>
         * @type {string || null}
         */
        this.AssetType = null;

        /**
         * Global asset ID (required). Source: Items[].AssetGuid returned by SearchAsset.
         * @type {string || null}
         */
        this.AssetGuid = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.AssetType = 'AssetType' in params ? params.AssetType : null;
        this.AssetGuid = 'AssetGuid' in params ? params.AssetGuid : null;

    }
}

/**
 * Common error information
 * @class
 */
class CommonFailItem extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>uin or group ID.</p>
         * @type {string || null}
         */
        this.Item = null;

        /**
         * <p>Error information.</p>
         * @type {string || null}
         */
        this.FailReason = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Item = 'Item' in params ? params.Item : null;
        this.FailReason = 'FailReason' in params ? params.FailReason : null;

    }
}

/**
 * PublishQuery response structure.
 * @class
 */
class PublishQueryResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Returned by publishing the SQL script.</p>
         * @type {PublishQueryRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new PublishQueryRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Field-level tag information, used to specify field-dimension tags when tagging assets (shared by input+output parameters).
 * @class
 */
class FieldTagInfo extends  AbstractModel {
    constructor(){
        super();

        /**
         * Field name (required); In the label clearing scenario (LabelId=-1), it is the name of the field to be cleared.
         * @type {string || null}
         */
        this.FieldName = null;

        /**
         * <p>Tag ID</p><p>Special value: -1 indicates "clear tag", which only takes effect in the BatchAttachAssetTag API: The server will clear all existing field tags under this FieldName. When -1 is used, FieldName is required, and other fields can be left empty.</p>
         * @type {string || null}
         */
        this.LabelId = null;

        /**
         * Tag name (optional)
         * @type {string || null}
         */
        this.LabelName = null;

        /**
         * <p>Tag type</p><p>Valid values:</p><ul><li>1: GOVERNANCE_LABEL: Governance tag</li><li>2: CUSTOM_LABEL: Custom tag</li><li>3: PROPERTY_LABEL: Property tag</li><li>4: DESENSITIZATION_LABEL: Desensitization tag</li></ul><p>Field tagging rule: LabelValue is required for non-desensitization tags (1/2/3); LabelValue can be empty for desensitization tags (4).</p>
         * @type {number || null}
         */
        this.LabelType = null;

        /**
         * Field type (optional), such as string, int, bigint, etc.
         * @type {string || null}
         */
        this.FieldType = null;

        /**
         * Tag value ID (optional); Recommended for non-desensitization tags (LabelType!=4); Can be 0 for property tags (LabelType=3); Can be left empty for desensitization tags (LabelType=4) and the clear tag scenario (LabelId=-1).
         * @type {string || null}
         */
        this.LabelValueId = null;

        /**
         * Tag value; Required for non-desensitization tags (LabelType!=4), for example, governance/custom/property tags all need to carry business semantic values; Can be empty for desensitization tags (LabelType=4) and the clear tag scenario (LabelId=-1).
         * @type {string || null}
         */
        this.LabelValue = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.FieldName = 'FieldName' in params ? params.FieldName : null;
        this.LabelId = 'LabelId' in params ? params.LabelId : null;
        this.LabelName = 'LabelName' in params ? params.LabelName : null;
        this.LabelType = 'LabelType' in params ? params.LabelType : null;
        this.FieldType = 'FieldType' in params ? params.FieldType : null;
        this.LabelValueId = 'LabelValueId' in params ? params.LabelValueId : null;
        this.LabelValue = 'LabelValue' in params ? params.LabelValue : null;

    }
}

/**
 * Common tag information (for query display scenarios), suitable for lightweight display of various asset tags such as table tags and field tags, for use in API responses such as GetTable.
 * @class
 */
class CommonTagInfo extends  AbstractModel {
    constructor(){
        super();

        /**
         * Tag ID
         * @type {string || null}
         */
        this.LabelId = null;

        /**
         * Tag name.
         * @type {string || null}
         */
        this.LabelName = null;

        /**
         * Tag value ID. For property tags (LabelType=3), it can be 0.
         * @type {string || null}
         */
        this.LabelValueId = null;

        /**
         * Tag value. It can be empty for a masking tag (LabelType=4).
         * @type {string || null}
         */
        this.LabelValue = null;

        /**
         * Tag type. For valid values, see the LabelType enum definition: 1 - governance tag, 2 - custom tag, 3 - property tag, 4 - masking tag.
         * @type {number || null}
         */
        this.Type = null;

        /**
         * Whether the tag has been deleted. true indicates that no record of this LabelId is found in meta_biz_label and the tag has been physically deleted; false (default) indicates that the tag still exists.
         * @type {boolean || null}
         */
        this.Deleted = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.LabelId = 'LabelId' in params ? params.LabelId : null;
        this.LabelName = 'LabelName' in params ? params.LabelName : null;
        this.LabelValueId = 'LabelValueId' in params ? params.LabelValueId : null;
        this.LabelValue = 'LabelValue' in params ? params.LabelValue : null;
        this.Type = 'Type' in params ? params.Type : null;
        this.Deleted = 'Deleted' in params ? params.Deleted : null;

    }
}

/**
 * Tag creation input parameter (an element of the Tags list in the CreateTags API).
 * @class
 */
class CreateTagInfo extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Tag name (required, up to 255 characters).</p>
         * @type {string || null}
         */
        this.Name = null;

        /**
         * <p>Tag description (optional, up to 1,000 characters).</p>
         * @type {string || null}
         */
        this.Description = null;

        /**
         * <p>Management status (optional, default: 1, unmanaged).</p><p>Valid values:</p><ul><li>1: UNCONTROLLED: unmanaged</li><li>2: SYSTEM_CONTROLLED: system-defined and managed</li><li>3: CUSTOMER_CONTROLLED: user-defined and managed</li></ul>
         * @type {number || null}
         */
        this.Control = null;

        /**
         * <p>List of tag values (optional). This parameter is optional when Type=4 (desensitization tag).</p>
         * @type {Array.<CreateTagValueInfo> || null}
         */
        this.TagValues = null;

        /**
         * <p>Tag type.</p><p>Valid values:</p><ul><li>1: Governance tag</li><li>2: Custom tag</li><li>3: Attribute tag</li><li>4: Desensitization tag</li></ul>
         * @type {number || null}
         */
        this.Type = null;

        /**
         * <p>Tag source type.</p><p>Valid values:</p><ul><li>1: System tag</li><li>2: Custom tag</li></ul>
         * @type {number || null}
         */
        this.SourceType = null;

        /**
         * <p>List of security compliance types. This parameter is valid only for desensitization tags (Type=4).</p><p>Valid values: PII / GDPR / HIPAA / PCI-DSS / CCPA / PDPA.</p>
         * @type {Array.<string> || null}
         */
        this.SecurityTypes = null;

        /**
         * <p>ID of the associated desensitization policy. This parameter is valid only when Type=4 (desensitization tag), and can be empty. An empty string indicates that no policy is associated and only the tag is created.</p>
         * @type {string || null}
         */
        this.PolicyId = null;

        /**
         * <p>Workspace ID of the associated caller. This parameter is valid only when PolicyId is not empty.</p>
         * @type {string || null}
         */
        this.PolicyBindingWorkspaceId = null;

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
        this.Control = 'Control' in params ? params.Control : null;

        if (params.TagValues) {
            this.TagValues = new Array();
            for (let z in params.TagValues) {
                let obj = new CreateTagValueInfo();
                obj.deserialize(params.TagValues[z]);
                this.TagValues.push(obj);
            }
        }
        this.Type = 'Type' in params ? params.Type : null;
        this.SourceType = 'SourceType' in params ? params.SourceType : null;
        this.SecurityTypes = 'SecurityTypes' in params ? params.SecurityTypes : null;
        this.PolicyId = 'PolicyId' in params ? params.PolicyId : null;
        this.PolicyBindingWorkspaceId = 'PolicyBindingWorkspaceId' in params ? params.PolicyBindingWorkspaceId : null;

    }
}

/**
 * UpdateWorkspaceUsersRoles response structure.
 * @class
 */
class UpdateWorkspaceUsersRolesResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Result</p>
         * @type {PlatformStatusRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new PlatformStatusRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Response to the request for obtaining table details.
 * @class
 */
class GetTableRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * table details.
         * @type {TableInfo || null}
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

        if (params.Table) {
            let obj = new TableInfo();
            obj.deserialize(params.Table)
            this.Table = obj;
        }

    }
}

/**
 * ListConsoleRoles response structure.
 * @class
 */
class ListConsoleRolesResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Returned results</p>
         * @type {ListConsoleRolesRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new ListConsoleRolesRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * RevokeEntityPermission request structure.
 * @class
 */
class RevokeEntityPermissionRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Workspace ID</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>Recycle list, with a maximum of 100 entries.</p>
         * @type {Array.<PermissionGrantItem> || null}
         */
        this.Grants = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;

        if (params.Grants) {
            this.Grants = new Array();
            for (let z in params.Grants) {
                let obj = new PermissionGrantItem();
                obj.deserialize(params.Grants[z]);
                this.Grants.push(obj);
            }
        }

    }
}

/**
 * GrantEntityPermission response structure.
 * @class
 */
class GrantEntityPermissionResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Response data</p>
         * @type {GrantEntityPermissionRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new GrantEntityPermissionRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * ListWorkspaceRoles response structure.
 * @class
 */
class ListWorkspaceRolesResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Workspace role result</p>
         * @type {ListWorkspaceRolesRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new ListWorkspaceRolesRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Result of obtaining the model version.
 * @class
 */
class GetModelVersionRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * Model details.
         * @type {ModelVersionInfo || null}
         */
        this.ModelVersion = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }

        if (params.ModelVersion) {
            let obj = new ModelVersionInfo();
            obj.deserialize(params.ModelVersion)
            this.ModelVersion = obj;
        }

    }
}

/**
 * Response to table deletion.
 * @class
 */
class DeleteTableRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * Operation result.
         * @type {boolean || null}
         */
        this.Result = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Result = 'Result' in params ? params.Result : null;

    }
}

/**
 * CreateConsoleGroup response structure.
 * @class
 */
class CreateConsoleGroupResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Response result.</p>
         * @type {CreateConsoleGroupRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new CreateConsoleGroupRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Field information
 * @class
 */
class ColumnInfo extends  AbstractModel {
    constructor(){
        super();

        /**
         * Field name.
         * @type {string || null}
         */
        this.Name = null;

        /**
         * Field type
         * @type {string || null}
         */
        this.Type = null;

        /**
         * Field description.
         * @type {string || null}
         */
        this.Comment = null;

        /**
         * Field setting.
         * @type {string || null}
         */
        this.FieldSetting = null;

        /**
         * Indicates whether it is a primary key.
         * @type {boolean || null}
         */
        this.IsPrimaryKey = null;

        /**
         * Field policy.
         * @type {DataMaskStrategyInfo || null}
         */
        this.DataMaskStrategyInfo = null;

        /**
         * List of field-level tags. Returned only when `FetchOption.FetchTags=true` in the request. Not returned by default.
         * @type {Array.<CommonTagInfo> || null}
         */
        this.Tags = null;

        /**
         * Dictionary dimension information associated with the field. Returned only when `FetchOption.FetchDictDimensions=true` in the request. Not returned by default. Empty if the field is not associated with any dictionary dimension.
         * @type {DictDimensionInfo || null}
         */
        this.DictDimension = null;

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
        this.Comment = 'Comment' in params ? params.Comment : null;
        this.FieldSetting = 'FieldSetting' in params ? params.FieldSetting : null;
        this.IsPrimaryKey = 'IsPrimaryKey' in params ? params.IsPrimaryKey : null;

        if (params.DataMaskStrategyInfo) {
            let obj = new DataMaskStrategyInfo();
            obj.deserialize(params.DataMaskStrategyInfo)
            this.DataMaskStrategyInfo = obj;
        }

        if (params.Tags) {
            this.Tags = new Array();
            for (let z in params.Tags) {
                let obj = new CommonTagInfo();
                obj.deserialize(params.Tags[z]);
                this.Tags.push(obj);
            }
        }

        if (params.DictDimension) {
            let obj = new DictDimensionInfo();
            obj.deserialize(params.DictDimension)
            this.DictDimension = obj;
        }

    }
}

/**
 * Result of creating a single tag
 * @class
 */
class CreateTagResultItem extends  AbstractModel {
    constructor(){
        super();

        /**
         * Tag name (backfilled from the request parameter Tags[].Name)
         * @type {string || null}
         */
        this.TagName = null;

        /**
         * Tag ID. It is non-zero when Result=1, and 0 when Result=2.
         * @type {string || null}
         */
        this.TagId = null;

        /**
         * Status code of the processing result. 1-Success (including reuse of the same name), 2-Failure.
         * @type {number || null}
         */
        this.Result = null;

        /**
         * Indicates whether it is newly added this time. True-Newly created this time, false-Reused because the same name already exists.
         * @type {boolean || null}
         */
        this.IsNewAdd = null;

        /**
         * Error code of the failure (non-empty when Result=2)
         * @type {string || null}
         */
        this.ErrorCode = null;

        /**
         * Error message of the failure (non-empty when Result=2)
         * @type {string || null}
         */
        this.ErrorMessage = null;

        /**
         * Creation result of tag values under this tag (the order corresponds to the request parameter Tags[i].TagValues[])
         * @type {Array.<CreateTagValueResultItem> || null}
         */
        this.TagValues = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.TagName = 'TagName' in params ? params.TagName : null;
        this.TagId = 'TagId' in params ? params.TagId : null;
        this.Result = 'Result' in params ? params.Result : null;
        this.IsNewAdd = 'IsNewAdd' in params ? params.IsNewAdd : null;
        this.ErrorCode = 'ErrorCode' in params ? params.ErrorCode : null;
        this.ErrorMessage = 'ErrorMessage' in params ? params.ErrorMessage : null;

        if (params.TagValues) {
            this.TagValues = new Array();
            for (let z in params.TagValues) {
                let obj = new CreateTagValueResultItem();
                obj.deserialize(params.TagValues[z]);
                this.TagValues.push(obj);
            }
        }

    }
}

/**
 * Entity type metadata
 * @class
 */
class EntityTypeMeta extends  AbstractModel {
    constructor(){
        super();

        /**
         * Entity type. Refer to the return value of ListEntityTypeMetas.
         * @type {string || null}
         */
        this.EntityType = null;

        /**
         * Display name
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
        this.EntityType = 'EntityType' in params ? params.EntityType : null;
        this.DisplayName = 'DisplayName' in params ? params.DisplayName : null;

    }
}

/**
 * CreateWorkspaceRole response structure.
 * @class
 */
class CreateWorkspaceRoleResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Workspace role-based creation return</p>
         * @type {CreateWorkspaceRoleResult || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new CreateWorkspaceRoleResult();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * AddWorkspaceGroups request structure.
 * @class
 */
class AddWorkspaceGroupsRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>User group ID, which can be obtained through the ListConsoleGroups API.</p>
         * @type {Array.<string> || null}
         */
        this.GroupIds = null;

        /**
         * <p>Workspace ID</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>Role ID, which can be obtained through the ListWorkspaceRoles API.</p>
         * @type {Array.<string> || null}
         */
        this.RoleIds = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GroupIds = 'GroupIds' in params ? params.GroupIds : null;
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.RoleIds = 'RoleIds' in params ? params.RoleIds : null;

    }
}

/**
 * UpdateTags response structure.
 * @class
 */
class UpdateTagsResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Returned result</p>
         * @type {UpdateTagsRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new UpdateTagsRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * ListConsoleGroupUsers request structure.
 * @class
 */
class ListConsoleGroupUsersRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>User group ID, which can be obtained through the ListConsoleGroups API.</p>
         * @type {string || null}
         */
        this.GroupId = null;

        /**
         * <p>Fuzzy matching by username or UIN</p>
         * @type {string || null}
         */
        this.UserKeyword = null;

        /**
         * <p>Query user information in batch by UIN</p>
         * @type {Array.<string> || null}
         */
        this.UserUins = null;

        /**
         * <p>Multi-field sorting, for example [{Name: 'CreateTime', Direction: 'Desc'}, {Name: 'UserName', Direction: 'Asc'}]. By default, it sorts in descending order by creation time.</p>
         * @type {Array.<OrderBy> || null}
         */
        this.OrderBys = null;

        /**
         * <p>Page number. Value range: starts from 1. Default value: 1.</p>
         * @type {number || null}
         */
        this.PageNumber = null;

        /**
         * <p>Size per page. Default: 10. Minimum: 10. Maximum: 100</p>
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
        this.GroupId = 'GroupId' in params ? params.GroupId : null;
        this.UserKeyword = 'UserKeyword' in params ? params.UserKeyword : null;
        this.UserUins = 'UserUins' in params ? params.UserUins : null;

        if (params.OrderBys) {
            this.OrderBys = new Array();
            for (let z in params.OrderBys) {
                let obj = new OrderBy();
                obj.deserialize(params.OrderBys[z]);
                this.OrderBys.push(obj);
            }
        }
        this.PageNumber = 'PageNumber' in params ? params.PageNumber : null;
        this.PageSize = 'PageSize' in params ? params.PageSize : null;

    }
}

/**
 * Complete role information
 * @class
 */
class Role extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Basic role information</p>
         * @type {RoleBasicInfo || null}
         */
        this.BasicInfo = null;

        /**
         * <p>Role permissions</p>
         * @type {Array.<RolePermission> || null}
         */
        this.Permissions = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }

        if (params.BasicInfo) {
            let obj = new RoleBasicInfo();
            obj.deserialize(params.BasicInfo)
            this.BasicInfo = obj;
        }

        if (params.Permissions) {
            this.Permissions = new Array();
            for (let z in params.Permissions) {
                let obj = new RolePermission();
                obj.deserialize(params.Permissions[z]);
                this.Permissions.push(obj);
            }
        }

    }
}

/**
 * GetView response structure.
 * @class
 */
class GetViewResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>view details</p>
         * @type {GetViewRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new GetViewRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * ListSemanticModels request structure.
 * @class
 */
class ListSemanticModelsRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Workspace ID</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>List of model IDs. You can get the model IDs through the ListSemanticModels API.</p>
         * @type {Array.<string> || null}
         */
        this.IdList = null;

        /**
         * <p>[Deprecated. Use Keyword instead.] Retained for compatibility with existing callers. If both this parameter and Keyword are passed in, Keyword takes precedence.</p><p>Keyword</p>
         * @type {string || null}
         */
        this.KeyWord = null;

        /**
         * <p>Keyword</p><p>Standard spelling, which replaces KeyWord. If both this field and KeyWord are passed in, this field takes precedence.</p>
         * @type {string || null}
         */
        this.Keyword = null;

        /**
         * <p>List of owners</p>
         * @type {Array.<string> || null}
         */
        this.OwnerList = null;

        /**
         * <p>List of updaters</p>
         * @type {Array.<string> || null}
         */
        this.UpdateUserList = null;

        /**
         * <p>Update start time</p>
         * @type {string || null}
         */
        this.StartUpdateTime = null;

        /**
         * <p>Update end time</p>
         * @type {string || null}
         */
        this.EndUpdateTime = null;

        /**
         * <p>List of metadata statuses</p>
         * @type {Array.<number> || null}
         */
        this.MetadataStatusList = null;

        /**
         * <p>Sorting method.</p>
         * @type {string || null}
         */
        this.OrderByUpdateTime = null;

        /**
         * <p>Page number</p><p>Page number, starting from 1.</p>
         * @type {number || null}
         */
        this.PageNumber = null;

        /**
         * <p>Page size</p><p>Number of entries returned per page. Value range: [10, 200]. Default value: 10.</p>
         * @type {number || null}
         */
        this.PageSize = null;

        /**
         * <p>Filter by data source ID, associated with t_source.datasource_id (not passed in = not filtered). You can obtain it through the ListConnections API.</p>
         * @type {string || null}
         */
        this.DatasourceId = null;

        /**
         * <p>Filters semantic models that are not associated with any data source (takes effect when DatasourceId is empty and FilterNullDatasource is true).</p>
         * @type {boolean || null}
         */
        this.FilterNullDatasource = null;

        /**
         * <p>Filter by catalog source. Optional. Valid values: METALAKE / SETATS (invalid values will cause InvalidParameterValue). Filters by the table_type of the semantic model's main table (main_source_id corresponds to a row in t_source), consistent with the normalization rules of SemanticModelVO.CatalogSource: SETATS only matches models whose main table is not directly connected and whose table_type = 'SETATS'; METALAKE matches models whose main table is not directly connected and whose table_type is not 'SETATS' (including existing empty or dirty table_type as a fallback). Models with a directly connected main table / without a main table (including those whose main table is a logical view) do not match any CatalogSource filter value. Not passing this parameter or passing an empty string means no filtering is applied.</p>
         * @type {string || null}
         */
        this.CatalogSource = null;

        /**
         * <p>Filters only semantic models that are not associated with any business domain. Default value: false. The model tags do not match any active business domain tags. When set to true, DomainIdList is ignored (the two are mutually exclusive).</p>
         * @type {boolean || null}
         */
        this.OrphanOnly = null;

        /**
         * <p>List of business domain IDs, used to filter by business domain. After being passed in, the system uses the tags associated with the business domains to look up the matching set of semantic model IDs, and then queries the union of this set and the input IdList. Business domain IDs can be obtained through the ListOntologyDomains API of the wedata cloud API.</p>
         * @type {Array.<number> || null}
         */
        this.DomainIdList = null;

        /**
         * <p>List of multi-field sorting parameters. The order of the array indicates the sorting priority. The same Name cannot be repeated. Currently, Name only supports UpdateTime - sorting by update time. Valid values for Direction: Asc - ascending order, Desc - descending order. If both OrderBys and OrderByUpdateTime are passed in, OrderBys takes precedence.</p>
         * @type {Array.<OrderBy> || null}
         */
        this.OrderBys = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.IdList = 'IdList' in params ? params.IdList : null;
        this.KeyWord = 'KeyWord' in params ? params.KeyWord : null;
        this.Keyword = 'Keyword' in params ? params.Keyword : null;
        this.OwnerList = 'OwnerList' in params ? params.OwnerList : null;
        this.UpdateUserList = 'UpdateUserList' in params ? params.UpdateUserList : null;
        this.StartUpdateTime = 'StartUpdateTime' in params ? params.StartUpdateTime : null;
        this.EndUpdateTime = 'EndUpdateTime' in params ? params.EndUpdateTime : null;
        this.MetadataStatusList = 'MetadataStatusList' in params ? params.MetadataStatusList : null;
        this.OrderByUpdateTime = 'OrderByUpdateTime' in params ? params.OrderByUpdateTime : null;
        this.PageNumber = 'PageNumber' in params ? params.PageNumber : null;
        this.PageSize = 'PageSize' in params ? params.PageSize : null;
        this.DatasourceId = 'DatasourceId' in params ? params.DatasourceId : null;
        this.FilterNullDatasource = 'FilterNullDatasource' in params ? params.FilterNullDatasource : null;
        this.CatalogSource = 'CatalogSource' in params ? params.CatalogSource : null;
        this.OrphanOnly = 'OrphanOnly' in params ? params.OrphanOnly : null;
        this.DomainIdList = 'DomainIdList' in params ? params.DomainIdList : null;

        if (params.OrderBys) {
            this.OrderBys = new Array();
            for (let z in params.OrderBys) {
                let obj = new OrderBy();
                obj.deserialize(params.OrderBys[z]);
                this.OrderBys.push(obj);
            }
        }

    }
}

/**
 * RemoveWorkspaceGroups response structure.
 * @class
 */
class RemoveWorkspaceGroupsResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Whether the user group is successfully removed from the workspace</p>
         * @type {PlatformStatusRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new PlatformStatusRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * UpdateConsoleUsers response structure.
 * @class
 */
class UpdateConsoleUsersResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Response result</p>
         * @type {UpdateConsoleUsersRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new UpdateConsoleUsersRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * ListViewNames response structure.
 * @class
 */
class ListViewNamesResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Returned result</p>
         * @type {ListViewNamesRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new ListViewNamesRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Workspace user information
 * @class
 */
class WorkspaceUserInfo extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>User UIN.</p>
         * @type {string || null}
         */
        this.UserUin = null;

        /**
         * <p>Username.</p>
         * @type {string || null}
         */
        this.UserName = null;

        /**
         * <p>Nickname</p>
         * @type {string || null}
         */
        this.Nickname = null;

        /**
         * <p>List of characters.</p>
         * @type {Array.<RoleBasicInfo> || null}
         */
        this.Roles = null;

        /**
         * <p>User source. group: user group, user: user</p>
         * @type {string || null}
         */
        this.UserSource = null;

        /**
         * <p>Creation time. Millisecond timestamp</p>
         * @type {string || null}
         */
        this.CreateTime = null;

        /**
         * <p>Update time. Millisecond timestamp</p>
         * @type {string || null}
         */
        this.UpdateTime = null;

        /**
         * <p>Root account or not</p>
         * @type {boolean || null}
         */
        this.IsOwner = null;

        /**
         * <p>0: general user 1: entraId user</p>
         * @type {number || null}
         */
        this.UserTag = null;

        /**
         * <p>Whether the sub-account has admin permission</p>
         * @type {boolean || null}
         */
        this.IsAdmin = null;

        /**
         * <p>Tags after merge (directly bound to user + inherited from user group)</p>
         * @type {Array.<UserTagInfo> || null}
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
        this.UserUin = 'UserUin' in params ? params.UserUin : null;
        this.UserName = 'UserName' in params ? params.UserName : null;
        this.Nickname = 'Nickname' in params ? params.Nickname : null;

        if (params.Roles) {
            this.Roles = new Array();
            for (let z in params.Roles) {
                let obj = new RoleBasicInfo();
                obj.deserialize(params.Roles[z]);
                this.Roles.push(obj);
            }
        }
        this.UserSource = 'UserSource' in params ? params.UserSource : null;
        this.CreateTime = 'CreateTime' in params ? params.CreateTime : null;
        this.UpdateTime = 'UpdateTime' in params ? params.UpdateTime : null;
        this.IsOwner = 'IsOwner' in params ? params.IsOwner : null;
        this.UserTag = 'UserTag' in params ? params.UserTag : null;
        this.IsAdmin = 'IsAdmin' in params ? params.IsAdmin : null;

        if (params.Tags) {
            this.Tags = new Array();
            for (let z in params.Tags) {
                let obj = new UserTagInfo();
                obj.deserialize(params.Tags[z]);
                this.Tags.push(obj);
            }
        }

    }
}

/**
 * Tag value result item in GetTags output parameters
 * @class
 */
class TagValueResultItem extends  AbstractModel {
    constructor(){
        super();

        /**
         * Tag value ID, corresponding to Items[].TagValues[].TagValueId returned by ListTags.
         * @type {string || null}
         */
        this.TagValueId = null;

        /**
         * Tag value content, corresponding to Items[].TagValues[].TagValue returned by ListTags.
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
        this.TagValueId = 'TagValueId' in params ? params.TagValueId : null;
        this.TagValue = 'TagValue' in params ? params.TagValue : null;

    }
}

/**
 * Model deletion result
 * @class
 */
class DeleteModelRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * Whether deletion was successful
         * @type {boolean || null}
         */
        this.Result = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Result = 'Result' in params ? params.Result : null;

    }
}

/**
 * CreateVolume request structure.
 * @class
 */
class CreateVolumeRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * catalog information
         * @type {string || null}
         */
        this.CatalogName = null;

        /**
         * schema information
         * @type {string || null}
         */
        this.SchemaName = null;

        /**
         * Data volume name.
         * @type {string || null}
         */
        this.VolumeName = null;

        /**
         * Unique id of the workspace where the call is made.
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * Description information
         * @type {string || null}
         */
        this.Comment = null;

        /**
         * Extension parameter.
         * @type {Array.<KVPair> || null}
         */
        this.Properties = null;

        /**
         * Storage location.
         * @type {string || null}
         */
        this.StorageLocation = null;

        /**
         * Data volume type.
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
        this.CatalogName = 'CatalogName' in params ? params.CatalogName : null;
        this.SchemaName = 'SchemaName' in params ? params.SchemaName : null;
        this.VolumeName = 'VolumeName' in params ? params.VolumeName : null;
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.Comment = 'Comment' in params ? params.Comment : null;

        if (params.Properties) {
            this.Properties = new Array();
            for (let z in params.Properties) {
                let obj = new KVPair();
                obj.deserialize(params.Properties[z]);
                this.Properties.push(obj);
            }
        }
        this.StorageLocation = 'StorageLocation' in params ? params.StorageLocation : null;
        this.Type = 'Type' in params ? params.Type : null;

    }
}

/**
 * ListEntityPermissionScopes request structure.
 * @class
 */
class ListEntityPermissionScopesRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Entity type</p><p>Valid values:</p><ul><li>WORKFLOW: Workflow</li><li>FOLDER: Folder</li><li>FILE: File</li><li>DASHBOARD: Dashboard</li><li>COMPUTE_RESOURCE: Compute resource</li><li>NOTEBOOK_FILE: Notebook</li><li>SQL_FILE: SQL</li><li>JOB: Offline ingestion</li><li>CONNECTION: Data connection</li><li>SCIENCE_EXPERIENCE: Model experiment</li><li>SCIENCE_ML_SERVER: Model service</li><li>CHAT_BI: Intelligent analysis space</li><li>STREAM_TASK: Real-time ingestion</li><li>METRIC: Metric</li><li>AGENT: Agent</li><li>DATABUDDY_BUSINESS_SPACE: Databuddy business space</li><li>SEMANTIC_MODEL: Semantic model</li><li>KNOWLEDGE_BASE: Knowledge base</li></ul>
         * @type {string || null}
         */
        this.EntityType = null;

        /**
         * <p>Workspace ID (recommended)</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.EntityType = 'EntityType' in params ? params.EntityType : null;
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;

    }
}

/**
 * UpdateScheduledTask request structure.
 * @class
 */
class UpdateScheduledTaskRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Workspace ID</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>Unique ID of the scheduled task</p>
         * @type {string || null}
         */
        this.ScheduledTaskId = null;

        /**
         * <p>List of newly uploaded files in this edit, referenced in the Prompt through the placeholder [file:FileId/Name]. Only the newly added files need to be specified; Historical files are already in the sandbox and do not need to be re-uploaded.</p>
         * @type {Array.<ScheduledTaskFile> || null}
         */
        this.Files = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.ScheduledTaskId = 'ScheduledTaskId' in params ? params.ScheduledTaskId : null;

        if (params.Files) {
            this.Files = new Array();
            for (let z in params.Files) {
                let obj = new ScheduledTaskFile();
                obj.deserialize(params.Files[z]);
                this.Files.push(obj);
            }
        }

    }
}

/**
 * GetWorkspace response structure.
 * @class
 */
class GetWorkspaceResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Workspace details</p>
         * @type {GetWorkspaceRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new GetWorkspaceRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * RemoveConsoleUsers response structure.
 * @class
 */
class RemoveConsoleUsersResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Result of batch removing console users</p>
         * @type {RemoveConsoleUsersRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new RemoveConsoleUsersRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * UpdateEntityPermission request structure.
 * @class
 */
class UpdateEntityPermissionRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Workspace ID</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>Update list, up to 100 entries</p>
         * @type {Array.<PermissionGrantItem> || null}
         */
        this.Grants = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;

        if (params.Grants) {
            this.Grants = new Array();
            for (let z in params.Grants) {
                let obj = new PermissionGrantItem();
                obj.deserialize(params.Grants[z]);
                this.Grants.push(obj);
            }
        }

    }
}

/**
 * GetTables request structure.
 * @class
 */
class GetTablesRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Unique id of the workspace where the API is called. This parameter is required.</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>List of full table names in the format of catalogName.schemaName.tableName. This parameter is required. At least 1 and at most 20 entries are allowed.</p>
         * @type {Array.<string> || null}
         */
        this.FullNames = null;

        /**
         * <p>Data retrieval option. This parameter is optional. It controls whether to return permission information and whether to filter by permission.</p>
         * @type {FetchOption || null}
         */
        this.FetchOption = null;

        /**
         * Data source connection ID. This parameter is optional (a new field in the integrated edition). If it is not empty, the analysis edition path is used, and all FullNames must belong to the same catalog (an additional constraint of the analysis edition). If it is empty/not specified, the professional edition TcLake path is used.
         * @type {string || null}
         */
        this.ConnectionId = null;

        /**
         * Data catalog source. This parameter is optional (a new field in the Setats integrated edition). Valid values: METALAKE (professional edition tclake), CONNECTION (analysis edition Linked Catalog), and SETATS (Setats metadata). Routing priority: Explicitly non-empty CatalogSource > non-empty ConnectionId (treated as CONNECTION) > default METALAKE. If CatalogSource is not empty, ConnectionId will be ignored.
         * @type {string || null}
         */
        this.CatalogSource = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.FullNames = 'FullNames' in params ? params.FullNames : null;

        if (params.FetchOption) {
            let obj = new FetchOption();
            obj.deserialize(params.FetchOption)
            this.FetchOption = obj;
        }
        this.ConnectionId = 'ConnectionId' in params ? params.ConnectionId : null;
        this.CatalogSource = 'CatalogSource' in params ? params.CatalogSource : null;

    }
}

/**
 * SQL script details response.
 * @class
 */
class QueryRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Application ID.</p>
         * @type {string || null}
         */
        this.AppId = null;

        /**
         * <p>Creation timestamp (in milliseconds).</p>
         * @type {string || null}
         */
        this.CreateTime = null;

        /**
         * <p>UIN of the creator of the SQL script.</p>
         * @type {string || null}
         */
        this.CreateUserUin = null;

        /**
         * <p>UIN of the owner of the SQL script.</p>
         * @type {string || null}
         */
        this.InchargeUserUin = null;

        /**
         * <p>Parent folder ID. This parameter is empty for the root directory.</p>
         * @type {string || null}
         */
        this.ParentFolderId = null;

        /**
         * <p>Full path of the node, consisting of the names of all nodes, for example, /aaa/bbb/ccc.sql.</p>
         * @type {string || null}
         */
        this.Path = null;

        /**
         * <p>Permission information.</p>
         * @type {string || null}
         */
        this.Permissions = null;

        /**
         * <p>SQL script configuration.</p>
         * @type {QueryConfig || null}
         */
        this.QueryConfig = null;

        /**
         * <p>SQL script ID.</p>
         * @type {string || null}
         */
        this.QueryId = null;

        /**
         * <p>SQL script name.</p>
         * @type {string || null}
         */
        this.QueryName = null;

        /**
         * <p>Whether it has been published.</p>
         * @type {boolean || null}
         */
        this.ReleaseStatus = null;

        /**
         * <p>Status: active or deleted.</p>
         * @type {string || null}
         */
        this.Status = null;

        /**
         * <p>SQL script storage information.</p>
         * @type {QueryStorage || null}
         */
        this.Storage = null;

        /**
         * <p>Update timestamp (in milliseconds).</p>
         * @type {string || null}
         */
        this.UpdateTime = null;

        /**
         * <p>UIN of the user who last operated the SQL script.</p>
         * @type {string || null}
         */
        this.UpdateUserUin = null;

        /**
         * <p>Workspace ID.</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.AppId = 'AppId' in params ? params.AppId : null;
        this.CreateTime = 'CreateTime' in params ? params.CreateTime : null;
        this.CreateUserUin = 'CreateUserUin' in params ? params.CreateUserUin : null;
        this.InchargeUserUin = 'InchargeUserUin' in params ? params.InchargeUserUin : null;
        this.ParentFolderId = 'ParentFolderId' in params ? params.ParentFolderId : null;
        this.Path = 'Path' in params ? params.Path : null;
        this.Permissions = 'Permissions' in params ? params.Permissions : null;

        if (params.QueryConfig) {
            let obj = new QueryConfig();
            obj.deserialize(params.QueryConfig)
            this.QueryConfig = obj;
        }
        this.QueryId = 'QueryId' in params ? params.QueryId : null;
        this.QueryName = 'QueryName' in params ? params.QueryName : null;
        this.ReleaseStatus = 'ReleaseStatus' in params ? params.ReleaseStatus : null;
        this.Status = 'Status' in params ? params.Status : null;

        if (params.Storage) {
            let obj = new QueryStorage();
            obj.deserialize(params.Storage)
            this.Storage = obj;
        }
        this.UpdateTime = 'UpdateTime' in params ? params.UpdateTime : null;
        this.UpdateUserUin = 'UpdateUserUin' in params ? params.UpdateUserUin : null;
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;

    }
}

/**
 * RemoveWorkspaceUsers response structure.
 * @class
 */
class RemoveWorkspaceUsersResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Result of batch removing workspace users</p>
         * @type {RemoveWorkspaceUsersRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new RemoveWorkspaceUsersRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Response to modifying a console user.
 * @class
 */
class UpdateConsoleUsersRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * Whether the operation is successful
         * @type {boolean || null}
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
        this.Status = 'Status' in params ? params.Status : null;

    }
}

/**
 * ListEntityTypeMetas response structure.
 * @class
 */
class ListEntityTypeMetasResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Result returned by querying entity type metadata.</p>
         * @type {ListEntityTypeMetasRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new ListEntityTypeMetasRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * ListModels request structure.
 * @class
 */
class ListModelsRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Data catalog name</p>
         * @type {string || null}
         */
        this.CatalogName = null;

        /**
         * <p>schema name</p>
         * @type {string || null}
         */
        this.SchemaName = null;

        /**
         * <p>Maximum number of results. Default value: 10. Value range: 1–10000.</p>
         * @type {number || null}
         */
        this.MaxResults = null;

        /**
         * <p>Unique id of the workspace where the API is called</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>Pagination information</p>
         * @type {string || null}
         */
        this.PageToken = null;

        /**
         * <p>Data acquisition option. Optional. Controls whether to return permission information and filter by permission.</p>
         * @type {FetchOption || null}
         */
        this.FetchOption = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.CatalogName = 'CatalogName' in params ? params.CatalogName : null;
        this.SchemaName = 'SchemaName' in params ? params.SchemaName : null;
        this.MaxResults = 'MaxResults' in params ? params.MaxResults : null;
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.PageToken = 'PageToken' in params ? params.PageToken : null;

        if (params.FetchOption) {
            let obj = new FetchOption();
            obj.deserialize(params.FetchOption)
            this.FetchOption = obj;
        }

    }
}

/**
 * Running information of a single iteration of the built-in workflow
 * @class
 */
class InnerWorkflowTaskRunIteration extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Built-in flow running ID</p>
         * @type {string || null}
         */
        this.WorkflowRunId = null;

        /**
         * <p>Iteration serial number</p>
         * @type {string || null}
         */
        this.IterationIndex = null;

        /**
         * <p>Start time in milliseconds.</p>
         * @type {string || null}
         */
        this.RunStartTime = null;

        /**
         * <p>Running end time, unit: timestamp in milliseconds</p>
         * @type {string || null}
         */
        this.RunEndTime = null;

        /**
         * <p>Running state (for reference, see the workflow execution status enumeration)</p>
         * @type {string || null}
         */
        this.RunState = null;

        /**
         * <p>Running time, unit: seconds</p>
         * @type {string || null}
         */
        this.RunCostTime = null;

        /**
         * <p>Running parameter</p>
         * @type {string || null}
         */
        this.WorkflowParams = null;

        /**
         * <p>Error code</p>
         * @type {string || null}
         */
        this.ErrorCodeString = null;

        /**
         * <p>Task operation inside the built-in workflow</p>
         * @type {InnerWorkflowTaskRunIterationBrief || null}
         */
        this.InnerTaskRun = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.WorkflowRunId = 'WorkflowRunId' in params ? params.WorkflowRunId : null;
        this.IterationIndex = 'IterationIndex' in params ? params.IterationIndex : null;
        this.RunStartTime = 'RunStartTime' in params ? params.RunStartTime : null;
        this.RunEndTime = 'RunEndTime' in params ? params.RunEndTime : null;
        this.RunState = 'RunState' in params ? params.RunState : null;
        this.RunCostTime = 'RunCostTime' in params ? params.RunCostTime : null;
        this.WorkflowParams = 'WorkflowParams' in params ? params.WorkflowParams : null;
        this.ErrorCodeString = 'ErrorCodeString' in params ? params.ErrorCodeString : null;

        if (params.InnerTaskRun) {
            let obj = new InnerWorkflowTaskRunIterationBrief();
            obj.deserialize(params.InnerTaskRun)
            this.InnerTaskRun = obj;
        }

    }
}

/**
 * Permission information of the analysis space (for UI display only, not for authentication). Calculated and backfilled by ACL v2 in real time. If the permission service is abnormal, this parameter is null, and the frontend should fall back to the minimum permission.
 * @class
 */
class AnalysisSpacePermissionInfo extends  AbstractModel {
    constructor(){
        super();

        /**
         * Coarse-grained permission. Valid values: USE=use permission, EDIT=edit permission, MANAGE=manage permission.
         * @type {string || null}
         */
        this.Permission = null;

        /**
         * List of fine-grained permission points (currently an empty array).
         * @type {Array.<string> || null}
         */
        this.AuthList = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Permission = 'Permission' in params ? params.Permission : null;
        this.AuthList = 'AuthList' in params ? params.AuthList : null;

    }
}

/**
 * Table information
 * @class
 */
class TableInfo extends  AbstractModel {
    constructor(){
        super();

        /**
         * Table name
         * @type {string || null}
         */
        this.Name = null;

        /**
         * Description.
         * @type {string || null}
         */
        this.Comment = null;

        /**
         * Field information
         * @type {Array.<ColumnInfo> || null}
         */
        this.Columns = null;

        /**
         * Attribute Value
         * @type {Array.<KVPair> || null}
         */
        this.Properties = null;

        /**
         * Partition
         * @type {Array.<Partitioning> || null}
         */
        this.Partitioning = null;

        /**
         * Index.
         * @type {Array.<Index> || null}
         */
        this.Indexes = null;

        /**
         * Editor.
         * @type {Audit || null}
         */
        this.Audit = null;

        /**
         * Table version.
         * @type {string || null}
         */
        this.TableFormat = null;

        /**
         * owner information.
         * @type {MetaOwner || null}
         */
        this.MetaOwner = null;

        /**
         * Globally unique asset ID.
         * @type {string || null}
         */
        this.AssetGuid = null;

        /**
         * Total number of files.
         * @type {string || null}
         */
        this.FilesCount = null;

        /**
         * Total data size.
         * @type {string || null}
         */
        this.FilesSize = null;

        /**
         * Table type

- Managed internal
- External
         * @type {string || null}
         */
        this.TableType = null;

        /**
         * Feature table type. Online: online table. Offline: offline table. Empty string: non-feature table.
         * @type {string || null}
         */
        this.FeatureTableType = null;

        /**
         * Feature table details. This parameter has a value only when `FeatureTableType` is not empty.
         * @type {FeatureTableDetail || null}
         */
        this.FeatureTableDetail = null;

        /**
         * Permissions of the current user on this entity.
         * @type {PermissionDetail || null}
         */
        this.PermissionDetail = null;

        /**
         * List of table-level tags. Returned only when `FetchOption.FetchTags=true` in the request. Not returned by default.
         * @type {Array.<CommonTagInfo> || null}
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
        this.Comment = 'Comment' in params ? params.Comment : null;

        if (params.Columns) {
            this.Columns = new Array();
            for (let z in params.Columns) {
                let obj = new ColumnInfo();
                obj.deserialize(params.Columns[z]);
                this.Columns.push(obj);
            }
        }

        if (params.Properties) {
            this.Properties = new Array();
            for (let z in params.Properties) {
                let obj = new KVPair();
                obj.deserialize(params.Properties[z]);
                this.Properties.push(obj);
            }
        }

        if (params.Partitioning) {
            this.Partitioning = new Array();
            for (let z in params.Partitioning) {
                let obj = new Partitioning();
                obj.deserialize(params.Partitioning[z]);
                this.Partitioning.push(obj);
            }
        }

        if (params.Indexes) {
            this.Indexes = new Array();
            for (let z in params.Indexes) {
                let obj = new Index();
                obj.deserialize(params.Indexes[z]);
                this.Indexes.push(obj);
            }
        }

        if (params.Audit) {
            let obj = new Audit();
            obj.deserialize(params.Audit)
            this.Audit = obj;
        }
        this.TableFormat = 'TableFormat' in params ? params.TableFormat : null;

        if (params.MetaOwner) {
            let obj = new MetaOwner();
            obj.deserialize(params.MetaOwner)
            this.MetaOwner = obj;
        }
        this.AssetGuid = 'AssetGuid' in params ? params.AssetGuid : null;
        this.FilesCount = 'FilesCount' in params ? params.FilesCount : null;
        this.FilesSize = 'FilesSize' in params ? params.FilesSize : null;
        this.TableType = 'TableType' in params ? params.TableType : null;
        this.FeatureTableType = 'FeatureTableType' in params ? params.FeatureTableType : null;

        if (params.FeatureTableDetail) {
            let obj = new FeatureTableDetail();
            obj.deserialize(params.FeatureTableDetail)
            this.FeatureTableDetail = obj;
        }

        if (params.PermissionDetail) {
            let obj = new PermissionDetail();
            obj.deserialize(params.PermissionDetail)
            this.PermissionDetail = obj;
        }

        if (params.Tags) {
            this.Tags = new Array();
            for (let z in params.Tags) {
                let obj = new CommonTagInfo();
                obj.deserialize(params.Tags[z]);
                this.Tags.push(obj);
            }
        }

    }
}

/**
 * git checkout rules
 * @class
 */
class SparseCheckoutConfig extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Whether to enable sparse detect</p>
         * @type {boolean || null}
         */
        this.Enabled = null;

        /**
         * <p>Whether to use cone mode (true recommended for greater efficiency in directory matching)</p>
         * @type {boolean || null}
         */
        this.ConeMode = null;

        /**
         * <p>Sparse checkout path list (for example, ["src/module-a/", "docs/"])</p>
         * @type {Array.<string> || null}
         */
        this.Patterns = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Enabled = 'Enabled' in params ? params.Enabled : null;
        this.ConeMode = 'ConeMode' in params ? params.ConeMode : null;
        this.Patterns = 'Patterns' in params ? params.Patterns : null;

    }
}

/**
 * UpdateWorkspaceRole request structure.
 * @class
 */
class UpdateWorkspaceRoleRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * Workspace ID
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * Role information.
         * @type {RoleBasicInfo || null}
         */
        this.BasicInfo = null;

        /**
         * Feature permission
         * @type {Array.<RolePermission> || null}
         */
        this.Permissions = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;

        if (params.BasicInfo) {
            let obj = new RoleBasicInfo();
            obj.deserialize(params.BasicInfo)
            this.BasicInfo = obj;
        }

        if (params.Permissions) {
            this.Permissions = new Array();
            for (let z in params.Permissions) {
                let obj = new RolePermission();
                obj.deserialize(params.Permissions[z]);
                this.Permissions.push(obj);
            }
        }

    }
}

/**
 * Recycle entity permission response
 * @class
 */
class RevokeEntityPermissionRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * Indicates whether all permissions are recycled successfully.
         * @type {boolean || null}
         */
        this.AllSuccess = null;

        /**
         * Items failed to be recycled.
         * @type {Array.<PermissionFailItem> || null}
         */
        this.FailedItems = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.AllSuccess = 'AllSuccess' in params ? params.AllSuccess : null;

        if (params.FailedItems) {
            this.FailedItems = new Array();
            for (let z in params.FailedItems) {
                let obj = new PermissionFailItem();
                obj.deserialize(params.FailedItems[z]);
                this.FailedItems.push(obj);
            }
        }

    }
}

/**
 * YAML operation response.
 * @class
 */
class YamlOpRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Success.</p>
         * @type {boolean || null}
         */
        this.Success = null;

        /**
         * <p>Message.</p>
         * @type {string || null}
         */
        this.Message = null;

        /**
         * <p>Summary.</p>
         * @type {YamlSummary || null}
         */
        this.Summary = null;

        /**
         * <p>Model.</p>
         * @type {YamlDetail || null}
         */
        this.Model = null;

        /**
         * <p>Dimension.</p>
         * @type {Array.<YamlDetail> || null}
         */
        this.Dimensions = null;

        /**
         * <p>Metric.</p>
         * @type {Array.<YamlDetail> || null}
         */
        this.Metrics = null;

        /**
         * <p>List of model operation results (populated when the YAML uses the "models" array syntax; empty when the YAML uses the singular "model" syntax, in which case read "Model"). "model" and "models" are mutually exclusive within the same YAML; multiple "models" can carry "metrics" (associated via "model_ref") / "dimensions" (decoupled from the model).</p>
         * @type {Array.<YamlDetail> || null}
         */
        this.Models = null;

        /**
         * <p>List of entity operation results (populated when the YAML uses the "entities" array syntax; empty when the YAML uses the singular "entity" syntax). "entity" and "entities" are mutually exclusive within the same YAML and will not appear at the same time.</p>
         * @type {Array.<YamlDetail> || null}
         */
        this.Entities = null;

        /**
         * <p>Async task ID (returned when Async=true; 0 for synchronous operations).</p>
         * @type {string || null}
         */
        this.TaskId = null;

        /**
         * <p>Task status: PENDING/RUNNING/SUCCESS/FAILED.</p>
         * @type {string || null}
         */
        this.TaskStatus = null;

        /**
         * <p>Error summary (non-empty only when the status is FAILED).</p>
         * @type {string || null}
         */
        this.ErrorMessage = null;

        /**
         * <p>Details of objects skipped during Force cascading removal due to reasons such as lack of permissions (design §3.6). The overall status remains Success, but these objects are not removed and are listed here item by item (with readable reasons). This field is populated in both synchronous and equivalent asynchronous responses within budget.</p>
         * @type {Array.<SemanticSkippedOfflineItem> || null}
         */
        this.SkippedOfflineItems = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Success = 'Success' in params ? params.Success : null;
        this.Message = 'Message' in params ? params.Message : null;

        if (params.Summary) {
            let obj = new YamlSummary();
            obj.deserialize(params.Summary)
            this.Summary = obj;
        }

        if (params.Model) {
            let obj = new YamlDetail();
            obj.deserialize(params.Model)
            this.Model = obj;
        }

        if (params.Dimensions) {
            this.Dimensions = new Array();
            for (let z in params.Dimensions) {
                let obj = new YamlDetail();
                obj.deserialize(params.Dimensions[z]);
                this.Dimensions.push(obj);
            }
        }

        if (params.Metrics) {
            this.Metrics = new Array();
            for (let z in params.Metrics) {
                let obj = new YamlDetail();
                obj.deserialize(params.Metrics[z]);
                this.Metrics.push(obj);
            }
        }

        if (params.Models) {
            this.Models = new Array();
            for (let z in params.Models) {
                let obj = new YamlDetail();
                obj.deserialize(params.Models[z]);
                this.Models.push(obj);
            }
        }

        if (params.Entities) {
            this.Entities = new Array();
            for (let z in params.Entities) {
                let obj = new YamlDetail();
                obj.deserialize(params.Entities[z]);
                this.Entities.push(obj);
            }
        }
        this.TaskId = 'TaskId' in params ? params.TaskId : null;
        this.TaskStatus = 'TaskStatus' in params ? params.TaskStatus : null;
        this.ErrorMessage = 'ErrorMessage' in params ? params.ErrorMessage : null;

        if (params.SkippedOfflineItems) {
            this.SkippedOfflineItems = new Array();
            for (let z in params.SkippedOfflineItems) {
                let obj = new SemanticSkippedOfflineItem();
                obj.deserialize(params.SkippedOfflineItems[z]);
                this.SkippedOfflineItems.push(obj);
            }
        }

    }
}

/**
 * List partition
 * @class
 */
class ListPartition extends  AbstractModel {
    constructor(){
        super();

        /**
         * Partition name
         * @type {string || null}
         */
        this.Name = null;

        /**
         * Partition list
         * @type {Array.<Literal> || null}
         */
        this.List = null;

        /**
         * Attribute.
         * @type {Array.<KVPair> || null}
         */
        this.Properties = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Name = 'Name' in params ? params.Name : null;

        if (params.List) {
            this.List = new Array();
            for (let z in params.List) {
                let obj = new Literal();
                obj.deserialize(params.List[z]);
                this.List.push(obj);
            }
        }

        if (params.Properties) {
            this.Properties = new Array();
            for (let z in params.Properties) {
                let obj = new KVPair();
                obj.deserialize(params.Properties[z]);
                this.Properties.push(obj);
            }
        }

    }
}

/**
 * GetWorkspace request structure.
 * @class
 */
class GetWorkspaceRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Workspace ID</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;

    }
}

/**
 * List of console user groups
 * @class
 */
class ListConsoleGroupsRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * User group list.
         * @type {Array.<ConsoleGroupInfo> || null}
         */
        this.Items = null;

        /**
         * Current page
         * @type {number || null}
         */
        this.PageNumber = null;

        /**
         * Page Size
         * @type {number || null}
         */
        this.PageSize = null;

        /**
         * Total number of records
         * @type {number || null}
         */
        this.TotalCount = null;

        /**
         * Total pages
         * @type {number || null}
         */
        this.TotalPageNumber = null;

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
                let obj = new ConsoleGroupInfo();
                obj.deserialize(params.Items[z]);
                this.Items.push(obj);
            }
        }
        this.PageNumber = 'PageNumber' in params ? params.PageNumber : null;
        this.PageSize = 'PageSize' in params ? params.PageSize : null;
        this.TotalCount = 'TotalCount' in params ? params.TotalCount : null;
        this.TotalPageNumber = 'TotalPageNumber' in params ? params.TotalPageNumber : null;

    }
}

/**
 * Get model result.
 * @class
 */
class GetModelRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * Model details.
         * @type {ModelInfo || null}
         */
        this.Model = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }

        if (params.Model) {
            let obj = new ModelInfo();
            obj.deserialize(params.Model)
            this.Model = obj;
        }

    }
}

/**
 * Single result of tag creation (Tags[] element returned by CreateTags)
 * @class
 */
class TagIdRelation extends  AbstractModel {
    constructor(){
        super();

        /**
         * ID of the created tag
         * @type {string || null}
         */
        this.TagId = null;

        /**
         * List of IDs of tag values created under this tag
         * @type {Array.<string> || null}
         */
        this.TagValueIds = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.TagId = 'TagId' in params ? params.TagId : null;
        this.TagValueIds = 'TagValueIds' in params ? params.TagValueIds : null;

    }
}

/**
 * Unified search response parameters.
 * @class
 */
class SearchAssetRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * Result list.
         * @type {Array.<SearchResult> || null}
         */
        this.Items = null;

        /**
         * Pagination token. If it is not empty, it indicates that there is data on the next page, and it is passed as the PageToken parameter.
         * @type {string || null}
         */
        this.NextPageToken = null;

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
                let obj = new SearchResult();
                obj.deserialize(params.Items[z]);
                this.Items.push(obj);
            }
        }
        this.NextPageToken = 'NextPageToken' in params ? params.NextPageToken : null;

    }
}

/**
 * ListFiles request structure.
 * @class
 */
class ListFilesRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Workspace id</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>Parent directory. If left blank, the root node is queried by default.</p>
         * @type {FolderLocator || null}
         */
        this.Parent = null;

        /**
         * <p>Filter by file type</p>
         * @type {Array.<string> || null}
         */
        this.FileTypes = null;

        /**
         * <p>Fuzzy matching by file name</p>
         * @type {string || null}
         */
        this.NameKeyword = null;

        /**
         * <p>Filter by owner UIN. Multiple values are OR-related</p>
         * @type {Array.<string> || null}
         */
        this.OwnerUserUins = null;

        /**
         * <p>Whether to list folders only. Default false.</p>
         * @type {boolean || null}
         */
        this.OnlyFolder = null;

        /**
         * <p>Sorting field list, for example, creation time [{Name: 'CreateTime', Direction: 'DESC'}], file name [{Name: 'Name', Direction: 'ASC'}]</p>
         * @type {Array.<OrderBy> || null}
         */
        this.OrderBys = null;

        /**
         * <p>Page number. Default value: 1. Minimum value: 1.</p>
         * @type {number || null}
         */
        this.PageNumber = null;

        /**
         * <p>Entries per page. Default: 10. Minimum value: 10. Maximum value: 100</p><p>Value range: [10, 100]</p>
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
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;

        if (params.Parent) {
            let obj = new FolderLocator();
            obj.deserialize(params.Parent)
            this.Parent = obj;
        }
        this.FileTypes = 'FileTypes' in params ? params.FileTypes : null;
        this.NameKeyword = 'NameKeyword' in params ? params.NameKeyword : null;
        this.OwnerUserUins = 'OwnerUserUins' in params ? params.OwnerUserUins : null;
        this.OnlyFolder = 'OnlyFolder' in params ? params.OnlyFolder : null;

        if (params.OrderBys) {
            this.OrderBys = new Array();
            for (let z in params.OrderBys) {
                let obj = new OrderBy();
                obj.deserialize(params.OrderBys[z]);
                this.OrderBys.push(obj);
            }
        }
        this.PageNumber = 'PageNumber' in params ? params.PageNumber : null;
        this.PageSize = 'PageSize' in params ? params.PageSize : null;

    }
}

/**
 * ListTableNames response structure.
 * @class
 */
class ListTableNamesResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Response result</p>
         * @type {ListTableNamesRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new ListTableNamesRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Item-by-item results of the batch asynchronous operation.
 * @class
 */
class AsyncActionRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * List of results for multiple operation items.
         * @type {Array.<RunActionBrief> || null}
         */
        this.ActionResults = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }

        if (params.ActionResults) {
            this.ActionResults = new Array();
            for (let z in params.ActionResults) {
                let obj = new RunActionBrief();
                obj.deserialize(params.ActionResults[z]);
                this.ActionResults.push(obj);
            }
        }

    }
}

/**
 * CreateLocation response structure.
 * @class
 */
class CreateLocationResponse extends  AbstractModel {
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
 * Asynchronous file operation information of the Workspace passed through by OneFlow; the job status is persisted and maintained by the Workspace.
 * @class
 */
class AsyncOperation extends  AbstractModel {
    constructor(){
        super();

        /**
         * Indicates whether to execute asynchronously. The value is true when creating by ZIP decompression.
         * @type {boolean || null}
         */
        this.IsAsync = null;

        /**
         * Asynchronous job ID persisted by the Workspace, used to query the job progress.
         * @type {string || null}
         */
        this.JobId = null;

        /**
         * Idempotency and link tracing identifier generated by the caller for submission.
         * @type {string || null}
         */
        this.OperationId = null;

        /**
         * Asynchronous job status: 0 - unspecified, 1 - accepted, 2 - decompressing, 3 - callback processing, 4 - succeeded, 5 - partially failed, 6 - failed.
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
        this.IsAsync = 'IsAsync' in params ? params.IsAsync : null;
        this.JobId = 'JobId' in params ? params.JobId : null;
        this.OperationId = 'OperationId' in params ? params.OperationId : null;
        this.Status = 'Status' in params ? params.Status : null;

    }
}

/**
 * UpdateWorkflow request structure.
 * @class
 */
class UpdateWorkflowRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Workspace ID, which can be obtained through ListWorkspaces. Required.</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>ID of the workflow to update, which can be obtained through ListWorkflows. Required.</p>
         * @type {string || null}
         */
        this.WorkflowId = null;

        /**
         * <p>List of field names to clear, used to reset the specified fields to empty.</p>
         * @type {Array.<string> || null}
         */
        this.FieldToRemoveList = null;

        /**
         * <p>Updated workflow configuration. Only the parts that need to be changed are required.</p>
         * @type {Workflow || null}
         */
        this.NewSetting = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.WorkflowId = 'WorkflowId' in params ? params.WorkflowId : null;
        this.FieldToRemoveList = 'FieldToRemoveList' in params ? params.FieldToRemoveList : null;

        if (params.NewSetting) {
            let obj = new Workflow();
            obj.deserialize(params.NewSetting)
            this.NewSetting = obj;
        }

    }
}

/**
 * UpdateTableColumn response structure.
 * @class
 */
class UpdateTableColumnResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Response result</p>
         * @type {UpdateTableColumnRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new UpdateTableColumnRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Dictionary dimension information associated with the field. Only dimension associations of the DICT (dictionary dimension) type are returned.
 * @class
 */
class DictDimensionInfo extends  AbstractModel {
    constructor(){
        super();

        /**
         * Associated standard dictionary code ID.
         * @type {string || null}
         */
        this.DictCodeId = null;

        /**
         * List of dictionary items (key-value mapping).
         * @type {Array.<DictItem> || null}
         */
        this.DictItems = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.DictCodeId = 'DictCodeId' in params ? params.DictCodeId : null;

        if (params.DictItems) {
            this.DictItems = new Array();
            for (let z in params.DictItems) {
                let obj = new DictItem();
                obj.deserialize(params.DictItems[z]);
                this.DictItems.push(obj);
            }
        }

    }
}

/**
 * UpdateModelVersion request structure.
 * @class
 */
class UpdateModelVersionRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Catalog name. This parameter is required.</p>
         * @type {string || null}
         */
        this.CatalogName = null;

        /**
         * <p>Schema name. This parameter is required.</p>
         * @type {string || null}
         */
        this.SchemaName = null;

        /**
         * <p>Model name. This parameter is required.</p>
         * @type {string || null}
         */
        this.ModelName = null;

        /**
         * <p>Model version. This parameter is required.</p>
         * @type {number || null}
         */
        this.ModelVersion = null;

        /**
         * <p>Unique id of the workspace where the call is made. This parameter is required.</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>Alias to add. This parameter is optional.</p>
         * @type {Array.<string> || null}
         */
        this.AddedAliases = null;

        /**
         * <p>Alias to remove. This parameter is optional.</p>
         * @type {Array.<string> || null}
         */
        this.RemovedAliases = null;

        /**
         * <p>New comment. This parameter is optional. If it is empty, the comment will not be modified.</p>
         * @type {string || null}
         */
        this.NewComment = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.CatalogName = 'CatalogName' in params ? params.CatalogName : null;
        this.SchemaName = 'SchemaName' in params ? params.SchemaName : null;
        this.ModelName = 'ModelName' in params ? params.ModelName : null;
        this.ModelVersion = 'ModelVersion' in params ? params.ModelVersion : null;
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.AddedAliases = 'AddedAliases' in params ? params.AddedAliases : null;
        this.RemovedAliases = 'RemovedAliases' in params ? params.RemovedAliases : null;
        this.NewComment = 'NewComment' in params ? params.NewComment : null;

    }
}

/**
 * wrapper for modifying security specifications (distinguishes between not passed and explicitly cleared). If this field is not passed = the original value is retained. If an empty array is passed = it is explicitly cleared. If a non-empty value is passed = it is overwritten and updated.
 * @class
 */
class UpdateSecurityTypes extends  AbstractModel {
    constructor(){
        super();

        /**
         * List of security specifications (overwrite update; empty array = explicitly cleared). Valid values: PII / GDPR / HIPAA / PCI-DSS / CCPA / PDPA.
         * @type {Array.<string> || null}
         */
        this.SecurityTypes = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.SecurityTypes = 'SecurityTypes' in params ? params.SecurityTypes : null;

    }
}

/**
 * BatchAttachAssetTag request structure.
 * @class
 */
class BatchAttachAssetTagRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Workspace ID (required).</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>List of batch tagging requests. Each item specifies an asset and its tag information.</p>
         * @type {Array.<AttachAssetTagItem> || null}
         */
        this.Items = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;

        if (params.Items) {
            this.Items = new Array();
            for (let z in params.Items) {
                let obj = new AttachAssetTagItem();
                obj.deserialize(params.Items[z]);
                this.Items.push(obj);
            }
        }

    }
}

/**
 * Field-level tag item.
 * @class
 */
class AssetFieldTagInfo extends  AbstractModel {
    constructor(){
        super();

        /**
         * Tag ID. Special value: -1 indicates clearing the tag, and the server clears all field tags under this FieldName.
         * @type {number || null}
         */
        this.TagId = null;

        /**
         * Tag name.
         * @type {string || null}
         */
        this.TagName = null;

        /**
         * Tag type. Valid values: 1-governance tag, 2-custom tag, 3-attribute tag, 4-desensitization tag.
         * @type {number || null}
         */
        this.Type = null;

        /**
         * Field name.
         * @type {string || null}
         */
        this.FieldName = null;

        /**
         * Field type, such as string and int.
         * @type {string || null}
         */
        this.FieldType = null;

        /**
         * Tag value ID. For attribute tags, it can be 0.
         * @type {number || null}
         */
        this.TagValueId = null;

        /**
         * Tag value. Required for non-desensitization tags.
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
        this.TagName = 'TagName' in params ? params.TagName : null;
        this.Type = 'Type' in params ? params.Type : null;
        this.FieldName = 'FieldName' in params ? params.FieldName : null;
        this.FieldType = 'FieldType' in params ? params.FieldType : null;
        this.TagValueId = 'TagValueId' in params ? params.TagValueId : null;
        this.TagValue = 'TagValue' in params ? params.TagValue : null;

    }
}

/**
 * KillWorkflowRun response structure.
 * @class
 */
class KillWorkflowRunResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Response content of terminating a workflow run.</p>
         * @type {AsyncActionRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new AsyncActionRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * DeleteFolder request structure.
 * @class
 */
class DeleteFolderRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Workspace id</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>Folder to be deleted</p>
         * @type {FolderLocator || null}
         */
        this.Folder = null;

        /**
         * <p>Soft deletion or hard delete from the recycle bin</p><p>Enumeration values:</p><ul><li>false: Soft delete to the recycle bin</li><li>true: Hard delete from the recycle bin</li></ul>
         * @type {boolean || null}
         */
        this.ForceDelete = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;

        if (params.Folder) {
            let obj = new FolderLocator();
            obj.deserialize(params.Folder)
            this.Folder = obj;
        }
        this.ForceDelete = 'ForceDelete' in params ? params.ForceDelete : null;

    }
}

/**
 * Model list response.
 * @class
 */
class ListModelsRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * This API is used to obtain the model list.
         * @type {Array.<ModelInfo> || null}
         */
        this.Items = null;

        /**
         * Total number.
         * @type {string || null}
         */
        this.TotalCount = null;

        /**
         * Pagination token.
         * @type {string || null}
         */
        this.NextPageToken = null;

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
                let obj = new ModelInfo();
                obj.deserialize(params.Items[z]);
                this.Items.push(obj);
            }
        }
        this.TotalCount = 'TotalCount' in params ? params.TotalCount : null;
        this.NextPageToken = 'NextPageToken' in params ? params.NextPageToken : null;

    }
}

/**
 * Response to adding console users
 * @class
 */
class AddConsoleUsersRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Whether the operation is successful</p>
         * @type {boolean || null}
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
        this.Status = 'Status' in params ? params.Status : null;

    }
}

/**
 * Response for folder update
 * @class
 */
class UpdateFolderRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Result of updating the folder. true: Success</p>
         * @type {boolean || null}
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
        this.Status = 'Status' in params ? params.Status : null;

    }
}

/**
 * Node tree.
 * @class
 */
class NodeTreeVO extends  AbstractModel {
    constructor(){
        super();

        /**
         * Node list
         * @type {Array.<NodeVO> || null}
         */
        this.NodeList = null;

        /**
         * Connection list.
         * @type {Array.<EdgeVO> || null}
         */
        this.EdgeList = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }

        if (params.NodeList) {
            this.NodeList = new Array();
            for (let z in params.NodeList) {
                let obj = new NodeVO();
                obj.deserialize(params.NodeList[z]);
                this.NodeList.push(obj);
            }
        }

        if (params.EdgeList) {
            this.EdgeList = new Array();
            for (let z in params.EdgeList) {
                let obj = new EdgeVO();
                obj.deserialize(params.EdgeList[z]);
                this.EdgeList.push(obj);
            }
        }

    }
}

/**
 * Result of obtaining the list of published SQL scripts.
 * @class
 */
class ListReleasedQueriesRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * List of published SQL scripts.
         * @type {Array.<ReleasedQuery> || null}
         */
        this.Items = null;

        /**
         * Page number
         * @type {number || null}
         */
        this.PageNumber = null;

        /**
         * Number of entries per page.
         * @type {number || null}
         */
        this.PageSize = null;

        /**
         * Total number
         * @type {string || null}
         */
        this.TotalCount = null;

        /**
         * Total number of pages.
         * @type {string || null}
         */
        this.TotalPageNumber = null;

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
                let obj = new ReleasedQuery();
                obj.deserialize(params.Items[z]);
                this.Items.push(obj);
            }
        }
        this.PageNumber = 'PageNumber' in params ? params.PageNumber : null;
        this.PageSize = 'PageSize' in params ? params.PageSize : null;
        this.TotalCount = 'TotalCount' in params ? params.TotalCount : null;
        this.TotalPageNumber = 'TotalPageNumber' in params ? params.TotalPageNumber : null;

    }
}

/**
 * Failed permission operation items (aligned with platform_business.FailItem{UserEntityPermission + FailReason}).
 * @class
 */
class PermissionFailItem extends  AbstractModel {
    constructor(){
        super();

        /**
         * Failed authorization item.
         * @type {PermissionGrantItem || null}
         */
        this.Grant = null;

        /**
         * Failure cause.
         * @type {string || null}
         */
        this.FailReason = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }

        if (params.Grant) {
            let obj = new PermissionGrantItem();
            obj.deserialize(params.Grant)
            this.Grant = obj;
        }
        this.FailReason = 'FailReason' in params ? params.FailReason : null;

    }
}

/**
 * GetFile request structure.
 * @class
 */
class GetFileRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Workspace ID. Source: WorkspaceId returned by the ListWorkspaces API.</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>File ID. Source: FileId returned by the CreateFile / ListFiles API. Either this parameter or FilePath must be specified.</p>
         * @type {string || null}
         */
        this.FileId = null;

        /**
         * <p>File type. Valid values: FILE (regular file/script), NOTEBOOK_FILE (Notebook), SQL_FILE (SQL file). Corresponds to EntityType in common/domain/entity.proto.</p>
         * @type {string || null}
         */
        this.FileType = null;

        /**
         * <p>Indicates whether to return file content. If true, Storage.Content returns base64-encoded content. Default value: false.</p>
         * @type {boolean || null}
         */
        this.IncludeContent = null;

        /**
         * <p>File version ID. Source: VersionId returned by the ListFileVersions API. If not specified, the latest version is read.</p>
         * @type {string || null}
         */
        this.VersionId = null;

        /**
         * <p>Full file path, starting with /, for example, /etl/daily/demo.ipynb. Either this parameter or FileId must be specified.</p>
         * @type {string || null}
         */
        this.FilePath = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.FileId = 'FileId' in params ? params.FileId : null;
        this.FileType = 'FileType' in params ? params.FileType : null;
        this.IncludeContent = 'IncludeContent' in params ? params.IncludeContent : null;
        this.VersionId = 'VersionId' in params ? params.VersionId : null;
        this.FilePath = 'FilePath' in params ? params.FilePath : null;

    }
}

/**
 * Files referenced in scheduled task prompts
 * @class
 */
class ScheduledTaskFile extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>File identifier, consistent with the FileId in the placeholder [file:FileId/Name] in the Prompt; Only [A-Za-z0-9._-] is supported</p>
         * @type {string || null}
         */
        this.FileId = null;

        /**
         * <p>File name, consistent with the Name in the placeholder [file:FileId/Name] in the Prompt</p>
         * @type {string || null}
         */
        this.Name = null;

        /**
         * <p>Downloadable COS URL (signature allowed), used only for one-time writing to the sandbox</p>
         * @type {string || null}
         */
        this.CosUrl = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.FileId = 'FileId' in params ? params.FileId : null;
        this.Name = 'Name' in params ? params.Name : null;
        this.CosUrl = 'CosUrl' in params ? params.CosUrl : null;

    }
}

/**
 * ListReleasedQueries response structure.
 * @class
 */
class ListReleasedQueriesResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Response result of getting the list of released SQL scripts</p>
         * @type {ListReleasedQueriesRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new ListReleasedQueriesRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * CreateScheduledTask request structure.
 * @class
 */
class CreateScheduledTaskRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Workspace ID</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>Task name, up to 256 characters</p>
         * @type {string || null}
         */
        this.Name = null;

        /**
         * <p>Task prompt</p>
         * @type {string || null}
         */
        this.Prompt = null;

        /**
         * <p>Six-field cron expression</p>
         * @type {string || null}
         */
        this.Schedule = null;

        /**
         * <p>Session type: 1=data analysis, 2=data engineering</p>
         * @type {number || null}
         */
        this.SessionType = null;

        /**
         * <p>Scheduling type: 1=daily, 2=interval, 3=once</p>
         * @type {number || null}
         */
        this.ScheduleType = null;

        /**
         * <p>Analysis space ID associated with the data analysis task</p>
         * @type {string || null}
         */
        this.AnalysisSpaceId = null;

        /**
         * <p>List of skill IDs</p>
         * @type {string || null}
         */
        this.SkillIds = null;

        /**
         * <p>Model ID</p>
         * @type {string || null}
         */
        this.ModelId = null;

        /**
         * <p>Millisecond timestamp string of local midnight in the Shanghai time zone; 0 means not passed</p>
         * @type {string || null}
         */
        this.StartTime = null;

        /**
         * <p>Millisecond timestamp string of local midnight in the Shanghai time zone; 0 means not passed</p>
         * @type {string || null}
         */
        this.EndTime = null;

        /**
         * <p>List of MCP IDs (mcpconnectionid)</p>
         * @type {string || null}
         */
        this.MCPIds = null;

        /**
         * <p>List of files newly uploaded this time, referenced in the Prompt through the placeholder [file:FileId/Name]; Written once to the task sandbox /root/uploads/{FileId}/{Name} upon creation, and not stored in the database.</p>
         * @type {Array.<ScheduledTaskFile> || null}
         */
        this.Files = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.Name = 'Name' in params ? params.Name : null;
        this.Prompt = 'Prompt' in params ? params.Prompt : null;
        this.Schedule = 'Schedule' in params ? params.Schedule : null;
        this.SessionType = 'SessionType' in params ? params.SessionType : null;
        this.ScheduleType = 'ScheduleType' in params ? params.ScheduleType : null;
        this.AnalysisSpaceId = 'AnalysisSpaceId' in params ? params.AnalysisSpaceId : null;
        this.SkillIds = 'SkillIds' in params ? params.SkillIds : null;
        this.ModelId = 'ModelId' in params ? params.ModelId : null;
        this.StartTime = 'StartTime' in params ? params.StartTime : null;
        this.EndTime = 'EndTime' in params ? params.EndTime : null;
        this.MCPIds = 'MCPIds' in params ? params.MCPIds : null;

        if (params.Files) {
            this.Files = new Array();
            for (let z in params.Files) {
                let obj = new ScheduledTaskFile();
                obj.deserialize(params.Files[z]);
                this.Files.push(obj);
            }
        }

    }
}

/**
 * Queries the list of workspace roles.
 * @class
 */
class ListWorkspaceRolesRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>List of characters.</p>
         * @type {Array.<Role> || null}
         */
        this.Items = null;

        /**
         * <p>Current page number</p>
         * @type {number || null}
         */
        this.PageNumber = null;

        /**
         * <p>Page size</p>
         * @type {number || null}
         */
        this.PageSize = null;

        /**
         * <p>Total number of records</p>
         * @type {number || null}
         */
        this.TotalCount = null;

        /**
         * <p>Total number of pages</p>
         * @type {number || null}
         */
        this.TotalPageNumber = null;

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
                let obj = new Role();
                obj.deserialize(params.Items[z]);
                this.Items.push(obj);
            }
        }
        this.PageNumber = 'PageNumber' in params ? params.PageNumber : null;
        this.PageSize = 'PageSize' in params ? params.PageSize : null;
        this.TotalCount = 'TotalCount' in params ? params.TotalCount : null;
        this.TotalPageNumber = 'TotalPageNumber' in params ? params.TotalPageNumber : null;

    }
}

/**
 * UpdateWorkspace request structure.
 * @class
 */
class UpdateWorkspaceRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Workspace ID</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>Workspace name, max_len=128</p>
         * @type {string || null}
         */
        this.WorkspaceName = null;

        /**
         * <p>Workspace description, max_len=300</p>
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
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.WorkspaceName = 'WorkspaceName' in params ? params.WorkspaceName : null;
        this.Description = 'Description' in params ? params.Description : null;

    }
}

/**
 * UpdateSchema request structure.
 * @class
 */
class UpdateSchemaRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Data catalog name. Required.</p>
         * @type {string || null}
         */
        this.CatalogName = null;

        /**
         * <p>schema name. Required.</p>
         * @type {string || null}
         */
        this.SchemaName = null;

        /**
         * <p>Unique id of the workspace where the call is made. Required.</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>New description. Optional. If empty, the comment is not modified.</p>
         * @type {string || null}
         */
        this.NewComment = null;

        /**
         * <p>Data source connection ID. Optional. The analytics edition catalog does not support write operations. If a non-empty value is passed, an error is returned. You can obtain the ID through ListConnections.</p>
         * @type {string || null}
         */
        this.ConnectionId = null;

        /**
         * <p>Data catalog source. Optional (new field added for Setats fusion). Valid values: METALAKE (pro edition tclake) / CONNECTION (analytics edition Linked Catalog) / SETATS (Setats metadata). Routing priority: Explicit non-empty CatalogSource &gt; Non-empty ConnectionId (treated as CONNECTION) &gt; Default METALAKE. If CatalogSource is not empty, ConnectionId is ignored.</p>
         * @type {string || null}
         */
        this.CatalogSource = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.CatalogName = 'CatalogName' in params ? params.CatalogName : null;
        this.SchemaName = 'SchemaName' in params ? params.SchemaName : null;
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.NewComment = 'NewComment' in params ? params.NewComment : null;
        this.ConnectionId = 'ConnectionId' in params ? params.ConnectionId : null;
        this.CatalogSource = 'CatalogSource' in params ? params.CatalogSource : null;

    }
}

/**
 * CreateExperiment request structure.
 * @class
 */
class CreateExperimentRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Workspace ID (required), which can be obtained through the ListWorkspaces API.</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>Experiment name (required), unique within the same workspace</p>
         * @type {string || null}
         */
        this.Name = null;

        /**
         * <p>Experiment type (required). Valid values: MACHINE_LEARNING (machine learning) / CLASSIFICATION (classification) / REGRESSION (regression) / FORECASTING (time series forecasting) / AGENT (agent). If any other value is passed, InvalidParameter.ExperimentTypeInvalid will be returned.</p>
         * @type {string || null}
         */
        this.Type = null;

        /**
         * <p>Experiment description (optional). Recommended length: no more than 1024 characters.</p>
         * @type {string || null}
         */
        this.Description = null;

        /**
         * <p>Folder node ID in the Studio directory tree, that is, the directory node where the experiment is located. It can be obtained through the ListFiles API.</p>
         * @type {string || null}
         */
        this.StudioId = null;

        /**
         * <p>List of experiment tags (optional). Both keys and values are strings.</p>
         * @type {Array.<ExperimentTag> || null}
         */
        this.Tags = null;

        /**
         * <p>AutoML configuration (optional, required only when Type is CLASSIFICATION/REGRESSION/FORECASTING), including evaluation metrics, search space, maximum runtime/trials/concurrency, etc.</p>
         * @type {AutoMlConf || null}
         */
        this.AutoMlConf = null;

        /**
         * <p>Training data configuration (optional, required only for AutoML experiments), specifying the training data table (in the Catalog.Schema.Table format) and the target label column.</p>
         * @type {TrainingData || null}
         */
        this.TrainingData = null;

        /**
         * <p>Compute resource group ID (optional), specifying the compute resources used for experiment running. It can be obtained through the ListComputeResourceOptions API.</p>
         * @type {string || null}
         */
        this.ResourceGroupId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.Name = 'Name' in params ? params.Name : null;
        this.Type = 'Type' in params ? params.Type : null;
        this.Description = 'Description' in params ? params.Description : null;
        this.StudioId = 'StudioId' in params ? params.StudioId : null;

        if (params.Tags) {
            this.Tags = new Array();
            for (let z in params.Tags) {
                let obj = new ExperimentTag();
                obj.deserialize(params.Tags[z]);
                this.Tags.push(obj);
            }
        }

        if (params.AutoMlConf) {
            let obj = new AutoMlConf();
            obj.deserialize(params.AutoMlConf)
            this.AutoMlConf = obj;
        }

        if (params.TrainingData) {
            let obj = new TrainingData();
            obj.deserialize(params.TrainingData)
            this.TrainingData = obj;
        }
        this.ResourceGroupId = 'ResourceGroupId' in params ? params.ResourceGroupId : null;

    }
}

/**
 * DeleteSchema response structure.
 * @class
 */
class DeleteSchemaResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * Operation result.
         * @type {DeleteSchemaRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new DeleteSchemaRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * DeleteWorkspaceRole response structure.
 * @class
 */
class DeleteWorkspaceRoleResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * Result of deleting a workspace role
         * @type {DeleteWorkspaceRoleResult || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new DeleteWorkspaceRoleResult();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Create experiment response
 * @class
 */
class CreateExperimentRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * ID of the created experiment
         * @type {string || null}
         */
        this.ExperimentId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.ExperimentId = 'ExperimentId' in params ? params.ExperimentId : null;

    }
}

/**
 * ListCatalogNames response structure.
 * @class
 */
class ListCatalogNamesResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Response result</p>
         * @type {ListCatalogNamesRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new ListCatalogNamesRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Enumeration item statistics (such as the quantity distribution of running statuses and error codes)
 * @class
 */
class ScheduleBizEnumBrief extends  AbstractModel {
    constructor(){
        super();

        /**
         * Enumeration tag key
         * @type {string || null}
         */
        this.LabelKey = null;

        /**
         * Enumeration tag value
         * @type {string || null}
         */
        this.LabelValue = null;

        /**
         * Number of enumeration item statistics
         * @type {number || null}
         */
        this.Count = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.LabelKey = 'LabelKey' in params ? params.LabelKey : null;
        this.LabelValue = 'LabelValue' in params ? params.LabelValue : null;
        this.Count = 'Count' in params ? params.Count : null;

    }
}

/**
 * Experiment tag.
 * @class
 */
class ExperimentTag extends  AbstractModel {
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
 * CreateSchema response structure.
 * @class
 */
class CreateSchemaResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * schema information
         * @type {CreateSchemaRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new CreateSchemaRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * CreateFolder response structure.
 * @class
 */
class CreateFolderResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Folder creation result</p>
         * @type {CreateFolderRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new CreateFolderRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * ListWorkflowsRsp
 * @class
 */
class ListWorkflowsRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * Current page
         * @type {number || null}
         */
        this.PageNumber = null;

        /**
         * Page size
         * @type {number || null}
         */
        this.PageSize = null;

        /**
         * Total number of records
         * @type {number || null}
         */
        this.TotalCount = null;

        /**
         * Total pages
         * @type {number || null}
         */
        this.TotalPageNumber = null;

        /**
         * Workflow list
         * @type {Array.<WorkflowBrief> || null}
         */
        this.Items = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.PageNumber = 'PageNumber' in params ? params.PageNumber : null;
        this.PageSize = 'PageSize' in params ? params.PageSize : null;
        this.TotalCount = 'TotalCount' in params ? params.TotalCount : null;
        this.TotalPageNumber = 'TotalPageNumber' in params ? params.TotalPageNumber : null;

        if (params.Items) {
            this.Items = new Array();
            for (let z in params.Items) {
                let obj = new WorkflowBrief();
                obj.deserialize(params.Items[z]);
                this.Items.push(obj);
            }
        }

    }
}

/**
 * Response to querying the list of authorized entities.
 * @class
 */
class ListEntityPermissionsRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * List of granted permissions.
         * @type {Array.<PermissionGrant> || null}
         */
        this.Items = null;

        /**
         * Current page
         * @type {number || null}
         */
        this.PageNumber = null;

        /**
         * Entries Per Page
         * @type {number || null}
         */
        this.PageSize = null;

        /**
         * Total number of entries.
         * @type {number || null}
         */
        this.TotalCount = null;

        /**
         * Total pages
         * @type {number || null}
         */
        this.TotalPageNumber = null;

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
                let obj = new PermissionGrant();
                obj.deserialize(params.Items[z]);
                this.Items.push(obj);
            }
        }
        this.PageNumber = 'PageNumber' in params ? params.PageNumber : null;
        this.PageSize = 'PageSize' in params ? params.PageSize : null;
        this.TotalCount = 'TotalCount' in params ? params.TotalCount : null;
        this.TotalPageNumber = 'TotalPageNumber' in params ? params.TotalPageNumber : null;

    }
}

/**
 * Sensitive tags bound to the desensitization policy (simplified view). Compared with the general CommonTagInfo, only three fields necessary from the policy perspective are retained to avoid serialization redundancy. Type is fixed to 4 (DESENSITIZATION_LABEL).</p>
 * @class
 */
class DataMaskLabelInfo extends  AbstractModel {
    constructor(){
        super();

        /**
         * Sensitive tag ID, corresponding to catalog-manager meta_biz_label.id.
         * @type {string || null}
         */
        this.LabelId = null;

        /**
         * Sensitive tag name, corresponding to catalog-manager meta_biz_label.name.
         * @type {string || null}
         */
        this.LabelName = null;

        /**
         * Tag type. Fixed value: 4 (DESENSITIZATION_LABEL). See enum LabelType: 1=business tag, 2=technical tag, 3=classification tag, 4=desensitization tag.
         * @type {number || null}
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
        this.LabelId = 'LabelId' in params ? params.LabelId : null;
        this.LabelName = 'LabelName' in params ? params.LabelName : null;
        this.Type = 'Type' in params ? params.Type : null;

    }
}

/**
 * DeleteTable request structure.
 * @class
 */
class DeleteTableRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * Data catalog name
         * @type {string || null}
         */
        this.CatalogName = null;

        /**
         * Database name
         * @type {string || null}
         */
        this.SchemaName = null;

        /**
         * Table name
         * @type {string || null}
         */
        this.TableName = null;

        /**
         * Unique id of the workspace where the call is made.
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * Data source connection ID. Optional (new field in the integrated edition). The analytics edition catalog does not support table deletion. If a non-null value is passed, the server returns the ANA_CATALOG_NOT_SUPPORTED error.
         * @type {string || null}
         */
        this.ConnectionId = null;

        /**
         * Data catalog source. Optional (new field in the Setats integrated edition). Valid values: METALAKE (professional edition tclake) / CONNECTION (analytics edition Linked Catalog) / SETATS (Setats metadata). Routing priority: Explicit non-null CatalogSource > non-null ConnectionId (treated as CONNECTION) > default METALAKE. If CatalogSource is not null, ConnectionId will be ignored.
         * @type {string || null}
         */
        this.CatalogSource = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.CatalogName = 'CatalogName' in params ? params.CatalogName : null;
        this.SchemaName = 'SchemaName' in params ? params.SchemaName : null;
        this.TableName = 'TableName' in params ? params.TableName : null;
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.ConnectionId = 'ConnectionId' in params ? params.ConnectionId : null;
        this.CatalogSource = 'CatalogSource' in params ? params.CatalogSource : null;

    }
}

/**
 * ListWorkspaceGroupUsers response structure.
 * @class
 */
class ListWorkspaceGroupUsersResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Response result</p>
         * @type {ListWorkspaceGroupUsersRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new ListWorkspaceGroupUsersRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * DeleteWorkspaceRole request structure.
 * @class
 */
class DeleteWorkspaceRoleRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * Workspace ID
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * Role ID, which can be obtained through the ListWorkspaceRoles API.
         * @type {string || null}
         */
        this.RoleId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.RoleId = 'RoleId' in params ? params.RoleId : null;

    }
}

/**
 * AddConsoleUsers request structure.
 * @class
 */
class AddConsoleUsersRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>List of role IDs, which can be obtained through the ListConsoleRoles API.</p><p>Valid values:</p><ul><li>2001: Console administrator</li><li>2002: Console member</li></ul>
         * @type {Array.<string> || null}
         */
        this.RoleIds = null;

        /**
         * <p>List of user UINs. A maximum of 100 UINs can be passed in at a time. Either this parameter or UserNames must be passed in. If both are passed in or neither is passed in, an error will be returned. Only accounts that already exist in CAM can be added.</p>
         * @type {Array.<string> || null}
         */
        this.UserUins = null;

        /**
         * <p>List of SSO account names for the roles to create. Either this parameter or UserUins must be passed in. If both are passed in or neither is passed in, an error will be returned.</p><p>Input limits: Letters, digits, and the characters +=,.@-_. A maximum of 64 characters.</p>
         * @type {Array.<string> || null}
         */
        this.UserNames = null;

        /**
         * <p>Cam role ID</p><p>ID of the role whose identity provider type is SAML and that supports console login. You can call the GetRole API to obtain the Role ID: https://www.tencentcloud.com/document/product/598/36221?from_cn_redirect=1</p>
         * @type {string || null}
         */
        this.CamRoleId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.RoleIds = 'RoleIds' in params ? params.RoleIds : null;
        this.UserUins = 'UserUins' in params ? params.UserUins : null;
        this.UserNames = 'UserNames' in params ? params.UserNames : null;
        this.CamRoleId = 'CamRoleId' in params ? params.CamRoleId : null;

    }
}

/**
 * Task retry policy
 * @class
 */
class TaskRetryStrategy extends  AbstractModel {
    constructor(){
        super();

        /**
         * Maximum number of retries. Default value: 3.
         * @type {number || null}
         */
        this.MaxRetryTimes = null;

        /**
         * Waiting time between retries. Default value: 5.
         * @type {number || null}
         */
        this.RetryBetweenWaitTime = null;

        /**
         * Unit of the waiting time between retries
Milliseconds: MILLISECOND. Seconds: SECOND. Minutes (default): MINUTE. Hours: HOUR.
         * @type {string || null}
         */
        this.RetryBetweenWaitTimeUnit = null;

        /**
         * Retry switch when a task fails. Default value: true.
         * @type {boolean || null}
         */
        this.TaskRunFailureRetrySwitch = null;

        /**
         * Retry switch when a task times out. Default value: false.
         * @type {boolean || null}
         */
        this.TaskRunTimeoutRetrySwitch = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.MaxRetryTimes = 'MaxRetryTimes' in params ? params.MaxRetryTimes : null;
        this.RetryBetweenWaitTime = 'RetryBetweenWaitTime' in params ? params.RetryBetweenWaitTime : null;
        this.RetryBetweenWaitTimeUnit = 'RetryBetweenWaitTimeUnit' in params ? params.RetryBetweenWaitTimeUnit : null;
        this.TaskRunFailureRetrySwitch = 'TaskRunFailureRetrySwitch' in params ? params.TaskRunFailureRetrySwitch : null;
        this.TaskRunTimeoutRetrySwitch = 'TaskRunTimeoutRetrySwitch' in params ? params.TaskRunTimeoutRetrySwitch : null;

    }
}

/**
 * CreateAnalysisSpace response parameters structure (only the Key is returned; for details, call GetAnalysisSpace).
 * @class
 */
class CreateAnalysisSpaceRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * Unique identifier of the created analysis space. Save this value for subsequent calls to GetAnalysisSpace, UpdateAnalysisSpace, DeleteAnalysisSpace, and resource binding APIs.
         * @type {string || null}
         */
        this.AnalysisSpaceId = null;

        /**
         * <p>Data asset preparation status. Valid values: READY (synchronous execution) and PREPARING (background preparation).</p>
         * @type {string || null}
         */
        this.PrepareStatus = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.AnalysisSpaceId = 'AnalysisSpaceId' in params ? params.AnalysisSpaceId : null;
        this.PrepareStatus = 'PrepareStatus' in params ? params.PrepareStatus : null;

    }
}

/**
 * ExportSemanticModel response structure.
 * @class
 */
class ExportSemanticModelResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Response result</p>
         * @type {ExportYamlRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new ExportYamlRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * ListViews request structure.
 * @class
 */
class ListViewsRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Data catalog name.</p>
         * @type {string || null}
         */
        this.CatalogName = null;

        /**
         * <p>Database name.</p>
         * @type {string || null}
         */
        this.SchemaName = null;

        /**
         * <p>Unique id of the workspace where the call is made.</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>Maximum number of results. Default value: 10.</p>
         * @type {number || null}
         */
        this.MaxResults = null;

        /**
         * <p>Pagination token.</p>
         * @type {string || null}
         */
        this.PageToken = null;

        /**
         * <p>Data acquisition option. Optional. Controls whether to return permission information and filter by permission.</p>
         * @type {FetchOption || null}
         */
        this.FetchOption = null;

        /**
         * Data source connection ID. Optional (new field in the integrated edition). If not empty, the analytics edition path is used. If empty/default, the professional edition TcLake path is used.
         * @type {string || null}
         */
        this.ConnectionId = null;

        /**
         * Data catalog source. Optional (new field in the Setats integrated edition). Valid values: METALAKE (professional edition tclake), CONNECTION (analytics edition Linked Catalog), and SETATS (Setats metadata). Routing priority: Explicit non-empty CatalogSource > non-empty ConnectionId (treated as CONNECTION) > default METALAKE. If CatalogSource is not empty, ConnectionId will be ignored.
         * @type {string || null}
         */
        this.CatalogSource = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.CatalogName = 'CatalogName' in params ? params.CatalogName : null;
        this.SchemaName = 'SchemaName' in params ? params.SchemaName : null;
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.MaxResults = 'MaxResults' in params ? params.MaxResults : null;
        this.PageToken = 'PageToken' in params ? params.PageToken : null;

        if (params.FetchOption) {
            let obj = new FetchOption();
            obj.deserialize(params.FetchOption)
            this.FetchOption = obj;
        }
        this.ConnectionId = 'ConnectionId' in params ? params.ConnectionId : null;
        this.CatalogSource = 'CatalogSource' in params ? params.CatalogSource : null;

    }
}

/**
 * KillWorkflowRun request structure.
 * @class
 */
class KillWorkflowRunRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Workspace ID, which can be obtained through ListWorkspaces. Required.</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>Workflow ID, which can be obtained through ListWorkflows. Required.</p>
         * @type {string || null}
         */
        this.WorkflowId = null;

        /**
         * <p>List of workflow run IDs to terminate, which can be obtained through ListWorkflowRuns.</p>
         * @type {Array.<string> || null}
         */
        this.WorkflowRunIds = null;

        /**
         * <p>Indicates whether to terminate all runs of the workflow that have not entered a final state. Optional. Default value: false.</p>
         * @type {boolean || null}
         */
        this.KillAllRuns = null;

        /**
         * <p>Indicates whether to terminate only runs in the Pending state. Optional. Default value: false.</p>
         * @type {boolean || null}
         */
        this.OnlyKillPendingRuns = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.WorkflowId = 'WorkflowId' in params ? params.WorkflowId : null;
        this.WorkflowRunIds = 'WorkflowRunIds' in params ? params.WorkflowRunIds : null;
        this.KillAllRuns = 'KillAllRuns' in params ? params.KillAllRuns : null;
        this.OnlyKillPendingRuns = 'OnlyKillPendingRuns' in params ? params.OnlyKillPendingRuns : null;

    }
}

/**
 * Search hit highlights.
 * @class
 */
class Highlighting extends  AbstractModel {
    constructor(){
        super();

        /**
         * Name.
         * @type {string || null}
         */
        this.Name = null;

        /**
         * Description.
         * @type {string || null}
         */
        this.Comment = null;

        /**
         * Fragment.
         * @type {Array.<Fragment> || null}
         */
        this.TextFragments = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Name = 'Name' in params ? params.Name : null;
        this.Comment = 'Comment' in params ? params.Comment : null;

        if (params.TextFragments) {
            this.TextFragments = new Array();
            for (let z in params.TextFragments) {
                let obj = new Fragment();
                obj.deserialize(params.TextFragments[z]);
                this.TextFragments.push(obj);
            }
        }

    }
}

/**
 * ListWorkflowTaskRuns response structure.
 * @class
 */
class ListWorkflowTaskRunsResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Response content of querying the historical operation list of workflow tasks</p>
         * @type {ListWorkflowTaskRunsRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new ListWorkflowTaskRunsRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Common bool return
 * @class
 */
class PlatformStatusRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * Universal return
         * @type {boolean || null}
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
        this.Status = 'Status' in params ? params.Status : null;

    }
}

/**
 * Response to the request for obtaining SQL script run records
 * @class
 */
class GetQueryRunRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Execution content.</p>
         * @type {string || null}
         */
        this.Content = null;

        /**
         * <p>Execution duration (ms).</p>
         * @type {string || null}
         */
        this.CostTime = null;

        /**
         * <p>Execution start time.</p>
         * @type {string || null}
         */
        this.CreateTime = null;

        /**
         * <p>Dashboard configuration.</p>
         * @type {string || null}
         */
        this.DashBoardConf = null;

        /**
         * <p>Result data.</p>
         * @type {string || null}
         */
        this.Data = null;

        /**
         * <p>Result file path.</p>
         * @type {string || null}
         */
        this.ResultFilePath = null;

        /**
         * <p>List of result fields.</p>
         * @type {Array.<QueryResultColumn> || null}
         */
        this.ResultSchema = null;

        /**
         * <p>Total number of result rows.</p>
         * @type {string || null}
         */
        this.TotalCount = null;

        /**
         * <p>Dashboard configuration.</p>
         * @type {string || null}
         */
        this.DashboardConf = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Content = 'Content' in params ? params.Content : null;
        this.CostTime = 'CostTime' in params ? params.CostTime : null;
        this.CreateTime = 'CreateTime' in params ? params.CreateTime : null;
        this.DashBoardConf = 'DashBoardConf' in params ? params.DashBoardConf : null;
        this.Data = 'Data' in params ? params.Data : null;
        this.ResultFilePath = 'ResultFilePath' in params ? params.ResultFilePath : null;

        if (params.ResultSchema) {
            this.ResultSchema = new Array();
            for (let z in params.ResultSchema) {
                let obj = new QueryResultColumn();
                obj.deserialize(params.ResultSchema[z]);
                this.ResultSchema.push(obj);
            }
        }
        this.TotalCount = 'TotalCount' in params ? params.TotalCount : null;
        this.DashboardConf = 'DashboardConf' in params ? params.DashboardConf : null;

    }
}

/**
 * UnbindWorkflowBundleRsp
 * @class
 */
class UnbindWorkflowBundleRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * Operation status. `true` indicates success.
         * @type {boolean || null}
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
        this.Status = 'Status' in params ? params.Status : null;

    }
}

/**
 * DeleteTags request structure.
 * @class
 */
class DeleteTagsRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * Workspace ID (required).
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * List of tag IDs to delete (required), which is obtained from the Items[].TagId returned by ListTags.
         * @type {Array.<string> || null}
         */
        this.TagIds = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.TagIds = 'TagIds' in params ? params.TagIds : null;

    }
}

/**
 * RunWorkflow request structure.
 * @class
 */
class RunWorkflowRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Workspace ID, which can be obtained through ListWorkspaces. Required</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>Workflow ID, which can be obtained through ListWorkflows. Required</p>
         * @type {string || null}
         */
        this.WorkflowId = null;

        /**
         * <p>Running type. Required. Value: 1 ordinary, 2 advanced running</p>
         * @type {number || null}
         */
        this.RunType = null;

        /**
         * <p>Custom running parameter filled in when the running type is advanced running</p>
         * @type {Array.<TaskSchedulingParameterBrief> || null}
         */
        this.AdvancedParams = null;

        /**
         * <p>This time, the specified task ID set needs to be run, which can be obtained through ListWorkflowTasks. If not passed, all tasks under the workflow run by default.</p>
         * @type {Array.<string> || null}
         */
        this.TaskIds = null;

        /**
         * <p>Idempotency token. Optional. Duplicate requests with the same token trigger only once</p>
         * @type {string || null}
         */
        this.IdempotencyToken = null;

        /**
         * <p>Scheduled dispatch time list configuration</p>
         * @type {ScheduledTimeConfig || null}
         */
        this.ScheduledTimeConfig = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.WorkflowId = 'WorkflowId' in params ? params.WorkflowId : null;
        this.RunType = 'RunType' in params ? params.RunType : null;

        if (params.AdvancedParams) {
            this.AdvancedParams = new Array();
            for (let z in params.AdvancedParams) {
                let obj = new TaskSchedulingParameterBrief();
                obj.deserialize(params.AdvancedParams[z]);
                this.AdvancedParams.push(obj);
            }
        }
        this.TaskIds = 'TaskIds' in params ? params.TaskIds : null;
        this.IdempotencyToken = 'IdempotencyToken' in params ? params.IdempotencyToken : null;

        if (params.ScheduledTimeConfig) {
            let obj = new ScheduledTimeConfig();
            obj.deserialize(params.ScheduledTimeConfig)
            this.ScheduledTimeConfig = obj;
        }

    }
}

/**
 * GetModelVersion request structure.
 * @class
 */
class GetModelVersionRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Data catalog name.</p>
         * @type {string || null}
         */
        this.CatalogName = null;

        /**
         * <p>schema name.</p>
         * @type {string || null}
         */
        this.SchemaName = null;

        /**
         * <p>Model name.</p>
         * @type {string || null}
         */
        this.ModelName = null;

        /**
         * <p>Model version number.</p>
         * @type {number || null}
         */
        this.ModelVersion = null;

        /**
         * <p>Unique id of the workspace where the call is made.</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.CatalogName = 'CatalogName' in params ? params.CatalogName : null;
        this.SchemaName = 'SchemaName' in params ? params.SchemaName : null;
        this.ModelName = 'ModelName' in params ? params.ModelName : null;
        this.ModelVersion = 'ModelVersion' in params ? params.ModelVersion : null;
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;

    }
}

/**
 * DeleteSemanticModel response structure.
 * @class
 */
class DeleteSemanticModelResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Response result.</p>
         * @type {YamlOpRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new YamlOpRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Input parameters for modifying tags.
 * @class
 */
class UpdateTagInfo extends  AbstractModel {
    constructor(){
        super();

        /**
         * Tag ID (required). Source: Items[].TagId returned by ListTags or TagIds[] returned by CreateTags.
         * @type {number || null}
         */
        this.TagId = null;

        /**
         * Tag name (optional; Cannot be modified for system tags with SourceType=1).
         * @type {string || null}
         */
        this.Name = null;

        /**
         * Tag description (optional).
         * @type {string || null}
         */
        this.Description = null;

        /**
         * Management status (optional; If not passed, the original value remains unchanged). Valid values: 1-UNCONTROLLED, 2-SYSTEM_CONTROLLED, 3-CUSTOMER_CONTROLLED.
         * @type {number || null}
         */
        this.Control = null;

        /**
         * List of tag values (optional; Cannot be modified for system tags with SourceType=1). Source of TagValues[].TagValueId: Items[].TagValues[].TagValueId returned by ListTags (0 indicates a new addition).
         * @type {Array.<UpdateTagValueInfo> || null}
         */
        this.TagValues = null;

        /**
         * Security specification change (only valid for Type=4 desensitization tags). If not passed, the original value remains unchanged. If SecurityTypes.Values=[] (empty array) is passed, it is explicitly cleared. If a non-empty value is passed, it is overwritten. Valid values: PII/GDPR/HIPAA/PCI-DSS/CCPA/PDPA.
         * @type {UpdateSecurityTypes || null}
         */
        this.SecurityTypes = null;

        /**
         * Desensitization policy association change (only valid for Type=4 desensitization tags). If not passed, the original association remains unchanged. If PolicyId is non-empty, it is associated or replaced. If PolicyId is an empty string, it is unbound. ⚠️ A desensitization tag can be associated with only 1 desensitization policy at a time.
         * @type {UpdatePolicyAttaching || null}
         */
        this.Policy = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.TagId = 'TagId' in params ? params.TagId : null;
        this.Name = 'Name' in params ? params.Name : null;
        this.Description = 'Description' in params ? params.Description : null;
        this.Control = 'Control' in params ? params.Control : null;

        if (params.TagValues) {
            this.TagValues = new Array();
            for (let z in params.TagValues) {
                let obj = new UpdateTagValueInfo();
                obj.deserialize(params.TagValues[z]);
                this.TagValues.push(obj);
            }
        }

        if (params.SecurityTypes) {
            let obj = new UpdateSecurityTypes();
            obj.deserialize(params.SecurityTypes)
            this.SecurityTypes = obj;
        }

        if (params.Policy) {
            let obj = new UpdatePolicyAttaching();
            obj.deserialize(params.Policy)
            this.Policy = obj;
        }

    }
}

/**
 * Brief field information, used when batch modifying table field descriptions.
 * @class
 */
class ColumnBrief extends  AbstractModel {
    constructor(){
        super();

        /**
         * Field name.
         * @type {string || null}
         */
        this.Name = null;

        /**
         * Field type
         * @type {string || null}
         */
        this.Type = null;

        /**
         * Description configuration
         * @type {string || null}
         */
        this.Comment = null;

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
        this.Comment = 'Comment' in params ? params.Comment : null;

    }
}

/**
 * UpdateWorkspaceUsersTags request structure.
 * @class
 */
class UpdateWorkspaceUsersTagsRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Required. List of user UINs. A maximum of 100 UINs can be specified at a time.</p>
         * @type {Array.<string> || null}
         */
        this.UserUins = null;

        /**
         * <p>Required. Workspace ID</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>Set of tags to update (tag dimensions and tag values are specified by ID). Overwrite semantics: After being passed in, it overwrites all directly bound tags of the target user. If not passed in or an empty array is passed in, all directly bound tags of the target user are cleared. In each element, TagId is required, and Values[].TagValueId is required. The passed-in TagValue, Source, and GroupNames are not read by the server and do not need to be passed in. Tag dimensions and tag values can be created through CreateTags / CreateTagValues first, and then their IDs can be obtained through ListTags (TagId is from Items[].TagId, and TagValueId is from Items[].TagValues[].TagValueId).</p>
         * @type {Array.<UserTagInfo> || null}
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
        this.UserUins = 'UserUins' in params ? params.UserUins : null;
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;

        if (params.Tags) {
            this.Tags = new Array();
            for (let z in params.Tags) {
                let obj = new UserTagInfo();
                obj.deserialize(params.Tags[z]);
                this.Tags.push(obj);
            }
        }

    }
}

/**
 * UpdateWorkspaceUsersRoles request structure.
 * @class
 */
class UpdateWorkspaceUsersRolesRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>User ID</p>
         * @type {Array.<string> || null}
         */
        this.UserUins = null;

        /**
         * <p>Workspace ID</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>Role ID, which can be obtained through the ListWorkspaceRoles API.</p>
         * @type {Array.<string> || null}
         */
        this.RoleIds = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.UserUins = 'UserUins' in params ? params.UserUins : null;
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.RoleIds = 'RoleIds' in params ? params.RoleIds : null;

    }
}

/**
 * DeleteFile response structure.
 * @class
 */
class DeleteFileResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Response result</p>
         * @type {DeleteFileResult || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new DeleteFileResult();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * DeleteView response structure.
 * @class
 */
class DeleteViewResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * Operation result.
         * @type {DeleteViewRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new DeleteViewRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * ListWorkflowRunsRsp
 * @class
 */
class ListWorkflowRunsRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * Current page
         * @type {number || null}
         */
        this.PageNumber = null;

        /**
         * Page size
         * @type {number || null}
         */
        this.PageSize = null;

        /**
         * Total number of records
         * @type {number || null}
         */
        this.TotalCount = null;

        /**
         * Total pages
         * @type {number || null}
         */
        this.TotalPageNumber = null;

        /**
         * Workflow run list.
         * @type {Array.<WorkflowRun> || null}
         */
        this.Items = null;

        /**
         * Workflow run status statistics.
The statistics are based on all data under the current filter conditions, regardless of PageNumber/PageSize.
         * @type {Array.<ScheduleBizEnumBrief> || null}
         */
        this.BizStateEnumInfos = null;

        /**
         * Workflow run error code statistics.
The statistics are based on all data under the current filter conditions, regardless of PageNumber/PageSize.
         * @type {Array.<ScheduleBizEnumBrief> || null}
         */
        this.BizErrorCodeEnumInfos = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.PageNumber = 'PageNumber' in params ? params.PageNumber : null;
        this.PageSize = 'PageSize' in params ? params.PageSize : null;
        this.TotalCount = 'TotalCount' in params ? params.TotalCount : null;
        this.TotalPageNumber = 'TotalPageNumber' in params ? params.TotalPageNumber : null;

        if (params.Items) {
            this.Items = new Array();
            for (let z in params.Items) {
                let obj = new WorkflowRun();
                obj.deserialize(params.Items[z]);
                this.Items.push(obj);
            }
        }

        if (params.BizStateEnumInfos) {
            this.BizStateEnumInfos = new Array();
            for (let z in params.BizStateEnumInfos) {
                let obj = new ScheduleBizEnumBrief();
                obj.deserialize(params.BizStateEnumInfos[z]);
                this.BizStateEnumInfos.push(obj);
            }
        }

        if (params.BizErrorCodeEnumInfos) {
            this.BizErrorCodeEnumInfos = new Array();
            for (let z in params.BizErrorCodeEnumInfos) {
                let obj = new ScheduleBizEnumBrief();
                obj.deserialize(params.BizErrorCodeEnumInfos[z]);
                this.BizErrorCodeEnumInfos.push(obj);
            }
        }

    }
}

/**
 * Result of deleting the workspace role
 * @class
 */
class DeleteWorkspaceRoleResult extends  AbstractModel {
    constructor(){
        super();

        /**
         * Whether the workspace role is deleted successfully
         * @type {boolean || null}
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
        this.Status = 'Status' in params ? params.Status : null;

    }
}

/**
 * UpdateAnalysisSpace request structure.
 * @class
 */
class UpdateAnalysisSpaceRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Unique identifier of the analysis space. You can obtain it from the return value of CreateAnalysisSpace, the list items of ListAnalysisSpaces, or the return value of GetAnalysisSpace.</p>
         * @type {string || null}
         */
        this.AnalysisSpaceId = null;

        /**
         * <p>Workspace ID. You can obtain it from the current DataBuddy workspace context.</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>List of sample questions (required, with full overwrite semantics). The caller must return the complete current list; Passing an empty array [] clears it. A maximum of 20 entries is allowed, and each entry cannot exceed 500 characters.</p>
         * @type {Array.<string> || null}
         */
        this.ExampleQuestions = null;

        /**
         * <p>Analysis space name (optional; if passed, it will be updated; cannot exceed 256 characters)</p>
         * @type {string || null}
         */
        this.Name = null;

        /**
         * <p>Analysis space description (optional; if passed, it will be updated)</p>
         * @type {string || null}
         */
        this.Description = null;

        /**
         * <p>Analysis space compute resource id, which is discarded and not processed</p>
         * @type {string || null}
         */
        this.ComputeResourceId = null;

        /**
         * <p>Compute resource type label (SPARK/DORIS), which is discarded and not processed</p>
         * @type {string || null}
         */
        this.ClusterType = null;

        /**
         * <p>URL of the embedded page home image (optional; Wallace embedded UI optimization requirement). proto3 optional PATCH tri-state: Not passed → no modification (keep the original value); Explicitly pass an empty string → clear the home image (return to the unuploaded state); Explicitly pass a non-empty value → update the home image URL.</p>
         * @type {string || null}
         */
        this.HomepageImage = null;

        /**
         * <p>Welcome message on the embedded page home (optional; Wallace embedded UI optimization requirement). proto3 optional PATCH tri-state (semantics are the same as HomepageImage); Recommended to be no more than 30 characters.</p>
         * @type {string || null}
         */
        this.WelcomeMessage = null;

        /**
         * <p>Whether to display sql (0: do not display, 1: display). Default value: 1</p>
         * @type {number || null}
         */
        this.ShowSql = null;

        /**
         * <p>User avatar (only accepts cos allowlist cos.wedata3.hos and random avatar CDN: cloudcache.tencent-cloud.com/qcloud/ui/static/We_Data/*.png)</p>
         * @type {string || null}
         */
        this.Avatar = null;

        /**
         * <p>Analysis report preference (optional): TRACEABLE=analysis traceability, PRESENTATION=reporting and sharing; If not passed, no modification is made.</p>
         * @type {string || null}
         */
        this.ReportStyle = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.AnalysisSpaceId = 'AnalysisSpaceId' in params ? params.AnalysisSpaceId : null;
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.ExampleQuestions = 'ExampleQuestions' in params ? params.ExampleQuestions : null;
        this.Name = 'Name' in params ? params.Name : null;
        this.Description = 'Description' in params ? params.Description : null;
        this.ComputeResourceId = 'ComputeResourceId' in params ? params.ComputeResourceId : null;
        this.ClusterType = 'ClusterType' in params ? params.ClusterType : null;
        this.HomepageImage = 'HomepageImage' in params ? params.HomepageImage : null;
        this.WelcomeMessage = 'WelcomeMessage' in params ? params.WelcomeMessage : null;
        this.ShowSql = 'ShowSql' in params ? params.ShowSql : null;
        this.Avatar = 'Avatar' in params ? params.Avatar : null;
        this.ReportStyle = 'ReportStyle' in params ? params.ReportStyle : null;

    }
}

/**
 * List entries: storage locations and their COS file event subscription mappings (the frontend does not need to retrieve/match values again)
 * @class
 */
class ListLocationItem extends  AbstractModel {
    constructor(){
        super();

        /**
         * Storage location details
         * @type {LocationInfo || null}
         */
        this.Location = null;

        /**
         * COS file event subscription details (empty if not subscribed; non-empty means subscribed)
         * @type {CosEventSubscription || null}
         */
        this.FileEventSubscription = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }

        if (params.Location) {
            let obj = new LocationInfo();
            obj.deserialize(params.Location)
            this.Location = obj;
        }

        if (params.FileEventSubscription) {
            let obj = new CosEventSubscription();
            obj.deserialize(params.FileEventSubscription)
            this.FileEventSubscription = obj;
        }

    }
}

/**
 * ListEntityTypeMetas request structure.
 * @class
 */
class ListEntityTypeMetasRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Workspace ID</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>Scenario type</p><p>Enumeration values:</p><ul><li>0: Unspecified (default, returns empty)</li><li>1: File system scenario</li><li>2: Recently used scenario</li><li>3: Search scenario</li><li>4: Favorites scenario</li></ul>
         * @type {number || null}
         */
        this.SceneType = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.SceneType = 'SceneType' in params ? params.SceneType : null;

    }
}

/**
 * StopCompute response structure.
 * @class
 */
class StopComputeResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * Result of stopping the compute resource
         * @type {StopComputeRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new StopComputeRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Basic role information
 * @class
 */
class RoleBasicInfo extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Role ID, can be obtained through the ListWorkspaceRoles / ListConsoleRoles API; not required when creating/updating a role (automatically generated by the system, retrieved from Data.RoleId in the response after successful creation)</p>
         * @type {string || null}
         */
        this.Id = null;

        /**
         * <p>Role name.</p>
         * @type {string || null}
         */
        this.Name = null;

        /**
         * <p>Character description.</p>
         * @type {string || null}
         */
        this.Description = null;

        /**
         * <p>Display name.</p>
         * @type {string || null}
         */
        this.DisplayName = null;

        /**
         * <p>Role type: workspace=workspace system role, workspace_custom=workspace custom role, console=console role; returned when querying, not required upon creation (the system creates a custom role by default)</p>
         * @type {string || null}
         */
        this.RoleType = null;

        /**
         * <p>Role source (query-side field, not required upon creation): 0=not specified, 1=directly bound to user, 2=inherited from user group, 3=Both</p>
         * @type {number || null}
         */
        this.Source = null;

        /**
         * <p>List of user group names inherited from the source (query-side field, not required upon creation). Empty when Source=1</p>
         * @type {Array.<string> || null}
         */
        this.GroupNames = null;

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
        this.Description = 'Description' in params ? params.Description : null;
        this.DisplayName = 'DisplayName' in params ? params.DisplayName : null;
        this.RoleType = 'RoleType' in params ? params.RoleType : null;
        this.Source = 'Source' in params ? params.Source : null;
        this.GroupNames = 'GroupNames' in params ? params.GroupNames : null;

    }
}

/**
 * Result of stopping the compute resource
 * @class
 */
class StopComputeRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * Whether the operation is successful
         * @type {boolean || null}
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
        this.Status = 'Status' in params ? params.Status : null;

    }
}

/**
 * BatchAttachAssetTag response structure.
 * @class
 */
class BatchAttachAssetTagResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Response result</p>
         * @type {BatchAttachAssetTagRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new BatchAttachAssetTagRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Model information.
 * @class
 */
class ModelInfo extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Model name.</p>
         * @type {string || null}
         */
        this.Name = null;

        /**
         * <p>catalog information.</p>
         * @type {string || null}
         */
        this.CatalogName = null;

        /**
         * <p>schema information.</p>
         * @type {string || null}
         */
        this.SchemaName = null;

        /**
         * <p>Model description.</p>
         * @type {string || null}
         */
        this.Comment = null;

        /**
         * <p>Latest version number.</p>
         * @type {string || null}
         */
        this.LatestVersion = null;

        /**
         * <p>Extended data.</p>
         * @type {Array.<KVPair> || null}
         */
        this.Properties = null;

        /**
         * <p>Audit data.</p>
         * @type {Audit || null}
         */
        this.Audit = null;

        /**
         * <p>Owner information.</p>
         * @type {MetaOwner || null}
         */
        this.MetaOwner = null;

        /**
         * <p>id</p>
         * @type {string || null}
         */
        this.Id = null;

        /**
         * <p>Globally unique asset ID.</p>
         * @type {string || null}
         */
        this.AssetGuid = null;

        /**
         * <p>Permissions of the current user on this entity.</p>
         * @type {PermissionDetail || null}
         */
        this.PermissionDetail = null;

        /**
         * <p>List of tag information. Note: This is returned only when FetchTags=true in the request. By default, it is not returned.</p>
         * @type {Array.<CommonTagInfo> || null}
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
        this.CatalogName = 'CatalogName' in params ? params.CatalogName : null;
        this.SchemaName = 'SchemaName' in params ? params.SchemaName : null;
        this.Comment = 'Comment' in params ? params.Comment : null;
        this.LatestVersion = 'LatestVersion' in params ? params.LatestVersion : null;

        if (params.Properties) {
            this.Properties = new Array();
            for (let z in params.Properties) {
                let obj = new KVPair();
                obj.deserialize(params.Properties[z]);
                this.Properties.push(obj);
            }
        }

        if (params.Audit) {
            let obj = new Audit();
            obj.deserialize(params.Audit)
            this.Audit = obj;
        }

        if (params.MetaOwner) {
            let obj = new MetaOwner();
            obj.deserialize(params.MetaOwner)
            this.MetaOwner = obj;
        }
        this.Id = 'Id' in params ? params.Id : null;
        this.AssetGuid = 'AssetGuid' in params ? params.AssetGuid : null;

        if (params.PermissionDetail) {
            let obj = new PermissionDetail();
            obj.deserialize(params.PermissionDetail)
            this.PermissionDetail = obj;
        }

        if (params.Tags) {
            this.Tags = new Array();
            for (let z in params.Tags) {
                let obj = new CommonTagInfo();
                obj.deserialize(params.Tags[z]);
                this.Tags.push(obj);
            }
        }

    }
}

/**
 * UpdateWorkflow response structure.
 * @class
 */
class UpdateWorkflowResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Response content of updating a workflow</p>
         * @type {UpdateWorkflowRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new UpdateWorkflowRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Built-in workflow task run list option (only for FOR_EACH tasks)
 * @class
 */
class InnerWorkflowTaskRunListOption extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Page number. Value range: starts from 1. Optional. Default value: 1.</p>
         * @type {number || null}
         */
        this.PageNumber = null;

        /**
         * <p>Size per page. Optional. Default: 10. Value range: [10, 200]</p>
         * @type {number || null}
         */
        this.PageSize = null;

        /**
         * <p>Iterative running state, exact matching. Optional, multiple selection (multiple values are in an OR relationship).</p><p>You can enter SUCCESS / FAILED, for example. For details, refer to the return value of the InnerWorkflowTaskRunIteration.RunState field in the API output parameter.</p>
         * @type {Array.<string> || null}
         */
        this.RunStates = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.PageNumber = 'PageNumber' in params ? params.PageNumber : null;
        this.PageSize = 'PageSize' in params ? params.PageSize : null;
        this.RunStates = 'RunStates' in params ? params.RunStates : null;

    }
}

/**
 * ListWorkspaceUsers response structure.
 * @class
 */
class ListWorkspaceUsersResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Response to querying the list of users in a workspace</p>
         * @type {ListWorkspaceUsersRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new ListWorkspaceUsersRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Task type attribute key-value pair.
 * @class
 */
class TaskTypeProperty extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Attribute key. When used as an input parameter in TaskType, if this parameter is not passed or is empty, the attribute item is silently ignored by the server (no error is reported), which is equivalent to the attribute not being configured. For a list of valid PropertyKey values, see the description in TaskType.</p>
         * @type {string || null}
         */
        this.PropertyKey = null;

        /**
         * <p>Attribute value.</p>
         * @type {string || null}
         */
        this.PropertyValue = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.PropertyKey = 'PropertyKey' in params ? params.PropertyKey : null;
        this.PropertyValue = 'PropertyValue' in params ? params.PropertyValue : null;

    }
}

/**
 * ListTableNames request structure.
 * @class
 */
class ListTableNamesRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Data catalog name. Required.</p>
         * @type {string || null}
         */
        this.CatalogName = null;

        /**
         * <p>Database name. Required.</p>
         * @type {string || null}
         */
        this.SchemaName = null;

        /**
         * <p>Unique id of the workspace where the call is made. Required.</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>Maximum number of results. Optional. Default: 10.</p>
         * @type {string || null}
         */
        this.MaxResults = null;

        /**
         * <p>Pagination token (Base64-encoded, containing offset, snapshotId, etc.)</p>
         * @type {string || null}
         */
        this.PageToken = null;

        /**
         * <p>Data source connection ID. Optional. (New field in the integrated version.)</p>
         * @type {string || null}
         */
        this.ConnectionId = null;

        /**
         * <p>Data catalog source. For valid values, see CatalogSourceEnum: METALAKE/CONNECTION/SETATS.</p>
         * @type {string || null}
         */
        this.CatalogSource = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.CatalogName = 'CatalogName' in params ? params.CatalogName : null;
        this.SchemaName = 'SchemaName' in params ? params.SchemaName : null;
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.MaxResults = 'MaxResults' in params ? params.MaxResults : null;
        this.PageToken = 'PageToken' in params ? params.PageToken : null;
        this.ConnectionId = 'ConnectionId' in params ? params.ConnectionId : null;
        this.CatalogSource = 'CatalogSource' in params ? params.CatalogSource : null;

    }
}

/**
 * Asset tag query result (element of the Items list of the GetAssetTags API)
 * @class
 */
class AssetTagsResult extends  AbstractModel {
    constructor(){
        super();

        /**
         * Asset type. It corresponds to Items[].AssetType returned by SearchAsset.
         * @type {string || null}
         */
        this.AssetType = null;

        /**
         * Asset global ID. It corresponds to Items[].AssetGuid returned by SearchAsset.
         * @type {string || null}
         */
        this.AssetGuid = null;

        /**
         * List of asset-level tags mounted on the asset
         * @type {Array.<AssetTagInfo> || null}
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
        this.AssetType = 'AssetType' in params ? params.AssetType : null;
        this.AssetGuid = 'AssetGuid' in params ? params.AssetGuid : null;

        if (params.Tags) {
            this.Tags = new Array();
            for (let z in params.Tags) {
                let obj = new AssetTagInfo();
                obj.deserialize(params.Tags[z]);
                this.Tags.push(obj);
            }
        }

    }
}

/**
 * Workflow basic info (for output parameters, including system-generated fields and owner display information)
 * @class
 */
class WorkflowBaseInfoDetail extends  AbstractModel {
    constructor(){
        super();

        /**
         * Workflow name.
         * @type {string || null}
         */
        this.WorkflowName = null;

        /**
         * Workflow ID
         * @type {string || null}
         */
        this.WorkflowId = null;

        /**
         * Creator UIN
         * @type {string || null}
         */
        this.CreateUserUin = null;

        /**
         * UIN of the person who runs the workflow
         * @type {string || null}
         */
        this.RunUserUin = null;

        /**
         * Description
         * @type {string || null}
         */
        this.Description = null;

        /**
         * Workflow owner userName
         * @type {string || null}
         */
        this.OwnerUserName = null;

        /**
         * Workflow owner UIN
         * @type {string || null}
         */
        this.OwnerUserUin = null;

        /**
         * Display name of the workflow owner
         * @type {string || null}
         */
        this.OwnerDisplayName = null;

        /**
         * Creation time. Unit: millisecond timestamp
         * @type {string || null}
         */
        this.CreateTime = null;

        /**
         * Last update time. Unit: timestamp in milliseconds
         * @type {string || null}
         */
        this.UpdateTime = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.WorkflowName = 'WorkflowName' in params ? params.WorkflowName : null;
        this.WorkflowId = 'WorkflowId' in params ? params.WorkflowId : null;
        this.CreateUserUin = 'CreateUserUin' in params ? params.CreateUserUin : null;
        this.RunUserUin = 'RunUserUin' in params ? params.RunUserUin : null;
        this.Description = 'Description' in params ? params.Description : null;
        this.OwnerUserName = 'OwnerUserName' in params ? params.OwnerUserName : null;
        this.OwnerUserUin = 'OwnerUserUin' in params ? params.OwnerUserUin : null;
        this.OwnerDisplayName = 'OwnerDisplayName' in params ? params.OwnerDisplayName : null;
        this.CreateTime = 'CreateTime' in params ? params.CreateTime : null;
        this.UpdateTime = 'UpdateTime' in params ? params.UpdateTime : null;

    }
}

/**
 * CreateTags response structure.
 * @class
 */
class CreateTagsResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Response result</p>
         * @type {CreateTagsRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new CreateTagsRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * ListWorkflows request structure.
 * @class
 */
class ListWorkflowsRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Workspace ID, which can be obtained through ListWorkspaces. Required</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>Page number, starting from 1. Optional. Default value: 1</p>
         * @type {number || null}
         */
        this.PageNumber = null;

        /**
         * <p>Number of items per page. Optional. Default value: 10. Value range: [10, 200]</p>
         * @type {number || null}
         */
        this.PageSize = null;

        /**
         * <p>Keyword for workflow name, used for fuzzy match on WorkflowName. Optional. Single value</p>
         * @type {string || null}
         */
        this.WorkflowNameKeyword = null;

        /**
         * <p>Workflow name for exact match. Optional. Multiple values are supported, and the relationship between them is OR.</p>
         * @type {Array.<string> || null}
         */
        this.WorkflowNames = null;

        /**
         * <p>Workflow ID for exact match. Optional. Multiple values are supported, and the relationship between them is OR.</p><p>For valid values, see <code>Data</code> in the response of <a href="https://www.tencentcloud.com/document/api/1835/138002?from_cn_redirect=1">ListWorkflows</a>.</p>
         * @type {Array.<string> || null}
         */
        this.WorkflowIds = null;

        /**
         * <p>UIN of the workflow runner for exact match. Optional. Multiple values are supported, and the relationship between them is OR.</p>
         * @type {Array.<string> || null}
         */
        this.RunUserUins = null;

        /**
         * <p>Tag name ID for exact match, which can be obtained through tag-related APIs. Optional. Multiple values are supported, and the relationship between them is OR.</p>
         * @type {Array.<string> || null}
         */
        this.LabelKeyIds = null;

        /**
         * <p>Tag value ID for exact match, which can be obtained through tag-related APIs. Optional. Multiple values are supported, and the relationship between them is OR.</p>
         * @type {Array.<string> || null}
         */
        this.LabelValueIds = null;

        /**
         * <p>Quick filter type. Optional. Single value. Currently, only MY_FAVORITE (my favorites) is supported.</p>
         * @type {string || null}
         */
        this.QuickSelectionType = null;

        /**
         * <p>Sort conditions. The priority of multiple conditions follows the array order. Optional. Allowlist of sortable fields: CreateTime</p>
         * @type {Array.<OrderBy> || null}
         */
        this.OrderBys = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.PageNumber = 'PageNumber' in params ? params.PageNumber : null;
        this.PageSize = 'PageSize' in params ? params.PageSize : null;
        this.WorkflowNameKeyword = 'WorkflowNameKeyword' in params ? params.WorkflowNameKeyword : null;
        this.WorkflowNames = 'WorkflowNames' in params ? params.WorkflowNames : null;
        this.WorkflowIds = 'WorkflowIds' in params ? params.WorkflowIds : null;
        this.RunUserUins = 'RunUserUins' in params ? params.RunUserUins : null;
        this.LabelKeyIds = 'LabelKeyIds' in params ? params.LabelKeyIds : null;
        this.LabelValueIds = 'LabelValueIds' in params ? params.LabelValueIds : null;
        this.QuickSelectionType = 'QuickSelectionType' in params ? params.QuickSelectionType : null;

        if (params.OrderBys) {
            this.OrderBys = new Array();
            for (let z in params.OrderBys) {
                let obj = new OrderBy();
                obj.deserialize(params.OrderBys[z]);
                this.OrderBys.push(obj);
            }
        }

    }
}

/**
 * SQL script subquery execution record
 * @class
 */
class QueryRunExecution extends  AbstractModel {
    constructor(){
        super();

        /**
         * Subquery execution content
         * @type {string || null}
         */
        this.Content = null;

        /**
         * End execution time (seconds)
         * @type {string || null}
         */
        this.EndTime = null;

        /**
         * Error message for execution failure
         * @type {string || null}
         */
        this.ErrorMessage = null;

        /**
         * Subquery execution ID
         * @type {string || null}
         */
        this.ExecutionId = null;

        /**
         * Subquery name
         * @type {string || null}
         */
        this.ExecutionName = null;

        /**
         * Start execution time (seconds)
         * @type {string || null}
         */
        this.StartTime = null;

        /**
         * Subquery status. For valid values, see common.exec_job.ExecJobStatus.
         * @type {string || null}
         */
        this.Status = null;

        /**
         * Execution duration
         * @type {string || null}
         */
        this.TimeCost = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Content = 'Content' in params ? params.Content : null;
        this.EndTime = 'EndTime' in params ? params.EndTime : null;
        this.ErrorMessage = 'ErrorMessage' in params ? params.ErrorMessage : null;
        this.ExecutionId = 'ExecutionId' in params ? params.ExecutionId : null;
        this.ExecutionName = 'ExecutionName' in params ? params.ExecutionName : null;
        this.StartTime = 'StartTime' in params ? params.StartTime : null;
        this.Status = 'Status' in params ? params.Status : null;
        this.TimeCost = 'TimeCost' in params ? params.TimeCost : null;

    }
}

/**
 * CreateTag response
 * @class
 */
class CreateTagsRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * Response message
         * @type {string || null}
         */
        this.Message = null;

        /**
         * List of IDs of successfully created tags
         * @type {Array.<string> || null}
         */
        this.TagIds = null;

        /**
         * List of associations between tags and tag values
         * @type {Array.<TagIdRelation> || null}
         */
        this.Tags = null;

        /**
         * Creation result of each tag (in the same order as the requested Tags[])
         * @type {Array.<CreateTagResultItem> || null}
         */
        this.Items = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Message = 'Message' in params ? params.Message : null;
        this.TagIds = 'TagIds' in params ? params.TagIds : null;

        if (params.Tags) {
            this.Tags = new Array();
            for (let z in params.Tags) {
                let obj = new TagIdRelation();
                obj.deserialize(params.Tags[z]);
                this.Tags.push(obj);
            }
        }

        if (params.Items) {
            this.Items = new Array();
            for (let z in params.Items) {
                let obj = new CreateTagResultItem();
                obj.deserialize(params.Items[z]);
                this.Items.push(obj);
            }
        }

    }
}

/**
 * PublishQuery request structure.
 * @class
 */
class PublishQueryRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>SQL script ID. Required.</p>
         * @type {string || null}
         */
        this.QueryId = null;

        /**
         * <p>Workspace ID. Required.</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>SQL script configuration. Optional.</p>
         * @type {QueryConfig || null}
         */
        this.QueryConfig = null;

        /**
         * <p>SQL script storage information (including script content). Optional.</p>
         * @type {QueryStorage || null}
         */
        this.Storage = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.QueryId = 'QueryId' in params ? params.QueryId : null;
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;

        if (params.QueryConfig) {
            let obj = new QueryConfig();
            obj.deserialize(params.QueryConfig)
            this.QueryConfig = obj;
        }

        if (params.Storage) {
            let obj = new QueryStorage();
            obj.deserialize(params.Storage)
            this.Storage = obj;
        }

    }
}

/**
 * ListWorkflowRuns response structure.
 * @class
 */
class ListWorkflowRunsResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Response content of the workflow run list.</p>
         * @type {ListWorkflowRunsRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new ListWorkflowRunsRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * ListWorkspaceGroups request structure.
 * @class
 */
class ListWorkspaceGroupsRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Workspace ID</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>Batch query by user group ID; user group ID can be obtained through the ListWorkspaceGroups API</p>
         * @type {Array.<string> || null}
         */
        this.GroupIds = null;

        /**
         * <p>Fuzzy matching by user group name</p>
         * @type {string || null}
         */
        this.GroupKeyword = null;

        /**
         * <p>Used to filter user groups associated with roles; can be obtained through the ListWorkspaceRoles API</p>
         * @type {Array.<string> || null}
         */
        this.RoleIds = null;

        /**
         * <p>Multi-field sorting, for example, [{Name: 'CreateTime', Direction: 'Desc'}]; import one for single-field sorting. By default, sort in descending order by creation time.</p>
         * @type {Array.<OrderBy> || null}
         */
        this.OrderBys = null;

        /**
         * <p>Page number. Value range: starts from 1. Default value: 1. Values less than 1 are handled as 1.</p>
         * @type {number || null}
         */
        this.PageNumber = null;

        /**
         * <p>Size per page. Default: 10. Value range: [1,100]. Out-of-bounds values automatically converge to the boundary value.</p>
         * @type {number || null}
         */
        this.PageSize = null;

        /**
         * <p>User group type filter criteria. The value is a string form of an enumerated numeric value: "0" = console system type (including all users), "1" = console custom type, "2" = workspace system type (including all workspace users), "3" = workspace custom type.</p>
         * @type {string || null}
         */
        this.GroupType = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.GroupIds = 'GroupIds' in params ? params.GroupIds : null;
        this.GroupKeyword = 'GroupKeyword' in params ? params.GroupKeyword : null;
        this.RoleIds = 'RoleIds' in params ? params.RoleIds : null;

        if (params.OrderBys) {
            this.OrderBys = new Array();
            for (let z in params.OrderBys) {
                let obj = new OrderBy();
                obj.deserialize(params.OrderBys[z]);
                this.OrderBys.push(obj);
            }
        }
        this.PageNumber = 'PageNumber' in params ? params.PageNumber : null;
        this.PageSize = 'PageSize' in params ? params.PageSize : null;
        this.GroupType = 'GroupType' in params ? params.GroupType : null;

    }
}

/**
 * Returned data of model creation.
 * @class
 */
class CreateVolumeRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * Data volume information.
         * @type {Volume || null}
         */
        this.Volume = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }

        if (params.Volume) {
            let obj = new Volume();
            obj.deserialize(params.Volume)
            this.Volume = obj;
        }

    }
}

/**
 * Data volume response information.
 * @class
 */
class ListVolumesRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * Data volume information.
         * @type {Array.<Volume> || null}
         */
        this.Items = null;

        /**
         * Total number of data volumes.
         * @type {string || null}
         */
        this.TotalCount = null;

        /**
         * Paging information.
         * @type {string || null}
         */
        this.NextPageToken = null;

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
                let obj = new Volume();
                obj.deserialize(params.Items[z]);
                this.Items.push(obj);
            }
        }
        this.TotalCount = 'TotalCount' in params ? params.TotalCount : null;
        this.NextPageToken = 'NextPageToken' in params ? params.NextPageToken : null;

    }
}

/**
 * GetAnalysisSpace request structure.
 * @class
 */
class GetAnalysisSpaceRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Unique identifier of the analysis space. It can be obtained from the return value of CreateAnalysisSpace, the list items of ListAnalysisSpaces, or the return value of GetAnalysisSpace.</p>
         * @type {string || null}
         */
        this.AnalysisSpaceId = null;

        /**
         * <p>Workspace ID. It can be obtained from the current DataBuddy workspace context.</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.AnalysisSpaceId = 'AnalysisSpaceId' in params ? params.AnalysisSpaceId : null;
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;

    }
}

/**
 * Response to modifying table field description.
 * @class
 */
class UpdateTableColumnRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * Overall result. true indicates all operations succeeded.
         * @type {boolean || null}
         */
        this.Result = null;

        /**
         * List of failed fields (in partial success scenarios). It is empty when all operations succeed.
         * @type {Array.<ColumnErrorMessages> || null}
         */
        this.FailedColumns = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Result = 'Result' in params ? params.Result : null;

        if (params.FailedColumns) {
            this.FailedColumns = new Array();
            for (let z in params.FailedColumns) {
                let obj = new ColumnErrorMessages();
                obj.deserialize(params.FailedColumns[z]);
                this.FailedColumns.push(obj);
            }
        }

    }
}

/**
 * Sorting field.
 * @class
 */
class OrderBy extends  AbstractModel {
    constructor(){
        super();

        /**
         * Sorting order. Asc (ascending order) or Desc (descending order). Not case-sensitive.
         * @type {string || null}
         */
        this.Direction = null;

        /**
         * Sort field name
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
        this.Direction = 'Direction' in params ? params.Direction : null;
        this.Name = 'Name' in params ? params.Name : null;

    }
}

/**
 * Response for folder deletion
 * @class
 */
class DeleteFolderRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Delete folder status</p>
         * @type {boolean || null}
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
        this.Status = 'Status' in params ? params.Status : null;

    }
}

/**
 * DeleteTable response structure.
 * @class
 */
class DeleteTableResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * Operation result
         * @type {DeleteTableRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new DeleteTableRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Workflow advanced settings.
 * @class
 */
class WorkflowAdvanceConfig extends  AbstractModel {
    constructor(){
        super();

        /**
         * Queueing mode. ON (default) or OFF.
         * @type {string || null}
         */
        this.QueuingMode = null;

        /**
         * 	
The default value is 1.

MaxConcurrentNum takes effect only when QueuingMode is ON. Only an integer greater than 0 can be entered. An invalid value is automatically converted to 1.
         * @type {number || null}
         */
        this.MaxConcurrentNum = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.QueuingMode = 'QueuingMode' in params ? params.QueuingMode : null;
        this.MaxConcurrentNum = 'MaxConcurrentNum' in params ? params.MaxConcurrentNum : null;

    }
}

/**
 * Single monitoring metric.
 * @class
 */
class MonitorMetricItem extends  AbstractModel {
    constructor(){
        super();

        /**
         * Monitoring metric type. There are three types: 1. RUN_DURATION (run duration) 2. WAIT_DURATION (wait duration) 3. COMPLETION_TIME (completion time)
         * @type {string || null}
         */
        this.MetricType = null;

        /**
         * Warning threshold, in milliseconds. For COMPLETION_TIME, it is calculated from 00:00 of the current day.
         * @type {string || null}
         */
        this.WarningThreshold = null;

        /**
         * Timeout threshold, in milliseconds. For COMPLETION_TIME, it is calculated from 00:00 of the current day.
         * @type {string || null}
         */
        this.TimeoutThreshold = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.MetricType = 'MetricType' in params ? params.MetricType : null;
        this.WarningThreshold = 'WarningThreshold' in params ? params.WarningThreshold : null;
        this.TimeoutThreshold = 'TimeoutThreshold' in params ? params.TimeoutThreshold : null;

    }
}

/**
 * CreateWorkflow response structure.
 * @class
 */
class CreateWorkflowResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Response content of workflow creation</p>
         * @type {CreateWorkflowRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new CreateWorkflowRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Published SQL script information
 * @class
 */
class ReleasedQuery extends  AbstractModel {
    constructor(){
        super();

        /**
         * Node path, separated by /
         * @type {string || null}
         */
        this.NodePath = null;

        /**
         * SQL script configuration
         * @type {QueryConfig || null}
         */
        this.QueryConfig = null;

        /**
         * SQL script ID
         * @type {string || null}
         */
        this.QueryId = null;

        /**
         * SQL script name
         * @type {string || null}
         */
        this.QueryName = null;

        /**
         * Published version ID
         * @type {string || null}
         */
        this.VersionId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.NodePath = 'NodePath' in params ? params.NodePath : null;

        if (params.QueryConfig) {
            let obj = new QueryConfig();
            obj.deserialize(params.QueryConfig)
            this.QueryConfig = obj;
        }
        this.QueryId = 'QueryId' in params ? params.QueryId : null;
        this.QueryName = 'QueryName' in params ? params.QueryName : null;
        this.VersionId = 'VersionId' in params ? params.VersionId : null;

    }
}

/**
 * GetModel request structure.
 * @class
 */
class GetModelRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Data catalog name.</p>
         * @type {string || null}
         */
        this.CatalogName = null;

        /**
         * <p>schema name.</p>
         * @type {string || null}
         */
        this.SchemaName = null;

        /**
         * <p>Model name.</p>
         * @type {string || null}
         */
        this.ModelName = null;

        /**
         * <p>Unique id of the workspace where the API is called.</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>Data acquisition option. Optional. Controls whether to return permission information and filter by permission.</p>
         * @type {FetchOption || null}
         */
        this.FetchOption = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.CatalogName = 'CatalogName' in params ? params.CatalogName : null;
        this.SchemaName = 'SchemaName' in params ? params.SchemaName : null;
        this.ModelName = 'ModelName' in params ? params.ModelName : null;
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;

        if (params.FetchOption) {
            let obj = new FetchOption();
            obj.deserialize(params.FetchOption)
            this.FetchOption = obj;
        }

    }
}

/**
 * Alarm group
 * @class
 */
class AlarmGroup extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Notification channel ID, which can be obtained through the notification channel-related APIs of the basic platform.</p>
         * @type {string || null}
         */
        this.ChannelId = null;

        /**
         * <p>Notification channel name, which can be a user group name or an email address.</p>
         * @type {string || null}
         */
        this.ChannelName = null;

        /**
         * <p>Whether to enable the email channel. Default value: false.</p>
         * @type {boolean || null}
         */
        this.IsEmailChannel = null;

        /**
         * <p>List of alarm conditions. Valid values: <br>START: Start<br>SUCCESS: Success<br>FAILURE: Failure<br>MONITOR_INDICATOR_ALARM: Monitoring indicator alarm</p>
         * @type {Array.<string> || null}
         */
        this.AlarmConditions = null;

        /**
         * <p>Notification channel type. Valid values: 0: Unspecified, 1: Email, 2: Webhook, 3: Teams, 4: Slack.</p>
         * @type {number || null}
         */
        this.ChannelType = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.ChannelId = 'ChannelId' in params ? params.ChannelId : null;
        this.ChannelName = 'ChannelName' in params ? params.ChannelName : null;
        this.IsEmailChannel = 'IsEmailChannel' in params ? params.IsEmailChannel : null;
        this.AlarmConditions = 'AlarmConditions' in params ? params.AlarmConditions : null;
        this.ChannelType = 'ChannelType' in params ? params.ChannelType : null;

    }
}

/**
 * DeleteWorkflowRsp
 * @class
 */
class DeleteWorkflowRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * Deletion status. `true` indicates success.
         * @type {boolean || null}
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
        this.Status = 'Status' in params ? params.Status : null;

    }
}

/**
 * ListScheduledTasks request structure.
 * @class
 */
class ListScheduledTasksRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Workspace ID</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;

    }
}

/**
 * List of console users
 * @class
 */
class ListConsoleUsersRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * User list.
         * @type {Array.<ConsoleUserInfo> || null}
         */
        this.Items = null;

        /**
         * Current page
         * @type {number || null}
         */
        this.PageNumber = null;

        /**
         * Page Size
         * @type {number || null}
         */
        this.PageSize = null;

        /**
         * Total number of records
         * @type {number || null}
         */
        this.TotalCount = null;

        /**
         * Total pages
         * @type {number || null}
         */
        this.TotalPageNumber = null;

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
                let obj = new ConsoleUserInfo();
                obj.deserialize(params.Items[z]);
                this.Items.push(obj);
            }
        }
        this.PageNumber = 'PageNumber' in params ? params.PageNumber : null;
        this.PageSize = 'PageSize' in params ? params.PageSize : null;
        this.TotalCount = 'TotalCount' in params ? params.TotalCount : null;
        this.TotalPageNumber = 'TotalPageNumber' in params ? params.TotalPageNumber : null;

    }
}

/**
 * User information of the user group.
 * @class
 */
class GroupUserInfo extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>User UIN.</p>
         * @type {string || null}
         */
        this.UserUin = null;

        /**
         * <p>Username.</p>
         * @type {string || null}
         */
        this.UserName = null;

        /**
         * <p>Nickname.</p>
         * @type {string || null}
         */
        this.Nickname = null;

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

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.UserUin = 'UserUin' in params ? params.UserUin : null;
        this.UserName = 'UserName' in params ? params.UserName : null;
        this.Nickname = 'Nickname' in params ? params.Nickname : null;
        this.CreateTime = 'CreateTime' in params ? params.CreateTime : null;
        this.UpdateTime = 'UpdateTime' in params ? params.UpdateTime : null;

    }
}

/**
 * Single-field partitioning
 * @class
 */
class SingleFieldPartitioning extends  AbstractModel {
    constructor(){
        super();

        /**
         * Partition field
         * @type {string || null}
         */
        this.FieldName = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.FieldName = 'FieldName' in params ? params.FieldName : null;

    }
}

/**
 * ListWorkspaceUsers request structure.
 * @class
 */
class ListWorkspaceUsersRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Workspace ID</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>Fuzzy matching between username or UIN</p>
         * @type {string || null}
         */
        this.UserKeyword = null;

        /**
         * <p>Role ID list, filter users associated with roles; can be obtained through the ListWorkspaceRoles API</p>
         * @type {Array.<string> || null}
         */
        this.RoleIds = null;

        /**
         * <p>User UIN list, precise filtering by UIN</p>
         * @type {Array.<string> || null}
         */
        this.UserUins = null;

        /**
         * <p>Sorting field list, for example, [{Name: CreateTime, Direction: DESC}]; import one for single-field sorting. By default, sort in descending order by creation time.</p>
         * @type {Array.<OrderBy> || null}
         */
        this.OrderBys = null;

        /**
         * <p>Page number. Default value: 1. Value range: starts from 1. Values less than 1 are handled as 1.</p>
         * @type {number || null}
         */
        this.PageNumber = null;

        /**
         * <p>Entries per page. Default: 10. Value range: [1,100]. Out-of-bounds values automatically converge to the boundary value.</p>
         * @type {number || null}
         */
        this.PageSize = null;

        /**
         * <p>Extended information (empty for the first request; for pagination requests, carry the ExtendInfo from the response. Used for locating the next offset in scenarios such as consecutive pagination and item permission filtering)</p>
         * @type {string || null}
         */
        this.ExtendInfo = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.UserKeyword = 'UserKeyword' in params ? params.UserKeyword : null;
        this.RoleIds = 'RoleIds' in params ? params.RoleIds : null;
        this.UserUins = 'UserUins' in params ? params.UserUins : null;

        if (params.OrderBys) {
            this.OrderBys = new Array();
            for (let z in params.OrderBys) {
                let obj = new OrderBy();
                obj.deserialize(params.OrderBys[z]);
                this.OrderBys.push(obj);
            }
        }
        this.PageNumber = 'PageNumber' in params ? params.PageNumber : null;
        this.PageSize = 'PageSize' in params ? params.PageSize : null;
        this.ExtendInfo = 'ExtendInfo' in params ? params.ExtendInfo : null;

    }
}

/**
 * UpdateFile response structure.
 * @class
 */
class UpdateFileResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Returned results</p>
         * @type {FileInfo || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new FileInfo();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Response for folder creation
 * @class
 */
class CreateFolderRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Folder ID</p>
         * @type {string || null}
         */
        this.FolderId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.FolderId = 'FolderId' in params ? params.FolderId : null;

    }
}

/**
 * UpdateWorkspaceUsersTags response structure.
 * @class
 */
class UpdateWorkspaceUsersTagsResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Response to updating workspace user tags.</p>
         * @type {UpdateWorkspaceUsersTagsRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new UpdateWorkspaceUsersTagsRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * StartCompute request structure.
 * @class
 */
class StartComputeRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * Workspace ID
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * Compute resource ID, which can be obtained through the ListComputes API (returned field Items[].BasicInfo.ResourceId). Replaces the deprecated ResourceId. During the transition period, at least one of ComputeResourceId and ResourceId must be passed in. If both are passed in, they must be consistent.
         * @type {string || null}
         */
        this.ComputeResourceId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.ComputeResourceId = 'ComputeResourceId' in params ? params.ComputeResourceId : null;

    }
}

/**
 * DeleteCompute request structure.
 * @class
 */
class DeleteComputeRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * Workspace ID.
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * Compute resource ID. It can be obtained through the ListComputes API (the returned field is Items[].BasicInfo.ResourceId). It replaces the deprecated ResourceId. During the transition period, at least one of ComputeResourceId and ResourceId must be passed. If both are passed, they must be consistent.
         * @type {string || null}
         */
        this.ComputeResourceId = null;

        /**
         * Whether to force deletion.
         * @type {boolean || null}
         */
        this.ForceDelete = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.ComputeResourceId = 'ComputeResourceId' in params ? params.ComputeResourceId : null;
        this.ForceDelete = 'ForceDelete' in params ? params.ForceDelete : null;

    }
}

/**
 * Summary of YAML operations.
 * @class
 */
class YamlSummary extends  AbstractModel {
    constructor(){
        super();

        /**
         * Total number.
         * @type {number || null}
         */
        this.TotalItems = null;

        /**
         * Successful Request
         * @type {number || null}
         */
        this.SuccessCount = null;

        /**
         * Failed Request
         * @type {number || null}
         */
        this.FailedCount = null;

        /**
         * Operation type.
         * @type {string || null}
         */
        this.OperationType = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.TotalItems = 'TotalItems' in params ? params.TotalItems : null;
        this.SuccessCount = 'SuccessCount' in params ? params.SuccessCount : null;
        this.FailedCount = 'FailedCount' in params ? params.FailedCount : null;
        this.OperationType = 'OperationType' in params ? params.OperationType : null;

    }
}

/**
 * GetVolume request structure.
 * @class
 */
class GetVolumeRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Catalog name</p>
         * @type {string || null}
         */
        this.CatalogName = null;

        /**
         * <p>schema name</p>
         * @type {string || null}
         */
        this.SchemaName = null;

        /**
         * <p>Volume name</p>
         * @type {string || null}
         */
        this.VolumeName = null;

        /**
         * <p>Unique id of the workspace where the API is called</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>Data retrieval option. Optional. Controls whether to return permission information and filter by permission</p>
         * @type {FetchOption || null}
         */
        this.FetchOption = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.CatalogName = 'CatalogName' in params ? params.CatalogName : null;
        this.SchemaName = 'SchemaName' in params ? params.SchemaName : null;
        this.VolumeName = 'VolumeName' in params ? params.VolumeName : null;
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;

        if (params.FetchOption) {
            let obj = new FetchOption();
            obj.deserialize(params.FetchOption)
            this.FetchOption = obj;
        }

    }
}

/**
 * Permission grant item (aligned with platform_business.UserEntityPermission{Subject + Entity + Permission})
 * @class
 */
class PermissionGrantItem extends  AbstractModel {
    constructor(){
        super();

        /**
         * Required. User UIN or user group ID. max_len=64
         * @type {string || null}
         */
        this.PrincipalUin = null;

        /**
         * Required. See web_standard_enum.proto -> PrincipalType (User / Group / Owner)
         * @type {string || null}
         */
        this.PrincipalType = null;

        /**
         * Required. Entity ID. max_len=128
         * @type {string || null}
         */
        this.EntityId = null;

        /**
         * Required. Entity type. Refer to the values returned by ListEntityTypeMetas.
         * @type {string || null}
         */
        this.EntityType = null;

        /**
         * Required. See web_standard_enum.proto -> PermissionType (MANAGE / EDIT / RUN / VIEW / USE)
         * @type {string || null}
         */
        this.Permission = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.PrincipalUin = 'PrincipalUin' in params ? params.PrincipalUin : null;
        this.PrincipalType = 'PrincipalType' in params ? params.PrincipalType : null;
        this.EntityId = 'EntityId' in params ? params.EntityId : null;
        this.EntityType = 'EntityType' in params ? params.EntityType : null;
        this.Permission = 'Permission' in params ? params.Permission : null;

    }
}

/**
 * Dictionary item
 * @class
 */
class DictItemVO extends  AbstractModel {
    constructor(){
        super();

        /**
         * Dictionary key
         * @type {string || null}
         */
        this.Key = null;

        /**
         * Dictionary value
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
 * DeleteFolder response structure.
 * @class
 */
class DeleteFolderResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Folder deletion result</p>
         * @type {DeleteFolderRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new DeleteFolderRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * ListConsoleGroups request structure.
 * @class
 */
class ListConsoleGroupsRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Page number. Value range: starts from 1. Default value: 1.</p>
         * @type {number || null}
         */
        this.PageNumber = null;

        /**
         * <p>Size per page. Default: 10. Minimum: 10. Maximum: 100</p>
         * @type {number || null}
         */
        this.PageSize = null;

        /**
         * <p>Batch query by user group ID; the user group ID can be obtained through the ListConsoleGroups API.</p>
         * @type {Array.<string> || null}
         */
        this.GroupIds = null;

        /**
         * <p>Fuzzy matching by user group name</p>
         * @type {string || null}
         */
        this.GroupKeyword = null;

        /**
         * <p>Multi-field sorting, for example, [{Name: 'CreateTime', Direction: 'Desc'}, {Name: 'UserName', Direction: 'Asc'}]. By default, sort by creation time in descending order.</p>
         * @type {Array.<OrderBy> || null}
         */
        this.OrderBys = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.PageNumber = 'PageNumber' in params ? params.PageNumber : null;
        this.PageSize = 'PageSize' in params ? params.PageSize : null;
        this.GroupIds = 'GroupIds' in params ? params.GroupIds : null;
        this.GroupKeyword = 'GroupKeyword' in params ? params.GroupKeyword : null;

        if (params.OrderBys) {
            this.OrderBys = new Array();
            for (let z in params.OrderBys) {
                let obj = new OrderBy();
                obj.deserialize(params.OrderBys[z]);
                this.OrderBys.push(obj);
            }
        }

    }
}

/**
 * Brief information of the SQL script
 * @class
 */
class QueryBrief extends  AbstractModel {
    constructor(){
        super();

        /**
         * SQL script ID
         * @type {string || null}
         */
        this.QueryId = null;

        /**
         * Update timestamp (ms)
         * @type {string || null}
         */
        this.UpdateTime = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.QueryId = 'QueryId' in params ? params.QueryId : null;
        this.UpdateTime = 'UpdateTime' in params ? params.UpdateTime : null;

    }
}

/**
 * Response result of getting the SQL script list.
 * @class
 */
class ListQueriesRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * SQL script list
         * @type {Array.<QueryBrief> || null}
         */
        this.Items = null;

        /**
         * Page number
         * @type {number || null}
         */
        this.PageNumber = null;

        /**
         * Number of entries per page.
         * @type {number || null}
         */
        this.PageSize = null;

        /**
         * Total number
         * @type {string || null}
         */
        this.TotalCount = null;

        /**
         * Total number of pages.
         * @type {string || null}
         */
        this.TotalPageNumber = null;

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
                let obj = new QueryBrief();
                obj.deserialize(params.Items[z]);
                this.Items.push(obj);
            }
        }
        this.PageNumber = 'PageNumber' in params ? params.PageNumber : null;
        this.PageSize = 'PageSize' in params ? params.PageSize : null;
        this.TotalCount = 'TotalCount' in params ? params.TotalCount : null;
        this.TotalPageNumber = 'TotalPageNumber' in params ? params.TotalPageNumber : null;

    }
}

/**
 * Advanced configuration for workflow scheduling.
 * @class
 */
class WorkflowTriggerAdvancedConfiguration extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>&lt;p&gt;Retry mode for all tasks in the workflow. It is valid only when TriggerMode is CONTINUE_RUN.</p><p>Valid values:</p><ul><li>onFailure: automatically retries on failure</li><li>never: never retries</li></ul>
         * @type {string || null}
         */
        this.TaskRetryMode = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.TaskRetryMode = 'TaskRetryMode' in params ? params.TaskRetryMode : null;

    }
}

/**
 * Bucket partition policy
 * @class
 */
class BucketPartitioning extends  AbstractModel {
    constructor(){
        super();

        /**
         * Bucket field
         * @type {Array.<string> || null}
         */
        this.FiledNames = null;

        /**
         * Number of buckets
         * @type {string || null}
         */
        this.NumBuckets = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.FiledNames = 'FiledNames' in params ? params.FiledNames : null;
        this.NumBuckets = 'NumBuckets' in params ? params.NumBuckets : null;

    }
}

/**
 * for querying the console role list
 * @class
 */
class ListConsoleRolesRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * List of characters.
         * @type {Array.<ConsoleRoleInfo> || null}
         */
        this.Items = null;

        /**
         * Current page
         * @type {number || null}
         */
        this.PageNumber = null;

        /**
         * Page Size
         * @type {number || null}
         */
        this.PageSize = null;

        /**
         * Total number of records
         * @type {number || null}
         */
        this.TotalCount = null;

        /**
         * Total pages
         * @type {number || null}
         */
        this.TotalPageNumber = null;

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
                let obj = new ConsoleRoleInfo();
                obj.deserialize(params.Items[z]);
                this.Items.push(obj);
            }
        }
        this.PageNumber = 'PageNumber' in params ? params.PageNumber : null;
        this.PageSize = 'PageSize' in params ? params.PageSize : null;
        this.TotalCount = 'TotalCount' in params ? params.TotalCount : null;
        this.TotalPageNumber = 'TotalPageNumber' in params ? params.TotalPageNumber : null;

    }
}

/**
 * Tag information. When used as an input parameter, it specifies the tags to be added. When used as an output parameter, it returns the tags already added to the asset (shared by input and output parameters).
 * @class
 */
class TagInfo extends  AbstractModel {
    constructor(){
        super();

        /**
         * Tag ID (required as an input parameter).
         * @type {string || null}
         */
        this.LabelId = null;

        /**
         * Tag name (required as an input parameter).
         * @type {string || null}
         */
        this.LabelName = null;

        /**
         * <p>Tag type (required as an input parameter).</p><p>Valid values:</p><ul><li>1: GOVERNANCE_LABEL: Governance label (manually created on the tag management page)</li><li>2: CUSTOM_LABEL: Custom label (automatically created during tagging)</li><li>3: PROPERTY_LABEL: Property label (Key-Value pair)</li><li>4: DESENSITIZATION_LABEL: Desensitization label (bound to a desensitization policy)</li></ul>
         * @type {number || null}
         */
        this.Type = null;

        /**
         * Tag value ID (optional). It can be 0 for property labels. It is optional when LabelType=4 (desensitization label).
         * @type {string || null}
         */
        this.LabelValueId = null;

        /**
         * Tag value (optional). It is optional when LabelType=4 (desensitization label).
         * @type {string || null}
         */
        this.LabelValue = null;

        /**
         * [Output parameter only. Do not specify it as an input parameter.] Indicates whether the tag has been physically deleted (true = deleted).
         * @type {boolean || null}
         */
        this.IsDeleted = null;

        /**
         * [Input parameter only. Not returned as an output parameter.] Indicates whether to automatically create a custom label (optional, default: false). true: If LabelName is not empty and the label does not exist, a custom label with LabelType=2 (CUSTOM_LABEL) is automatically created. false: Only existing labels are used for tagging, and an error is reported if the label does not exist.
         * @type {boolean || null}
         */
        this.CreateCustomLabel = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.LabelId = 'LabelId' in params ? params.LabelId : null;
        this.LabelName = 'LabelName' in params ? params.LabelName : null;
        this.Type = 'Type' in params ? params.Type : null;
        this.LabelValueId = 'LabelValueId' in params ? params.LabelValueId : null;
        this.LabelValue = 'LabelValue' in params ? params.LabelValue : null;
        this.IsDeleted = 'IsDeleted' in params ? params.IsDeleted : null;
        this.CreateCustomLabel = 'CreateCustomLabel' in params ? params.CreateCustomLabel : null;

    }
}

/**
 * ListConsoleUsers response structure.
 * @class
 */
class ListConsoleUsersResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Console user list.</p>
         * @type {ListConsoleUsersRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new ListConsoleUsersRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Built-in workflow task brief information (currently only FOR_EACH workflow tasks have a value for this field)
 * @class
 */
class InnerWorkflowTaskBrief extends  AbstractModel {
    constructor(){
        super();

        /**
         * Task ID.
         * @type {string || null}
         */
        this.TaskId = null;

        /**
         * Task name.
         * @type {string || null}
         */
        this.TaskName = null;

        /**
         * Task Type Name. For details, see the description of the TaskTypeName field in the TaskType data structure.
         * @type {string || null}
         */
        this.TaskTypeName = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.TaskId = 'TaskId' in params ? params.TaskId : null;
        this.TaskName = 'TaskName' in params ? params.TaskName : null;
        this.TaskTypeName = 'TaskTypeName' in params ? params.TaskTypeName : null;

    }
}

/**
 * Field description update failure information.
 * @class
 */
class ColumnErrorMessages extends  AbstractModel {
    constructor(){
        super();

        /**
         * Field name.
         * @type {string || null}
         */
        this.Name = null;

        /**
         * Error cause.
         * @type {string || null}
         */
        this.ErrorMessage = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Name = 'Name' in params ? params.Name : null;
        this.ErrorMessage = 'ErrorMessage' in params ? params.ErrorMessage : null;

    }
}

/**
 * Expression field
 * @class
 */
class ExpressionVO extends  AbstractModel {
    constructor(){
        super();

        /**
         * Field name
         * @type {string || null}
         */
        this.ColName = null;

        /**
         * Field type
         * @type {string || null}
         */
        this.ColType = null;

        /**
         * Expression
         * @type {string || null}
         */
        this.Expression = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.ColName = 'ColName' in params ? params.ColName : null;
        this.ColType = 'ColType' in params ? params.ColType : null;
        this.Expression = 'Expression' in params ? params.Expression : null;

    }
}

/**
 * Response for querying the tag list.
 * @class
 */
class ListTagsRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * Response message.
         * @type {string || null}
         */
        this.Message = null;

        /**
         * Tag list.
         * @type {Array.<TagItem> || null}
         */
        this.Items = null;

        /**
         * Total number of entries that meet the query conditions.
         * @type {number || null}
         */
        this.TotalCount = null;

        /**
         * Page number of the current request.
         * @type {number || null}
         */
        this.PageNumber = null;

        /**
         * Number of entries per page in the current request.
         * @type {number || null}
         */
        this.PageSize = null;

        /**
         * Total number of pages that meet the query conditions.
         * @type {number || null}
         */
        this.TotalPageNumber = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Message = 'Message' in params ? params.Message : null;

        if (params.Items) {
            this.Items = new Array();
            for (let z in params.Items) {
                let obj = new TagItem();
                obj.deserialize(params.Items[z]);
                this.Items.push(obj);
            }
        }
        this.TotalCount = 'TotalCount' in params ? params.TotalCount : null;
        this.PageNumber = 'PageNumber' in params ? params.PageNumber : null;
        this.PageSize = 'PageSize' in params ? params.PageSize : null;
        this.TotalPageNumber = 'TotalPageNumber' in params ? params.TotalPageNumber : null;

    }
}

/**
 * CreateCatalog request structure.
 * @class
 */
class CreateCatalogRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * catalog name
         * @type {string || null}
         */
        this.Name = null;

        /**
         * catalog type. Valid values: TABLE, MODEL, and VOLUME.
         * @type {string || null}
         */
        this.Type = null;

        /**
         * Unique workspace id.
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * Description.
         * @type {string || null}
         */
        this.Comment = null;

        /**
         * connection ID.
         * @type {string || null}
         */
        this.ConnectionId = null;

        /**
         * Data catalog source. This parameter is optional (a new field in the integrated version). Valid values refer to CatalogSourceEnum: METALAKE (professional edition)/CONNECTION (analysis edition). If this parameter is not specified, METALAKE is used by default.
         * @type {string || null}
         */
        this.CatalogSource = null;

        /**
         * Name of the data catalog or database on the connection side. This parameter is required for three-part data sources and optional for two-part data sources (such as MySQL). For three-part data sources with MySQL kernel (such as Doris/StarRocks/TChouse-D), enter the external catalog name. For three-part data sources with PG kernel (such as PostgreSQL/Tencent PG/GaussDB/Hologres), enter the databaseName. For two-part data sources such as MySQL, leave this parameter empty.
         * @type {string || null}
         */
        this.ConnectionCatalogName = null;

        /**
         * Automatic metadata collection configuration. This parameter is optional. It applies only to the original API for creating a CONNECTION direct-connect catalog and does not participate in the catalog creation logic. The behavior is determined by the presence of the outer message: If not specified, the previous behavior is retained, and only the catalog is created without creating a collection task. If specified and the configuration is valid, a collection task is created after the catalog is created successfully, and the task runs once immediately. Explicitly passing {} is an invalid configuration, but it does not block catalog creation or roll back the catalog. The catalog is retained and no collection task is created. Automatic collection results do not extend CreateCatalogRsp; the response still returns only CatalogId.
         * @type {CatalogAutoCollectConfig || null}
         */
        this.AutoCollectConfig = null;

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
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.Comment = 'Comment' in params ? params.Comment : null;
        this.ConnectionId = 'ConnectionId' in params ? params.ConnectionId : null;
        this.CatalogSource = 'CatalogSource' in params ? params.CatalogSource : null;
        this.ConnectionCatalogName = 'ConnectionCatalogName' in params ? params.ConnectionCatalogName : null;

        if (params.AutoCollectConfig) {
            let obj = new CatalogAutoCollectConfig();
            obj.deserialize(params.AutoCollectConfig)
            this.AutoCollectConfig = obj;
        }

    }
}

/**
 * Start compute resource response result
 * @class
 */
class StartComputeRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * Whether the operation is successful
         * @type {boolean || null}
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
        this.Status = 'Status' in params ? params.Status : null;

    }
}

/**
 * Response to obtaining the view list.
 * @class
 */
class ListViewsRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * view list.
         * @type {Array.<ViewInfo> || null}
         */
        this.Items = null;

        /**
         * Pagination token for the next page.
         * @type {string || null}
         */
        this.NextPageToken = null;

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
                let obj = new ViewInfo();
                obj.deserialize(params.Items[z]);
                this.Items.push(obj);
            }
        }
        this.NextPageToken = 'NextPageToken' in params ? params.NextPageToken : null;

    }
}

/**
 * Response to querying the list of entity type metadata.
 * @class
 */
class ListEntityTypeMetasRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * List of entity type metadata.
         * @type {Array.<EntityTypeMeta> || null}
         */
        this.Items = null;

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
                let obj = new EntityTypeMeta();
                obj.deserialize(params.Items[z]);
                this.Items.push(obj);
            }
        }

    }
}

/**
 * ListQueries response structure.
 * @class
 */
class ListQueriesResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Result returned by getting the SQL script list</p>
         * @type {ListQueriesRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new ListQueriesRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Alarm configuration
 * @class
 */
class AlarmBrief extends  AbstractModel {
    constructor(){
        super();

        /**
         * Alarm ID. You do not need to pass in this parameter when creating an alarm. It is generated by the server.
         * @type {string || null}
         */
        this.AlarmId = null;

        /**
         * The type of the monitored object for the alarm, such as workflow and task. Currently supported types: 1. WORKFLOW 2. TASK.
         * @type {string || null}
         */
        this.AlarmMonitorType = null;

        /**
         * Alarm group. A maximum of 50 alarm groups are supported.
         * @type {Array.<AlarmGroup> || null}
         */
        this.AlarmGroups = null;

        /**
         * If set to true, no alert is sent when the alarm is skipped. Default value: false.
         * @type {boolean || null}
         */
        this.DoNotDisturbWhenSkipped = null;

        /**
         * If set to true, no alert is sent when the alarm is manually terminated. Default value: false.
         * @type {boolean || null}
         */
        this.DoNotDisturbWhenManuallyTerminated = null;

        /**
         * If set to true, no alert is sent before the last retry. Default value: false.
         * @type {boolean || null}
         */
        this.DoNotDisturbUntilTheLastRetry = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.AlarmId = 'AlarmId' in params ? params.AlarmId : null;
        this.AlarmMonitorType = 'AlarmMonitorType' in params ? params.AlarmMonitorType : null;

        if (params.AlarmGroups) {
            this.AlarmGroups = new Array();
            for (let z in params.AlarmGroups) {
                let obj = new AlarmGroup();
                obj.deserialize(params.AlarmGroups[z]);
                this.AlarmGroups.push(obj);
            }
        }
        this.DoNotDisturbWhenSkipped = 'DoNotDisturbWhenSkipped' in params ? params.DoNotDisturbWhenSkipped : null;
        this.DoNotDisturbWhenManuallyTerminated = 'DoNotDisturbWhenManuallyTerminated' in params ? params.DoNotDisturbWhenManuallyTerminated : null;
        this.DoNotDisturbUntilTheLastRetry = 'DoNotDisturbUntilTheLastRetry' in params ? params.DoNotDisturbUntilTheLastRetry : null;

    }
}

/**
 * Desensitization rule for the user group, which describes the desensitization method corresponding to the user group.
 * @class
 */
class DataMaskGroup extends  AbstractModel {
    constructor(){
        super();

        /**
         * Workgroup ID, corresponding to the WeData user group ID. Required. String type. Example value: "17738042827013749"
         * @type {string || null}
         */
        this.GroupId = null;

        /**
         * Desensitization method (policy type). Required. Passed through directly to DLC. Valid values: MASK_SHOW_FIRST_4 (keep the first four characters), MASK_SHOW_LAST_4 (keep the last four characters), MASK_HASH (hash desensitization), MASK_DATE_SHOW_YEAR (date desensitization keeping the year), MASK_NULL (set to NULL), MASK_DEFAULT (default desensitization).
         * @type {string || null}
         */
        this.StrategyType = null;

        /**
         * User group name.
         * @type {string || null}
         */
        this.GroupName = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GroupId = 'GroupId' in params ? params.GroupId : null;
        this.StrategyType = 'StrategyType' in params ? params.StrategyType : null;
        this.GroupName = 'GroupName' in params ? params.GroupName : null;

    }
}

/**
 * SearchAsset request structure.
 * @class
 */
class SearchAssetRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Workspace ID</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>Maximum number of results. Default value: 30. Optional value range: 30–50.</p>
         * @type {number || null}
         */
        this.MaxResults = null;

        /**
         * <p>Keyword</p>
         * @type {string || null}
         */
        this.Keyword = null;

        /**
         * <p>List of asset types. For the types, see the response of ListEntityTypeMetas.</p>
         * @type {Array.<string> || null}
         */
        this.AssetTypes = null;

        /**
         * <p>Pagination token. Set it to the NextPageToken returned on the previous page.</p>
         * @type {string || null}
         */
        this.PageToken = null;

        /**
         * <p>Search by asset owner.</p><ul><li>my: assets I own (when "my" is included, other uin values do not take effect)</li><li>uin: specified user uin</li></ul>
         * @type {Array.<string> || null}
         */
        this.Owner = null;

        /**
         * <p>Tag IDs</p>
         * @type {Array.<number> || null}
         */
        this.TagIds = null;

        /**
         * <p>Tag value IDs</p>
         * @type {Array.<number> || null}
         */
        this.TagValueIds = null;

        /**
         * <p>Update time, a 13-digit timestamp.</p>
         * @type {string || null}
         */
        this.ModifiedTime = null;

        /**
         * <p>List of data catalogs</p>
         * @type {Array.<string> || null}
         */
        this.CatalogNames = null;

        /**
         * <p>Workspace path filter (for non-catalog assets)</p>
         * @type {Array.<string> || null}
         */
        this.WorkspacePaths = null;

        /**
         * <p>Whether to enable hybrid search.</p>
         * @type {boolean || null}
         */
        this.EnableHybridSearch = null;

        /**
         * <p>List of field tag IDs (optional). Use case: Search for assets (tables) by tags on fields, and return assets that contain the field tags. Difference from TagIds: TagIds filters by table-level tags, while FieldTagIds filters by field-level tags. Specification: An int64 array, with a maximum of 20 tag IDs for filtering at the same time.</p>
         * @type {Array.<number> || null}
         */
        this.FieldTagIds = null;

        /**
         * <p>Sorting. If this parameter is empty, results are sorted by relevance in descending order by default.</p><p>Name:<br>PopularityQuantity: Popularity</p><p>Direction:<br>Desc: Descending order<br>Asc: Ascending order</p>
         * @type {Array.<OrderBy> || null}
         */
        this.OrderBys = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.MaxResults = 'MaxResults' in params ? params.MaxResults : null;
        this.Keyword = 'Keyword' in params ? params.Keyword : null;
        this.AssetTypes = 'AssetTypes' in params ? params.AssetTypes : null;
        this.PageToken = 'PageToken' in params ? params.PageToken : null;
        this.Owner = 'Owner' in params ? params.Owner : null;
        this.TagIds = 'TagIds' in params ? params.TagIds : null;
        this.TagValueIds = 'TagValueIds' in params ? params.TagValueIds : null;
        this.ModifiedTime = 'ModifiedTime' in params ? params.ModifiedTime : null;
        this.CatalogNames = 'CatalogNames' in params ? params.CatalogNames : null;
        this.WorkspacePaths = 'WorkspacePaths' in params ? params.WorkspacePaths : null;
        this.EnableHybridSearch = 'EnableHybridSearch' in params ? params.EnableHybridSearch : null;
        this.FieldTagIds = 'FieldTagIds' in params ? params.FieldTagIds : null;

        if (params.OrderBys) {
            this.OrderBys = new Array();
            for (let z in params.OrderBys) {
                let obj = new OrderBy();
                obj.deserialize(params.OrderBys[z]);
                this.OrderBys.push(obj);
            }
        }

    }
}

/**
 * CreateTags request structure.
 * @class
 */
class CreateTagsRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Workspace ID (required)</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>List of tags to create (required)</p>
         * @type {Array.<CreateTagInfo> || null}
         */
        this.Tags = null;

        /**
         * <p>Request source (optional, internal identifier, not required for external calls)</p>
         * @type {string || null}
         */
        this.Source = null;

        /**
         * <p>Whether the tag is shared across tenants (optional, default: false). true = shared across workspaces; false = private to the current workspace</p>
         * @type {boolean || null}
         */
        this.Shared = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;

        if (params.Tags) {
            this.Tags = new Array();
            for (let z in params.Tags) {
                let obj = new CreateTagInfo();
                obj.deserialize(params.Tags[z]);
                this.Tags.push(obj);
            }
        }
        this.Source = 'Source' in params ? params.Source : null;
        this.Shared = 'Shared' in params ? params.Shared : null;

    }
}

/**
 * CreateWorkspaceRole request structure.
 * @class
 */
class CreateWorkspaceRoleRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Workspace id</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>Role basic info</p>
         * @type {RoleBasicInfo || null}
         */
        this.BasicInfo = null;

        /**
         * <p>Role permission</p>
         * @type {Array.<RolePermission> || null}
         */
        this.Permissions = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;

        if (params.BasicInfo) {
            let obj = new RoleBasicInfo();
            obj.deserialize(params.BasicInfo)
            this.BasicInfo = obj;
        }

        if (params.Permissions) {
            this.Permissions = new Array();
            for (let z in params.Permissions) {
                let obj = new RolePermission();
                obj.deserialize(params.Permissions[z]);
                this.Permissions.push(obj);
            }
        }

    }
}

/**
 * Unified search field information.
 * @class
 */
class FieldInfo extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Field name</p>
         * @type {string || null}
         */
        this.Name = null;

        /**
         * <p>Field description</p>
         * @type {string || null}
         */
        this.Comment = null;

        /**
         * <p>Field type</p>
         * @type {string || null}
         */
        this.Type = null;

        /**
         * <p>Language type</p>
         * @type {string || null}
         */
        this.Lang = null;

        /**
         * <p>Field content or code snippet</p>
         * @type {string || null}
         */
        this.Content = null;

        /**
         * <p>Field sample value</p>
         * @type {Array.<string> || null}
         */
        this.SampleValues = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Name = 'Name' in params ? params.Name : null;
        this.Comment = 'Comment' in params ? params.Comment : null;
        this.Type = 'Type' in params ? params.Type : null;
        this.Lang = 'Lang' in params ? params.Lang : null;
        this.Content = 'Content' in params ? params.Content : null;
        this.SampleValues = 'SampleValues' in params ? params.SampleValues : null;

    }
}

/**
 * Notebook/Python cell output configuration.
 * @class
 */
class FileOutputConf extends  AbstractModel {
    constructor(){
        super();

        /**
         * Cell ID.
         * @type {string || null}
         */
        this.CellId = null;

        /**
         * Dashboard chart configuration, a JSON string.
         * @type {string || null}
         */
        this.DashboardConf = null;

        /**
         * Presigned download link of the execution result file.
         * @type {string || null}
         */
        this.OutputPath = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.CellId = 'CellId' in params ? params.CellId : null;
        this.DashboardConf = 'DashboardConf' in params ? params.DashboardConf : null;
        this.OutputPath = 'OutputPath' in params ? params.OutputPath : null;

    }
}

/**
 * Query item for tags and values. Element of the QueryItems list in the GetTags API (input parameter only).
 * @class
 */
class TagValueQueryItem extends  AbstractModel {
    constructor(){
        super();

        /**
         * Tag ID (required). Source: Items[].TagId returned by ListTags.
         * @type {string || null}
         */
        this.TagId = null;

        /**
         * List of tag value IDs to query under this tag (optional. If not passed, an empty list of TagValues is returned). Source: Items[].TagValues[].TagValueId returned by ListTags.
         * @type {Array.<string> || null}
         */
        this.TagValueIds = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.TagId = 'TagId' in params ? params.TagId : null;
        this.TagValueIds = 'TagValueIds' in params ? params.TagValueIds : null;

    }
}

/**
 * DeleteQuery request structure.
 * @class
 */
class DeleteQueryRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>SQL script ID, required</p>
         * @type {string || null}
         */
        this.QueryId = null;

        /**
         * <p>Workspace ID, required</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.QueryId = 'QueryId' in params ? params.QueryId : null;
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;

    }
}

/**
 * Response to query of the authorizable permission scope of an entity.
 * @class
 */
class ListEntityPermissionScopesRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * List of authorizable permission types.
         * @type {Array.<string> || null}
         */
        this.Permissions = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Permissions = 'Permissions' in params ? params.Permissions : null;

    }
}

/**
 * Extended information key-value pairs.
 * @class
 */
class KVPair extends  AbstractModel {
    constructor(){
        super();

        /**
         * Key.
         * @type {string || null}
         */
        this.Key = null;

        /**
         * Value.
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
 * EnableSemanticModel response structure.
 * @class
 */
class EnableSemanticModelResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Returned result</p>
         * @type {YamlOpRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new YamlOpRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * CreateFolder request structure.
 * @class
 */
class CreateFolderRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Workspace name</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>Folder name.</p>
         * @type {string || null}
         */
        this.FolderName = null;

        /**
         * <p>FOLDER type</p><p>Enumeration values:</p><ul><li>FOLDER: FOLDER</li><li>GIT_FOLDER: GIT FOLDER</li></ul>
         * @type {string || null}
         */
        this.FolderType = null;

        /**
         * <p>Parent node</p>
         * @type {FolderLocator || null}
         */
        this.ParentFolder = null;

        /**
         * <p>git configuration. Required when FolderType is git_FOLDER.</p>
         * @type {GitRepoConfig || null}
         */
        this.GitConfig = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.FolderName = 'FolderName' in params ? params.FolderName : null;
        this.FolderType = 'FolderType' in params ? params.FolderType : null;

        if (params.ParentFolder) {
            let obj = new FolderLocator();
            obj.deserialize(params.ParentFolder)
            this.ParentFolder = obj;
        }

        if (params.GitConfig) {
            let obj = new GitRepoConfig();
            obj.deserialize(params.GitConfig)
            this.GitConfig = obj;
        }

    }
}

/**
 * UpdateCatalog response structure.
 * @class
 */
class UpdateCatalogResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * Result.
         * @type {UpdateCatalogRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new UpdateCatalogRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Response to updating a scheduled task.
 * @class
 */
class UpdateScheduledTaskRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Scheduled task.</p>
         * @type {ScheduledTaskDetail || null}
         */
        this.Task = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }

        if (params.Task) {
            let obj = new ScheduledTaskDetail();
            obj.deserialize(params.Task)
            this.Task = obj;
        }

    }
}

/**
 * Response to obtaining the schema list
 * @class
 */
class ListSchemasRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * schema list
         * @type {Array.<Schema> || null}
         */
        this.Items = null;

        /**
         * Pagination token for the next page
         * @type {string || null}
         */
        this.NextPageToken = null;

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
                let obj = new Schema();
                obj.deserialize(params.Items[z]);
                this.Items.push(obj);
            }
        }
        this.NextPageToken = 'NextPageToken' in params ? params.NextPageToken : null;

    }
}

/**
 * UpdateAnalysisSpace response structure.
 * @class
 */
class UpdateAnalysisSpaceResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Response result.</p>
         * @type {UpdateAnalysisSpaceRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new UpdateAnalysisSpaceRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * CreateWorkspace request structure.
 * @class
 */
class CreateWorkspaceRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Workspace name. max_len=128</p>
         * @type {string || null}
         */
        this.WorkspaceName = null;

        /**
         * <p>Workspace region (for example, ap-guangzhou). max_len=64</p>
         * @type {string || null}
         */
        this.WorkspaceRegion = null;

        /**
         * <p>Workspace description. max_len=300</p>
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
        this.WorkspaceName = 'WorkspaceName' in params ? params.WorkspaceName : null;
        this.WorkspaceRegion = 'WorkspaceRegion' in params ? params.WorkspaceRegion : null;
        this.Description = 'Description' in params ? params.Description : null;

    }
}

/**
 * File deletion result
 * @class
 */
class DeleteFileResult extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>ID of the deleted file</p>
         * @type {string || null}
         */
        this.FileId = null;

        /**
         * <p>Whether the deletion is successful</p>
         * @type {boolean || null}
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
        this.FileId = 'FileId' in params ? params.FileId : null;
        this.Status = 'Status' in params ? params.Status : null;

    }
}

/**
 * Highlight information.
 * @class
 */
class HighlightingInfo extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Asset name.</p>
         * @type {string || null}
         */
        this.AssetName = null;

        /**
         * <p>Asset full name.</p>
         * @type {string || null}
         */
        this.FullName = null;

        /**
         * <p>Description.</p>
         * @type {string || null}
         */
        this.Comment = null;

        /**
         * <p>Code snippet.</p>
         * @type {Array.<Fragment> || null}
         */
        this.CodeFragments = null;

        /**
         * <p>Text snippet.</p>
         * @type {Array.<Fragment> || null}
         */
        this.TextFragments = null;

        /**
         * <p>Tag (deprecated).</p>
         * @type {Array.<TagInfo> || null}
         */
        this.Tags = null;

        /**
         * <p>Tag.</p>
         * @type {Array.<TagInfo> || null}
         */
        this.TagFragments = null;

        /**
         * <p>List of alias highlight snippets. Use case: When an asset alias matches a keyword, highlight snippets with <em></em> tags are returned for frontend rendering.</p>
         * @type {Array.<string> || null}
         */
        this.AliasFragments = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.AssetName = 'AssetName' in params ? params.AssetName : null;
        this.FullName = 'FullName' in params ? params.FullName : null;
        this.Comment = 'Comment' in params ? params.Comment : null;

        if (params.CodeFragments) {
            this.CodeFragments = new Array();
            for (let z in params.CodeFragments) {
                let obj = new Fragment();
                obj.deserialize(params.CodeFragments[z]);
                this.CodeFragments.push(obj);
            }
        }

        if (params.TextFragments) {
            this.TextFragments = new Array();
            for (let z in params.TextFragments) {
                let obj = new Fragment();
                obj.deserialize(params.TextFragments[z]);
                this.TextFragments.push(obj);
            }
        }

        if (params.Tags) {
            this.Tags = new Array();
            for (let z in params.Tags) {
                let obj = new TagInfo();
                obj.deserialize(params.Tags[z]);
                this.Tags.push(obj);
            }
        }

        if (params.TagFragments) {
            this.TagFragments = new Array();
            for (let z in params.TagFragments) {
                let obj = new TagInfo();
                obj.deserialize(params.TagFragments[z]);
                this.TagFragments.push(obj);
            }
        }
        this.AliasFragments = 'AliasFragments' in params ? params.AliasFragments : null;

    }
}

/**
 * Update entity permission response
 * @class
 */
class UpdateEntityPermissionRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * Whether all succeeded
         * @type {boolean || null}
         */
        this.AllSuccess = null;

        /**
         * Failed items
         * @type {Array.<PermissionFailItem> || null}
         */
        this.FailedItems = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.AllSuccess = 'AllSuccess' in params ? params.AllSuccess : null;

        if (params.FailedItems) {
            this.FailedItems = new Array();
            for (let z in params.FailedItems) {
                let obj = new PermissionFailItem();
                obj.deserialize(params.FailedItems[z]);
                this.FailedItems.push(obj);
            }
        }

    }
}

/**
 * Asset tag voting records.
 * @class
 */
class AssetTagVote extends  AbstractModel {
    constructor(){
        super();

        /**
         * Primary key ID
         * @type {string || null}
         */
        this.Id = null;

        /**
         * Asset type. For valid values, see the AssetType definition, such as CATALOG, SCHEMA, TABLE, VIEW, MODEL, VOLUME, and FUNCTION.
         * @type {string || null}
         */
        this.PropertyType = null;

        /**
         * Asset ID.
         * @type {string || null}
         */
        this.PropertyId = null;

        /**
         * Tag ID.
         * @type {string || null}
         */
        this.LabelId = null;

        /**
         * Tag name.
         * @type {string || null}
         */
        this.LabelName = null;

        /**
         * Tag value ID.
         * @type {string || null}
         */
        this.LabelValueId = null;

        /**
         * Tag value.
         * @type {string || null}
         */
        this.LabelValue = null;

        /**
         * Creator.
         * @type {string || null}
         */
        this.Creator = null;

        /**
         * Modifier
         * @type {string || null}
         */
        this.Modifier = null;

        /**
         * Creation time.
         * @type {string || null}
         */
        this.CreateTime = null;

        /**
         * Modification time.
         * @type {string || null}
         */
        this.ModifiedTime = null;

        /**
         * Owner account.
         * @type {string || null}
         */
        this.OwnerAccount = null;

        /**
         * Tag type. Valid values: 0=unknown, 1=governance tag, 2=custom tag, 3=attribute tag, 4=desensitization tag.
         * @type {number || null}
         */
        this.Type = null;

        /**
         * Delete or not
         * @type {boolean || null}
         */
        this.Deleted = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Id = 'Id' in params ? params.Id : null;
        this.PropertyType = 'PropertyType' in params ? params.PropertyType : null;
        this.PropertyId = 'PropertyId' in params ? params.PropertyId : null;
        this.LabelId = 'LabelId' in params ? params.LabelId : null;
        this.LabelName = 'LabelName' in params ? params.LabelName : null;
        this.LabelValueId = 'LabelValueId' in params ? params.LabelValueId : null;
        this.LabelValue = 'LabelValue' in params ? params.LabelValue : null;
        this.Creator = 'Creator' in params ? params.Creator : null;
        this.Modifier = 'Modifier' in params ? params.Modifier : null;
        this.CreateTime = 'CreateTime' in params ? params.CreateTime : null;
        this.ModifiedTime = 'ModifiedTime' in params ? params.ModifiedTime : null;
        this.OwnerAccount = 'OwnerAccount' in params ? params.OwnerAccount : null;
        this.Type = 'Type' in params ? params.Type : null;
        this.Deleted = 'Deleted' in params ? params.Deleted : null;

    }
}

/**
 * Data catalog entity structure.
 * @class
 */
class Catalog extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Unique id of the data catalog.</p>
         * @type {string || null}
         */
        this.Id = null;

        /**
         * <p>Data catalog name.</p>
         * @type {string || null}
         */
        this.Name = null;

        /**
         * <p>Data catalog type.</p>
         * @type {string || null}
         */
        this.Type = null;

        /**
         * <p>Data catalog description.</p>
         * @type {string || null}
         */
        this.Comment = null;

        /**
         * <p>Status information: Registering: 0, pending test: 1, connected: 2, connection failed: 3, deleting: 4, deleted: 5.</p>
         * @type {string || null}
         */
        this.Status = null;

        /**
         * <p>Data catalog attributes.</p>
         * @type {Array.<KVPair> || null}
         */
        this.Properties = null;

        /**
         * <p>Operator.</p>
         * @type {string || null}
         */
        this.Operator = null;

        /**
         * <p>Owner information.</p>
         * @type {MetaOwner || null}
         */
        this.MetaOwner = null;

        /**
         * <p>Audit information.</p>
         * @type {Audit || null}
         */
        this.Audit = null;

        /**
         * <p>Globally unique asset ID.</p>
         * @type {string || null}
         */
        this.AssetGuid = null;

        /**
         * <p>Current workspace permission level. The value corresponds to PermissionLevel: 0: no permission, 1: read-only, 2: read/write.</p>
         * @type {number || null}
         */
        this.CurrentWorkspacePermissionLevel = null;

        /**
         * <p>tccatalog.identifier in tccatalog attributes.</p>
         * @type {string || null}
         */
        this.Identifier = null;

        /**
         * <p>Permission information of the current user on this entity.</p>
         * @type {PermissionDetail || null}
         */
        this.PermissionDetail = null;

        /**
         * <p>Indicates whether it is an external data catalog (a catalog created based on a data source connection, such as MYSQL, EMR_HIVE, TCHOUSE_D, POSTGRESQL, or DLC). true: external catalog; false: built-in catalog (TABLE/MODEL/VOLUME).</p>
         * @type {boolean || null}
         */
        this.IsExternal = null;

        /**
         * <p>List of tag information. Note: This is returned only when FetchTags=true in the request. By default, it is not returned.</p>
         * @type {Array.<CommonTagInfo> || null}
         */
        this.Tags = null;

        /**
         * <p>Data catalog source.</p>
         * @type {string || null}
         */
        this.CatalogSource = null;

        /**
         * <p>Catalog name or database name on the connection side (only available for three-part data sources in the analysis edition; empty string for two-part data sources). For MySQL-kernel three-part data sources such as Doris, StarRocks, and TChouse-D: external catalog name. For PG-kernel three-part data sources such as PostgreSQL, Tencent PG, GaussDB, and Hologres: databaseName. For two-part data sources such as MySQL: empty string. Note: This field is valid only in the analysis edition (CatalogSource=CONNECTION) and is not populated in the professional edition (METALAKE).</p>
         * @type {string || null}
         */
        this.ConnectionCatalogName = null;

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
        this.Type = 'Type' in params ? params.Type : null;
        this.Comment = 'Comment' in params ? params.Comment : null;
        this.Status = 'Status' in params ? params.Status : null;

        if (params.Properties) {
            this.Properties = new Array();
            for (let z in params.Properties) {
                let obj = new KVPair();
                obj.deserialize(params.Properties[z]);
                this.Properties.push(obj);
            }
        }
        this.Operator = 'Operator' in params ? params.Operator : null;

        if (params.MetaOwner) {
            let obj = new MetaOwner();
            obj.deserialize(params.MetaOwner)
            this.MetaOwner = obj;
        }

        if (params.Audit) {
            let obj = new Audit();
            obj.deserialize(params.Audit)
            this.Audit = obj;
        }
        this.AssetGuid = 'AssetGuid' in params ? params.AssetGuid : null;
        this.CurrentWorkspacePermissionLevel = 'CurrentWorkspacePermissionLevel' in params ? params.CurrentWorkspacePermissionLevel : null;
        this.Identifier = 'Identifier' in params ? params.Identifier : null;

        if (params.PermissionDetail) {
            let obj = new PermissionDetail();
            obj.deserialize(params.PermissionDetail)
            this.PermissionDetail = obj;
        }
        this.IsExternal = 'IsExternal' in params ? params.IsExternal : null;

        if (params.Tags) {
            this.Tags = new Array();
            for (let z in params.Tags) {
                let obj = new CommonTagInfo();
                obj.deserialize(params.Tags[z]);
                this.Tags.push(obj);
            }
        }
        this.CatalogSource = 'CatalogSource' in params ? params.CatalogSource : null;
        this.ConnectionCatalogName = 'ConnectionCatalogName' in params ? params.ConnectionCatalogName : null;

    }
}

/**
 * Summary of agent health analysis (shared by the list page, details page, and check page). HealthStatus is derived from counts: UNCHECKED is returned if the agent is Stale or has never been successfully checked; NEEDS_ACTION is returned if BlockerCount>0; IMPROVABLE is returned if SuggestionCount>0; otherwise, GOOD is returned.
 * @class
 */
class AnalysisAgentHealth extends  AbstractModel {
    constructor(){
        super();

        /**
         * Health status. Valid values: NEEDS_ACTION / IMPROVABLE / GOOD / UNCHECKED
         * @type {string || null}
         */
        this.HealthStatus = null;

        /**
         * The agent configuration or bound assets have changed after the check, and the result is outdated.
         * @type {boolean || null}
         */
        this.Stale = null;

        /**
         * Number of BLOCKER-level conclusions
         * @type {number || null}
         */
        this.BlockerCount = null;

        /**
         * Number of SUGGESTION-level conclusions
         * @type {number || null}
         */
        this.SuggestionCount = null;

        /**
         * Number of HINT-level conclusions
         * @type {number || null}
         */
        this.HintCount = null;

        /**
         * Completion time of the last successful check, in milliseconds timestamp; 0 if no check has ever succeeded.
         * @type {string || null}
         */
        this.LastCheckTime = null;

        /**
         * ID of the check in progress; An empty string indicates no check is in progress.
         * @type {string || null}
         */
        this.RunningCheckId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.HealthStatus = 'HealthStatus' in params ? params.HealthStatus : null;
        this.Stale = 'Stale' in params ? params.Stale : null;
        this.BlockerCount = 'BlockerCount' in params ? params.BlockerCount : null;
        this.SuggestionCount = 'SuggestionCount' in params ? params.SuggestionCount : null;
        this.HintCount = 'HintCount' in params ? params.HintCount : null;
        this.LastCheckTime = 'LastCheckTime' in params ? params.LastCheckTime : null;
        this.RunningCheckId = 'RunningCheckId' in params ? params.RunningCheckId : null;

    }
}

/**
 * Response to batch obtaining table metadata
 * @class
 */
class GetTablesRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * List of table information. Note: Only tables in catalogs that the current workspace has permission to access are returned. Tables without permissions are silently skipped.
         * @type {Array.<TableInfo> || null}
         */
        this.Items = null;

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
                let obj = new TableInfo();
                obj.deserialize(params.Items[z]);
                this.Items.push(obj);
            }
        }

    }
}

/**
 * CreateModel response structure.
 * @class
 */
class CreateModelResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * Model information returned after creation
         * @type {CreateModelRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new CreateModelRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * CreateAnalysisSpace response structure.
 * @class
 */
class CreateAnalysisSpaceResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Response result</p>
         * @type {CreateAnalysisSpaceRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new CreateAnalysisSpaceRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * DeleteView request structure.
 * @class
 */
class DeleteViewRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * Data directory name
         * @type {string || null}
         */
        this.CatalogName = null;

        /**
         * Database name
         * @type {string || null}
         */
        this.SchemaName = null;

        /**
         * View name
         * @type {string || null}
         */
        this.ViewName = null;

        /**
         * Unique id of the workspace where the call is made
         * @type {string || null}
         */
        this.WorkspaceId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.CatalogName = 'CatalogName' in params ? params.CatalogName : null;
        this.SchemaName = 'SchemaName' in params ? params.SchemaName : null;
        this.ViewName = 'ViewName' in params ? params.ViewName : null;
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;

    }
}

/**
 * Policy information for creating a masking policy
 * @class
 */
class DataMaskStrategyInfo extends  AbstractModel {
    constructor(){
        super();

        /**
         * Policy name. Required. It must be 1 to 128 characters in length and unique within the same project.
         * @type {string || null}
         */
        this.StrategyName = null;

        /**
         * List of masking rules for user groups. Required. It must contain at least one rule. Each rule describes the masking method for a user group.
         * @type {Array.<DataMaskGroup> || null}
         */
        this.Groups = null;

        /**
         * Policy type. Required. It is directly passed through to DLC. Valid values: MASK_SHOW_FIRST_4 (retain the first four characters), MASK_SHOW_LAST_4 (retain the last four characters), MASK_HASH (hash masking), MASK_DATE_SHOW_YEAR (date masking retaining the year), MASK_NULL (set to NULL), and MASK_DEFAULT (default masking).
         * @type {string || null}
         */
        this.StrategyType = null;

        /**
         * Policy description. Optional. It can contain up to 512 characters.
         * @type {string || null}
         */
        this.StrategyDesc = null;

        /**
         * Policy ID
         * @type {string || null}
         */
        this.StrategyId = null;

        /**
         * List of sensitive labels currently bound to the masking policy. Use case: In the table details pop-up, it displays "which sensitive labels are associated with this policy", and the frontend can show it on hover. Data source: meta_label_mask_policy_rel JOIN meta_biz_label in the catalog-manager domain, queried by policy_id. It is an empty array when no sensitive label is associated. Precondition: It is meaningful to query only when the parent ColumnInfo.DataMaskStrategyInfo is not empty.
         * @type {Array.<DataMaskLabelInfo> || null}
         */
        this.Labels = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.StrategyName = 'StrategyName' in params ? params.StrategyName : null;

        if (params.Groups) {
            this.Groups = new Array();
            for (let z in params.Groups) {
                let obj = new DataMaskGroup();
                obj.deserialize(params.Groups[z]);
                this.Groups.push(obj);
            }
        }
        this.StrategyType = 'StrategyType' in params ? params.StrategyType : null;
        this.StrategyDesc = 'StrategyDesc' in params ? params.StrategyDesc : null;
        this.StrategyId = 'StrategyId' in params ? params.StrategyId : null;

        if (params.Labels) {
            this.Labels = new Array();
            for (let z in params.Labels) {
                let obj = new DataMaskLabelInfo();
                obj.deserialize(params.Labels[z]);
                this.Labels.push(obj);
            }
        }

    }
}

/**
 * Role metadata
 * @class
 */
class RoleMetaData extends  AbstractModel {
    constructor(){
        super();

        /**
         * Creator.
         * @type {string || null}
         */
        this.Creator = null;

        /**
         * Creation time.
         * @type {string || null}
         */
        this.CreateTime = null;

        /**
         * Updater
         * @type {string || null}
         */
        this.Updater = null;

        /**
         * Update time.
         * @type {string || null}
         */
        this.UpdateTime = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Creator = 'Creator' in params ? params.Creator : null;
        this.CreateTime = 'CreateTime' in params ? params.CreateTime : null;
        this.Updater = 'Updater' in params ? params.Updater : null;
        this.UpdateTime = 'UpdateTime' in params ? params.UpdateTime : null;

    }
}

/**
 * to the workflow task running list query.
 * @class
 */
class ListWorkflowTaskRunsRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * Current page
         * @type {number || null}
         */
        this.PageNumber = null;

        /**
         * Page Size
         * @type {number || null}
         */
        this.PageSize = null;

        /**
         * Total number of records
         * @type {number || null}
         */
        this.TotalCount = null;

        /**
         * Total pages
         * @type {number || null}
         */
        this.TotalPageNumber = null;

        /**
         * Task execution history list
         * @type {Array.<WorkflowTaskRun> || null}
         */
        this.Items = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.PageNumber = 'PageNumber' in params ? params.PageNumber : null;
        this.PageSize = 'PageSize' in params ? params.PageSize : null;
        this.TotalCount = 'TotalCount' in params ? params.TotalCount : null;
        this.TotalPageNumber = 'TotalPageNumber' in params ? params.TotalPageNumber : null;

        if (params.Items) {
            this.Items = new Array();
            for (let z in params.Items) {
                let obj = new WorkflowTaskRun();
                obj.deserialize(params.Items[z]);
                this.Items.push(obj);
            }
        }

    }
}

/**
 * Paginated query storage location list response
 * @class
 */
class ListLocationsRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * List of storage location details
         * @type {Array.<LocationInfo> || null}
         */
        this.Locations = null;

        /**
         * Total number of results
         * @type {number || null}
         */
        this.TotalCount = null;

        /**
         * Snapshot ID
         * @type {string || null}
         */
        this.SnapshotId = null;

        /**
         * Storage location + subscription flattened list (same order and length as Locations; Frontend prioritizes this field); Subscription status determination: FileEventSubscription not empty means enabled
         * @type {Array.<ListLocationItem> || null}
         */
        this.Items = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }

        if (params.Locations) {
            this.Locations = new Array();
            for (let z in params.Locations) {
                let obj = new LocationInfo();
                obj.deserialize(params.Locations[z]);
                this.Locations.push(obj);
            }
        }
        this.TotalCount = 'TotalCount' in params ? params.TotalCount : null;
        this.SnapshotId = 'SnapshotId' in params ? params.SnapshotId : null;

        if (params.Items) {
            this.Items = new Array();
            for (let z in params.Items) {
                let obj = new ListLocationItem();
                obj.deserialize(params.Items[z]);
                this.Items.push(obj);
            }
        }

    }
}

/**
 * ListVolumes response structure.
 * @class
 */
class ListVolumesResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>API response information.</p>
         * @type {ListVolumesRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new ListVolumesRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * GetSchema response structure.
 * @class
 */
class GetSchemaResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>schema details</p>
         * @type {GetSchemaRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new GetSchemaRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Tag value information
 * @class
 */
class TagValueInfo extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Tag value ID. Required in ID-mode write APIs (UpdateWorkspaceUsersTags / UpdateWorkspaceGroupsTags). It can be obtained from the TagValues[].TagValueId output parameter of the ListTags API, or after creating tag values through CreateTagValues. It is not required in name-mode APIs (AttachWorkspaceUserTags / DetachWorkspaceUserTags). It is returned in query API outputs. If the ID does not exist or has been deleted, the API reports an error: TagValueNotExist.</p>
         * @type {string || null}
         */
        this.TagValueId = null;

        /**
         * <p>Tag value content. Required in name-mode APIs (AttachWorkspaceUserTags / DetachWorkspaceUserTags). It is not required in ID-mode write APIs (UpdateWorkspaceUsersTags / UpdateWorkspaceGroupsTags) and is ignored by the server. It is returned in query API outputs.</p>
         * @type {string || null}
         */
        this.TagValue = null;

        /**
         * <p>Tag source. Valid values: 0=unspecified, 1=directly bound to user, 2=inherited from user group, 3=both. This parameter is returned only in query API outputs. It is not required in any write APIs and is ignored by the server.</p>
         * @type {number || null}
         */
        this.Source = null;

        /**
         * <p>List of user group names from which the tag is inherited (empty when Source=1, indicating the tag is directly bound to the user). This parameter is returned only in query API outputs. It is not required in any write APIs and is ignored by the server.</p>
         * @type {Array.<string> || null}
         */
        this.GroupNames = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.TagValueId = 'TagValueId' in params ? params.TagValueId : null;
        this.TagValue = 'TagValue' in params ? params.TagValue : null;
        this.Source = 'Source' in params ? params.Source : null;
        this.GroupNames = 'GroupNames' in params ? params.GroupNames : null;

    }
}

/**
 * ListCatalogNames request structure.
 * @class
 */
class ListCatalogNamesRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Unique workspace id. Required.</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>Maximum number of results. Optional. Default value: 10.</p>
         * @type {string || null}
         */
        this.MaxResults = null;

        /**
         * <p>Pagination token (Base64-encoded, containing offset, snapshotId, and other information).</p>
         * @type {string || null}
         */
        this.PageToken = null;

        /**
         * <p>catalog type. See CatalogType (currently supported: TABLE, MODEL, VOLUME). Optional. If not specified, all types are queried by default.</p>
         * @type {Array.<string> || null}
         */
        this.Types = null;

        /**
         * <p>Data catalog source filter. See CatalogSourceEnum for valid values (METALAKE/CONNECTION/SETATS).</p>
         * @type {Array.<string> || null}
         */
        this.CatalogSources = null;

        /**
         * Data source connection ID. Optional. If specified, only catalogs/databases under this data source are returned. If not specified, no filtering is applied and all data is returned.</p>
         * @type {string || null}
         */
        this.ConnectionId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.MaxResults = 'MaxResults' in params ? params.MaxResults : null;
        this.PageToken = 'PageToken' in params ? params.PageToken : null;
        this.Types = 'Types' in params ? params.Types : null;
        this.CatalogSources = 'CatalogSources' in params ? params.CatalogSources : null;
        this.ConnectionId = 'ConnectionId' in params ? params.ConnectionId : null;

    }
}

/**
 * Response to schema information modification.
 * @class
 */
class UpdateSchemaRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Updated schema information</p>
         * @type {Schema || null}
         */
        this.Schema = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }

        if (params.Schema) {
            let obj = new Schema();
            obj.deserialize(params.Schema)
            this.Schema = obj;
        }

    }
}

/**
 * Response to batch removal of console users
 * @class
 */
class RemoveConsoleUsersRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Indicates whether the request has been processed. It is true even if some operations fail. For individual results, refer to SuccessUins/FailItems.</p>
         * @type {boolean || null}
         */
        this.Status = null;

        /**
         * <p>List of UINs of users that are successfully deleted.</p>
         * @type {Array.<string> || null}
         */
        this.SuccessUins = null;

        /**
         * <p>List of failed items (Item is the user UIN, and FailReason is the failure reason).</p>
         * @type {Array.<CommonFailItem> || null}
         */
        this.FailItems = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Status = 'Status' in params ? params.Status : null;
        this.SuccessUins = 'SuccessUins' in params ? params.SuccessUins : null;

        if (params.FailItems) {
            this.FailItems = new Array();
            for (let z in params.FailItems) {
                let obj = new CommonFailItem();
                obj.deserialize(params.FailItems[z]);
                this.FailItems.push(obj);
            }
        }

    }
}

/**
 * DeleteWorkspace request structure.
 * @class
 */
class DeleteWorkspaceRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Workspace ID</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;

    }
}

/**
 * StartCompute response structure.
 * @class
 */
class StartComputeResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * Result of starting compute resources.
         * @type {StartComputeRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new StartComputeRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * CreateSchema request structure.
 * @class
 */
class CreateSchemaRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * catalog name
         * @type {string || null}
         */
        this.CatalogName = null;

        /**
         * Schema name
         * @type {string || null}
         */
        this.Name = null;

        /**
         * Unique id of the workspace where the call is made.
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * Description.
         * @type {string || null}
         */
        this.Comment = null;

        /**
         * Data source connection ID. Optional (new field in the integrated edition). The analytics edition catalog does not support schema creation. If a non-empty value is passed in, the server returns the ANA_CATALOG_NOT_SUPPORTED error.
         * @type {string || null}
         */
        this.ConnectionId = null;

        /**
         * Data catalog source. Optional (new field in the Setats integrated edition). Valid values: METALAKE (professional edition tclake) / CONNECTION (analytics edition Linked Catalog) / SETATS (Setats metadata). Routing priority: Explicit non-empty CatalogSource > non-empty ConnectionId (treated as CONNECTION) > default METALAKE. If CatalogSource is not empty, ConnectionId will be ignored.
         * @type {string || null}
         */
        this.CatalogSource = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.CatalogName = 'CatalogName' in params ? params.CatalogName : null;
        this.Name = 'Name' in params ? params.Name : null;
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.Comment = 'Comment' in params ? params.Comment : null;
        this.ConnectionId = 'ConnectionId' in params ? params.ConnectionId : null;
        this.CatalogSource = 'CatalogSource' in params ? params.CatalogSource : null;

    }
}

/**
 * Response to the request for analysis space details (basic information only, excluding the resource list). To get the resource list, call ListAnalysisSpaceResources.
 * @class
 */
class GetAnalysisSpaceRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Unique identifier of the analysis space. It is returned after the analysis space is created by calling CreateAnalysisSpace. It can also be obtained from the list items returned by ListAnalysisSpaces or from the return value of GetAnalysisSpace.</p>
         * @type {string || null}
         */
        this.AnalysisSpaceId = null;

        /**
         * <p>Analysis space name.</p>
         * @type {string || null}
         */
        this.Name = null;

        /**
         * <p>Description of the analysis space (may be an empty string).</p>
         * @type {string || null}
         */
        this.Description = null;

        /**
         * <p>UIN of the creator.</p>
         * @type {string || null}
         */
        this.CreateUserUin = null;

        /**
         * <p>Creation time, a millisecond Unix timestamp (for example, 1784616382163).</p>
         * @type {string || null}
         */
        this.CreateTime = null;

        /**
         * <p>UIN of the user who last modified the analysis space.</p>
         * @type {string || null}
         */
        this.UpdateUserUin = null;

        /**
         * <p>Last modification time, a millisecond Unix timestamp (for example, 1784616382163).</p>
         * @type {string || null}
         */
        this.ModifyTime = null;

        /**
         * <p>List of sample questions (an empty array [] if there are no sample questions).</p>
         * @type {Array.<string> || null}
         */
        this.ExampleQuestions = null;

        /**
         * <p>Permission information of the current user on the analysis space (for UI display only, not for authentication). If the permission service is abnormal, this value is null, and the frontend should fall back to the minimum permission.</p>
         * @type {AnalysisSpacePermissionInfo || null}
         */
        this.PermissionInfo = null;

        /**
         * <p>ID of the bound private knowledge base (this field is always non-empty as long as the analysis space exists).</p>
         * @type {string || null}
         */
        this.KbId = null;

        /**
         * <p>Analysis space type. Valid values: 1=standard space (default); 2=temporary analysis space (for temporary scenarios such as one-time DataBuddy sessions).</p>
         * @type {number || null}
         */
        this.SpaceType = null;

        /**
         * <p>Computing resource ID.</p>
         * @type {string || null}
         */
        this.ComputeResourceId = null;

        /**
         * <p>Type of the computing resource id (SPARK/DORIS).</p>
         * @type {string || null}
         */
        this.ClusterType = null;

        /**
         * <p>URL of the homepage image on the embedded page (for the Wallace embedded UI optimization). An empty string indicates that it is not set. This value is read directly from the database and displayed in the brand image area in the middle of the embedded page homepage.</p>
         * @type {string || null}
         */
        this.HomepageImage = null;

        /**
         * <p>Welcome message on the embedded page homepage (for the Wallace embedded UI optimization). An empty string indicates that it is not set (not displayed on the homepage). This value is read directly from the database and displayed below the title at the top of the embedded page homepage. A maximum of 30 characters is recommended.</p>
         * @type {string || null}
         */
        this.WelcomeMessage = null;

        /**
         * <p>Whether to display sql (1-display, 0-do not display). Default value: 1.</p>
         * @type {number || null}
         */
        this.ShowSql = null;

        /**
         * <p>Owner name.</p>
         * @type {string || null}
         */
        this.OwnerName = null;

        /**
         * <p>User avatar.</p>
         * @type {string || null}
         */
        this.Avatar = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.AnalysisSpaceId = 'AnalysisSpaceId' in params ? params.AnalysisSpaceId : null;
        this.Name = 'Name' in params ? params.Name : null;
        this.Description = 'Description' in params ? params.Description : null;
        this.CreateUserUin = 'CreateUserUin' in params ? params.CreateUserUin : null;
        this.CreateTime = 'CreateTime' in params ? params.CreateTime : null;
        this.UpdateUserUin = 'UpdateUserUin' in params ? params.UpdateUserUin : null;
        this.ModifyTime = 'ModifyTime' in params ? params.ModifyTime : null;
        this.ExampleQuestions = 'ExampleQuestions' in params ? params.ExampleQuestions : null;

        if (params.PermissionInfo) {
            let obj = new AnalysisSpacePermissionInfo();
            obj.deserialize(params.PermissionInfo)
            this.PermissionInfo = obj;
        }
        this.KbId = 'KbId' in params ? params.KbId : null;
        this.SpaceType = 'SpaceType' in params ? params.SpaceType : null;
        this.ComputeResourceId = 'ComputeResourceId' in params ? params.ComputeResourceId : null;
        this.ClusterType = 'ClusterType' in params ? params.ClusterType : null;
        this.HomepageImage = 'HomepageImage' in params ? params.HomepageImage : null;
        this.WelcomeMessage = 'WelcomeMessage' in params ? params.WelcomeMessage : null;
        this.ShowSql = 'ShowSql' in params ? params.ShowSql : null;
        this.OwnerName = 'OwnerName' in params ? params.OwnerName : null;
        this.Avatar = 'Avatar' in params ? params.Avatar : null;

    }
}

/**
 * ListTables response structure.
 * @class
 */
class ListTablesResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Operation result.</p>
         * @type {ListTablesRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new ListTablesRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * UpdateCatalog request structure.
 * @class
 */
class UpdateCatalogRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * Data catalog name. Required.
         * @type {string || null}
         */
        this.CatalogName = null;

        /**
         * Unique id of the workspace where the call is made. Required.
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * New description. Optional. If it is empty, the comment will not be modified.
         * @type {string || null}
         */
        this.NewComment = null;

        /**
         * Data source connection ID. Optional. The analysis edition catalog does not support write operations. If a non-empty value is passed in, an error will be returned.
         * @type {string || null}
         */
        this.ConnectionId = null;

        /**
         * Data catalog source. Optional (new field added for Setats fusion). Valid values: METALAKE (pro edition tclake) / CONNECTION (analysis edition Linked Catalog) / SETATS (Setats metadata). Routing priority: Explicit non-empty CatalogSource > non-empty ConnectionId (treated as CONNECTION) > default METALAKE. If CatalogSource is not empty, ConnectionId will be ignored.
         * @type {string || null}
         */
        this.CatalogSource = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.CatalogName = 'CatalogName' in params ? params.CatalogName : null;
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.NewComment = 'NewComment' in params ? params.NewComment : null;
        this.ConnectionId = 'ConnectionId' in params ? params.ConnectionId : null;
        this.CatalogSource = 'CatalogSource' in params ? params.CatalogSource : null;

    }
}

/**
 * GetCatalog request structure.
 * @class
 */
class GetCatalogRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Catalog name.</p>
         * @type {string || null}
         */
        this.CatalogName = null;

        /**
         * <p>Unique id of the workspace where the call is made.</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>Catalog id.</p>
         * @type {string || null}
         */
        this.CatalogId = null;

        /**
         * <p>Data retrieval options. Optional. Controls whether to return permission information and filter by permission.</p>
         * @type {FetchOption || null}
         */
        this.FetchOption = null;

        /**
         * <p>Data source connection ID. Optional (new field in the integrated edition). If not empty, the analysis edition path is used. If empty or default, the professional edition TcLake path is used.</p>
         * @type {string || null}
         */
        this.ConnectionId = null;

        /**
         * <p>Catalog source. Optional (new field in the Setats integrated edition). Valid values: METALAKE (professional edition tclake), CONNECTION (analysis edition Linked Catalog), and SETATS (Setats metadata). Routing priority: Explicit non-empty CatalogSource &gt; non-empty ConnectionId (treated as CONNECTION) &gt; default METALAKE. If CatalogSource is not empty, ConnectionId will be ignored.</p>
         * @type {string || null}
         */
        this.CatalogSource = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.CatalogName = 'CatalogName' in params ? params.CatalogName : null;
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.CatalogId = 'CatalogId' in params ? params.CatalogId : null;

        if (params.FetchOption) {
            let obj = new FetchOption();
            obj.deserialize(params.FetchOption)
            this.FetchOption = obj;
        }
        this.ConnectionId = 'ConnectionId' in params ? params.ConnectionId : null;
        this.CatalogSource = 'CatalogSource' in params ? params.CatalogSource : null;

    }
}

/**
 * Scheduling time configuration
 * @class
 */
class ScheduledTimeConfig extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Scheduling time zone, IANA time zone ID</p>
         * @type {string || null}
         */
        this.ScheduledTimeZone = null;

        /**
         * <p>Start of effective scheduling time</p><p>Parameter format: timestamp in milliseconds (UTC)</p>
         * @type {string || null}
         */
        this.StartTime = null;

        /**
         * <p>Scheduling expiration time</p><p>Parameter format: millisecond timestamp (UTC)</p>
         * @type {string || null}
         */
        this.EndTime = null;

        /**
         * <p>Cycle type</p><p>Enumeration values:</p><ul><li>DAY_CYCLE: Day</li><li>HOUR_CYCLE: Hour</li><li>MINUTE_CYCLE: Minute</li><li>WEEK_CYCLE: Week</li></ul>
         * @type {string || null}
         */
        this.CycleType = null;

        /**
         * <p>Period step</p>
         * @type {number || null}
         */
        this.CycleNum = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.ScheduledTimeZone = 'ScheduledTimeZone' in params ? params.ScheduledTimeZone : null;
        this.StartTime = 'StartTime' in params ? params.StartTime : null;
        this.EndTime = 'EndTime' in params ? params.EndTime : null;
        this.CycleType = 'CycleType' in params ? params.CycleType : null;
        this.CycleNum = 'CycleNum' in params ? params.CycleNum : null;

    }
}

/**
 * AddConsoleUsers response structure.
 * @class
 */
class AddConsoleUsersResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Response result</p>
         * @type {AddConsoleUsersRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new AddConsoleUsersRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * EnableSemanticModel request structure.
 * @class
 */
class EnableSemanticModelRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>YAML</p>
         * @type {string || null}
         */
        this.YamlContent = null;

        /**
         * <p>Workspace ID</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.YamlContent = 'YamlContent' in params ? params.YamlContent : null;
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;

    }
}

/**
 * ListViewNames request structure.
 * @class
 */
class ListViewNamesRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Data catalog name. Required.</p>
         * @type {string || null}
         */
        this.CatalogName = null;

        /**
         * <p>Database name. Required.</p>
         * @type {string || null}
         */
        this.SchemaName = null;

        /**
         * <p>Unique id of the workspace where the call is made. Required.</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>Maximum number of results. Optional. Default value: 10.</p>
         * @type {string || null}
         */
        this.MaxResults = null;

        /**
         * <p>Pagination token information (Base64-encoded, including offset, snapshotId, etc.)</p>
         * @type {string || null}
         */
        this.PageToken = null;

        /**
         * <p>Data source connection ID. Optional. (New field in the integrated version.)</p>
         * @type {string || null}
         */
        this.ConnectionId = null;

        /**
         * <p>Data catalog source. Valid values refer to CatalogSourceEnum: METALAKE/CONNECTION/SETATS.</p>
         * @type {string || null}
         */
        this.CatalogSource = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.CatalogName = 'CatalogName' in params ? params.CatalogName : null;
        this.SchemaName = 'SchemaName' in params ? params.SchemaName : null;
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.MaxResults = 'MaxResults' in params ? params.MaxResults : null;
        this.PageToken = 'PageToken' in params ? params.PageToken : null;
        this.ConnectionId = 'ConnectionId' in params ? params.ConnectionId : null;
        this.CatalogSource = 'CatalogSource' in params ? params.CatalogSource : null;

    }
}

/**
 * Numeric value.
 * @class
 */
class Literal extends  AbstractModel {
    constructor(){
        super();

        /**
         * Numeric value.
         * @type {string || null}
         */
        this.Value = null;

        /**
         * Type.
         * @type {string || null}
         */
        this.DataType = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Value = 'Value' in params ? params.Value : null;
        this.DataType = 'DataType' in params ? params.DataType : null;

    }
}

/**
 * Node relationship.
 * @class
 */
class EdgeRelationVO extends  AbstractModel {
    constructor(){
        super();

        /**
         * Source field name.
         * @type {string || null}
         */
        this.SourceNodeColName = null;

        /**
         * Target field name.
         * @type {string || null}
         */
        this.TargetNodeColName = null;

        /**
         * Relationship type.
         * @type {string || null}
         */
        this.RelationType = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.SourceNodeColName = 'SourceNodeColName' in params ? params.SourceNodeColName : null;
        this.TargetNodeColName = 'TargetNodeColName' in params ? params.TargetNodeColName : null;
        this.RelationType = 'RelationType' in params ? params.RelationType : null;

    }
}

/**
 * Metadata responsible person information data structure
 * @class
 */
class MetaOwner extends  AbstractModel {
    constructor(){
        super();

        /**
         * Metadata name (full name): catalog.schema.table
         * @type {string || null}
         */
        this.FullName = null;

        /**
         * Owner type: User
         * @type {string || null}
         */
        this.OwnerType = null;

        /**
         * Owner: Unique ID (uin)
         * @type {string || null}
         */
        this.Owner = null;

        /**
         * Owner name.
         * @type {string || null}
         */
        this.OwnerName = null;

        /**
         * Data catalog source. Valid values refer to CatalogSourceEnum: METALAKE / CONNECTION / SETATS. When ListMetaOwners queries by the new parameter Catalogs, this field is populated based on the input parameter. When it queries by the old parameter FullNames, it is populated based on the top-level request parameter CatalogSource (default: METALAKE).
         * @type {string || null}
         */
        this.CatalogSource = null;

        /**
         * Data source connection ID, corresponding to the input parameter Catalogs[].ConnectionId. It is returned when CatalogSource=CONNECTION to distinguish the ownership of catalogs with the same name. It is empty for METALAKE / SETATS sources.
         * @type {string || null}
         */
        this.ConnectionId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.FullName = 'FullName' in params ? params.FullName : null;
        this.OwnerType = 'OwnerType' in params ? params.OwnerType : null;
        this.Owner = 'Owner' in params ? params.Owner : null;
        this.OwnerName = 'OwnerName' in params ? params.OwnerName : null;
        this.CatalogSource = 'CatalogSource' in params ? params.CatalogSource : null;
        this.ConnectionId = 'ConnectionId' in params ? params.ConnectionId : null;

    }
}

/**
 * UnbindWorkflowBundle request structure.
 * @class
 */
class UnbindWorkflowBundleRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Workspace ID, which can be obtained through ListWorkspaces. Required.</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>Workflow ID. You can obtain it through ListWorkflows. Required</p>
         * @type {string || null}
         */
        this.WorkflowId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.WorkflowId = 'WorkflowId' in params ? params.WorkflowId : null;

    }
}

/**
 * Modify workspace response.
 * @class
 */
class UpdateWorkspaceRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * Whether the operation is successful
         * @type {boolean || null}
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
        this.Status = 'Status' in params ? params.Status : null;

    }
}

/**
 * PermissionGrant: permission grant (OpenAPI specification field), aligned with the standardized OpenAPI permission grant format.
 * @class
 */
class PermissionGrant extends  AbstractModel {
    constructor(){
        super();

        /**
         * User UIN or user group ID.
         * @type {string || null}
         */
        this.PrincipalUin = null;

        /**
         * Reference: web_standard_enum.proto -> PrincipalType (User / Group / Owner).
         * @type {string || null}
         */
        this.PrincipalType = null;

        /**
         * Username or user group name.
         * @type {string || null}
         */
        this.PrincipalName = null;

        /**
         * Reference: web_standard_enum.proto -> PermissionType (MANAGE / EDIT / RUN / VIEW / USE).
         * @type {string || null}
         */
        this.Permission = null;

        /**
         * Indicates whether it is inherited from the parent.
         * @type {boolean || null}
         */
        this.IsInherit = null;

        /**
         * Indicates whether it is the entity owner.
         * @type {boolean || null}
         */
        this.IsOwner = null;

        /**
         * Indicates whether it is a system administrator.
         * @type {boolean || null}
         */
        this.IsAdmin = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.PrincipalUin = 'PrincipalUin' in params ? params.PrincipalUin : null;
        this.PrincipalType = 'PrincipalType' in params ? params.PrincipalType : null;
        this.PrincipalName = 'PrincipalName' in params ? params.PrincipalName : null;
        this.Permission = 'Permission' in params ? params.Permission : null;
        this.IsInherit = 'IsInherit' in params ? params.IsInherit : null;
        this.IsOwner = 'IsOwner' in params ? params.IsOwner : null;
        this.IsAdmin = 'IsAdmin' in params ? params.IsAdmin : null;

    }
}

/**
 * Console user group information (external standard version, decoupled from internal UserGroupRoleInfo)
 * @class
 */
class ConsoleGroupInfo extends  AbstractModel {
    constructor(){
        super();

        /**
         * User group ID.
         * @type {string || null}
         */
        this.GroupId = null;

        /**
         * User group name.
         * @type {string || null}
         */
        this.GroupName = null;

        /**
         * List of characters.
         * @type {Array.<RoleBasicInfo> || null}
         */
        this.Roles = null;

        /**
         * Creation time.
         * @type {string || null}
         */
        this.CreateTime = null;

        /**
         * Update time.
         * @type {string || null}
         */
        this.UpdateTime = null;

        /**
         * Number of users in the user group
         * @type {number || null}
         */
        this.UserCount = null;

        /**
         * User group type. The value is a string form of an enumerated numeric value: "0" = console system type (including all users), "1" = console custom type, "2" = workspace system type, "3" = workspace custom type.
         * @type {string || null}
         */
        this.GroupType = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.GroupId = 'GroupId' in params ? params.GroupId : null;
        this.GroupName = 'GroupName' in params ? params.GroupName : null;

        if (params.Roles) {
            this.Roles = new Array();
            for (let z in params.Roles) {
                let obj = new RoleBasicInfo();
                obj.deserialize(params.Roles[z]);
                this.Roles.push(obj);
            }
        }
        this.CreateTime = 'CreateTime' in params ? params.CreateTime : null;
        this.UpdateTime = 'UpdateTime' in params ? params.UpdateTime : null;
        this.UserCount = 'UserCount' in params ? params.UserCount : null;
        this.GroupType = 'GroupType' in params ? params.GroupType : null;

    }
}

/**
 * Response to modifying data directory information.
 * @class
 */
class UpdateCatalogRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * Whether it is successful.
         * @type {boolean || null}
         */
        this.Result = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Result = 'Result' in params ? params.Result : null;

    }
}

/**
 * UpdateWorkspaceRole response structure.
 * @class
 */
class UpdateWorkspaceRoleResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * Result of updating the workspace role
         * @type {UpdateWorkspaceRoleResult || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new UpdateWorkspaceRoleResult();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Response to updating a workspace.
 * @class
 */
class UpdateAnalysisSpaceRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * Unique identifier of the updated workspace, which is the same as the AnalysisSpaceId in the request.
         * @type {string || null}
         */
        this.AnalysisSpaceId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.AnalysisSpaceId = 'AnalysisSpaceId' in params ? params.AnalysisSpaceId : null;

    }
}

/**
 * ListFiles response structure.
 * @class
 */
class ListFilesResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>File list result</p>
         * @type {ListFilesRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new ListFilesRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Workflow task information. Note: This structure is used for both input parameters (CreateWorkflow / UpdateWorkflow) and output parameters (GetWorkflow). CreateTime / UpdateTime / CreateUserUin are system-generated fields and only have values in output parameters. Values passed in as input parameters do not take effect (the server ignores them and does not report an error).
 * @class
 */
class WorkflowTask extends  AbstractModel {
    constructor(){
        super();

        /**
         * Task parameters.
         * @type {Array.<ParamInfo> || null}
         */
        this.ParamList = null;

        /**
         * Task dependencies
         * @type {Array.<DependOnBrief> || null}
         */
        this.DependOnList = null;

        /**
         * Task ID. It is generated by the server and does not need to be passed in when creating a task.
         * @type {string || null}
         */
        this.TaskId = null;

        /**
         * Task name.
         * @type {string || null}
         */
        this.TaskName = null;

        /**
         * Task type
         * @type {TaskType || null}
         */
        this.TaskType = null;

        /**
         * Resource group ID, which can be obtained through the resource group related APIs.
         * @type {string || null}
         */
        this.ResourceGroupId = null;

        /**
         * Task description
         * @type {string || null}
         */
        this.Description = null;

        /**
         * Task alarms
         * @type {AlarmBrief || null}
         */
        this.Alarm = null;

        /**
         * Monitoring metrics
         * @type {MonitorMetricBrief || null}
         */
        this.MonitorMetric = null;

        /**
         * Task retry policy
         * @type {TaskRetryStrategy || null}
         */
        this.TaskRetryStrategy = null;

        /**
         * <p>Task dependency run conditions</p><ul><li>ALL_SUCCESS: All successful: All upstream dependent tasks have been executed and succeeded.</li><li>ONE_SUCCESS: At least one successful: At least one upstream dependent task has succeeded.</li><li>NONE_FAILED: None failed: No dependent task has failed, and at least one dependent task is running.</li><li>ALL_DONE: All done: All upstream dependent tasks have been executed and completed (regardless of success or failure).</li><li>ONE_FAILED: At least one failed: At least one upstream dependent task has failed.</li><li>ALL_FAILED: All failed: All upstream dependent tasks have failed.</li><li>ALL_DONE_AT_LEAST_ONE_SUCCESS: All upstream done and at least one successful: When all upstream dependent tasks reach a final state, dependency check is performed. If at least one task has succeeded, the dependency check succeeds; Otherwise, the task is skipped.</li><li>ALL_SKIPPED: All upstream done and none skipped: When all upstream dependent tasks reach a final state, dependency check is performed. If all upstream states are success, failure, or upstream failure, the dependency check succeeds; Otherwise, the task is skipped.</li><li>ONE_DONE: At least one done: As long as one upstream task is completed, dependency check is performed and succeeds; Otherwise, the task continues to wait for upstream tasks.</li><li>ALL_DONE_NONE_FAILED_AT_LEAST_ONE_SUCCESS: All upstream done, none failed, and at least one successful: When all upstream dependent tasks reach a final state, dependency check is performed. If no upstream task has failed and at least one has succeeded, the dependency check succeeds; Otherwise, the task is skipped.</li><li>NONE_SKIPPED: All upstream done and none skipped: When all upstream dependent tasks reach a final state, dependency check is performed. If all upstream states are success, failure, or upstream failure, the dependency check succeeds; Otherwise, the task is skipped.</li><li>ALL_DONE_AT_LEAST_ONE_FAILED: All upstream done and at least one failed: When all upstream dependent tasks reach a final state, dependency check is performed. If at least one task has failed, the dependency check succeeds; Otherwise, the task is skipped.</li><li>ADVANCED: Configured when the run condition is in advanced mode.</li></ul>
         * @type {string || null}
         */
        this.DependOnRunCondition = null;

        /**
         * Task X coordinate
         * @type {number || null}
         */
        this.LeftCoordinate = null;

        /**
         * Task Y coordinate
         * @type {number || null}
         */
        this.TopCoordinate = null;

        /**
         * <p>Advanced run parameters of the task. Configure this parameter when DependOnRunCondition is set to ADVANCED.</p>
         * @type {AdvancedDependencyConfig || null}
         */
        this.AdvancedDependencyConfig = null;

        /**
         * <p>Nested tasks (subtasks of a FOR_EACH task)</p>
         * @type {WorkflowTask || null}
         */
        this.InnerTask = null;

        /**
         * <p>Creation time, in milliseconds timestamp. This is a system-generated field, which is only returned in the response and does not need to be passed in the request (if passed in, it will not take effect and the server will ignore it without reporting an error).</p>
         * @type {string || null}
         */
        this.CreateTime = null;

        /**
         * <p>Update time, in milliseconds timestamp. This is a system-generated field, which is only returned in the response and does not need to be passed in the request (if passed in, it will not take effect and the server will ignore it without reporting an error).</p>
         * @type {string || null}
         */
        this.UpdateTime = null;

        /**
         * <p>Creator UIN. This is a system-generated field, which is only returned in the response and does not need to be passed in the request (if passed in, it will not take effect and the server will ignore it without reporting an error).</p>
         * @type {string || null}
         */
        this.CreateUserUin = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }

        if (params.ParamList) {
            this.ParamList = new Array();
            for (let z in params.ParamList) {
                let obj = new ParamInfo();
                obj.deserialize(params.ParamList[z]);
                this.ParamList.push(obj);
            }
        }

        if (params.DependOnList) {
            this.DependOnList = new Array();
            for (let z in params.DependOnList) {
                let obj = new DependOnBrief();
                obj.deserialize(params.DependOnList[z]);
                this.DependOnList.push(obj);
            }
        }
        this.TaskId = 'TaskId' in params ? params.TaskId : null;
        this.TaskName = 'TaskName' in params ? params.TaskName : null;

        if (params.TaskType) {
            let obj = new TaskType();
            obj.deserialize(params.TaskType)
            this.TaskType = obj;
        }
        this.ResourceGroupId = 'ResourceGroupId' in params ? params.ResourceGroupId : null;
        this.Description = 'Description' in params ? params.Description : null;

        if (params.Alarm) {
            let obj = new AlarmBrief();
            obj.deserialize(params.Alarm)
            this.Alarm = obj;
        }

        if (params.MonitorMetric) {
            let obj = new MonitorMetricBrief();
            obj.deserialize(params.MonitorMetric)
            this.MonitorMetric = obj;
        }

        if (params.TaskRetryStrategy) {
            let obj = new TaskRetryStrategy();
            obj.deserialize(params.TaskRetryStrategy)
            this.TaskRetryStrategy = obj;
        }
        this.DependOnRunCondition = 'DependOnRunCondition' in params ? params.DependOnRunCondition : null;
        this.LeftCoordinate = 'LeftCoordinate' in params ? params.LeftCoordinate : null;
        this.TopCoordinate = 'TopCoordinate' in params ? params.TopCoordinate : null;

        if (params.AdvancedDependencyConfig) {
            let obj = new AdvancedDependencyConfig();
            obj.deserialize(params.AdvancedDependencyConfig)
            this.AdvancedDependencyConfig = obj;
        }

        if (params.InnerTask) {
            let obj = new WorkflowTask();
            obj.deserialize(params.InnerTask)
            this.InnerTask = obj;
        }
        this.CreateTime = 'CreateTime' in params ? params.CreateTime : null;
        this.UpdateTime = 'UpdateTime' in params ? params.UpdateTime : null;
        this.CreateUserUin = 'CreateUserUin' in params ? params.CreateUserUin : null;

    }
}

/**
 * UpdateModelVersion response structure.
 * @class
 */
class UpdateModelVersionResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Response result.</p>
         * @type {UpdateModelVersionRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new UpdateModelVersionRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * UpdateLocation response structure.
 * @class
 */
class UpdateLocationResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * Response result.
         * @type {UpdateLocationRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new UpdateLocationRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * File arrival trigger information
 * @class
 */
class FileArrivalConfig extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>COS bucket name where the matched file resides</p><p>Example: dlc-sh-store-139153****</p><p>Optional. If specified, it will be ignored.</p>
         * @type {string || null}
         */
        this.CosBucket = null;

        /**
         * <p>COS region where the matched file resides</p><p>Example: ap-shanghai</p><p>Optional. If specified, it will be ignored.</p>
         * @type {string || null}
         */
        this.CosRegion = null;

        /**
         * <p>File storage path</p><p>Example: cosn://dlc-sh-store-139153**** /test/</p>
         * @type {string || null}
         */
        this.FileStoragePath = null;

        /**
         * <p>File name matching rule</p><p>Examples:</p><ul><li>Empty: all files in the current listening scope</li><li><code>*.csv: any file name ending with .csv</code></li><li><code>orders_*.csv: file names starting with orders_ and ending with .csv</code></li><li>orders.csv: exact match of orders.csv</li></ul>
         * @type {string || null}
         */
        this.FileNamePattern = null;

        /**
         * <p>Whether to include subdirectories</p><p>Default value: false</p><p>Whether to recursively match subdirectories. Default value: false</p>
         * @type {boolean || null}
         */
        this.Recursive = null;

        /**
         * <p>Minimum trigger interval</p><p>Parameter format: number</p><p>Default value: 300</p><p>Unit: second. Default value: 300 seconds (5 minutes). Valid range: 60–86400 seconds (1–1440 minutes). Minimum interval between two triggers. Files that arrive within this interval will not trigger a run until the interval ends.</p>
         * @type {string || null}
         */
        this.MinTriggerIntervalTime = null;

        /**
         * <p>Batch waiting time</p><p>Parameter format: number</p><p>Default value: 120</p><p>Unit: second. Default value: 120 seconds (2 minutes). Valid range: 60–3600 seconds (1–60 minutes). The run is triggered after this period of time following file arrival. If a new file arrives during the waiting period, the timer restarts.</p>
         * @type {string || null}
         */
        this.BatchWaitTime = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.CosBucket = 'CosBucket' in params ? params.CosBucket : null;
        this.CosRegion = 'CosRegion' in params ? params.CosRegion : null;
        this.FileStoragePath = 'FileStoragePath' in params ? params.FileStoragePath : null;
        this.FileNamePattern = 'FileNamePattern' in params ? params.FileNamePattern : null;
        this.Recursive = 'Recursive' in params ? params.Recursive : null;
        this.MinTriggerIntervalTime = 'MinTriggerIntervalTime' in params ? params.MinTriggerIntervalTime : null;
        this.BatchWaitTime = 'BatchWaitTime' in params ? params.BatchWaitTime : null;

    }
}

/**
 * CreateQuery response structure.
 * @class
 */
class CreateQueryResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>SQL script details response</p>
         * @type {QueryRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new QueryRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * volume response details.
 * @class
 */
class GetVolumeRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * volume details.
         * @type {Volume || null}
         */
        this.Volume = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }

        if (params.Volume) {
            let obj = new Volume();
            obj.deserialize(params.Volume)
            this.Volume = obj;
        }

    }
}

/**
 * Workflow run information
 * @class
 */
class WorkflowRun extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Main account ID</p>
         * @type {string || null}
         */
        this.AppId = null;

        /**
         * <p>Workflow name</p>
         * @type {string || null}
         */
        this.WorkflowName = null;

        /**
         * <p>Workflow ID</p>
         * @type {string || null}
         */
        this.WorkflowId = null;

        /**
         * <p>Workflow run ID</p>
         * @type {string || null}
         */
        this.WorkflowRunId = null;

        /**
         * <p>Workspace ID</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>Trigger mode. Valid values: Scheduler, ManualTrigger, and Event (see SchedulerTriggerType).</p>
         * @type {string || null}
         */
        this.TriggerType = null;

        /**
         * <p>Run start time, in milliseconds timestamp.</p>
         * @type {string || null}
         */
        this.RunStartTime = null;

        /**
         * <p>Start time of the pending state, in milliseconds timestamp.</p>
         * @type {string || null}
         */
        this.PendingStartTime = null;

        /**
         * <p>Start time of the queue state, in milliseconds timestamp.</p>
         * @type {string || null}
         */
        this.QueueStartTime = null;

        /**
         * <p>Run end time, in milliseconds timestamp.</p>
         * @type {string || null}
         */
        this.RunEndTime = null;

        /**
         * <p>Time when the run enters the final state, in milliseconds timestamp.</p>
         * @type {string || null}
         */
        this.EndTime = null;

        /**
         * <p>Run duration, in seconds.</p>
         * @type {string || null}
         */
        this.RunCostTime = null;

        /**
         * <p>Time spent in concurrent queue, in seconds.</p>
         * @type {string || null}
         */
        this.QueueCostTime = null;

        /**
         * <p>Time spent waiting for resources, in seconds.</p>
         * @type {string || null}
         */
        this.PendingCostTime = null;

        /**
         * <p>Run status. Valid values: CREATE (&quot;Initializing&quot;), QUEUED (&quot;Queued&quot;), PENDING (&quot;Pending&quot;), RUNNING (&quot;Running&quot;), SKIPPED (&quot;Skipped&quot;), SUCCESS (&quot;Succeeded&quot;), FAILED (&quot;Failed&quot;), TERMINATING (&quot;Terminating&quot;), TERMINATED (&quot;Terminated&quot;), and CANCELLED (&quot;Manually canceled&quot;).</p>
         * @type {string || null}
         */
        this.RunState = null;

        /**
         * <p>Compute resources (set of resource group IDs for the task).</p>
         * @type {Array.<string> || null}
         */
        this.ResourceGroupIds = null;

        /**
         * <p>UIN of the user who runs the task.</p>
         * @type {string || null}
         */
        this.RunUserUin = null;

        /**
         * <p>Name of the user who runs the task.</p>
         * @type {string || null}
         */
        this.RunUserName = null;

        /**
         * <p>Error code.</p>
         * @type {string || null}
         */
        this.ErrorCodeString = null;

        /**
         * <p>Run parameters.</p>
         * @type {string || null}
         */
        this.WorkflowParams = null;

        /**
         * <p>Workflow version ID.</p>
         * @type {string || null}
         */
        this.WorkflowVersionId = null;

        /**
         * <p>Indicates whether the current workflow supports rerun.</p>
         * @type {boolean || null}
         */
        this.SupportRerun = null;

        /**
         * <p>Creation time of the workflow run, in milliseconds timestamp.</p>
         * @type {string || null}
         */
        this.CreateTime = null;

        /**
         * <p>Number of reruns.</p>
         * @type {number || null}
         */
        this.RerunTimes = null;

        /**
         * <p>Task scope of the run, which is a list of task IDs.</p>
         * @type {Array.<string> || null}
         */
        this.SelectedTaskIds = null;

        /**
         * <p>List of resource group information.</p>
         * @type {Array.<ResourceGroupInfo> || null}
         */
        this.ResourceGroupInfoList = null;

        /**
         * <p>Tag list.</p>
         * @type {Array.<LabelBrief> || null}
         */
        this.LabelList = null;

        /**
         * <p>Parent workflow run ID. This parameter is unique to runs triggered by nested workflows.</p>
         * @type {string || null}
         */
        this.ParentWorkflowRunId = null;

        /**
         * <p>Parent workflow task run ID. This parameter is unique to runs triggered by nested workflows.</p>
         * @type {string || null}
         */
        this.ParentWorkflowTaskRunId = null;

        /**
         * <p>Parent workflow task run name. This parameter is unique to runs triggered by nested workflows.</p>
         * @type {string || null}
         */
        this.ParentWorkflowTaskRunName = null;

        /**
         * <p>Authorization permission type.<br>PERMISSION_TYPE_UNSPECIFIED: Unspecified permission.<br>MANAGE: Management permission, which includes all operation permissions.<br>RUN: Run permission, which allows executing entities.<br>VIEW: View permission, which allows viewing entity content.</p>
         * @type {string || null}
         */
        this.Permission = null;

        /**
         * <p>Parameters entered by the user during advanced workflow runtime.</p>
         * @type {Array.<AdvancedParameter> || null}
         */
        this.AdvancedParameters = null;

        /**
         * <p>Scheduled time.</p><p>Parameter format: Millisecond timestamp (UTC).</p>
         * @type {string || null}
         */
        this.ScheduledTime = null;

        /**
         * <p>Configuration of the file arrival method for workflow scheduling.</p>
         * @type {FileArrivalConfig || null}
         */
        this.FileArrivalConfig = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.AppId = 'AppId' in params ? params.AppId : null;
        this.WorkflowName = 'WorkflowName' in params ? params.WorkflowName : null;
        this.WorkflowId = 'WorkflowId' in params ? params.WorkflowId : null;
        this.WorkflowRunId = 'WorkflowRunId' in params ? params.WorkflowRunId : null;
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.TriggerType = 'TriggerType' in params ? params.TriggerType : null;
        this.RunStartTime = 'RunStartTime' in params ? params.RunStartTime : null;
        this.PendingStartTime = 'PendingStartTime' in params ? params.PendingStartTime : null;
        this.QueueStartTime = 'QueueStartTime' in params ? params.QueueStartTime : null;
        this.RunEndTime = 'RunEndTime' in params ? params.RunEndTime : null;
        this.EndTime = 'EndTime' in params ? params.EndTime : null;
        this.RunCostTime = 'RunCostTime' in params ? params.RunCostTime : null;
        this.QueueCostTime = 'QueueCostTime' in params ? params.QueueCostTime : null;
        this.PendingCostTime = 'PendingCostTime' in params ? params.PendingCostTime : null;
        this.RunState = 'RunState' in params ? params.RunState : null;
        this.ResourceGroupIds = 'ResourceGroupIds' in params ? params.ResourceGroupIds : null;
        this.RunUserUin = 'RunUserUin' in params ? params.RunUserUin : null;
        this.RunUserName = 'RunUserName' in params ? params.RunUserName : null;
        this.ErrorCodeString = 'ErrorCodeString' in params ? params.ErrorCodeString : null;
        this.WorkflowParams = 'WorkflowParams' in params ? params.WorkflowParams : null;
        this.WorkflowVersionId = 'WorkflowVersionId' in params ? params.WorkflowVersionId : null;
        this.SupportRerun = 'SupportRerun' in params ? params.SupportRerun : null;
        this.CreateTime = 'CreateTime' in params ? params.CreateTime : null;
        this.RerunTimes = 'RerunTimes' in params ? params.RerunTimes : null;
        this.SelectedTaskIds = 'SelectedTaskIds' in params ? params.SelectedTaskIds : null;

        if (params.ResourceGroupInfoList) {
            this.ResourceGroupInfoList = new Array();
            for (let z in params.ResourceGroupInfoList) {
                let obj = new ResourceGroupInfo();
                obj.deserialize(params.ResourceGroupInfoList[z]);
                this.ResourceGroupInfoList.push(obj);
            }
        }

        if (params.LabelList) {
            this.LabelList = new Array();
            for (let z in params.LabelList) {
                let obj = new LabelBrief();
                obj.deserialize(params.LabelList[z]);
                this.LabelList.push(obj);
            }
        }
        this.ParentWorkflowRunId = 'ParentWorkflowRunId' in params ? params.ParentWorkflowRunId : null;
        this.ParentWorkflowTaskRunId = 'ParentWorkflowTaskRunId' in params ? params.ParentWorkflowTaskRunId : null;
        this.ParentWorkflowTaskRunName = 'ParentWorkflowTaskRunName' in params ? params.ParentWorkflowTaskRunName : null;
        this.Permission = 'Permission' in params ? params.Permission : null;

        if (params.AdvancedParameters) {
            this.AdvancedParameters = new Array();
            for (let z in params.AdvancedParameters) {
                let obj = new AdvancedParameter();
                obj.deserialize(params.AdvancedParameters[z]);
                this.AdvancedParameters.push(obj);
            }
        }
        this.ScheduledTime = 'ScheduledTime' in params ? params.ScheduledTime : null;

        if (params.FileArrivalConfig) {
            let obj = new FileArrivalConfig();
            obj.deserialize(params.FileArrivalConfig)
            this.FileArrivalConfig = obj;
        }

    }
}

/**
 * File node
 * @class
 */
class FileNode extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Current node</p>
         * @type {FileMeta || null}
         */
        this.Node = null;

        /**
         * <p>Parent node</p>
         * @type {FileMeta || null}
         */
        this.Parent = null;

        /**
         * <p>Creator</p>
         * @type {UserInfo || null}
         */
        this.Creator = null;

        /**
         * <p>Owner</p>
         * @type {UserInfo || null}
         */
        this.Owner = null;

        /**
         * <p>Node type.</p>
         * @type {string || null}
         */
        this.NodeType = null;

        /**
         * <p>Original path</p>
         * @type {string || null}
         */
        this.OriginPath = null;

        /**
         * <p>Recycle time</p>
         * @type {string || null}
         */
        this.DeleteTime = null;

        /**
         * <p>File git configuration.</p>
         * @type {GitRepoConfig || null}
         */
        this.GitConfig = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }

        if (params.Node) {
            let obj = new FileMeta();
            obj.deserialize(params.Node)
            this.Node = obj;
        }

        if (params.Parent) {
            let obj = new FileMeta();
            obj.deserialize(params.Parent)
            this.Parent = obj;
        }

        if (params.Creator) {
            let obj = new UserInfo();
            obj.deserialize(params.Creator)
            this.Creator = obj;
        }

        if (params.Owner) {
            let obj = new UserInfo();
            obj.deserialize(params.Owner)
            this.Owner = obj;
        }
        this.NodeType = 'NodeType' in params ? params.NodeType : null;
        this.OriginPath = 'OriginPath' in params ? params.OriginPath : null;
        this.DeleteTime = 'DeleteTime' in params ? params.DeleteTime : null;

        if (params.GitConfig) {
            let obj = new GitRepoConfig();
            obj.deserialize(params.GitConfig)
            this.GitConfig = obj;
        }

    }
}

/**
 * GetFolder request structure.
 * @class
 */
class GetFolderRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Workspace id</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>Folder localization.</p>
         * @type {FolderLocator || null}
         */
        this.Folder = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;

        if (params.Folder) {
            let obj = new FolderLocator();
            obj.deserialize(params.Folder)
            this.Folder = obj;
        }

    }
}

/**
 * DeleteQuery response structure.
 * @class
 */
class DeleteQueryResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Response to SQL script deletion</p>
         * @type {DeleteQueryRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new DeleteQueryRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Node.
 * @class
 */
class NodeVO extends  AbstractModel {
    constructor(){
        super();

        /**
         * Node ID.
         * @type {string || null}
         */
        this.NodeId = null;

        /**
         * Node type.
         * @type {string || null}
         */
        this.NodeType = null;

        /**
         * Node coordinate.
         * @type {string || null}
         */
        this.Position = null;

        /**
         * Node data.
         * @type {NodeDataVO || null}
         */
        this.NodeData = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.NodeId = 'NodeId' in params ? params.NodeId : null;
        this.NodeType = 'NodeType' in params ? params.NodeType : null;
        this.Position = 'Position' in params ? params.Position : null;

        if (params.NodeData) {
            let obj = new NodeDataVO();
            obj.deserialize(params.NodeData)
            this.NodeData = obj;
        }

    }
}

/**
 * UpdateFile request structure.
 * @class
 */
class UpdateFileRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Workspace ID. Source: WorkspaceId returned by the ListWorkspaces API</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>File ID. Source: FileId returned by the CreateFile / ListFiles / GetFile APIs</p>
         * @type {string || null}
         */
        this.FileId = null;

        /**
         * <p>File operation configuration. If not passed, the configuration will not be updated.</p>
         * @type {FileConfig || null}
         */
        this.FileConfig = null;

        /**
         * <p>File type. Parameter Value: FILE (regular file/script), NOTEBOOK_FILE (Notebook), SQL_FILE (SQL file). Corresponds to common/domain/entity.proto EntityType</p>
         * @type {string || null}
         */
        this.FileType = null;

        /**
         * <p>Bound BundleId. Source: BundleId returned by the ListBundles API</p>
         * @type {string || null}
         */
        this.BundleId = null;

        /**
         * <p>Bound BundleInfo, JSON string</p>
         * @type {string || null}
         */
        this.BundleInfo = null;

        /**
         * <p>File content. If not passed, the content will not be updated.</p>
         * @type {FileStorage || null}
         */
        this.Storage = null;

        /**
         * <p>Target file name. When it is not empty and different from the current file name, perform the rename action. Length not exceeding SCRIPT_NAME_MAX_LENGTH. It must not begin or end with . or .., and spaces, double dots, control characters, and Linux reserved names are forbidden (see docs/linux_filename_rules.md). Validate the suffix legitimacy together with ExtensionType.</p>
         * @type {string || null}
         */
        this.FileName = null;

        /**
         * <p>Target parent directory path. If not empty, execute the move action. For the root directory, pass /; it can simultaneously appear with FileName, with the semantics of "move + rename". It should be consistent with ParentFolderPath of CreateFile.</p>
         * @type {string || null}
         */
        this.ParentFolderPath = null;

        /**
         * <p>FileType of the target parent directory. Value: FOLDER, GIT_FOLDER. Used only when ParentFolderPath is not empty; by default, it is handled based on the actual type of the parsed parent directory</p>
         * @type {string || null}
         */
        this.TargetFileType = null;

        /**
         * <p>Action type (optional, default value: 1, mandatory verification in future versions). Value: 1 = UPDATE_CONTENT (only refresh FileConfig / Storage / Bundle*, forbid passing FileName / ParentFolderPath / TargetFileType); 2 = RENAME (rename only, must pass FileName, forbid passing ParentFolderPath / FileConfig / Storage / Bundle*); 3 = MOVE (move only, must pass ParentFolderPath, forbid passing FileName / FileConfig / Storage / Bundle*). A ParamIllegal error will be returned if parameter mutual exclusion verification fails</p>
         * @type {number || null}
         */
        this.UpdateAction = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.FileId = 'FileId' in params ? params.FileId : null;

        if (params.FileConfig) {
            let obj = new FileConfig();
            obj.deserialize(params.FileConfig)
            this.FileConfig = obj;
        }
        this.FileType = 'FileType' in params ? params.FileType : null;
        this.BundleId = 'BundleId' in params ? params.BundleId : null;
        this.BundleInfo = 'BundleInfo' in params ? params.BundleInfo : null;

        if (params.Storage) {
            let obj = new FileStorage();
            obj.deserialize(params.Storage)
            this.Storage = obj;
        }
        this.FileName = 'FileName' in params ? params.FileName : null;
        this.ParentFolderPath = 'ParentFolderPath' in params ? params.ParentFolderPath : null;
        this.TargetFileType = 'TargetFileType' in params ? params.TargetFileType : null;
        this.UpdateAction = 'UpdateAction' in params ? params.UpdateAction : null;

    }
}

/**
 * GetWorkflowRun request structure.
 * @class
 */
class GetWorkflowRunRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Workspace ID, which can be obtained through ListWorkspaces. Required</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>Workflow running ID, which can be obtained through ListWorkflowRuns. Required</p>
         * @type {string || null}
         */
        this.WorkflowRunId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.WorkflowRunId = 'WorkflowRunId' in params ? params.WorkflowRunId : null;

    }
}

/**
 * Basic user information
 * @class
 */
class UserInfo extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>uin</p>
         * @type {string || null}
         */
        this.UserUin = null;

        /**
         * <p>Sub-user name</p>
         * @type {string || null}
         */
        this.UserName = null;

        /**
         * <p>Sub-user nickname</p>
         * @type {string || null}
         */
        this.Nickname = null;

        /**
         * <p>0: general user 1: entraId user</p>
         * @type {string || null}
         */
        this.UserTag = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.UserUin = 'UserUin' in params ? params.UserUin : null;
        this.UserName = 'UserName' in params ? params.UserName : null;
        this.Nickname = 'Nickname' in params ? params.Nickname : null;
        this.UserTag = 'UserTag' in params ? params.UserTag : null;

    }
}

/**
 * ListFeatureTables response structure.
 * @class
 */
class ListFeatureTablesResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Response information.</p>
         * @type {ListFeatureTableResp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new ListFeatureTableResp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * COS file event subscription configuration (linkage between Location and COS bucket event delivery to CKafka)
 * @class
 */
class CosEventSubscription extends  AbstractModel {
    constructor(){
        super();

        /**
         * CKafka instance ID, for example, ckafka-xxxxxxxx (required when subscribing)
         * @type {string || null}
         */
        this.InstanceId = null;

        /**
         * CKafka topic name (required when subscribing)
         * @type {string || null}
         */
        this.TopicName = null;

        /**
         * Service role name, for example, COSNotifyRole (required when subscribing; the server concatenates the full ARN based on the current tenant)
         * @type {string || null}
         */
        this.RoleArn = null;

        /**
         * Region where the COS bucket is located, for example, ap-guangzhou (required when subscribing; transitional solution, may be changed to server-side automatic resolution and removal later)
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
        this.TopicName = 'TopicName' in params ? params.TopicName : null;
        this.RoleArn = 'RoleArn' in params ? params.RoleArn : null;
        this.Region = 'Region' in params ? params.Region : null;

    }
}

/**
 * ListCatalogs request structure.
 * @class
 */
class ListCatalogsRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Unique workspace id.</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>Maximum number of results.</p>
         * @type {number || null}
         */
        this.MaxResults = null;

        /**
         * <p>Pagination token.</p>
         * @type {string || null}
         */
        this.PageToken = null;

        /**
         * <p>catalog type. Valid values: TABLE, MODEL, and VOLUME.</p>
         * @type {Array.<string> || null}
         */
        this.Types = null;

        /**
         * <p>Indicates whether to return only the catalogs that the current workspace has permission to access. If false, catalogs that the current user has permission to manage are also returned.</p>
         * @type {boolean || null}
         */
        this.CurrentWorkspaceOnly = null;

        /**
         * <p>Data retrieval option. Optional. Controls whether to return permission information and filter by permission.</p>
         * @type {FetchOption || null}
         */
        this.FetchOption = null;

        /**
         * Data catalog source filter (new field in the integrated edition). For valid values, see CatalogSourceEnum. Empty array or not specified: Only tclake is queried. ["METALAKE"]: Only tclake is queried. ["CONNECTION"]: Only the analytics edition ana_catalog is queried. ["METALAKE","CONNECTION"]: Results are merged and returned.
         * @type {Array.<string> || null}
         */
        this.CatalogSources = null;

        /**
         * Data source connection ID. Optional. If specified, only catalogs/databases under this data source are returned. If not specified, no filtering is performed and all data is returned.
         * @type {string || null}
         */
        this.ConnectionId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.MaxResults = 'MaxResults' in params ? params.MaxResults : null;
        this.PageToken = 'PageToken' in params ? params.PageToken : null;
        this.Types = 'Types' in params ? params.Types : null;
        this.CurrentWorkspaceOnly = 'CurrentWorkspaceOnly' in params ? params.CurrentWorkspaceOnly : null;

        if (params.FetchOption) {
            let obj = new FetchOption();
            obj.deserialize(params.FetchOption)
            this.FetchOption = obj;
        }
        this.CatalogSources = 'CatalogSources' in params ? params.CatalogSources : null;
        this.ConnectionId = 'ConnectionId' in params ? params.ConnectionId : null;

    }
}

/**
 * File execution configuration
 * @class
 */
class FileConfig extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Advanced execution parameters for variable substitution, in the format of map-json String,String.</p>
         * @type {string || null}
         */
        this.Params = null;

        /**
         * <p>Execution resource ID, which is the ResourceId returned by the ListComputeResources API.</p>
         * @type {string || null}
         */
        this.ResourceId = null;

        /**
         * <p>Default catalog.</p>
         * @type {string || null}
         */
        this.DefaultCatalog = null;

        /**
         * <p>Default schema.</p>
         * @type {string || null}
         */
        this.DefaultSchema = null;

        /**
         * <p>Advanced configuration, in the format of a JSON string.</p>
         * @type {string || null}
         */
        this.AdvanceConfig = null;

        /**
         * <p>Extended parameters, in the format of a JSON string.</p>
         * @type {string || null}
         */
        this.ExtraParams = null;

        /**
         * <p>Notebook interactive widget definition, in the format of a JSON string.</p>
         * @type {string || null}
         */
        this.Widgets = null;

        /**
         * <p>Output configuration of each cell. This parameter is returned only in the Get response and is ignored in the request.</p>
         * @type {Array.<FileOutputConf> || null}
         */
        this.OutputConf = null;

        /**
         * <p>SQL script syntax marker.</p>
         * @type {string || null}
         */
        this.SqlSyntax = null;

        /**
         * <p>Platform cluster id.</p>
         * @type {string || null}
         */
        this.ClusterId = null;

        /**
         * <p>Source type of the default Catalog, used to distinguish which Catalog system the default Catalog belongs to. This parameter is optional. Maximum length: 32. Valid values: METALAKE - TC Catalog (metadata lake Catalog); SETATS - Setats Catalog. If the value is empty/invalid, the backend will fall back to METALAKE.</p>
         * @type {string || null}
         */
        this.DefaultCatalogSource = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Params = 'Params' in params ? params.Params : null;
        this.ResourceId = 'ResourceId' in params ? params.ResourceId : null;
        this.DefaultCatalog = 'DefaultCatalog' in params ? params.DefaultCatalog : null;
        this.DefaultSchema = 'DefaultSchema' in params ? params.DefaultSchema : null;
        this.AdvanceConfig = 'AdvanceConfig' in params ? params.AdvanceConfig : null;
        this.ExtraParams = 'ExtraParams' in params ? params.ExtraParams : null;
        this.Widgets = 'Widgets' in params ? params.Widgets : null;

        if (params.OutputConf) {
            this.OutputConf = new Array();
            for (let z in params.OutputConf) {
                let obj = new FileOutputConf();
                obj.deserialize(params.OutputConf[z]);
                this.OutputConf.push(obj);
            }
        }
        this.SqlSyntax = 'SqlSyntax' in params ? params.SqlSyntax : null;
        this.ClusterId = 'ClusterId' in params ? params.ClusterId : null;
        this.DefaultCatalogSource = 'DefaultCatalogSource' in params ? params.DefaultCatalogSource : null;

    }
}

/**
 * ListTables request structure.
 * @class
 */
class ListTablesRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Data catalog name.</p>
         * @type {string || null}
         */
        this.CatalogName = null;

        /**
         * <p>Database name.</p>
         * @type {string || null}
         */
        this.SchemaName = null;

        /**
         * <p>Unique id of the workspace where the call is made.</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>Maximum number of results.</p>
         * @type {number || null}
         */
        this.MaxResults = null;

        /**
         * <p>Pagination token.</p>
         * @type {string || null}
         */
        this.PageToken = null;

        /**
         * <p>Data retrieval option. Optional. Controls whether to return permission information and filter by permission.</p>
         * @type {FetchOption || null}
         */
        this.FetchOption = null;

        /**
         * Data source connection ID. Optional (new field in the integrated edition). If not empty, the analysis edition path is used. If empty/default, the professional edition TcLake path is used.
         * @type {string || null}
         */
        this.ConnectionId = null;

        /**
         * Data catalog source. Optional (new field in the Setats integrated edition). Valid values: METALAKE (professional edition tclake) / CONNECTION (analysis edition Linked Catalog) / SETATS (Setats metadata). Routing priority: Explicit non-empty CatalogSource > non-empty ConnectionId (treated as CONNECTION) > default METALAKE. If CatalogSource is not empty, ConnectionId will be ignored.
         * @type {string || null}
         */
        this.CatalogSource = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.CatalogName = 'CatalogName' in params ? params.CatalogName : null;
        this.SchemaName = 'SchemaName' in params ? params.SchemaName : null;
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.MaxResults = 'MaxResults' in params ? params.MaxResults : null;
        this.PageToken = 'PageToken' in params ? params.PageToken : null;

        if (params.FetchOption) {
            let obj = new FetchOption();
            obj.deserialize(params.FetchOption)
            this.FetchOption = obj;
        }
        this.ConnectionId = 'ConnectionId' in params ? params.ConnectionId : null;
        this.CatalogSource = 'CatalogSource' in params ? params.CatalogSource : null;

    }
}

/**
 * Node data
 * @class
 */
class NodeDataVO extends  AbstractModel {
    constructor(){
        super();

        /**
         * Data source ID
         * @type {string || null}
         */
        this.DatasourceId = null;

        /**
         * Data source name
         * @type {string || null}
         */
        this.DatasourceName = null;

        /**
         * Data directory name
         * @type {string || null}
         */
        this.CatalogName = null;

        /**
         * Library ID.
         * @type {string || null}
         */
        this.DatabaseId = null;

        /**
         * Library name
         * @type {string || null}
         */
        this.DatabaseName = null;

        /**
         * Table ID
         * @type {string || null}
         */
        this.TableId = null;

        /**
         * Table name
         * @type {string || null}
         */
        this.TableName = null;

        /**
         * Table Chinese name
         * @type {string || null}
         */
        this.TableNameCn = null;

        /**
         * Table description
         * @type {string || null}
         */
        this.TableDesc = null;

        /**
         * Table type
         * @type {string || null}
         */
        this.TableType = null;

        /**
         * Whether it is the primary table
         * @type {boolean || null}
         */
        this.MainNode = null;

        /**
         * Field list
         * @type {Array.<ColVO> || null}
         */
        this.ColList = null;

        /**
         * Expression list
         * @type {Array.<ExpressionVO> || null}
         */
        this.ExpressionList = null;

        /**
         * Access type: 0-PLATFORM
         * @type {number || null}
         */
        this.AccessType = null;

        /**
         * Source type: 0-Data table 1-Logical view
         * @type {number || null}
         */
        this.SourceCategory = null;

        /**
         * Logical view ID
         * @type {string || null}
         */
        this.LogicalViewId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.DatasourceId = 'DatasourceId' in params ? params.DatasourceId : null;
        this.DatasourceName = 'DatasourceName' in params ? params.DatasourceName : null;
        this.CatalogName = 'CatalogName' in params ? params.CatalogName : null;
        this.DatabaseId = 'DatabaseId' in params ? params.DatabaseId : null;
        this.DatabaseName = 'DatabaseName' in params ? params.DatabaseName : null;
        this.TableId = 'TableId' in params ? params.TableId : null;
        this.TableName = 'TableName' in params ? params.TableName : null;
        this.TableNameCn = 'TableNameCn' in params ? params.TableNameCn : null;
        this.TableDesc = 'TableDesc' in params ? params.TableDesc : null;
        this.TableType = 'TableType' in params ? params.TableType : null;
        this.MainNode = 'MainNode' in params ? params.MainNode : null;

        if (params.ColList) {
            this.ColList = new Array();
            for (let z in params.ColList) {
                let obj = new ColVO();
                obj.deserialize(params.ColList[z]);
                this.ColList.push(obj);
            }
        }

        if (params.ExpressionList) {
            this.ExpressionList = new Array();
            for (let z in params.ExpressionList) {
                let obj = new ExpressionVO();
                obj.deserialize(params.ExpressionList[z]);
                this.ExpressionList.push(obj);
            }
        }
        this.AccessType = 'AccessType' in params ? params.AccessType : null;
        this.SourceCategory = 'SourceCategory' in params ? params.SourceCategory : null;
        this.LogicalViewId = 'LogicalViewId' in params ? params.LogicalViewId : null;

    }
}

/**
 * Response for obtaining the data table name list
 * @class
 */
class ListTableNamesRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * Array of data table names
         * @type {Array.<NameIdentifier> || null}
         */
        this.Items = null;

        /**
         * Pagination token for the next page (Base64-encoded, including offset, snapshotId, etc.)
         * @type {string || null}
         */
        this.NextPageToken = null;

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
                let obj = new NameIdentifier();
                obj.deserialize(params.Items[z]);
                this.Items.push(obj);
            }
        }
        this.NextPageToken = 'NextPageToken' in params ? params.NextPageToken : null;

    }
}

/**
 * UpdateConsoleGroup response structure.
 * @class
 */
class UpdateConsoleGroupResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Response result.</p>
         * @type {UpdateConsoleGroupRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new UpdateConsoleGroupRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * GetQueryRun response structure.
 * @class
 */
class GetQueryRunResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Returned result of getting SQL script run records.</p>
         * @type {GetQueryRunRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new GetQueryRunRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * ListFeatureTables request structure.
 * @class
 */
class ListFeatureTablesRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Workspace ID.</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>Keyword.</p>
         * @type {string || null}
         */
        this.Keyword = null;

        /**
         * <p>List of Catalog directories.</p>
         * @type {Array.<string> || null}
         */
        this.CatalogNames = null;

        /**
         * <p>Tag list.</p>
         * @type {Array.<string> || null}
         */
        this.Tags = null;

        /**
         * <p>Items I'm responsible for.</p>
         * @type {boolean || null}
         */
        this.OwnerMe = null;

        /**
         * <p>Maximum number of results. Optional. Value range: 1–50.</p>
         * @type {number || null}
         */
        this.MaxResults = null;

        /**
         * <p>Paging token (Base64-encoded). Optional.</p>
         * @type {string || null}
         */
        this.PageToken = null;

        /**
         * <p>Sorting. Name: CreateTime/ModifiedTime. Direction: Desc/Asc.</p>
         * @type {Array.<OrderBy> || null}
         */
        this.OrderBys = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.Keyword = 'Keyword' in params ? params.Keyword : null;
        this.CatalogNames = 'CatalogNames' in params ? params.CatalogNames : null;
        this.Tags = 'Tags' in params ? params.Tags : null;
        this.OwnerMe = 'OwnerMe' in params ? params.OwnerMe : null;
        this.MaxResults = 'MaxResults' in params ? params.MaxResults : null;
        this.PageToken = 'PageToken' in params ? params.PageToken : null;

        if (params.OrderBys) {
            this.OrderBys = new Array();
            for (let z in params.OrderBys) {
                let obj = new OrderBy();
                obj.deserialize(params.OrderBys[z]);
                this.OrderBys.push(obj);
            }
        }

    }
}

/**
 * Paged result of scheduled task list.
 * @class
 */
class ListScheduledTasksRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>List of tasks on the current page.</p>
         * @type {Array.<ScheduledTaskDetail> || null}
         */
        this.Tasks = null;

        /**
         * <p>Total number of tasks that meet the filter criteria.</p>
         * @type {number || null}
         */
        this.Total = null;

        /**
         * <p>Current page number, starting from 1.</p>
         * @type {number || null}
         */
        this.Page = null;

        /**
         * <p>Actual number of items per page.</p>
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

        if (params.Tasks) {
            this.Tasks = new Array();
            for (let z in params.Tasks) {
                let obj = new ScheduledTaskDetail();
                obj.deserialize(params.Tasks[z]);
                this.Tasks.push(obj);
            }
        }
        this.Total = 'Total' in params ? params.Total : null;
        this.Page = 'Page' in params ? params.Page : null;
        this.PageSize = 'PageSize' in params ? params.PageSize : null;

    }
}

/**
 * DeleteSemanticModel request structure.
 * @class
 */
class DeleteSemanticModelRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>YAML</p>
         * @type {string || null}
         */
        this.YamlContent = null;

        /**
         * <p>Workspace ID.</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.YamlContent = 'YamlContent' in params ? params.YamlContent : null;
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;

    }
}

/**
 * Code snippet.
 * @class
 */
class Fragment extends  AbstractModel {
    constructor(){
        super();

        /**
         * Field name.
         * @type {string || null}
         */
        this.Name = null;

        /**
         * Field type
         * @type {string || null}
         */
        this.Type = null;

        /**
         * Table field description.
         * @type {string || null}
         */
        this.Comment = null;

        /**
         * Snippet content.
         * @type {string || null}
         */
        this.Content = null;

        /**
         * Snippet language.
         * @type {string || null}
         */
        this.Lang = null;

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
        this.Comment = 'Comment' in params ? params.Comment : null;
        this.Content = 'Content' in params ? params.Content : null;
        this.Lang = 'Lang' in params ? params.Lang : null;

    }
}

/**
 * ListSchemas request structure.
 * @class
 */
class ListSchemasRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Data catalog name</p>
         * @type {string || null}
         */
        this.CatalogName = null;

        /**
         * <p>Unique id of the workspace where the call is made</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>Maximum number of results</p>
         * @type {number || null}
         */
        this.MaxResults = null;

        /**
         * <p>Pagination token</p>
         * @type {string || null}
         */
        this.PageToken = null;

        /**
         * <p>Data access option. Optional. Controls whether to return permission information and filter by permission</p>
         * @type {FetchOption || null}
         */
        this.FetchOption = null;

        /**
         * Data source connection ID. Optional (new field in the integrated edition). If not empty, the analysis edition path is used. If empty/default, the professional edition TcLake path is used.
         * @type {string || null}
         */
        this.ConnectionId = null;

        /**
         * Data catalog source. Optional (new field in the Setats integrated edition). Valid values: METALAKE (professional edition tclake) / CONNECTION (analysis edition Linked Catalog) / SETATS (Setats metadata). Routing priority: Explicit non-empty CatalogSource > non-empty ConnectionId (treated as CONNECTION) > default METALAKE. If CatalogSource is not empty, ConnectionId will be ignored.
         * @type {string || null}
         */
        this.CatalogSource = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.CatalogName = 'CatalogName' in params ? params.CatalogName : null;
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.MaxResults = 'MaxResults' in params ? params.MaxResults : null;
        this.PageToken = 'PageToken' in params ? params.PageToken : null;

        if (params.FetchOption) {
            let obj = new FetchOption();
            obj.deserialize(params.FetchOption)
            this.FetchOption = obj;
        }
        this.ConnectionId = 'ConnectionId' in params ? params.ConnectionId : null;
        this.CatalogSource = 'CatalogSource' in params ? params.CatalogSource : null;

    }
}

/**
 * Data volume information.
 * @class
 */
class Volume extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Name.</p>
         * @type {string || null}
         */
        this.Name = null;

        /**
         * <p>catalog information.</p>
         * @type {string || null}
         */
        this.CatalogName = null;

        /**
         * <p>schema information.</p>
         * @type {string || null}
         */
        this.SchemaName = null;

        /**
         * <p>Model description.</p>
         * @type {string || null}
         */
        this.Comment = null;

        /**
         * <p>Storage location.</p>
         * @type {string || null}
         */
        this.StorageLocation = null;

        /**
         * <p>Extended data.</p>
         * @type {Array.<KVPair> || null}
         */
        this.Properties = null;

        /**
         * <p>Audit data.</p>
         * @type {Audit || null}
         */
        this.Audit = null;

        /**
         * Data volume type. Valid values: MANAGED (internal management) and EXTERNAL (external storage).
         * @type {string || null}
         */
        this.Type = null;

        /**
         * <p>Owner information.</p>
         * @type {MetaOwner || null}
         */
        this.MetaOwner = null;

        /**
         * <p>Globally unique asset ID.</p>
         * @type {string || null}
         */
        this.AssetGuid = null;

        /**
         * <p>Permissions of the current user on this entity.</p>
         * @type {PermissionDetail || null}
         */
        this.PermissionDetail = null;

        /**
         * <p>List of tags. Note: This field is returned only when FetchTags=true is set in the request. By default, it is not returned.</p>
         * @type {Array.<CommonTagInfo> || null}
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
        this.CatalogName = 'CatalogName' in params ? params.CatalogName : null;
        this.SchemaName = 'SchemaName' in params ? params.SchemaName : null;
        this.Comment = 'Comment' in params ? params.Comment : null;
        this.StorageLocation = 'StorageLocation' in params ? params.StorageLocation : null;

        if (params.Properties) {
            this.Properties = new Array();
            for (let z in params.Properties) {
                let obj = new KVPair();
                obj.deserialize(params.Properties[z]);
                this.Properties.push(obj);
            }
        }

        if (params.Audit) {
            let obj = new Audit();
            obj.deserialize(params.Audit)
            this.Audit = obj;
        }
        this.Type = 'Type' in params ? params.Type : null;

        if (params.MetaOwner) {
            let obj = new MetaOwner();
            obj.deserialize(params.MetaOwner)
            this.MetaOwner = obj;
        }
        this.AssetGuid = 'AssetGuid' in params ? params.AssetGuid : null;

        if (params.PermissionDetail) {
            let obj = new PermissionDetail();
            obj.deserialize(params.PermissionDetail)
            this.PermissionDetail = obj;
        }

        if (params.Tags) {
            this.Tags = new Array();
            for (let z in params.Tags) {
                let obj = new CommonTagInfo();
                obj.deserialize(params.Tags[z]);
                this.Tags.push(obj);
            }
        }

    }
}

/**
 * YAML operation details
 * @class
 */
class YamlDetail extends  AbstractModel {
    constructor(){
        super();

        /**
         * Name.
         * @type {string || null}
         */
        this.Name = null;

        /**
         * Type.
         * @type {string || null}
         */
        this.ItemType = null;

        /**
         * Operation.
         * @type {string || null}
         */
        this.OperationType = null;

        /**
         * Successful Request
         * @type {boolean || null}
         */
        this.Success = null;

        /**
         * Error.
         * @type {string || null}
         */
        this.ErrorMessage = null;

        /**
         * ID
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
        this.Name = 'Name' in params ? params.Name : null;
        this.ItemType = 'ItemType' in params ? params.ItemType : null;
        this.OperationType = 'OperationType' in params ? params.OperationType : null;
        this.Success = 'Success' in params ? params.Success : null;
        this.ErrorMessage = 'ErrorMessage' in params ? params.ErrorMessage : null;
        this.Id = 'Id' in params ? params.Id : null;

    }
}

/**
 * to the query for the list of users in the workspace
 * @class
 */
class ListWorkspaceUsersRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * User list.
         * @type {Array.<WorkspaceUserInfo> || null}
         */
        this.Items = null;

        /**
         * Current page
         * @type {number || null}
         */
        this.PageNumber = null;

        /**
         * Page Size
         * @type {number || null}
         */
        this.PageSize = null;

        /**
         * Total number of records
         * @type {number || null}
         */
        this.TotalCount = null;

        /**
         * Total pages
         * @type {number || null}
         */
        this.TotalPageNumber = null;

        /**
         * Extended information (returned by the server in consecutive pagination scenarios; include it as is in the next pagination request)
         * @type {string || null}
         */
        this.ExtendInfo = null;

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
                let obj = new WorkspaceUserInfo();
                obj.deserialize(params.Items[z]);
                this.Items.push(obj);
            }
        }
        this.PageNumber = 'PageNumber' in params ? params.PageNumber : null;
        this.PageSize = 'PageSize' in params ? params.PageSize : null;
        this.TotalCount = 'TotalCount' in params ? params.TotalCount : null;
        this.TotalPageNumber = 'TotalPageNumber' in params ? params.TotalPageNumber : null;
        this.ExtendInfo = 'ExtendInfo' in params ? params.ExtendInfo : null;

    }
}

/**
 * for querying the console user group member list
 * @class
 */
class ListConsoleGroupUsersRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * User group member list
         * @type {Array.<ConsoleGroupUserInfo> || null}
         */
        this.Items = null;

        /**
         * Current page
         * @type {number || null}
         */
        this.PageNumber = null;

        /**
         * Page Size
         * @type {number || null}
         */
        this.PageSize = null;

        /**
         * Total number of records
         * @type {number || null}
         */
        this.TotalCount = null;

        /**
         * Total pages
         * @type {number || null}
         */
        this.TotalPageNumber = null;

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
                let obj = new ConsoleGroupUserInfo();
                obj.deserialize(params.Items[z]);
                this.Items.push(obj);
            }
        }
        this.PageNumber = 'PageNumber' in params ? params.PageNumber : null;
        this.PageSize = 'PageSize' in params ? params.PageSize : null;
        this.TotalCount = 'TotalCount' in params ? params.TotalCount : null;
        this.TotalPageNumber = 'TotalPageNumber' in params ? params.TotalPageNumber : null;

    }
}

/**
 * Audit information
 * @class
 */
class Audit extends  AbstractModel {
    constructor(){
        super();

        /**
         * Creator. Note: This field may return null, indicating that no valid value can be obtained.
         * @type {string || null}
         */
        this.Creator = null;

        /**
         * Creation Timestamp
         * @type {string || null}
         */
        this.CreatedAt = null;

        /**
         * Last modified by. Note: This field may return null, indicating that no valid value can be obtained.
         * @type {string || null}
         */
        this.LastModifier = null;

        /**
         * Last modified timestamp.
         * @type {string || null}
         */
        this.LastModifiedAt = null;

        /**
         * Creator name.
         * @type {string || null}
         */
        this.CreatorName = null;

        /**
         * Last modified by name.
         * @type {string || null}
         */
        this.LastModifierName = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Creator = 'Creator' in params ? params.Creator : null;
        this.CreatedAt = 'CreatedAt' in params ? params.CreatedAt : null;
        this.LastModifier = 'LastModifier' in params ? params.LastModifier : null;
        this.LastModifiedAt = 'LastModifiedAt' in params ? params.LastModifiedAt : null;
        this.CreatorName = 'CreatorName' in params ? params.CreatorName : null;
        this.LastModifierName = 'LastModifierName' in params ? params.LastModifierName : null;

    }
}

/**
 * DeleteCatalog response structure.
 * @class
 */
class DeleteCatalogResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * Operation result.
         * @type {DeleteCatalogRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new DeleteCatalogRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * GetWorkflowTaskRun response structure.
 * @class
 */
class GetWorkflowTaskRunResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Response content of querying task execution details</p>
         * @type {GetWorkflowTaskRunRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new GetWorkflowTaskRunRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * ListWorkspaces response structure.
 * @class
 */
class ListWorkspacesResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Workspace list.</p>
         * @type {ListWorkspacesRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new ListWorkspacesRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Entity permission information, for returning the current user's list of permissions for an entity in get/list APIs.
 * @class
 */
class PermissionDetail extends  AbstractModel {
    constructor(){
        super();

        /**
         * Permission list of the current user for this entity.
         * @type {Array.<string> || null}
         */
        this.Permissions = null;

        /**
         * Permission information of the catalog on the workspace (optional). Value: WORKSPACE_READONLY (read-only) or WORKSPACE_READWRITE (read-write).
         * @type {string || null}
         */
        this.CatalogWorkspacePrivilege = null;

        /**
         * Total deny permission list (user deny ∪ role deny ∪ inherited deny, deduplicated and excluded from Permissions)
         * @type {Array.<string> || null}
         */
        this.DenyPrivilegeList = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Permissions = 'Permissions' in params ? params.Permissions : null;
        this.CatalogWorkspacePrivilege = 'CatalogWorkspacePrivilege' in params ? params.CatalogWorkspacePrivilege : null;
        this.DenyPrivilegeList = 'DenyPrivilegeList' in params ? params.DenyPrivilegeList : null;

    }
}

/**
 * GetWorkflowRun response structure.
 * @class
 */
class GetWorkflowRunResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Workflow running details response content</p>
         * @type {GetWorkflowRunRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new GetWorkflowRunRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Response to publishing an SQL script.
 * @class
 */
class PublishQueryRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * Publishing result: true (success) or false (failure).
         * @type {boolean || null}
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
        this.Status = 'Status' in params ? params.Status : null;

    }
}

/**
 * GetWorkflowRsp
 * @class
 */
class GetWorkflowRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Workspace ID</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>Workflow basic info</p>
         * @type {WorkflowBaseInfoDetail || null}
         */
        this.BaseInfo = null;

        /**
         * <p>Workflow scheduling configuration.</p>
         * @type {Array.<WorkflowTriggerConfiguration> || null}
         */
        this.Trigger = null;

        /**
         * <p>Workflow parameter list. The parameter name is required and can only contain digits, upper- and lower-case letters, spaces, .$@#!%^&amp;*()-_+=&gt;</p>
         * @type {Array.<ParamInfo> || null}
         */
        this.ParamList = null;

        /**
         * <p>Tag name is required and can only contain digits, upper- and lower-case letters, spaces, .$@#!%^&amp;*()-_+=&gt;</p>
         * @type {Array.<LabelBrief> || null}
         */
        this.LabelList = null;

        /**
         * <p>Workflow alert configuration.</p>
         * @type {AlarmBrief || null}
         */
        this.Alarm = null;

        /**
         * <p>Monitoring metrics configuration</p>
         * @type {MonitorMetricBrief || null}
         */
        this.MonitorMetric = null;

        /**
         * <p>Workflow advanced setting.</p>
         * @type {WorkflowAdvanceConfig || null}
         */
        this.AdvanceConfig = null;

        /**
         * <p>Workflow task list</p>
         * @type {Array.<WorkflowTask> || null}
         */
        this.TaskList = null;

        /**
         * <p>Unique ID of the Bundle bound to the workflow. It is empty if not bound.</p>
         * @type {string || null}
         */
        this.BundleId = null;

        /**
         * <p>Bundle information.</p>
         * @type {string || null}
         */
        this.BundleInfo = null;

        /**
         * <p>Git configuration ID.</p>
         * @type {string || null}
         */
        this.GitConfigId = null;

        /**
         * <p>Git branch information.</p>
         * @type {string || null}
         */
        this.GitBranch = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;

        if (params.BaseInfo) {
            let obj = new WorkflowBaseInfoDetail();
            obj.deserialize(params.BaseInfo)
            this.BaseInfo = obj;
        }

        if (params.Trigger) {
            this.Trigger = new Array();
            for (let z in params.Trigger) {
                let obj = new WorkflowTriggerConfiguration();
                obj.deserialize(params.Trigger[z]);
                this.Trigger.push(obj);
            }
        }

        if (params.ParamList) {
            this.ParamList = new Array();
            for (let z in params.ParamList) {
                let obj = new ParamInfo();
                obj.deserialize(params.ParamList[z]);
                this.ParamList.push(obj);
            }
        }

        if (params.LabelList) {
            this.LabelList = new Array();
            for (let z in params.LabelList) {
                let obj = new LabelBrief();
                obj.deserialize(params.LabelList[z]);
                this.LabelList.push(obj);
            }
        }

        if (params.Alarm) {
            let obj = new AlarmBrief();
            obj.deserialize(params.Alarm)
            this.Alarm = obj;
        }

        if (params.MonitorMetric) {
            let obj = new MonitorMetricBrief();
            obj.deserialize(params.MonitorMetric)
            this.MonitorMetric = obj;
        }

        if (params.AdvanceConfig) {
            let obj = new WorkflowAdvanceConfig();
            obj.deserialize(params.AdvanceConfig)
            this.AdvanceConfig = obj;
        }

        if (params.TaskList) {
            this.TaskList = new Array();
            for (let z in params.TaskList) {
                let obj = new WorkflowTask();
                obj.deserialize(params.TaskList[z]);
                this.TaskList.push(obj);
            }
        }
        this.BundleId = 'BundleId' in params ? params.BundleId : null;
        this.BundleInfo = 'BundleInfo' in params ? params.BundleInfo : null;
        this.GitConfigId = 'GitConfigId' in params ? params.GitConfigId : null;
        this.GitBranch = 'GitBranch' in params ? params.GitBranch : null;

    }
}

/**
 * Workspace user group information
 * @class
 */
class WorkspaceGroupInfo extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>User group ID</p>
         * @type {string || null}
         */
        this.GroupId = null;

        /**
         * <p>User group name</p>
         * @type {string || null}
         */
        this.GroupName = null;

        /**
         * <p>List of characters.</p>
         * @type {Array.<RoleBasicInfo> || null}
         */
        this.Roles = null;

        /**
         * <p>Creation time, timestamp in milliseconds</p>
         * @type {string || null}
         */
        this.CreateTime = null;

        /**
         * <p>Update time, millisecond timestamp</p>
         * @type {string || null}
         */
        this.UpdateTime = null;

        /**
         * <p>Number of users in the user group</p>
         * @type {number || null}
         */
        this.UserCount = null;

        /**
         * <p>user group type. The value is a string form of an enumerated numeric value: "0" = console system type (including all users), "1" = console custom type, "2" = workspace system type (including all workspace users), "3" = workspace custom type</p>
         * @type {string || null}
         */
        this.GroupType = null;

        /**
         * <p>Tags directly bound to this group (excluding inheritance).</p>
         * @type {Array.<UserTagInfo> || null}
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
        this.GroupId = 'GroupId' in params ? params.GroupId : null;
        this.GroupName = 'GroupName' in params ? params.GroupName : null;

        if (params.Roles) {
            this.Roles = new Array();
            for (let z in params.Roles) {
                let obj = new RoleBasicInfo();
                obj.deserialize(params.Roles[z]);
                this.Roles.push(obj);
            }
        }
        this.CreateTime = 'CreateTime' in params ? params.CreateTime : null;
        this.UpdateTime = 'UpdateTime' in params ? params.UpdateTime : null;
        this.UserCount = 'UserCount' in params ? params.UserCount : null;
        this.GroupType = 'GroupType' in params ? params.GroupType : null;

        if (params.Tags) {
            this.Tags = new Array();
            for (let z in params.Tags) {
                let obj = new UserTagInfo();
                obj.deserialize(params.Tags[z]);
                this.Tags.push(obj);
            }
        }

    }
}

/**
 * ListTags response structure.
 * @class
 */
class ListTagsResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Response result</p>
         * @type {ListTagsRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new ListTagsRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Tag entry in the ListTags response parameters.
 * @class
 */
class TagItem extends  AbstractModel {
    constructor(){
        super();

        /**
         * Primary key ID of the tag.
         * @type {string || null}
         */
        this.TagId = null;

        /**
         * Tag name.
         * @type {string || null}
         */
        this.TagName = null;

        /**
         * Tag description.
         * @type {string || null}
         */
        this.Description = null;

        /**
         * Workspace: all - across workspaces; other values - workspace isolation.
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * Management status. Valid values: 1 - UNCONTROLLED: unmanaged; 2 - SYSTEM_CONTROLLED: system-defined and managed; 3 - CUSTOMER_CONTROLLED: user-defined and managed.
         * @type {number || null}
         */
        this.Control = null;

        /**
         * UIN of the Tencent Cloud sub-account that created the tag.
         * @type {string || null}
         */
        this.CreateUserUin = null;

        /**
         * UIN of the Tencent Cloud sub-account that last modified the tag.
         * @type {string || null}
         */
        this.UpdateUserUin = null;

        /**
         * Creation time (a millisecond timestamp).
         * @type {string || null}
         */
        this.CreateTime = null;

        /**
         * Update time (a millisecond timestamp).
         * @type {string || null}
         */
        this.ModifyTime = null;

        /**
         * List of tag values. This parameter can be empty when TagType=4 (desensitized tag).
         * @type {Array.<TagValueItem> || null}
         */
        this.TagValues = null;

        /**
         * Tag type. Valid values: 1 - GOVERNANCE_LABEL: Governance tag; 2 - CUSTOM_LABEL: Custom tag; 3 - PROPERTY_LABEL: Property tag; 4 - DESENSITIZATION_LABEL: Desensitized tag.
         * @type {number || null}
         */
        this.Type = null;

        /**
         * Tag source type. Valid values: 1 - system; 2 - custom.
         * @type {number || null}
         */
        this.SourceType = null;

        /**
         * Security compliance type (valid only when Type=4). Valid values: PII/GDPR/HIPAA/PCI-DSS/CCPA/PDPA.
         * @type {Array.<string> || null}
         */
        this.SecurityTypes = null;

        /**
         * Brief information of the associated desensitization policy (returned only when Type=4).
         * @type {TagMaskPolicyBrief || null}
         */
        this.MaskPolicy = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.TagId = 'TagId' in params ? params.TagId : null;
        this.TagName = 'TagName' in params ? params.TagName : null;
        this.Description = 'Description' in params ? params.Description : null;
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.Control = 'Control' in params ? params.Control : null;
        this.CreateUserUin = 'CreateUserUin' in params ? params.CreateUserUin : null;
        this.UpdateUserUin = 'UpdateUserUin' in params ? params.UpdateUserUin : null;
        this.CreateTime = 'CreateTime' in params ? params.CreateTime : null;
        this.ModifyTime = 'ModifyTime' in params ? params.ModifyTime : null;

        if (params.TagValues) {
            this.TagValues = new Array();
            for (let z in params.TagValues) {
                let obj = new TagValueItem();
                obj.deserialize(params.TagValues[z]);
                this.TagValues.push(obj);
            }
        }
        this.Type = 'Type' in params ? params.Type : null;
        this.SourceType = 'SourceType' in params ? params.SourceType : null;
        this.SecurityTypes = 'SecurityTypes' in params ? params.SecurityTypes : null;

        if (params.MaskPolicy) {
            let obj = new TagMaskPolicyBrief();
            obj.deserialize(params.MaskPolicy)
            this.MaskPolicy = obj;
        }

    }
}

/**
 * git configuration.
 * @class
 */
class GitRepoConfig extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Checkout rules</p>
         * @type {SparseCheckoutConfig || null}
         */
        this.SparseCheckout = null;

        /**
         * <p>Git repository URL</p>
         * @type {string || null}
         */
        this.RepoUrl = null;

        /**
         * <p>Branch name.</p>
         * @type {string || null}
         */
        this.Branch = null;

        /**
         * <p>Associated gitAuth configuration name</p>
         * @type {string || null}
         */
        this.AuthConfigName = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }

        if (params.SparseCheckout) {
            let obj = new SparseCheckoutConfig();
            obj.deserialize(params.SparseCheckout)
            this.SparseCheckout = obj;
        }
        this.RepoUrl = 'RepoUrl' in params ? params.RepoUrl : null;
        this.Branch = 'Branch' in params ? params.Branch : null;
        this.AuthConfigName = 'AuthConfigName' in params ? params.AuthConfigName : null;

    }
}

/**
 * ListModels response structure.
 * @class
 */
class ListModelsResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Response information</p>
         * @type {ListModelsRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new ListModelsRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Response to the request for obtaining view details.
 * @class
 */
class GetViewRsp extends  AbstractModel {
    constructor(){
        super();

        /**
         * view details
         * @type {ViewInfo || null}
         */
        this.View = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }

        if (params.View) {
            let obj = new ViewInfo();
            obj.deserialize(params.View)
            this.View = obj;
        }

    }
}

/**
 * CreateWorkspace response structure.
 * @class
 */
class CreateWorkspaceResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>ID of the successfully created workspace.</p>
         * @type {CreateWorkspaceRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new CreateWorkspaceRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * RemoveWorkspaceUsers request structure.
 * @class
 */
class RemoveWorkspaceUsersRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Required. List of UINs of the users to remove. You can obtain the user UINs by calling the ListWorkspaceUsers API. A maximum of 10 UINs can be specified at a time.</p>
         * @type {Array.<string> || null}
         */
        this.UserUins = null;

        /**
         * <p>Workspace ID</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.UserUins = 'UserUins' in params ? params.UserUins : null;
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;

    }
}

/**
 * GetTable request structure.
 * @class
 */
class GetTableRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Data catalog name</p>
         * @type {string || null}
         */
        this.CatalogName = null;

        /**
         * <p>Database name.</p>
         * @type {string || null}
         */
        this.SchemaName = null;

        /**
         * <p>Table name</p>
         * @type {string || null}
         */
        this.TableName = null;

        /**
         * <p>Unique id of the workspace where the call is made</p>
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * <p>Data acquisition option. Optional. Controls whether to return permission information and filter by permission.</p>
         * @type {FetchOption || null}
         */
        this.FetchOption = null;

        /**
         * Data source connection ID. Optional (new field in the integrated edition). If not empty, the analysis edition path is used. If empty/default, the professional edition TcLake path is used.
         * @type {string || null}
         */
        this.ConnectionId = null;

        /**
         * Data catalog source. Optional (new field in the Setats integrated edition). Valid values: METALAKE (professional edition tclake) / CONNECTION (analysis edition Linked Catalog) / SETATS (Setats metadata). Routing priority: Explicit non-empty CatalogSource > non-empty ConnectionId (treated as CONNECTION) > default METALAKE. If CatalogSource is not empty, ConnectionId will be ignored.
         * @type {string || null}
         */
        this.CatalogSource = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.CatalogName = 'CatalogName' in params ? params.CatalogName : null;
        this.SchemaName = 'SchemaName' in params ? params.SchemaName : null;
        this.TableName = 'TableName' in params ? params.TableName : null;
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;

        if (params.FetchOption) {
            let obj = new FetchOption();
            obj.deserialize(params.FetchOption)
            this.FetchOption = obj;
        }
        this.ConnectionId = 'ConnectionId' in params ? params.ConnectionId : null;
        this.CatalogSource = 'CatalogSource' in params ? params.CatalogSource : null;

    }
}

/**
 * AutoML configuration.
 * @class
 */
class AutoMlConf extends  AbstractModel {
    constructor(){
        super();

        /**
         * Evaluation metrics: acc/auc/f1/mse/mae/rmse.
         * @type {string || null}
         */
        this.EvaluationMetric = null;

        /**
         * List of search spaces.
         * @type {Array.<string> || null}
         */
        this.SearchSpace = null;

        /**
         * Maximum runtime in minutes. Default value: 60.
         * @type {number || null}
         */
        this.MaxRuntimeMinutes = null;

        /**
         * Maximum number of runs. Default value: 100.
         * @type {number || null}
         */
        this.MaxRunCount = null;

        /**
         * Maximum concurrent runs. Default value: 1. Maximum value: 100.
         * @type {number || null}
         */
        this.MaxConcurrency = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.EvaluationMetric = 'EvaluationMetric' in params ? params.EvaluationMetric : null;
        this.SearchSpace = 'SearchSpace' in params ? params.SearchSpace : null;
        this.MaxRuntimeMinutes = 'MaxRuntimeMinutes' in params ? params.MaxRuntimeMinutes : null;
        this.MaxRunCount = 'MaxRunCount' in params ? params.MaxRunCount : null;
        this.MaxConcurrency = 'MaxConcurrency' in params ? params.MaxConcurrency : null;

    }
}

/**
 * Feature table definition
 * @class
 */
class FeatureTable extends  AbstractModel {
    constructor(){
        super();

        /**
         * Table name
         * @type {string || null}
         */
        this.Name = null;

        /**
         * Full name.
         * @type {string || null}
         */
        this.FullName = null;

        /**
         * Asset description.
         * @type {string || null}
         */
        this.Comment = null;

        /**
         * Database name.
         * @type {string || null}
         */
        this.DatabaseName = null;

        /**
         * Modification time in ISO 8601 format.
         * @type {string || null}
         */
        this.ModifiedTime = null;

        /**
         * Creation time in ISO 8601 format.
         * @type {string || null}
         */
        this.CreateTime = null;

        /**
         * Tag.
         * @type {Array.<Tag> || null}
         */
        this.Tags = null;

        /**
         * Owner.
         * @type {Owner || null}
         */
        this.Owner = null;

        /**
         * Workspace ID.
         * @type {string || null}
         */
        this.WorkspaceId = null;

        /**
         * Asset ID.
         * @type {string || null}
         */
        this.AssetGuid = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Name = 'Name' in params ? params.Name : null;
        this.FullName = 'FullName' in params ? params.FullName : null;
        this.Comment = 'Comment' in params ? params.Comment : null;
        this.DatabaseName = 'DatabaseName' in params ? params.DatabaseName : null;
        this.ModifiedTime = 'ModifiedTime' in params ? params.ModifiedTime : null;
        this.CreateTime = 'CreateTime' in params ? params.CreateTime : null;

        if (params.Tags) {
            this.Tags = new Array();
            for (let z in params.Tags) {
                let obj = new Tag();
                obj.deserialize(params.Tags[z]);
                this.Tags.push(obj);
            }
        }

        if (params.Owner) {
            let obj = new Owner();
            obj.deserialize(params.Owner)
            this.Owner = obj;
        }
        this.WorkspaceId = 'WorkspaceId' in params ? params.WorkspaceId : null;
        this.AssetGuid = 'AssetGuid' in params ? params.AssetGuid : null;

    }
}

/**
 * DisableSemanticModel response structure.
 * @class
 */
class DisableSemanticModelResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Response result</p>
         * @type {YamlOpRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new YamlOpRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * UpdateQuery response structure.
 * @class
 */
class UpdateQueryResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>SQL script details response</p>
         * @type {QueryRsp || null}
         */
        this.Data = null;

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

        if (params.Data) {
            let obj = new QueryRsp();
            obj.deserialize(params.Data)
            this.Data = obj;
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

module.exports = {
    SearchResult: SearchResult,
    GetTagsRsp: GetTagsRsp,
    CreateQueryRequest: CreateQueryRequest,
    GetFolderRsp: GetFolderRsp,
    ListTagsRequest: ListTagsRequest,
    ListWorkspaceGroupUsersRequest: ListWorkspaceGroupUsersRequest,
    ListQueryRunsRsp: ListQueryRunsRsp,
    Workflow: Workflow,
    UpdateWorkspaceGroupsTagsResponse: UpdateWorkspaceGroupsTagsResponse,
    ListSchemaNamesRsp: ListSchemaNamesRsp,
    GetAssetTagsRequest: GetAssetTagsRequest,
    FetchOption: FetchOption,
    DeleteWorkflowResponse: DeleteWorkflowResponse,
    QueryResultColumn: QueryResultColumn,
    RevokeEntityPermissionResponse: RevokeEntityPermissionResponse,
    DeleteVolumeRsp: DeleteVolumeRsp,
    CreateTagValueInfo: CreateTagValueInfo,
    UpdateWorkspaceResponse: UpdateWorkspaceResponse,
    GrantEntityPermissionRequest: GrantEntityPermissionRequest,
    UpdateWorkspaceGroupsRolesResponse: UpdateWorkspaceGroupsRolesResponse,
    DeleteWorkflowRequest: DeleteWorkflowRequest,
    CreateSchemaRsp: CreateSchemaRsp,
    TaskTypeNotebookExt: TaskTypeNotebookExt,
    DeleteModelResponse: DeleteModelResponse,
    AttachAssetTagItem: AttachAssetTagItem,
    CreateWorkspaceRsp: CreateWorkspaceRsp,
    RerunWorkflowRunResponse: RerunWorkflowRunResponse,
    SemanticSkippedOfflineItem: SemanticSkippedOfflineItem,
    Tag: Tag,
    WorkflowTriggerConfiguration: WorkflowTriggerConfiguration,
    ListSchemasResponse: ListSchemasResponse,
    CreateWorkflowRequest: CreateWorkflowRequest,
    ListViewsResponse: ListViewsResponse,
    ListVolumesRequest: ListVolumesRequest,
    DeleteModelRequest: DeleteModelRequest,
    CreateFileResponse: CreateFileResponse,
    TaskSchedulingParameterBrief: TaskSchedulingParameterBrief,
    AssetTagInfo: AssetTagInfo,
    GetQueryRequest: GetQueryRequest,
    Label: Label,
    AttachTagInfo: AttachTagInfo,
    UnbindWorkflowBundleResponse: UnbindWorkflowBundleResponse,
    UpdateConsoleGroupRsp: UpdateConsoleGroupRsp,
    DeleteAnalysisSpaceRequest: DeleteAnalysisSpaceRequest,
    CreateModelVersionRequest: CreateModelVersionRequest,
    UpdateWorkspaceGroupsTagsRsp: UpdateWorkspaceGroupsTagsRsp,
    DeleteConsoleGroupsRsp: DeleteConsoleGroupsRsp,
    GrantEntityPermissionRsp: GrantEntityPermissionRsp,
    DeleteWorkspaceResponse: DeleteWorkspaceResponse,
    GetModelResponse: GetModelResponse,
    TaskType: TaskType,
    GetFolderResponse: GetFolderResponse,
    WorkflowTaskNodeBrief: WorkflowTaskNodeBrief,
    CreateWorkflowRsp: CreateWorkflowRsp,
    CreateTagValueResultItem: CreateTagValueResultItem,
    UpdateTableResponse: UpdateTableResponse,
    ListFilesRsp: ListFilesRsp,
    RangePartitioning: RangePartitioning,
    ListLocationsRequest: ListLocationsRequest,
    GetCatalogRsp: GetCatalogRsp,
    ListWorkflowsResponse: ListWorkflowsResponse,
    CreateCatalogRsp: CreateCatalogRsp,
    TagInfoResult: TagInfoResult,
    CreateAnalysisSpaceRequest: CreateAnalysisSpaceRequest,
    InnerWorkflowTaskRunIterationBrief: InnerWorkflowTaskRunIterationBrief,
    UpdateFolderResponse: UpdateFolderResponse,
    RerunWorkflowRunRequest: RerunWorkflowRunRequest,
    TagValueItem: TagValueItem,
    LabelBrief: LabelBrief,
    CreateLocationRequest: CreateLocationRequest,
    CreateConsoleGroupRsp: CreateConsoleGroupRsp,
    Owner: Owner,
    ExportYamlRsp: ExportYamlRsp,
    ModelVersionInfo: ModelVersionInfo,
    GetQueryResponse: GetQueryResponse,
    GetAnalysisSpaceResponse: GetAnalysisSpaceResponse,
    GetSemanticModelRequest: GetSemanticModelRequest,
    AttachAssetTagResult: AttachAssetTagResult,
    RunActionBrief: RunActionBrief,
    ListViewNamesRsp: ListViewNamesRsp,
    ListWorkspaceGroupUsersRsp: ListWorkspaceGroupUsersRsp,
    CreateScheduledTaskRsp: CreateScheduledTaskRsp,
    GetAssetTagsRsp: GetAssetTagsRsp,
    GetWorkflowTaskRunRequest: GetWorkflowTaskRunRequest,
    AddWorkspaceUsersRequest: AddWorkspaceUsersRequest,
    UpdateWorkspaceUsersTagsRsp: UpdateWorkspaceUsersTagsRsp,
    DeleteSchemaRsp: DeleteSchemaRsp,
    AnalysisSpaceResourceItem: AnalysisSpaceResourceItem,
    DictItem: DictItem,
    ListQueryRunsResponse: ListQueryRunsResponse,
    DeleteConsoleGroupsRequest: DeleteConsoleGroupsRequest,
    ListCatalogsRsp: ListCatalogsRsp,
    GetWorkflowRequest: GetWorkflowRequest,
    TruncatePartitioning: TruncatePartitioning,
    DeleteAnalysisSpaceRsp: DeleteAnalysisSpaceRsp,
    ListAnalysisSpacesResponse: ListAnalysisSpacesResponse,
    SimpleDimensionVO: SimpleDimensionVO,
    UpdateSchemaResponse: UpdateSchemaResponse,
    CreateFileRequest: CreateFileRequest,
    UpdateTableRsp: UpdateTableRsp,
    SimpleMetricVO: SimpleMetricVO,
    DeleteScheduledTaskRsp: DeleteScheduledTaskRsp,
    ListCatalogsResponse: ListCatalogsResponse,
    GetSchemaRsp: GetSchemaRsp,
    RolePermission: RolePermission,
    GetModelVersionResponse: GetModelVersionResponse,
    ListConsoleUsersRequest: ListConsoleUsersRequest,
    UpdateTagsRsp: UpdateTagsRsp,
    GetViewRequest: GetViewRequest,
    StandardUserInfo: StandardUserInfo,
    UpdateEntityPermissionResponse: UpdateEntityPermissionResponse,
    UpdateWorkflowRsp: UpdateWorkflowRsp,
    ListLocationsResponse: ListLocationsResponse,
    GetTablesResponse: GetTablesResponse,
    GetSchemaRequest: GetSchemaRequest,
    DeleteComputeResponse: DeleteComputeResponse,
    TagMaskPolicyBrief: TagMaskPolicyBrief,
    UpdateScheduledTaskResponse: UpdateScheduledTaskResponse,
    Schema: Schema,
    UpdateFolderRequest: UpdateFolderRequest,
    DimensionSourceVO: DimensionSourceVO,
    DeleteAnalysisSpaceResponse: DeleteAnalysisSpaceResponse,
    CreateCatalogResponse: CreateCatalogResponse,
    DeleteConsoleGroupsResponse: DeleteConsoleGroupsResponse,
    InnerWorkflowTaskRun: InnerWorkflowTaskRun,
    UpdateTagValueInfo: UpdateTagValueInfo,
    QueryRun: QueryRun,
    UpdateWorkspaceGroupsRolesRequest: UpdateWorkspaceGroupsRolesRequest,
    RemoveWorkspaceUsersRsp: RemoveWorkspaceUsersRsp,
    DeleteVolumeResponse: DeleteVolumeResponse,
    MetaCollectTriggerConfig: MetaCollectTriggerConfig,
    UpdateWorkspaceRoleResult: UpdateWorkspaceRoleResult,
    Partitioning: Partitioning,
    DeleteFileRequest: DeleteFileRequest,
    GetCatalogResponse: GetCatalogResponse,
    QueryStorage: QueryStorage,
    ListConsoleGroupsResponse: ListConsoleGroupsResponse,
    GetSemanticModelRsp: GetSemanticModelRsp,
    ViewInfo: ViewInfo,
    CreateScheduledTaskResponse: CreateScheduledTaskResponse,
    DisableSemanticModelRequest: DisableSemanticModelRequest,
    ListWorkspacesRsp: ListWorkspacesRsp,
    RangePartition: RangePartition,
    DeleteSchemaRequest: DeleteSchemaRequest,
    UpdateConsoleUsersRequest: UpdateConsoleUsersRequest,
    ListScheduledTaskLogsRequest: ListScheduledTaskLogsRequest,
    GetWorkflowTaskRunRsp: GetWorkflowTaskRunRsp,
    DeleteComputeRsp: DeleteComputeRsp,
    TrainingData: TrainingData,
    ListEntityPermissionsRequest: ListEntityPermissionsRequest,
    GetQueryRunRequest: GetQueryRunRequest,
    DependOnBrief: DependOnBrief,
    FolderLocator: FolderLocator,
    ListWorkspaceGroupsResponse: ListWorkspaceGroupsResponse,
    UpdateTableColumnRequest: UpdateTableColumnRequest,
    ListTablesRsp: ListTablesRsp,
    FileStorage: FileStorage,
    FeatureLookup: FeatureLookup,
    CatalogAutoCollectConfig: CatalogAutoCollectConfig,
    ListScheduledTaskLogsResponse: ListScheduledTaskLogsResponse,
    GetAssetTagsResponse: GetAssetTagsResponse,
    UpdateQueryRequest: UpdateQueryRequest,
    MonitorMetricBrief: MonitorMetricBrief,
    ParamInfo: ParamInfo,
    AddWorkspaceUsersResponse: AddWorkspaceUsersResponse,
    WorkspaceInfo: WorkspaceInfo,
    ListWorkflowTaskRunsRequest: ListWorkflowTaskRunsRequest,
    ListPartitioning: ListPartitioning,
    CreateExperimentResponse: CreateExperimentResponse,
    ListWorkspacesRequest: ListWorkspacesRequest,
    CreateModelVersionResponse: CreateModelVersionResponse,
    WorkflowRunBrief: WorkflowRunBrief,
    ListQueriesRequest: ListQueriesRequest,
    FeatureTableDetail: FeatureTableDetail,
    SimpleLogicalViewVO: SimpleLogicalViewVO,
    DeleteScheduledTaskResponse: DeleteScheduledTaskResponse,
    ResourceGroupInfo: ResourceGroupInfo,
    ConsoleRoleInfo: ConsoleRoleInfo,
    ConsoleGroupUserInfo: ConsoleGroupUserInfo,
    ListScheduledTasksResponse: ListScheduledTasksResponse,
    NameIdentifier: NameIdentifier,
    ListSchemaNamesResponse: ListSchemaNamesResponse,
    ListWorkflowRunsRequest: ListWorkflowRunsRequest,
    ColVO: ColVO,
    WorkflowBaseInfo: WorkflowBaseInfo,
    GetTagsResponse: GetTagsResponse,
    DeleteCatalogRsp: DeleteCatalogRsp,
    GetFileResponse: GetFileResponse,
    ListSemanticModelsResponse: ListSemanticModelsResponse,
    ListEntityPermissionScopesResponse: ListEntityPermissionScopesResponse,
    OffsetWindowVO: OffsetWindowVO,
    UpdatePolicyAttaching: UpdatePolicyAttaching,
    GetWorkflowRunRsp: GetWorkflowRunRsp,
    LocationInfo: LocationInfo,
    ListConsoleGroupUsersResponse: ListConsoleGroupUsersResponse,
    LocationUpdate: LocationUpdate,
    AddWorkspaceGroupsResponse: AddWorkspaceGroupsResponse,
    BatchAttachAssetTagRsp: BatchAttachAssetTagRsp,
    GetWorkspaceRsp: GetWorkspaceRsp,
    ScheduledTaskDetail: ScheduledTaskDetail,
    CreateConsoleGroupRequest: CreateConsoleGroupRequest,
    DeleteQueryRsp: DeleteQueryRsp,
    ConsoleUserInfo: ConsoleUserInfo,
    UpdateTableRequest: UpdateTableRequest,
    SourceVO: SourceVO,
    WorkflowTaskRun: WorkflowTaskRun,
    ListFeatureTableResp: ListFeatureTableResp,
    DeleteWorkspaceRsp: DeleteWorkspaceRsp,
    WorkflowBrief: WorkflowBrief,
    Index: Index,
    ListAnalysisSpacesRsp: ListAnalysisSpacesRsp,
    UpdateLocationRsp: UpdateLocationRsp,
    FileMeta: FileMeta,
    QueryConfig: QueryConfig,
    UpdateModelVersionRsp: UpdateModelVersionRsp,
    DeleteViewRsp: DeleteViewRsp,
    DeleteTagsResponse: DeleteTagsResponse,
    DeleteScheduledTaskRequest: DeleteScheduledTaskRequest,
    UpdateConsoleGroupRequest: UpdateConsoleGroupRequest,
    SemanticModelVO: SemanticModelVO,
    GetSemanticModelResponse: GetSemanticModelResponse,
    AnalysisSpaceListItem: AnalysisSpaceListItem,
    EdgeVO: EdgeVO,
    GetWorkflowResponse: GetWorkflowResponse,
    UpdateTagsRequest: UpdateTagsRequest,
    UserTagInfo: UserTagInfo,
    DimensionTypeParamVO: DimensionTypeParamVO,
    DeleteVolumeRequest: DeleteVolumeRequest,
    ListWorkspaceGroupsRsp: ListWorkspaceGroupsRsp,
    AdvancedDependencyConfig: AdvancedDependencyConfig,
    FileInfo: FileInfo,
    TaskRunConditionRule: TaskRunConditionRule,
    ListSemanticModelsRsp: ListSemanticModelsRsp,
    ListSchemaNamesRequest: ListSchemaNamesRequest,
    CreateModelRequest: CreateModelRequest,
    RemoveConsoleUsersRequest: RemoveConsoleUsersRequest,
    ListEntityPermissionsResponse: ListEntityPermissionsResponse,
    DeleteTagsRsp: DeleteTagsRsp,
    GetVolumeResponse: GetVolumeResponse,
    CreateWorkspaceRoleResult: CreateWorkspaceRoleResult,
    RunWorkflowResponse: RunWorkflowResponse,
    StopComputeRequest: StopComputeRequest,
    RemoveWorkspaceGroupsRequest: RemoveWorkspaceGroupsRequest,
    AdvancedParameter: AdvancedParameter,
    ListWorkspaceRolesRequest: ListWorkspaceRolesRequest,
    UpdateWorkspaceGroupsTagsRequest: UpdateWorkspaceGroupsTagsRequest,
    UpdateLocationRequest: UpdateLocationRequest,
    ListQueryRunsRequest: ListQueryRunsRequest,
    CreateVolumeResponse: CreateVolumeResponse,
    DeleteCatalogRequest: DeleteCatalogRequest,
    CreateModelRsp: CreateModelRsp,
    ListReleasedQueriesRequest: ListReleasedQueriesRequest,
    GetTagsRequest: GetTagsRequest,
    CreateModelVersionRsp: CreateModelVersionRsp,
    ExportSemanticModelRequest: ExportSemanticModelRequest,
    SearchAssetResponse: SearchAssetResponse,
    ListAnalysisSpacesRequest: ListAnalysisSpacesRequest,
    GetTableResponse: GetTableResponse,
    TagRefVO: TagRefVO,
    ListConsoleRolesRequest: ListConsoleRolesRequest,
    ListCatalogNamesRsp: ListCatalogNamesRsp,
    UserActivityInfo: UserActivityInfo,
    AssetItem: AssetItem,
    CommonFailItem: CommonFailItem,
    PublishQueryResponse: PublishQueryResponse,
    FieldTagInfo: FieldTagInfo,
    CommonTagInfo: CommonTagInfo,
    CreateTagInfo: CreateTagInfo,
    UpdateWorkspaceUsersRolesResponse: UpdateWorkspaceUsersRolesResponse,
    GetTableRsp: GetTableRsp,
    ListConsoleRolesResponse: ListConsoleRolesResponse,
    RevokeEntityPermissionRequest: RevokeEntityPermissionRequest,
    GrantEntityPermissionResponse: GrantEntityPermissionResponse,
    ListWorkspaceRolesResponse: ListWorkspaceRolesResponse,
    GetModelVersionRsp: GetModelVersionRsp,
    DeleteTableRsp: DeleteTableRsp,
    CreateConsoleGroupResponse: CreateConsoleGroupResponse,
    ColumnInfo: ColumnInfo,
    CreateTagResultItem: CreateTagResultItem,
    EntityTypeMeta: EntityTypeMeta,
    CreateWorkspaceRoleResponse: CreateWorkspaceRoleResponse,
    AddWorkspaceGroupsRequest: AddWorkspaceGroupsRequest,
    UpdateTagsResponse: UpdateTagsResponse,
    ListConsoleGroupUsersRequest: ListConsoleGroupUsersRequest,
    Role: Role,
    GetViewResponse: GetViewResponse,
    ListSemanticModelsRequest: ListSemanticModelsRequest,
    RemoveWorkspaceGroupsResponse: RemoveWorkspaceGroupsResponse,
    UpdateConsoleUsersResponse: UpdateConsoleUsersResponse,
    ListViewNamesResponse: ListViewNamesResponse,
    WorkspaceUserInfo: WorkspaceUserInfo,
    TagValueResultItem: TagValueResultItem,
    DeleteModelRsp: DeleteModelRsp,
    CreateVolumeRequest: CreateVolumeRequest,
    ListEntityPermissionScopesRequest: ListEntityPermissionScopesRequest,
    UpdateScheduledTaskRequest: UpdateScheduledTaskRequest,
    GetWorkspaceResponse: GetWorkspaceResponse,
    RemoveConsoleUsersResponse: RemoveConsoleUsersResponse,
    UpdateEntityPermissionRequest: UpdateEntityPermissionRequest,
    GetTablesRequest: GetTablesRequest,
    QueryRsp: QueryRsp,
    RemoveWorkspaceUsersResponse: RemoveWorkspaceUsersResponse,
    UpdateConsoleUsersRsp: UpdateConsoleUsersRsp,
    ListEntityTypeMetasResponse: ListEntityTypeMetasResponse,
    ListModelsRequest: ListModelsRequest,
    InnerWorkflowTaskRunIteration: InnerWorkflowTaskRunIteration,
    AnalysisSpacePermissionInfo: AnalysisSpacePermissionInfo,
    TableInfo: TableInfo,
    SparseCheckoutConfig: SparseCheckoutConfig,
    UpdateWorkspaceRoleRequest: UpdateWorkspaceRoleRequest,
    RevokeEntityPermissionRsp: RevokeEntityPermissionRsp,
    YamlOpRsp: YamlOpRsp,
    ListPartition: ListPartition,
    GetWorkspaceRequest: GetWorkspaceRequest,
    ListConsoleGroupsRsp: ListConsoleGroupsRsp,
    GetModelRsp: GetModelRsp,
    TagIdRelation: TagIdRelation,
    SearchAssetRsp: SearchAssetRsp,
    ListFilesRequest: ListFilesRequest,
    ListTableNamesResponse: ListTableNamesResponse,
    AsyncActionRsp: AsyncActionRsp,
    CreateLocationResponse: CreateLocationResponse,
    AsyncOperation: AsyncOperation,
    UpdateWorkflowRequest: UpdateWorkflowRequest,
    UpdateTableColumnResponse: UpdateTableColumnResponse,
    DictDimensionInfo: DictDimensionInfo,
    UpdateModelVersionRequest: UpdateModelVersionRequest,
    UpdateSecurityTypes: UpdateSecurityTypes,
    BatchAttachAssetTagRequest: BatchAttachAssetTagRequest,
    AssetFieldTagInfo: AssetFieldTagInfo,
    KillWorkflowRunResponse: KillWorkflowRunResponse,
    DeleteFolderRequest: DeleteFolderRequest,
    ListModelsRsp: ListModelsRsp,
    AddConsoleUsersRsp: AddConsoleUsersRsp,
    UpdateFolderRsp: UpdateFolderRsp,
    NodeTreeVO: NodeTreeVO,
    ListReleasedQueriesRsp: ListReleasedQueriesRsp,
    PermissionFailItem: PermissionFailItem,
    GetFileRequest: GetFileRequest,
    ScheduledTaskFile: ScheduledTaskFile,
    ListReleasedQueriesResponse: ListReleasedQueriesResponse,
    CreateScheduledTaskRequest: CreateScheduledTaskRequest,
    ListWorkspaceRolesRsp: ListWorkspaceRolesRsp,
    UpdateWorkspaceRequest: UpdateWorkspaceRequest,
    UpdateSchemaRequest: UpdateSchemaRequest,
    CreateExperimentRequest: CreateExperimentRequest,
    DeleteSchemaResponse: DeleteSchemaResponse,
    DeleteWorkspaceRoleResponse: DeleteWorkspaceRoleResponse,
    CreateExperimentRsp: CreateExperimentRsp,
    ListCatalogNamesResponse: ListCatalogNamesResponse,
    ScheduleBizEnumBrief: ScheduleBizEnumBrief,
    ExperimentTag: ExperimentTag,
    CreateSchemaResponse: CreateSchemaResponse,
    CreateFolderResponse: CreateFolderResponse,
    ListWorkflowsRsp: ListWorkflowsRsp,
    ListEntityPermissionsRsp: ListEntityPermissionsRsp,
    DataMaskLabelInfo: DataMaskLabelInfo,
    DeleteTableRequest: DeleteTableRequest,
    ListWorkspaceGroupUsersResponse: ListWorkspaceGroupUsersResponse,
    DeleteWorkspaceRoleRequest: DeleteWorkspaceRoleRequest,
    AddConsoleUsersRequest: AddConsoleUsersRequest,
    TaskRetryStrategy: TaskRetryStrategy,
    CreateAnalysisSpaceRsp: CreateAnalysisSpaceRsp,
    ExportSemanticModelResponse: ExportSemanticModelResponse,
    ListViewsRequest: ListViewsRequest,
    KillWorkflowRunRequest: KillWorkflowRunRequest,
    Highlighting: Highlighting,
    ListWorkflowTaskRunsResponse: ListWorkflowTaskRunsResponse,
    PlatformStatusRsp: PlatformStatusRsp,
    GetQueryRunRsp: GetQueryRunRsp,
    UnbindWorkflowBundleRsp: UnbindWorkflowBundleRsp,
    DeleteTagsRequest: DeleteTagsRequest,
    RunWorkflowRequest: RunWorkflowRequest,
    GetModelVersionRequest: GetModelVersionRequest,
    DeleteSemanticModelResponse: DeleteSemanticModelResponse,
    UpdateTagInfo: UpdateTagInfo,
    ColumnBrief: ColumnBrief,
    UpdateWorkspaceUsersTagsRequest: UpdateWorkspaceUsersTagsRequest,
    UpdateWorkspaceUsersRolesRequest: UpdateWorkspaceUsersRolesRequest,
    DeleteFileResponse: DeleteFileResponse,
    DeleteViewResponse: DeleteViewResponse,
    ListWorkflowRunsRsp: ListWorkflowRunsRsp,
    DeleteWorkspaceRoleResult: DeleteWorkspaceRoleResult,
    UpdateAnalysisSpaceRequest: UpdateAnalysisSpaceRequest,
    ListLocationItem: ListLocationItem,
    ListEntityTypeMetasRequest: ListEntityTypeMetasRequest,
    StopComputeResponse: StopComputeResponse,
    RoleBasicInfo: RoleBasicInfo,
    StopComputeRsp: StopComputeRsp,
    BatchAttachAssetTagResponse: BatchAttachAssetTagResponse,
    ModelInfo: ModelInfo,
    UpdateWorkflowResponse: UpdateWorkflowResponse,
    InnerWorkflowTaskRunListOption: InnerWorkflowTaskRunListOption,
    ListWorkspaceUsersResponse: ListWorkspaceUsersResponse,
    TaskTypeProperty: TaskTypeProperty,
    ListTableNamesRequest: ListTableNamesRequest,
    AssetTagsResult: AssetTagsResult,
    WorkflowBaseInfoDetail: WorkflowBaseInfoDetail,
    CreateTagsResponse: CreateTagsResponse,
    ListWorkflowsRequest: ListWorkflowsRequest,
    QueryRunExecution: QueryRunExecution,
    CreateTagsRsp: CreateTagsRsp,
    PublishQueryRequest: PublishQueryRequest,
    ListWorkflowRunsResponse: ListWorkflowRunsResponse,
    ListWorkspaceGroupsRequest: ListWorkspaceGroupsRequest,
    CreateVolumeRsp: CreateVolumeRsp,
    ListVolumesRsp: ListVolumesRsp,
    GetAnalysisSpaceRequest: GetAnalysisSpaceRequest,
    UpdateTableColumnRsp: UpdateTableColumnRsp,
    OrderBy: OrderBy,
    DeleteFolderRsp: DeleteFolderRsp,
    DeleteTableResponse: DeleteTableResponse,
    WorkflowAdvanceConfig: WorkflowAdvanceConfig,
    MonitorMetricItem: MonitorMetricItem,
    CreateWorkflowResponse: CreateWorkflowResponse,
    ReleasedQuery: ReleasedQuery,
    GetModelRequest: GetModelRequest,
    AlarmGroup: AlarmGroup,
    DeleteWorkflowRsp: DeleteWorkflowRsp,
    ListScheduledTasksRequest: ListScheduledTasksRequest,
    ListConsoleUsersRsp: ListConsoleUsersRsp,
    GroupUserInfo: GroupUserInfo,
    SingleFieldPartitioning: SingleFieldPartitioning,
    ListWorkspaceUsersRequest: ListWorkspaceUsersRequest,
    UpdateFileResponse: UpdateFileResponse,
    CreateFolderRsp: CreateFolderRsp,
    UpdateWorkspaceUsersTagsResponse: UpdateWorkspaceUsersTagsResponse,
    StartComputeRequest: StartComputeRequest,
    DeleteComputeRequest: DeleteComputeRequest,
    YamlSummary: YamlSummary,
    GetVolumeRequest: GetVolumeRequest,
    PermissionGrantItem: PermissionGrantItem,
    DictItemVO: DictItemVO,
    DeleteFolderResponse: DeleteFolderResponse,
    ListConsoleGroupsRequest: ListConsoleGroupsRequest,
    QueryBrief: QueryBrief,
    ListQueriesRsp: ListQueriesRsp,
    WorkflowTriggerAdvancedConfiguration: WorkflowTriggerAdvancedConfiguration,
    BucketPartitioning: BucketPartitioning,
    ListConsoleRolesRsp: ListConsoleRolesRsp,
    TagInfo: TagInfo,
    ListConsoleUsersResponse: ListConsoleUsersResponse,
    InnerWorkflowTaskBrief: InnerWorkflowTaskBrief,
    ColumnErrorMessages: ColumnErrorMessages,
    ExpressionVO: ExpressionVO,
    ListTagsRsp: ListTagsRsp,
    CreateCatalogRequest: CreateCatalogRequest,
    StartComputeRsp: StartComputeRsp,
    ListViewsRsp: ListViewsRsp,
    ListEntityTypeMetasRsp: ListEntityTypeMetasRsp,
    ListQueriesResponse: ListQueriesResponse,
    AlarmBrief: AlarmBrief,
    DataMaskGroup: DataMaskGroup,
    SearchAssetRequest: SearchAssetRequest,
    CreateTagsRequest: CreateTagsRequest,
    CreateWorkspaceRoleRequest: CreateWorkspaceRoleRequest,
    FieldInfo: FieldInfo,
    FileOutputConf: FileOutputConf,
    TagValueQueryItem: TagValueQueryItem,
    DeleteQueryRequest: DeleteQueryRequest,
    ListEntityPermissionScopesRsp: ListEntityPermissionScopesRsp,
    KVPair: KVPair,
    EnableSemanticModelResponse: EnableSemanticModelResponse,
    CreateFolderRequest: CreateFolderRequest,
    UpdateCatalogResponse: UpdateCatalogResponse,
    UpdateScheduledTaskRsp: UpdateScheduledTaskRsp,
    ListSchemasRsp: ListSchemasRsp,
    UpdateAnalysisSpaceResponse: UpdateAnalysisSpaceResponse,
    CreateWorkspaceRequest: CreateWorkspaceRequest,
    DeleteFileResult: DeleteFileResult,
    HighlightingInfo: HighlightingInfo,
    UpdateEntityPermissionRsp: UpdateEntityPermissionRsp,
    AssetTagVote: AssetTagVote,
    Catalog: Catalog,
    AnalysisAgentHealth: AnalysisAgentHealth,
    GetTablesRsp: GetTablesRsp,
    CreateModelResponse: CreateModelResponse,
    CreateAnalysisSpaceResponse: CreateAnalysisSpaceResponse,
    DeleteViewRequest: DeleteViewRequest,
    DataMaskStrategyInfo: DataMaskStrategyInfo,
    RoleMetaData: RoleMetaData,
    ListWorkflowTaskRunsRsp: ListWorkflowTaskRunsRsp,
    ListLocationsRsp: ListLocationsRsp,
    ListVolumesResponse: ListVolumesResponse,
    GetSchemaResponse: GetSchemaResponse,
    TagValueInfo: TagValueInfo,
    ListCatalogNamesRequest: ListCatalogNamesRequest,
    UpdateSchemaRsp: UpdateSchemaRsp,
    RemoveConsoleUsersRsp: RemoveConsoleUsersRsp,
    DeleteWorkspaceRequest: DeleteWorkspaceRequest,
    StartComputeResponse: StartComputeResponse,
    CreateSchemaRequest: CreateSchemaRequest,
    GetAnalysisSpaceRsp: GetAnalysisSpaceRsp,
    ListTablesResponse: ListTablesResponse,
    UpdateCatalogRequest: UpdateCatalogRequest,
    GetCatalogRequest: GetCatalogRequest,
    ScheduledTimeConfig: ScheduledTimeConfig,
    AddConsoleUsersResponse: AddConsoleUsersResponse,
    EnableSemanticModelRequest: EnableSemanticModelRequest,
    ListViewNamesRequest: ListViewNamesRequest,
    Literal: Literal,
    EdgeRelationVO: EdgeRelationVO,
    MetaOwner: MetaOwner,
    UnbindWorkflowBundleRequest: UnbindWorkflowBundleRequest,
    UpdateWorkspaceRsp: UpdateWorkspaceRsp,
    PermissionGrant: PermissionGrant,
    ConsoleGroupInfo: ConsoleGroupInfo,
    UpdateCatalogRsp: UpdateCatalogRsp,
    UpdateWorkspaceRoleResponse: UpdateWorkspaceRoleResponse,
    UpdateAnalysisSpaceRsp: UpdateAnalysisSpaceRsp,
    ListFilesResponse: ListFilesResponse,
    WorkflowTask: WorkflowTask,
    UpdateModelVersionResponse: UpdateModelVersionResponse,
    UpdateLocationResponse: UpdateLocationResponse,
    FileArrivalConfig: FileArrivalConfig,
    CreateQueryResponse: CreateQueryResponse,
    GetVolumeRsp: GetVolumeRsp,
    WorkflowRun: WorkflowRun,
    FileNode: FileNode,
    GetFolderRequest: GetFolderRequest,
    DeleteQueryResponse: DeleteQueryResponse,
    NodeVO: NodeVO,
    UpdateFileRequest: UpdateFileRequest,
    GetWorkflowRunRequest: GetWorkflowRunRequest,
    UserInfo: UserInfo,
    ListFeatureTablesResponse: ListFeatureTablesResponse,
    CosEventSubscription: CosEventSubscription,
    ListCatalogsRequest: ListCatalogsRequest,
    FileConfig: FileConfig,
    ListTablesRequest: ListTablesRequest,
    NodeDataVO: NodeDataVO,
    ListTableNamesRsp: ListTableNamesRsp,
    UpdateConsoleGroupResponse: UpdateConsoleGroupResponse,
    GetQueryRunResponse: GetQueryRunResponse,
    ListFeatureTablesRequest: ListFeatureTablesRequest,
    ListScheduledTasksRsp: ListScheduledTasksRsp,
    DeleteSemanticModelRequest: DeleteSemanticModelRequest,
    Fragment: Fragment,
    ListSchemasRequest: ListSchemasRequest,
    Volume: Volume,
    YamlDetail: YamlDetail,
    ListWorkspaceUsersRsp: ListWorkspaceUsersRsp,
    ListConsoleGroupUsersRsp: ListConsoleGroupUsersRsp,
    Audit: Audit,
    DeleteCatalogResponse: DeleteCatalogResponse,
    GetWorkflowTaskRunResponse: GetWorkflowTaskRunResponse,
    ListWorkspacesResponse: ListWorkspacesResponse,
    PermissionDetail: PermissionDetail,
    GetWorkflowRunResponse: GetWorkflowRunResponse,
    PublishQueryRsp: PublishQueryRsp,
    GetWorkflowRsp: GetWorkflowRsp,
    WorkspaceGroupInfo: WorkspaceGroupInfo,
    ListTagsResponse: ListTagsResponse,
    TagItem: TagItem,
    GitRepoConfig: GitRepoConfig,
    ListModelsResponse: ListModelsResponse,
    GetViewRsp: GetViewRsp,
    CreateWorkspaceResponse: CreateWorkspaceResponse,
    RemoveWorkspaceUsersRequest: RemoveWorkspaceUsersRequest,
    GetTableRequest: GetTableRequest,
    AutoMlConf: AutoMlConf,
    FeatureTable: FeatureTable,
    DisableSemanticModelResponse: DisableSemanticModelResponse,
    UpdateQueryResponse: UpdateQueryResponse,

}
