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
const SearchResult = models.SearchResult;
const GetTagsRsp = models.GetTagsRsp;
const CreateQueryRequest = models.CreateQueryRequest;
const GetFolderRsp = models.GetFolderRsp;
const ListTagsRequest = models.ListTagsRequest;
const ListWorkspaceGroupUsersRequest = models.ListWorkspaceGroupUsersRequest;
const ListQueryRunsRsp = models.ListQueryRunsRsp;
const Workflow = models.Workflow;
const UpdateWorkspaceGroupsTagsResponse = models.UpdateWorkspaceGroupsTagsResponse;
const ListSchemaNamesRsp = models.ListSchemaNamesRsp;
const GetAssetTagsRequest = models.GetAssetTagsRequest;
const FetchOption = models.FetchOption;
const DeleteWorkflowResponse = models.DeleteWorkflowResponse;
const QueryResultColumn = models.QueryResultColumn;
const RevokeEntityPermissionResponse = models.RevokeEntityPermissionResponse;
const DeleteVolumeRsp = models.DeleteVolumeRsp;
const CreateTagValueInfo = models.CreateTagValueInfo;
const UpdateWorkspaceResponse = models.UpdateWorkspaceResponse;
const GrantEntityPermissionRequest = models.GrantEntityPermissionRequest;
const UpdateWorkspaceGroupsRolesResponse = models.UpdateWorkspaceGroupsRolesResponse;
const DeleteWorkflowRequest = models.DeleteWorkflowRequest;
const CreateSchemaRsp = models.CreateSchemaRsp;
const TaskTypeNotebookExt = models.TaskTypeNotebookExt;
const DeleteModelResponse = models.DeleteModelResponse;
const AttachAssetTagItem = models.AttachAssetTagItem;
const CreateWorkspaceRsp = models.CreateWorkspaceRsp;
const RerunWorkflowRunResponse = models.RerunWorkflowRunResponse;
const SemanticSkippedOfflineItem = models.SemanticSkippedOfflineItem;
const Tag = models.Tag;
const WorkflowTriggerConfiguration = models.WorkflowTriggerConfiguration;
const ListSchemasResponse = models.ListSchemasResponse;
const CreateWorkflowRequest = models.CreateWorkflowRequest;
const ListViewsResponse = models.ListViewsResponse;
const ListVolumesRequest = models.ListVolumesRequest;
const DeleteModelRequest = models.DeleteModelRequest;
const CreateFileResponse = models.CreateFileResponse;
const TaskSchedulingParameterBrief = models.TaskSchedulingParameterBrief;
const AssetTagInfo = models.AssetTagInfo;
const GetQueryRequest = models.GetQueryRequest;
const Label = models.Label;
const AttachTagInfo = models.AttachTagInfo;
const UnbindWorkflowBundleResponse = models.UnbindWorkflowBundleResponse;
const UpdateConsoleGroupRsp = models.UpdateConsoleGroupRsp;
const DeleteAnalysisSpaceRequest = models.DeleteAnalysisSpaceRequest;
const CreateModelVersionRequest = models.CreateModelVersionRequest;
const UpdateWorkspaceGroupsTagsRsp = models.UpdateWorkspaceGroupsTagsRsp;
const DeleteConsoleGroupsRsp = models.DeleteConsoleGroupsRsp;
const GrantEntityPermissionRsp = models.GrantEntityPermissionRsp;
const DeleteWorkspaceResponse = models.DeleteWorkspaceResponse;
const GetModelResponse = models.GetModelResponse;
const TaskType = models.TaskType;
const GetFolderResponse = models.GetFolderResponse;
const WorkflowTaskNodeBrief = models.WorkflowTaskNodeBrief;
const CreateWorkflowRsp = models.CreateWorkflowRsp;
const CreateTagValueResultItem = models.CreateTagValueResultItem;
const UpdateTableResponse = models.UpdateTableResponse;
const ListFilesRsp = models.ListFilesRsp;
const RangePartitioning = models.RangePartitioning;
const ListLocationsRequest = models.ListLocationsRequest;
const GetCatalogRsp = models.GetCatalogRsp;
const ListWorkflowsResponse = models.ListWorkflowsResponse;
const CreateCatalogRsp = models.CreateCatalogRsp;
const TagInfoResult = models.TagInfoResult;
const CreateAnalysisSpaceRequest = models.CreateAnalysisSpaceRequest;
const InnerWorkflowTaskRunIterationBrief = models.InnerWorkflowTaskRunIterationBrief;
const UpdateFolderResponse = models.UpdateFolderResponse;
const RerunWorkflowRunRequest = models.RerunWorkflowRunRequest;
const TagValueItem = models.TagValueItem;
const LabelBrief = models.LabelBrief;
const CreateLocationRequest = models.CreateLocationRequest;
const CreateConsoleGroupRsp = models.CreateConsoleGroupRsp;
const Owner = models.Owner;
const ExportYamlRsp = models.ExportYamlRsp;
const ModelVersionInfo = models.ModelVersionInfo;
const GetQueryResponse = models.GetQueryResponse;
const GetAnalysisSpaceResponse = models.GetAnalysisSpaceResponse;
const GetSemanticModelRequest = models.GetSemanticModelRequest;
const AttachAssetTagResult = models.AttachAssetTagResult;
const RunActionBrief = models.RunActionBrief;
const ListViewNamesRsp = models.ListViewNamesRsp;
const ListWorkspaceGroupUsersRsp = models.ListWorkspaceGroupUsersRsp;
const CreateScheduledTaskRsp = models.CreateScheduledTaskRsp;
const GetAssetTagsRsp = models.GetAssetTagsRsp;
const GetWorkflowTaskRunRequest = models.GetWorkflowTaskRunRequest;
const AddWorkspaceUsersRequest = models.AddWorkspaceUsersRequest;
const UpdateWorkspaceUsersTagsRsp = models.UpdateWorkspaceUsersTagsRsp;
const DeleteSchemaRsp = models.DeleteSchemaRsp;
const AnalysisSpaceResourceItem = models.AnalysisSpaceResourceItem;
const DictItem = models.DictItem;
const ListQueryRunsResponse = models.ListQueryRunsResponse;
const DeleteConsoleGroupsRequest = models.DeleteConsoleGroupsRequest;
const ListCatalogsRsp = models.ListCatalogsRsp;
const GetWorkflowRequest = models.GetWorkflowRequest;
const TruncatePartitioning = models.TruncatePartitioning;
const DeleteAnalysisSpaceRsp = models.DeleteAnalysisSpaceRsp;
const ListAnalysisSpacesResponse = models.ListAnalysisSpacesResponse;
const SimpleDimensionVO = models.SimpleDimensionVO;
const UpdateSchemaResponse = models.UpdateSchemaResponse;
const CreateFileRequest = models.CreateFileRequest;
const UpdateTableRsp = models.UpdateTableRsp;
const SimpleMetricVO = models.SimpleMetricVO;
const DeleteScheduledTaskRsp = models.DeleteScheduledTaskRsp;
const ListCatalogsResponse = models.ListCatalogsResponse;
const GetSchemaRsp = models.GetSchemaRsp;
const RolePermission = models.RolePermission;
const GetModelVersionResponse = models.GetModelVersionResponse;
const ListConsoleUsersRequest = models.ListConsoleUsersRequest;
const UpdateTagsRsp = models.UpdateTagsRsp;
const GetViewRequest = models.GetViewRequest;
const StandardUserInfo = models.StandardUserInfo;
const UpdateEntityPermissionResponse = models.UpdateEntityPermissionResponse;
const UpdateWorkflowRsp = models.UpdateWorkflowRsp;
const ListLocationsResponse = models.ListLocationsResponse;
const GetTablesResponse = models.GetTablesResponse;
const GetSchemaRequest = models.GetSchemaRequest;
const DeleteComputeResponse = models.DeleteComputeResponse;
const TagMaskPolicyBrief = models.TagMaskPolicyBrief;
const UpdateScheduledTaskResponse = models.UpdateScheduledTaskResponse;
const Schema = models.Schema;
const UpdateFolderRequest = models.UpdateFolderRequest;
const DimensionSourceVO = models.DimensionSourceVO;
const DeleteAnalysisSpaceResponse = models.DeleteAnalysisSpaceResponse;
const CreateCatalogResponse = models.CreateCatalogResponse;
const DeleteConsoleGroupsResponse = models.DeleteConsoleGroupsResponse;
const InnerWorkflowTaskRun = models.InnerWorkflowTaskRun;
const UpdateTagValueInfo = models.UpdateTagValueInfo;
const QueryRun = models.QueryRun;
const UpdateWorkspaceGroupsRolesRequest = models.UpdateWorkspaceGroupsRolesRequest;
const RemoveWorkspaceUsersRsp = models.RemoveWorkspaceUsersRsp;
const DeleteVolumeResponse = models.DeleteVolumeResponse;
const MetaCollectTriggerConfig = models.MetaCollectTriggerConfig;
const UpdateWorkspaceRoleResult = models.UpdateWorkspaceRoleResult;
const Partitioning = models.Partitioning;
const DeleteFileRequest = models.DeleteFileRequest;
const GetCatalogResponse = models.GetCatalogResponse;
const QueryStorage = models.QueryStorage;
const ListConsoleGroupsResponse = models.ListConsoleGroupsResponse;
const GetSemanticModelRsp = models.GetSemanticModelRsp;
const ViewInfo = models.ViewInfo;
const CreateScheduledTaskResponse = models.CreateScheduledTaskResponse;
const DisableSemanticModelRequest = models.DisableSemanticModelRequest;
const ListWorkspacesRsp = models.ListWorkspacesRsp;
const RangePartition = models.RangePartition;
const DeleteSchemaRequest = models.DeleteSchemaRequest;
const UpdateConsoleUsersRequest = models.UpdateConsoleUsersRequest;
const ListScheduledTaskLogsRequest = models.ListScheduledTaskLogsRequest;
const GetWorkflowTaskRunRsp = models.GetWorkflowTaskRunRsp;
const DeleteComputeRsp = models.DeleteComputeRsp;
const TrainingData = models.TrainingData;
const ListEntityPermissionsRequest = models.ListEntityPermissionsRequest;
const GetQueryRunRequest = models.GetQueryRunRequest;
const DependOnBrief = models.DependOnBrief;
const FolderLocator = models.FolderLocator;
const ListWorkspaceGroupsResponse = models.ListWorkspaceGroupsResponse;
const UpdateTableColumnRequest = models.UpdateTableColumnRequest;
const ListTablesRsp = models.ListTablesRsp;
const FileStorage = models.FileStorage;
const FeatureLookup = models.FeatureLookup;
const CatalogAutoCollectConfig = models.CatalogAutoCollectConfig;
const ListScheduledTaskLogsResponse = models.ListScheduledTaskLogsResponse;
const GetAssetTagsResponse = models.GetAssetTagsResponse;
const UpdateQueryRequest = models.UpdateQueryRequest;
const MonitorMetricBrief = models.MonitorMetricBrief;
const ParamInfo = models.ParamInfo;
const AddWorkspaceUsersResponse = models.AddWorkspaceUsersResponse;
const WorkspaceInfo = models.WorkspaceInfo;
const ListWorkflowTaskRunsRequest = models.ListWorkflowTaskRunsRequest;
const ListPartitioning = models.ListPartitioning;
const CreateExperimentResponse = models.CreateExperimentResponse;
const ListWorkspacesRequest = models.ListWorkspacesRequest;
const CreateModelVersionResponse = models.CreateModelVersionResponse;
const WorkflowRunBrief = models.WorkflowRunBrief;
const ListQueriesRequest = models.ListQueriesRequest;
const FeatureTableDetail = models.FeatureTableDetail;
const SimpleLogicalViewVO = models.SimpleLogicalViewVO;
const DeleteScheduledTaskResponse = models.DeleteScheduledTaskResponse;
const ResourceGroupInfo = models.ResourceGroupInfo;
const ConsoleRoleInfo = models.ConsoleRoleInfo;
const ConsoleGroupUserInfo = models.ConsoleGroupUserInfo;
const ListScheduledTasksResponse = models.ListScheduledTasksResponse;
const NameIdentifier = models.NameIdentifier;
const ListSchemaNamesResponse = models.ListSchemaNamesResponse;
const ListWorkflowRunsRequest = models.ListWorkflowRunsRequest;
const ColVO = models.ColVO;
const WorkflowBaseInfo = models.WorkflowBaseInfo;
const GetTagsResponse = models.GetTagsResponse;
const DeleteCatalogRsp = models.DeleteCatalogRsp;
const GetFileResponse = models.GetFileResponse;
const ListSemanticModelsResponse = models.ListSemanticModelsResponse;
const ListEntityPermissionScopesResponse = models.ListEntityPermissionScopesResponse;
const OffsetWindowVO = models.OffsetWindowVO;
const UpdatePolicyAttaching = models.UpdatePolicyAttaching;
const GetWorkflowRunRsp = models.GetWorkflowRunRsp;
const LocationInfo = models.LocationInfo;
const ListConsoleGroupUsersResponse = models.ListConsoleGroupUsersResponse;
const LocationUpdate = models.LocationUpdate;
const AddWorkspaceGroupsResponse = models.AddWorkspaceGroupsResponse;
const BatchAttachAssetTagRsp = models.BatchAttachAssetTagRsp;
const GetWorkspaceRsp = models.GetWorkspaceRsp;
const ScheduledTaskDetail = models.ScheduledTaskDetail;
const CreateConsoleGroupRequest = models.CreateConsoleGroupRequest;
const DeleteQueryRsp = models.DeleteQueryRsp;
const ConsoleUserInfo = models.ConsoleUserInfo;
const UpdateTableRequest = models.UpdateTableRequest;
const SourceVO = models.SourceVO;
const WorkflowTaskRun = models.WorkflowTaskRun;
const ListFeatureTableResp = models.ListFeatureTableResp;
const DeleteWorkspaceRsp = models.DeleteWorkspaceRsp;
const WorkflowBrief = models.WorkflowBrief;
const Index = models.Index;
const ListAnalysisSpacesRsp = models.ListAnalysisSpacesRsp;
const UpdateLocationRsp = models.UpdateLocationRsp;
const FileMeta = models.FileMeta;
const QueryConfig = models.QueryConfig;
const UpdateModelVersionRsp = models.UpdateModelVersionRsp;
const DeleteViewRsp = models.DeleteViewRsp;
const DeleteTagsResponse = models.DeleteTagsResponse;
const DeleteScheduledTaskRequest = models.DeleteScheduledTaskRequest;
const UpdateConsoleGroupRequest = models.UpdateConsoleGroupRequest;
const SemanticModelVO = models.SemanticModelVO;
const GetSemanticModelResponse = models.GetSemanticModelResponse;
const AnalysisSpaceListItem = models.AnalysisSpaceListItem;
const EdgeVO = models.EdgeVO;
const GetWorkflowResponse = models.GetWorkflowResponse;
const UpdateTagsRequest = models.UpdateTagsRequest;
const UserTagInfo = models.UserTagInfo;
const DimensionTypeParamVO = models.DimensionTypeParamVO;
const DeleteVolumeRequest = models.DeleteVolumeRequest;
const ListWorkspaceGroupsRsp = models.ListWorkspaceGroupsRsp;
const AdvancedDependencyConfig = models.AdvancedDependencyConfig;
const FileInfo = models.FileInfo;
const TaskRunConditionRule = models.TaskRunConditionRule;
const ListSemanticModelsRsp = models.ListSemanticModelsRsp;
const ListSchemaNamesRequest = models.ListSchemaNamesRequest;
const CreateModelRequest = models.CreateModelRequest;
const RemoveConsoleUsersRequest = models.RemoveConsoleUsersRequest;
const ListEntityPermissionsResponse = models.ListEntityPermissionsResponse;
const DeleteTagsRsp = models.DeleteTagsRsp;
const GetVolumeResponse = models.GetVolumeResponse;
const CreateWorkspaceRoleResult = models.CreateWorkspaceRoleResult;
const RunWorkflowResponse = models.RunWorkflowResponse;
const StopComputeRequest = models.StopComputeRequest;
const RemoveWorkspaceGroupsRequest = models.RemoveWorkspaceGroupsRequest;
const AdvancedParameter = models.AdvancedParameter;
const ListWorkspaceRolesRequest = models.ListWorkspaceRolesRequest;
const UpdateWorkspaceGroupsTagsRequest = models.UpdateWorkspaceGroupsTagsRequest;
const UpdateLocationRequest = models.UpdateLocationRequest;
const ListQueryRunsRequest = models.ListQueryRunsRequest;
const CreateVolumeResponse = models.CreateVolumeResponse;
const DeleteCatalogRequest = models.DeleteCatalogRequest;
const CreateModelRsp = models.CreateModelRsp;
const ListReleasedQueriesRequest = models.ListReleasedQueriesRequest;
const GetTagsRequest = models.GetTagsRequest;
const CreateModelVersionRsp = models.CreateModelVersionRsp;
const ExportSemanticModelRequest = models.ExportSemanticModelRequest;
const SearchAssetResponse = models.SearchAssetResponse;
const ListAnalysisSpacesRequest = models.ListAnalysisSpacesRequest;
const GetTableResponse = models.GetTableResponse;
const TagRefVO = models.TagRefVO;
const ListConsoleRolesRequest = models.ListConsoleRolesRequest;
const ListCatalogNamesRsp = models.ListCatalogNamesRsp;
const UserActivityInfo = models.UserActivityInfo;
const AssetItem = models.AssetItem;
const CommonFailItem = models.CommonFailItem;
const PublishQueryResponse = models.PublishQueryResponse;
const FieldTagInfo = models.FieldTagInfo;
const CommonTagInfo = models.CommonTagInfo;
const CreateTagInfo = models.CreateTagInfo;
const UpdateWorkspaceUsersRolesResponse = models.UpdateWorkspaceUsersRolesResponse;
const GetTableRsp = models.GetTableRsp;
const ListConsoleRolesResponse = models.ListConsoleRolesResponse;
const RevokeEntityPermissionRequest = models.RevokeEntityPermissionRequest;
const GrantEntityPermissionResponse = models.GrantEntityPermissionResponse;
const ListWorkspaceRolesResponse = models.ListWorkspaceRolesResponse;
const GetModelVersionRsp = models.GetModelVersionRsp;
const DeleteTableRsp = models.DeleteTableRsp;
const CreateConsoleGroupResponse = models.CreateConsoleGroupResponse;
const ColumnInfo = models.ColumnInfo;
const CreateTagResultItem = models.CreateTagResultItem;
const EntityTypeMeta = models.EntityTypeMeta;
const CreateWorkspaceRoleResponse = models.CreateWorkspaceRoleResponse;
const AddWorkspaceGroupsRequest = models.AddWorkspaceGroupsRequest;
const UpdateTagsResponse = models.UpdateTagsResponse;
const ListConsoleGroupUsersRequest = models.ListConsoleGroupUsersRequest;
const Role = models.Role;
const GetViewResponse = models.GetViewResponse;
const ListSemanticModelsRequest = models.ListSemanticModelsRequest;
const RemoveWorkspaceGroupsResponse = models.RemoveWorkspaceGroupsResponse;
const UpdateConsoleUsersResponse = models.UpdateConsoleUsersResponse;
const ListViewNamesResponse = models.ListViewNamesResponse;
const WorkspaceUserInfo = models.WorkspaceUserInfo;
const TagValueResultItem = models.TagValueResultItem;
const DeleteModelRsp = models.DeleteModelRsp;
const CreateVolumeRequest = models.CreateVolumeRequest;
const ListEntityPermissionScopesRequest = models.ListEntityPermissionScopesRequest;
const UpdateScheduledTaskRequest = models.UpdateScheduledTaskRequest;
const GetWorkspaceResponse = models.GetWorkspaceResponse;
const RemoveConsoleUsersResponse = models.RemoveConsoleUsersResponse;
const UpdateEntityPermissionRequest = models.UpdateEntityPermissionRequest;
const GetTablesRequest = models.GetTablesRequest;
const QueryRsp = models.QueryRsp;
const RemoveWorkspaceUsersResponse = models.RemoveWorkspaceUsersResponse;
const UpdateConsoleUsersRsp = models.UpdateConsoleUsersRsp;
const ListEntityTypeMetasResponse = models.ListEntityTypeMetasResponse;
const ListModelsRequest = models.ListModelsRequest;
const InnerWorkflowTaskRunIteration = models.InnerWorkflowTaskRunIteration;
const AnalysisSpacePermissionInfo = models.AnalysisSpacePermissionInfo;
const TableInfo = models.TableInfo;
const SparseCheckoutConfig = models.SparseCheckoutConfig;
const UpdateWorkspaceRoleRequest = models.UpdateWorkspaceRoleRequest;
const RevokeEntityPermissionRsp = models.RevokeEntityPermissionRsp;
const YamlOpRsp = models.YamlOpRsp;
const ListPartition = models.ListPartition;
const GetWorkspaceRequest = models.GetWorkspaceRequest;
const ListConsoleGroupsRsp = models.ListConsoleGroupsRsp;
const GetModelRsp = models.GetModelRsp;
const TagIdRelation = models.TagIdRelation;
const SearchAssetRsp = models.SearchAssetRsp;
const ListFilesRequest = models.ListFilesRequest;
const ListTableNamesResponse = models.ListTableNamesResponse;
const AsyncActionRsp = models.AsyncActionRsp;
const CreateLocationResponse = models.CreateLocationResponse;
const AsyncOperation = models.AsyncOperation;
const UpdateWorkflowRequest = models.UpdateWorkflowRequest;
const UpdateTableColumnResponse = models.UpdateTableColumnResponse;
const DictDimensionInfo = models.DictDimensionInfo;
const UpdateModelVersionRequest = models.UpdateModelVersionRequest;
const UpdateSecurityTypes = models.UpdateSecurityTypes;
const BatchAttachAssetTagRequest = models.BatchAttachAssetTagRequest;
const AssetFieldTagInfo = models.AssetFieldTagInfo;
const KillWorkflowRunResponse = models.KillWorkflowRunResponse;
const DeleteFolderRequest = models.DeleteFolderRequest;
const ListModelsRsp = models.ListModelsRsp;
const AddConsoleUsersRsp = models.AddConsoleUsersRsp;
const UpdateFolderRsp = models.UpdateFolderRsp;
const NodeTreeVO = models.NodeTreeVO;
const ListReleasedQueriesRsp = models.ListReleasedQueriesRsp;
const PermissionFailItem = models.PermissionFailItem;
const GetFileRequest = models.GetFileRequest;
const ScheduledTaskFile = models.ScheduledTaskFile;
const ListReleasedQueriesResponse = models.ListReleasedQueriesResponse;
const CreateScheduledTaskRequest = models.CreateScheduledTaskRequest;
const ListWorkspaceRolesRsp = models.ListWorkspaceRolesRsp;
const UpdateWorkspaceRequest = models.UpdateWorkspaceRequest;
const UpdateSchemaRequest = models.UpdateSchemaRequest;
const CreateExperimentRequest = models.CreateExperimentRequest;
const DeleteSchemaResponse = models.DeleteSchemaResponse;
const DeleteWorkspaceRoleResponse = models.DeleteWorkspaceRoleResponse;
const CreateExperimentRsp = models.CreateExperimentRsp;
const ListCatalogNamesResponse = models.ListCatalogNamesResponse;
const ScheduleBizEnumBrief = models.ScheduleBizEnumBrief;
const ExperimentTag = models.ExperimentTag;
const CreateSchemaResponse = models.CreateSchemaResponse;
const CreateFolderResponse = models.CreateFolderResponse;
const ListWorkflowsRsp = models.ListWorkflowsRsp;
const ListEntityPermissionsRsp = models.ListEntityPermissionsRsp;
const DataMaskLabelInfo = models.DataMaskLabelInfo;
const DeleteTableRequest = models.DeleteTableRequest;
const ListWorkspaceGroupUsersResponse = models.ListWorkspaceGroupUsersResponse;
const DeleteWorkspaceRoleRequest = models.DeleteWorkspaceRoleRequest;
const AddConsoleUsersRequest = models.AddConsoleUsersRequest;
const TaskRetryStrategy = models.TaskRetryStrategy;
const CreateAnalysisSpaceRsp = models.CreateAnalysisSpaceRsp;
const ExportSemanticModelResponse = models.ExportSemanticModelResponse;
const ListViewsRequest = models.ListViewsRequest;
const KillWorkflowRunRequest = models.KillWorkflowRunRequest;
const Highlighting = models.Highlighting;
const ListWorkflowTaskRunsResponse = models.ListWorkflowTaskRunsResponse;
const PlatformStatusRsp = models.PlatformStatusRsp;
const GetQueryRunRsp = models.GetQueryRunRsp;
const UnbindWorkflowBundleRsp = models.UnbindWorkflowBundleRsp;
const DeleteTagsRequest = models.DeleteTagsRequest;
const RunWorkflowRequest = models.RunWorkflowRequest;
const GetModelVersionRequest = models.GetModelVersionRequest;
const DeleteSemanticModelResponse = models.DeleteSemanticModelResponse;
const UpdateTagInfo = models.UpdateTagInfo;
const ColumnBrief = models.ColumnBrief;
const UpdateWorkspaceUsersTagsRequest = models.UpdateWorkspaceUsersTagsRequest;
const UpdateWorkspaceUsersRolesRequest = models.UpdateWorkspaceUsersRolesRequest;
const DeleteFileResponse = models.DeleteFileResponse;
const DeleteViewResponse = models.DeleteViewResponse;
const ListWorkflowRunsRsp = models.ListWorkflowRunsRsp;
const DeleteWorkspaceRoleResult = models.DeleteWorkspaceRoleResult;
const UpdateAnalysisSpaceRequest = models.UpdateAnalysisSpaceRequest;
const ListLocationItem = models.ListLocationItem;
const ListEntityTypeMetasRequest = models.ListEntityTypeMetasRequest;
const StopComputeResponse = models.StopComputeResponse;
const RoleBasicInfo = models.RoleBasicInfo;
const StopComputeRsp = models.StopComputeRsp;
const BatchAttachAssetTagResponse = models.BatchAttachAssetTagResponse;
const ModelInfo = models.ModelInfo;
const UpdateWorkflowResponse = models.UpdateWorkflowResponse;
const InnerWorkflowTaskRunListOption = models.InnerWorkflowTaskRunListOption;
const ListWorkspaceUsersResponse = models.ListWorkspaceUsersResponse;
const TaskTypeProperty = models.TaskTypeProperty;
const ListTableNamesRequest = models.ListTableNamesRequest;
const AssetTagsResult = models.AssetTagsResult;
const WorkflowBaseInfoDetail = models.WorkflowBaseInfoDetail;
const CreateTagsResponse = models.CreateTagsResponse;
const ListWorkflowsRequest = models.ListWorkflowsRequest;
const QueryRunExecution = models.QueryRunExecution;
const CreateTagsRsp = models.CreateTagsRsp;
const PublishQueryRequest = models.PublishQueryRequest;
const ListWorkflowRunsResponse = models.ListWorkflowRunsResponse;
const ListWorkspaceGroupsRequest = models.ListWorkspaceGroupsRequest;
const CreateVolumeRsp = models.CreateVolumeRsp;
const ListVolumesRsp = models.ListVolumesRsp;
const GetAnalysisSpaceRequest = models.GetAnalysisSpaceRequest;
const UpdateTableColumnRsp = models.UpdateTableColumnRsp;
const OrderBy = models.OrderBy;
const DeleteFolderRsp = models.DeleteFolderRsp;
const DeleteTableResponse = models.DeleteTableResponse;
const WorkflowAdvanceConfig = models.WorkflowAdvanceConfig;
const MonitorMetricItem = models.MonitorMetricItem;
const CreateWorkflowResponse = models.CreateWorkflowResponse;
const ReleasedQuery = models.ReleasedQuery;
const GetModelRequest = models.GetModelRequest;
const AlarmGroup = models.AlarmGroup;
const DeleteWorkflowRsp = models.DeleteWorkflowRsp;
const ListScheduledTasksRequest = models.ListScheduledTasksRequest;
const ListConsoleUsersRsp = models.ListConsoleUsersRsp;
const GroupUserInfo = models.GroupUserInfo;
const SingleFieldPartitioning = models.SingleFieldPartitioning;
const ListWorkspaceUsersRequest = models.ListWorkspaceUsersRequest;
const UpdateFileResponse = models.UpdateFileResponse;
const CreateFolderRsp = models.CreateFolderRsp;
const UpdateWorkspaceUsersTagsResponse = models.UpdateWorkspaceUsersTagsResponse;
const StartComputeRequest = models.StartComputeRequest;
const DeleteComputeRequest = models.DeleteComputeRequest;
const YamlSummary = models.YamlSummary;
const GetVolumeRequest = models.GetVolumeRequest;
const PermissionGrantItem = models.PermissionGrantItem;
const DictItemVO = models.DictItemVO;
const DeleteFolderResponse = models.DeleteFolderResponse;
const ListConsoleGroupsRequest = models.ListConsoleGroupsRequest;
const QueryBrief = models.QueryBrief;
const ListQueriesRsp = models.ListQueriesRsp;
const WorkflowTriggerAdvancedConfiguration = models.WorkflowTriggerAdvancedConfiguration;
const BucketPartitioning = models.BucketPartitioning;
const ListConsoleRolesRsp = models.ListConsoleRolesRsp;
const TagInfo = models.TagInfo;
const ListConsoleUsersResponse = models.ListConsoleUsersResponse;
const InnerWorkflowTaskBrief = models.InnerWorkflowTaskBrief;
const ColumnErrorMessages = models.ColumnErrorMessages;
const ExpressionVO = models.ExpressionVO;
const ListTagsRsp = models.ListTagsRsp;
const CreateCatalogRequest = models.CreateCatalogRequest;
const StartComputeRsp = models.StartComputeRsp;
const ListViewsRsp = models.ListViewsRsp;
const ListEntityTypeMetasRsp = models.ListEntityTypeMetasRsp;
const ListQueriesResponse = models.ListQueriesResponse;
const AlarmBrief = models.AlarmBrief;
const DataMaskGroup = models.DataMaskGroup;
const SearchAssetRequest = models.SearchAssetRequest;
const CreateTagsRequest = models.CreateTagsRequest;
const CreateWorkspaceRoleRequest = models.CreateWorkspaceRoleRequest;
const FieldInfo = models.FieldInfo;
const FileOutputConf = models.FileOutputConf;
const TagValueQueryItem = models.TagValueQueryItem;
const DeleteQueryRequest = models.DeleteQueryRequest;
const ListEntityPermissionScopesRsp = models.ListEntityPermissionScopesRsp;
const KVPair = models.KVPair;
const EnableSemanticModelResponse = models.EnableSemanticModelResponse;
const CreateFolderRequest = models.CreateFolderRequest;
const UpdateCatalogResponse = models.UpdateCatalogResponse;
const UpdateScheduledTaskRsp = models.UpdateScheduledTaskRsp;
const ListSchemasRsp = models.ListSchemasRsp;
const UpdateAnalysisSpaceResponse = models.UpdateAnalysisSpaceResponse;
const CreateWorkspaceRequest = models.CreateWorkspaceRequest;
const DeleteFileResult = models.DeleteFileResult;
const HighlightingInfo = models.HighlightingInfo;
const UpdateEntityPermissionRsp = models.UpdateEntityPermissionRsp;
const AssetTagVote = models.AssetTagVote;
const Catalog = models.Catalog;
const AnalysisAgentHealth = models.AnalysisAgentHealth;
const GetTablesRsp = models.GetTablesRsp;
const CreateModelResponse = models.CreateModelResponse;
const CreateAnalysisSpaceResponse = models.CreateAnalysisSpaceResponse;
const DeleteViewRequest = models.DeleteViewRequest;
const DataMaskStrategyInfo = models.DataMaskStrategyInfo;
const RoleMetaData = models.RoleMetaData;
const ListWorkflowTaskRunsRsp = models.ListWorkflowTaskRunsRsp;
const ListLocationsRsp = models.ListLocationsRsp;
const ListVolumesResponse = models.ListVolumesResponse;
const GetSchemaResponse = models.GetSchemaResponse;
const TagValueInfo = models.TagValueInfo;
const ListCatalogNamesRequest = models.ListCatalogNamesRequest;
const UpdateSchemaRsp = models.UpdateSchemaRsp;
const RemoveConsoleUsersRsp = models.RemoveConsoleUsersRsp;
const DeleteWorkspaceRequest = models.DeleteWorkspaceRequest;
const StartComputeResponse = models.StartComputeResponse;
const CreateSchemaRequest = models.CreateSchemaRequest;
const GetAnalysisSpaceRsp = models.GetAnalysisSpaceRsp;
const ListTablesResponse = models.ListTablesResponse;
const UpdateCatalogRequest = models.UpdateCatalogRequest;
const GetCatalogRequest = models.GetCatalogRequest;
const ScheduledTimeConfig = models.ScheduledTimeConfig;
const AddConsoleUsersResponse = models.AddConsoleUsersResponse;
const EnableSemanticModelRequest = models.EnableSemanticModelRequest;
const ListViewNamesRequest = models.ListViewNamesRequest;
const Literal = models.Literal;
const EdgeRelationVO = models.EdgeRelationVO;
const MetaOwner = models.MetaOwner;
const UnbindWorkflowBundleRequest = models.UnbindWorkflowBundleRequest;
const UpdateWorkspaceRsp = models.UpdateWorkspaceRsp;
const PermissionGrant = models.PermissionGrant;
const ConsoleGroupInfo = models.ConsoleGroupInfo;
const UpdateCatalogRsp = models.UpdateCatalogRsp;
const UpdateWorkspaceRoleResponse = models.UpdateWorkspaceRoleResponse;
const UpdateAnalysisSpaceRsp = models.UpdateAnalysisSpaceRsp;
const ListFilesResponse = models.ListFilesResponse;
const WorkflowTask = models.WorkflowTask;
const UpdateModelVersionResponse = models.UpdateModelVersionResponse;
const UpdateLocationResponse = models.UpdateLocationResponse;
const FileArrivalConfig = models.FileArrivalConfig;
const CreateQueryResponse = models.CreateQueryResponse;
const GetVolumeRsp = models.GetVolumeRsp;
const WorkflowRun = models.WorkflowRun;
const FileNode = models.FileNode;
const GetFolderRequest = models.GetFolderRequest;
const DeleteQueryResponse = models.DeleteQueryResponse;
const NodeVO = models.NodeVO;
const UpdateFileRequest = models.UpdateFileRequest;
const GetWorkflowRunRequest = models.GetWorkflowRunRequest;
const UserInfo = models.UserInfo;
const ListFeatureTablesResponse = models.ListFeatureTablesResponse;
const CosEventSubscription = models.CosEventSubscription;
const ListCatalogsRequest = models.ListCatalogsRequest;
const FileConfig = models.FileConfig;
const ListTablesRequest = models.ListTablesRequest;
const NodeDataVO = models.NodeDataVO;
const ListTableNamesRsp = models.ListTableNamesRsp;
const UpdateConsoleGroupResponse = models.UpdateConsoleGroupResponse;
const GetQueryRunResponse = models.GetQueryRunResponse;
const ListFeatureTablesRequest = models.ListFeatureTablesRequest;
const ListScheduledTasksRsp = models.ListScheduledTasksRsp;
const DeleteSemanticModelRequest = models.DeleteSemanticModelRequest;
const Fragment = models.Fragment;
const ListSchemasRequest = models.ListSchemasRequest;
const Volume = models.Volume;
const YamlDetail = models.YamlDetail;
const ListWorkspaceUsersRsp = models.ListWorkspaceUsersRsp;
const ListConsoleGroupUsersRsp = models.ListConsoleGroupUsersRsp;
const Audit = models.Audit;
const DeleteCatalogResponse = models.DeleteCatalogResponse;
const GetWorkflowTaskRunResponse = models.GetWorkflowTaskRunResponse;
const ListWorkspacesResponse = models.ListWorkspacesResponse;
const PermissionDetail = models.PermissionDetail;
const GetWorkflowRunResponse = models.GetWorkflowRunResponse;
const PublishQueryRsp = models.PublishQueryRsp;
const GetWorkflowRsp = models.GetWorkflowRsp;
const WorkspaceGroupInfo = models.WorkspaceGroupInfo;
const ListTagsResponse = models.ListTagsResponse;
const TagItem = models.TagItem;
const GitRepoConfig = models.GitRepoConfig;
const ListModelsResponse = models.ListModelsResponse;
const GetViewRsp = models.GetViewRsp;
const CreateWorkspaceResponse = models.CreateWorkspaceResponse;
const RemoveWorkspaceUsersRequest = models.RemoveWorkspaceUsersRequest;
const GetTableRequest = models.GetTableRequest;
const AutoMlConf = models.AutoMlConf;
const FeatureTable = models.FeatureTable;
const DisableSemanticModelResponse = models.DisableSemanticModelResponse;
const UpdateQueryResponse = models.UpdateQueryResponse;


/**
 * databuddy client
 * @class
 */
class DatabuddyClient extends AbstractClient {

    constructor(credential, region, profile) {
        super("databuddy.intl.tencentcloudapi.com", "2026-07-15", credential, region, profile);
    }
    
    /**
     * This API is used to delete tags in batches. Governance tags are converted to custom tags instead of being physically deleted.
     * @param {DeleteTagsRequest} req
     * @param {function(string, DeleteTagsResponse):void} cb
     * @public
     */
    DeleteTags(req, cb) {
        let resp = new DeleteTagsResponse();
        this.request("DeleteTags", req, resp, cb);
    }

    /**
     * This API is used to add a console user. This is a console-level API and can only be called in the central region: for the China site, pass in `ap-guangzhou`; for the international site, pass in `ap-singapore`. Calling this API in other regions will return `UnsupportedRegion`.
     * @param {AddConsoleUsersRequest} req
     * @param {function(string, AddConsoleUsersResponse):void} cb
     * @public
     */
    AddConsoleUsers(req, cb) {
        let resp = new AddConsoleUsersResponse();
        this.request("AddConsoleUsers", req, resp, cb);
    }

    /**
     * This API is used to modify the basic information and values of a tag.
     * @param {UpdateTagsRequest} req
     * @param {function(string, UpdateTagsResponse):void} cb
     * @public
     */
    UpdateTags(req, cb) {
        let resp = new UpdateTagsResponse();
        this.request("UpdateTags", req, resp, cb);
    }

    /**
     * Delete folder
     * @param {DeleteFolderRequest} req
     * @param {function(string, DeleteFolderResponse):void} cb
     * @public
     */
    DeleteFolder(req, cb) {
        let resp = new DeleteFolderResponse();
        this.request("DeleteFolder", req, resp, cb);
    }

    /**
     * This API is used to delete a SQL script.
     * @param {DeleteQueryRequest} req
     * @param {function(string, DeleteQueryResponse):void} cb
     * @public
     */
    DeleteQuery(req, cb) {
        let resp = new DeleteQueryResponse();
        this.request("DeleteQuery", req, resp, cb);
    }

    /**
     * Remove a user group from a workspace.
     * @param {RemoveWorkspaceGroupsRequest} req
     * @param {function(string, RemoveWorkspaceGroupsResponse):void} cb
     * @public
     */
    RemoveWorkspaceGroups(req, cb) {
        let resp = new RemoveWorkspaceGroupsResponse();
        this.request("RemoveWorkspaceGroups", req, resp, cb);
    }

    /**
     * This API is used to obtain the view list.
     * @param {ListViewsRequest} req
     * @param {function(string, ListViewsResponse):void} cb
     * @public
     */
    ListViews(req, cb) {
        let resp = new ListViewsResponse();
        this.request("ListViews", req, resp, cb);
    }

    /**
     * This API is used to obtain the details of an analysis space (basic information only, excluding the resource list). To obtain the resource list, call ListAnalysisSpaceResources.
     * @param {GetAnalysisSpaceRequest} req
     * @param {function(string, GetAnalysisSpaceResponse):void} cb
     * @public
     */
    GetAnalysisSpace(req, cb) {
        let resp = new GetAnalysisSpaceResponse();
        this.request("GetAnalysisSpace", req, resp, cb);
    }

    /**
     * This API is used to query the data catalog name list by page.
     * @param {ListCatalogNamesRequest} req
     * @param {function(string, ListCatalogNamesResponse):void} cb
     * @public
     */
    ListCatalogNames(req, cb) {
        let resp = new ListCatalogNamesResponse();
        this.request("ListCatalogNames", req, resp, cb);
    }

    /**
     * This API is used to query schema details.
     * @param {GetSchemaRequest} req
     * @param {function(string, GetSchemaResponse):void} cb
     * @public
     */
    GetSchema(req, cb) {
        let resp = new GetSchemaResponse();
        this.request("GetSchema", req, resp, cb);
    }

    /**
     * This API is used to obtain the list of published SQL scripts.
     * @param {ListReleasedQueriesRequest} req
     * @param {function(string, ListReleasedQueriesResponse):void} cb
     * @public
     */
    ListReleasedQueries(req, cb) {
        let resp = new ListReleasedQueriesResponse();
        this.request("ListReleasedQueries", req, resp, cb);
    }

    /**
     * This API is used to create a console user group. This is a console-level API and can only be called in central regions: for the China site, pass in ap-guangzhou; for the international site, pass in ap-singapore. If it is called in other regions, UnsupportedRegion will be returned.
     * @param {CreateConsoleGroupRequest} req
     * @param {function(string, CreateConsoleGroupResponse):void} cb
     * @public
     */
    CreateConsoleGroup(req, cb) {
        let resp = new CreateConsoleGroupResponse();
        this.request("CreateConsoleGroup", req, resp, cb);
    }

    /**
     * This API is used to query the storage location list by page.
Use case: This API is used to query the storage location details list in a data lake warehouse by page, with support for pattern matching and snapshot pagination.
     * @param {ListLocationsRequest} req
     * @param {function(string, ListLocationsResponse):void} cb
     * @public
     */
    ListLocations(req, cb) {
        let resp = new ListLocationsResponse();
        this.request("ListLocations", req, resp, cb);
    }

    /**
     * This API is used to terminate a workflow run.
     * @param {KillWorkflowRunRequest} req
     * @param {function(string, KillWorkflowRunResponse):void} cb
     * @public
     */
    KillWorkflowRun(req, cb) {
        let resp = new KillWorkflowRunResponse();
        this.request("KillWorkflowRun", req, resp, cb);
    }

    /**
     * Queries workflow running details.
     * @param {GetWorkflowRunRequest} req
     * @param {function(string, GetWorkflowRunResponse):void} cb
     * @public
     */
    GetWorkflowRun(req, cb) {
        let resp = new GetWorkflowRunResponse();
        this.request("GetWorkflowRun", req, resp, cb);
    }

    /**
     * This API is used to obtain volume information with pagination.
     * @param {ListVolumesRequest} req
     * @param {function(string, ListVolumesResponse):void} cb
     * @public
     */
    ListVolumes(req, cb) {
        let resp = new ListVolumesResponse();
        this.request("ListVolumes", req, resp, cb);
    }

    /**
     * Get the folder and file list
     * @param {ListFilesRequest} req
     * @param {function(string, ListFilesResponse):void} cb
     * @public
     */
    ListFiles(req, cb) {
        let resp = new ListFilesResponse();
        this.request("ListFiles", req, resp, cb);
    }

    /**
     * Query the historical operation list of workflow tasks
     * @param {ListWorkflowTaskRunsRequest} req
     * @param {function(string, ListWorkflowTaskRunsResponse):void} cb
     * @public
     */
    ListWorkflowTaskRuns(req, cb) {
        let resp = new ListWorkflowTaskRunsResponse();
        this.request("ListWorkflowTaskRuns", req, resp, cb);
    }

    /**
     * This API is used to obtain all running records of a SQL script.
     * @param {ListQueryRunsRequest} req
     * @param {function(string, ListQueryRunsResponse):void} cb
     * @public
     */
    ListQueryRuns(req, cb) {
        let resp = new ListQueryRunsResponse();
        this.request("ListQueryRuns", req, resp, cb);
    }

    /**
     * This API is used to obtain a paginated list of data catalogs.
     * @param {ListCatalogsRequest} req
     * @param {function(string, ListCatalogsResponse):void} cb
     * @public
     */
    ListCatalogs(req, cb) {
        let resp = new ListCatalogsResponse();
        this.request("ListCatalogs", req, resp, cb);
    }

    /**
     * This API is used to query entity permission types.
     * @param {ListEntityPermissionScopesRequest} req
     * @param {function(string, ListEntityPermissionScopesResponse):void} cb
     * @public
     */
    ListEntityPermissionScopes(req, cb) {
        let resp = new ListEntityPermissionScopesResponse();
        this.request("ListEntityPermissionScopes", req, resp, cb);
    }

    /**
     * This API is used to create a model.
     * @param {CreateModelRequest} req
     * @param {function(string, CreateModelResponse):void} cb
     * @public
     */
    CreateModel(req, cb) {
        let resp = new CreateModelResponse();
        this.request("CreateModel", req, resp, cb);
    }

    /**
     * This API is used to query the list of authorized entities.
     * @param {ListEntityPermissionsRequest} req
     * @param {function(string, ListEntityPermissionsResponse):void} cb
     * @public
     */
    ListEntityPermissions(req, cb) {
        let resp = new ListEntityPermissionsResponse();
        this.request("ListEntityPermissions", req, resp, cb);
    }

    /**
     * Queries the list of users in a workspace.
     * @param {ListWorkspaceUsersRequest} req
     * @param {function(string, ListWorkspaceUsersResponse):void} cb
     * @public
     */
    ListWorkspaceUsers(req, cb) {
        let resp = new ListWorkspaceUsersResponse();
        this.request("ListWorkspaceUsers", req, resp, cb);
    }

    /**
     * <p>This API is used to remove workspace users in batches (up to 10 at a time). The failure of a single UIN does not affect the removal of other UINs. The success or failure is determined by SuccessUins/FailItems.</p>
     * @param {RemoveWorkspaceUsersRequest} req
     * @param {function(string, RemoveWorkspaceUsersResponse):void} cb
     * @public
     */
    RemoveWorkspaceUsers(req, cb) {
        let resp = new RemoveWorkspaceUsersResponse();
        this.request("RemoveWorkspaceUsers", req, resp, cb);
    }

    /**
     * Update file contents and running configuration (computational resource, default catalog/schema, parameters), and return the file metadata after the update.

**Prerequisite**
1. The file corresponding to FileId must exist and be in active status;
2. The caller has write permission on the file;
3. To update only the configuration, do not pass in Storage. To update only the content, do not pass in FileConfig.
4. If FileConfig.ResourceId is not empty, the match between the resource type and file type will be validated.

**Error codes (Module: `Studio`)**

| Error Code (Code) | InnerCode | Description | Handling Suggestions |
| --- | --- | --- | --- |
| `MissingParameter.WorkspaceId` | 1030001 | lack of WorkspaceId | Please input WorkspaceId |
| `MissingParameter.FileId` | 1030003 | lack of FileId | Please import FileId |
| `InvalidParameterValue.FileType` | 1030102 | FileType value not supported | FileType takes FILE/NOTEBOOK_FILE/SQL_FILE |
| `InvalidParameterValue.ResourceId` | 1030104 | Compute resource type and file type mismatch | Select a computational resource for Python/Notebook and a data analysis resource for SQL |
| `ResourceNotFound.FileNotFound` | 1030203 | File does not exist or has been deleted | confirm the FileId or call GetFile to check the file status |
| `UnauthorizedOperation.FileWriteDenied` | 1030302 | No write permission for this file | Contact the file owner or space admin for authorization |
| `FailedOperation.FileStorageUpdateFailed` | 1030401 | Failed to write file content to storage | Try again later. If the failure persists, contact support with the RequestId. |
| `InternalError` | 1030900 | Internal service error | Please carry the RequestId and contact support |
     * @param {UpdateFileRequest} req
     * @param {function(string, UpdateFileResponse):void} cb
     * @public
     */
    UpdateFile(req, cb) {
        let resp = new UpdateFileResponse();
        this.request("UpdateFile", req, resp, cb);
    }

    /**
     * This API is used to obtain the SQL script list.
     * @param {ListQueriesRequest} req
     * @param {function(string, ListQueriesResponse):void} cb
     * @public
     */
    ListQueries(req, cb) {
        let resp = new ListQueriesResponse();
        this.request("ListQueries", req, resp, cb);
    }

    /**
     * This API is used to list workflow runs.
     * @param {ListWorkflowRunsRequest} req
     * @param {function(string, ListWorkflowRunsResponse):void} cb
     * @public
     */
    ListWorkflowRuns(req, cb) {
        let resp = new ListWorkflowRunsResponse();
        this.request("ListWorkflowRuns", req, resp, cb);
    }

    /**
     * This API is used to take a semantic entity offline (in YAML format).
     * @param {DisableSemanticModelRequest} req
     * @param {function(string, DisableSemanticModelResponse):void} cb
     * @public
     */
    DisableSemanticModel(req, cb) {
        let resp = new DisableSemanticModelResponse();
        this.request("DisableSemanticModel", req, resp, cb);
    }

    /**
     * This API is used to grant operation permissions to entities in batches.
     * @param {GrantEntityPermissionRequest} req
     * @param {function(string, GrantEntityPermissionResponse):void} cb
     * @public
     */
    GrantEntityPermission(req, cb) {
        let resp = new GrantEntityPermissionResponse();
        this.request("GrantEntityPermission", req, resp, cb);
    }

    /**
     * This API is used to query the scheduled task list in a workspace by page. It supports filtering by SessionType, AnalysisSpaceId, and TaskName. The response contains the complete task details, including SkillIds and MCPIds.
     * @param {ListScheduledTasksRequest} req
     * @param {function(string, ListScheduledTasksResponse):void} cb
     * @public
     */
    ListScheduledTasks(req, cb) {
        let resp = new ListScheduledTasksResponse();
        this.request("ListScheduledTasks", req, resp, cb);
    }

    /**
     * Query task execution details
     * @param {GetWorkflowTaskRunRequest} req
     * @param {function(string, GetWorkflowTaskRunResponse):void} cb
     * @public
     */
    GetWorkflowTaskRun(req, cb) {
        let resp = new GetWorkflowTaskRunResponse();
        this.request("GetWorkflowTaskRun", req, resp, cb);
    }

    /**
     * Queries the details of a workspace.
     * @param {GetWorkspaceRequest} req
     * @param {function(string, GetWorkspaceResponse):void} cb
     * @public
     */
    GetWorkspace(req, cb) {
        let resp = new GetWorkspaceResponse();
        this.request("GetWorkspace", req, resp, cb);
    }

    /**
     * This API is used to delete a compute resource.
     * @param {DeleteComputeRequest} req
     * @param {function(string, DeleteComputeResponse):void} cb
     * @public
     */
    DeleteCompute(req, cb) {
        let resp = new DeleteComputeResponse();
        this.request("DeleteCompute", req, resp, cb);
    }

    /**
     * This API is used to create a data catalog.
     * @param {CreateCatalogRequest} req
     * @param {function(string, CreateCatalogResponse):void} cb
     * @public
     */
    CreateCatalog(req, cb) {
        let resp = new CreateCatalogResponse();
        this.request("CreateCatalog", req, resp, cb);
    }

    /**
     * This API is used to modify the description of a table field.
Use case: Modify the comments of one or more fields in a table.
Prerequisites: The user must have write permission on the target table. The field names must exist in the target table.
     * @param {UpdateTableColumnRequest} req
     * @param {function(string, UpdateTableColumnResponse):void} cb
     * @public
     */
    UpdateTableColumn(req, cb) {
        let resp = new UpdateTableColumnResponse();
        this.request("UpdateTableColumn", req, resp, cb);
    }

    /**
     * This API is used to query the list of workflows.
     * @param {ListWorkflowsRequest} req
     * @param {function(string, ListWorkflowsResponse):void} cb
     * @public
     */
    ListWorkflows(req, cb) {
        let resp = new ListWorkflowsResponse();
        this.request("ListWorkflows", req, resp, cb);
    }

    /**
     * This API is used to delete a catalog.
     * @param {DeleteCatalogRequest} req
     * @param {function(string, DeleteCatalogResponse):void} cb
     * @public
     */
    DeleteCatalog(req, cb) {
        let resp = new DeleteCatalogResponse();
        this.request("DeleteCatalog", req, resp, cb);
    }

    /**
     * This API is used to modify table information.
Use case: Modify the name or comment of a table by passing in the NewName/NewComment fields as needed.
Prerequisite: The table must exist.
     * @param {UpdateTableRequest} req
     * @param {function(string, UpdateTableResponse):void} cb
     * @public
     */
    UpdateTable(req, cb) {
        let resp = new UpdateTableResponse();
        this.request("UpdateTable", req, resp, cb);
    }

    /**
     * This API is used to perform unified asset search.
     * @param {SearchAssetRequest} req
     * @param {function(string, SearchAssetResponse):void} cb
     * @public
     */
    SearchAsset(req, cb) {
        let resp = new SearchAssetResponse();
        this.request("SearchAsset", req, resp, cb);
    }

    /**
     * This API is used to create a model version.
     * @param {CreateModelVersionRequest} req
     * @param {function(string, CreateModelVersionResponse):void} cb
     * @public
     */
    CreateModelVersion(req, cb) {
        let resp = new CreateModelVersionResponse();
        this.request("CreateModelVersion", req, resp, cb);
    }

    /**
     * This API is used to query the details of a semantic model.
     * @param {GetSemanticModelRequest} req
     * @param {function(string, GetSemanticModelResponse):void} cb
     * @public
     */
    GetSemanticModel(req, cb) {
        let resp = new GetSemanticModelResponse();
        this.request("GetSemanticModel", req, resp, cb);
    }

    /**
     * This API is used to delete a schema.
     * @param {DeleteSchemaRequest} req
     * @param {function(string, DeleteSchemaResponse):void} cb
     * @public
     */
    DeleteSchema(req, cb) {
        let resp = new DeleteSchemaResponse();
        this.request("DeleteSchema", req, resp, cb);
    }

    /**
     * This API is used to delete a model.
     * @param {DeleteModelRequest} req
     * @param {function(string, DeleteModelResponse):void} cb
     * @public
     */
    DeleteModel(req, cb) {
        let resp = new DeleteModelResponse();
        this.request("DeleteModel", req, resp, cb);
    }

    /**
     * This API is used to modify the role of a user in a workspace.
     * @param {UpdateWorkspaceUsersRolesRequest} req
     * @param {function(string, UpdateWorkspaceUsersRolesResponse):void} cb
     * @public
     */
    UpdateWorkspaceUsersRoles(req, cb) {
        let resp = new UpdateWorkspaceUsersRolesResponse();
        this.request("UpdateWorkspaceUsersRoles", req, resp, cb);
    }

    /**
     * Update folder (supports rename and move)
     * @param {UpdateFolderRequest} req
     * @param {function(string, UpdateFolderResponse):void} cb
     * @public
     */
    UpdateFolder(req, cb) {
        let resp = new UpdateFolderResponse();
        this.request("UpdateFolder", req, resp, cb);
    }

    /**
     * Deletes a workflow
     * @param {DeleteWorkflowRequest} req
     * @param {function(string, DeleteWorkflowResponse):void} cb
     * @public
     */
    DeleteWorkflow(req, cb) {
        let resp = new DeleteWorkflowResponse();
        this.request("DeleteWorkflow", req, resp, cb);
    }

    /**
     * This API is used to get the schema list.
     * @param {ListSchemasRequest} req
     * @param {function(string, ListSchemasResponse):void} cb
     * @public
     */
    ListSchemas(req, cb) {
        let resp = new ListSchemasResponse();
        this.request("ListSchemas", req, resp, cb);
    }

    /**
     * Modify the storage location
Use case: Modify the name, description, or attribute information of a storage location
Prerequisite: The storage location name must exist
Error code: MetaLakeNotFound - The storage location does not exist.
     * @param {UpdateLocationRequest} req
     * @param {function(string, UpdateLocationResponse):void} cb
     * @public
     */
    UpdateLocation(req, cb) {
        let resp = new UpdateLocationResponse();
        this.request("UpdateLocation", req, resp, cb);
    }

    /**
     * This API is used to obtain the result of an SQL script execution record.
     * @param {GetQueryRunRequest} req
     * @param {function(string, GetQueryRunResponse):void} cb
     * @public
     */
    GetQueryRun(req, cb) {
        let resp = new GetQueryRunResponse();
        this.request("GetQueryRun", req, resp, cb);
    }

    /**
     * This API is used to query the list of view names with pagination.
     * @param {ListViewNamesRequest} req
     * @param {function(string, ListViewNamesResponse):void} cb
     * @public
     */
    ListViewNames(req, cb) {
        let resp = new ListViewNamesResponse();
        this.request("ListViewNames", req, resp, cb);
    }

    /**
     * This API is used to start a compute resource.
     * @param {StartComputeRequest} req
     * @param {function(string, StartComputeResponse):void} cb
     * @public
     */
    StartCompute(req, cb) {
        let resp = new StartComputeResponse();
        this.request("StartCompute", req, resp, cb);
    }

    /**
     * Create a folder
     * @param {CreateFolderRequest} req
     * @param {function(string, CreateFolderResponse):void} cb
     * @public
     */
    CreateFolder(req, cb) {
        let resp = new CreateFolderResponse();
        this.request("CreateFolder", req, resp, cb);
    }

    /**
     * This API is used to get the table list.
     * @param {ListTablesRequest} req
     * @param {function(string, ListTablesResponse):void} cb
     * @public
     */
    ListTables(req, cb) {
        let resp = new ListTablesResponse();
        this.request("ListTables", req, resp, cb);
    }

    /**
     * This API is used to tag multiple assets in batches, process them independently by asset dimension, and support simultaneous updates of asset-level tags and field-level tags.
     * @param {BatchAttachAssetTagRequest} req
     * @param {function(string, BatchAttachAssetTagResponse):void} cb
     * @public
     */
    BatchAttachAssetTag(req, cb) {
        let resp = new BatchAttachAssetTagResponse();
        this.request("BatchAttachAssetTag", req, resp, cb);
    }

    /**
     * This API is used to obtain SQL script details.
     * @param {GetQueryRequest} req
     * @param {function(string, GetQueryResponse):void} cb
     * @public
     */
    GetQuery(req, cb) {
        let resp = new GetQueryResponse();
        this.request("GetQuery", req, resp, cb);
    }

    /**
     * This API is used to create an analysis space and bind four types of resources: TABLE, SEMANTIC_MODEL, ENTITY, and LOGICAL_VIEW. The backend validates the format of ResourceId and the validity of upstream resources by resource type. If the creation succeeds, AnalysisSpaceId is returned.
     * @param {CreateAnalysisSpaceRequest} req
     * @param {function(string, CreateAnalysisSpaceResponse):void} cb
     * @public
     */
    CreateAnalysisSpace(req, cb) {
        let resp = new CreateAnalysisSpaceResponse();
        this.request("CreateAnalysisSpace", req, resp, cb);
    }

    /**
     * This API is used to bring a semantic entity online (in YAML format).
     * @param {EnableSemanticModelRequest} req
     * @param {function(string, EnableSemanticModelResponse):void} cb
     * @public
     */
    EnableSemanticModel(req, cb) {
        let resp = new EnableSemanticModelResponse();
        this.request("EnableSemanticModel", req, resp, cb);
    }

    /**
     * This API is used to modify a console user role. This is a console-level API and can only be called in the central region: for the China site, pass in ap-guangzhou; for the international site, pass in ap-singapore. If it is called in other regions, UnsupportedRegion will be returned.
     * @param {UpdateConsoleUsersRequest} req
     * @param {function(string, UpdateConsoleUsersResponse):void} cb
     * @public
     */
    UpdateConsoleUsers(req, cb) {
        let resp = new UpdateConsoleUsersResponse();
        this.request("UpdateConsoleUsers", req, resp, cb);
    }

    /**
     * This API is used to add a workspace user group.
     * @param {AddWorkspaceGroupsRequest} req
     * @param {function(string, AddWorkspaceGroupsResponse):void} cb
     * @public
     */
    AddWorkspaceGroups(req, cb) {
        let resp = new AddWorkspaceGroupsResponse();
        this.request("AddWorkspaceGroups", req, resp, cb);
    }

    /**
     * Queries the console user group member list. This API is a console-level API and is only supported in the central region: use ap-guangzhou for the Chinese site and ap-singapore for the international site. Calls from other regions will return UnsupportedRegion.
     * @param {ListConsoleGroupUsersRequest} req
     * @param {function(string, ListConsoleGroupUsersResponse):void} cb
     * @public
     */
    ListConsoleGroupUsers(req, cb) {
        let resp = new ListConsoleGroupUsersResponse();
        this.request("ListConsoleGroupUsers", req, resp, cb);
    }

    /**
     * This API is used to create a storage location.
Use case: This API is used to create a new storage location in a data lake warehouse.
     * @param {CreateLocationRequest} req
     * @param {function(string, CreateLocationResponse):void} cb
     * @public
     */
    CreateLocation(req, cb) {
        let resp = new CreateLocationResponse();
        this.request("CreateLocation", req, resp, cb);
    }

    /**
     * Updates a workspace role
     * @param {UpdateWorkspaceRoleRequest} req
     * @param {function(string, UpdateWorkspaceRoleResponse):void} cb
     * @public
     */
    UpdateWorkspaceRole(req, cb) {
        let resp = new UpdateWorkspaceRoleResponse();
        this.request("UpdateWorkspaceRole", req, resp, cb);
    }

    /**
     * This API is used to delete a scheduled task.
     * @param {DeleteScheduledTaskRequest} req
     * @param {function(string, DeleteScheduledTaskResponse):void} cb
     * @public
     */
    DeleteScheduledTask(req, cb) {
        let resp = new DeleteScheduledTaskResponse();
        this.request("DeleteScheduledTask", req, resp, cb);
    }

    /**
     * This API is used to modify data catalog information.
Use case: Modify the comment of a data catalog. Pass the `NewComment` field as needed.
Prerequisite: The data catalog must exist.
     * @param {UpdateCatalogRequest} req
     * @param {function(string, UpdateCatalogResponse):void} cb
     * @public
     */
    UpdateCatalog(req, cb) {
        let resp = new UpdateCatalogResponse();
        this.request("UpdateCatalog", req, resp, cb);
    }

    /**
     * This API is used to modify model version information.
Use case: Modify the alias or comment of a model version. Pass the corresponding fields as needed.
Prerequisite: The model version must exist.
     * @param {UpdateModelVersionRequest} req
     * @param {function(string, UpdateModelVersionResponse):void} cb
     * @public
     */
    UpdateModelVersion(req, cb) {
        let resp = new UpdateModelVersionResponse();
        this.request("UpdateModelVersion", req, resp, cb);
    }

    /**
     * Delete a workspace.
     * @param {DeleteWorkspaceRequest} req
     * @param {function(string, DeleteWorkspaceResponse):void} cb
     * @public
     */
    DeleteWorkspace(req, cb) {
        let resp = new DeleteWorkspaceResponse();
        this.request("DeleteWorkspace", req, resp, cb);
    }

    /**
     * This API is used to modify the user group tag of a workspace.
     * @param {UpdateWorkspaceGroupsTagsRequest} req
     * @param {function(string, UpdateWorkspaceGroupsTagsResponse):void} cb
     * @public
     */
    UpdateWorkspaceGroupsTags(req, cb) {
        let resp = new UpdateWorkspaceGroupsTagsResponse();
        this.request("UpdateWorkspaceGroupsTags", req, resp, cb);
    }

    /**
     * Updating a Workflow
     * @param {UpdateWorkflowRequest} req
     * @param {function(string, UpdateWorkflowResponse):void} cb
     * @public
     */
    UpdateWorkflow(req, cb) {
        let resp = new UpdateWorkflowResponse();
        this.request("UpdateWorkflow", req, resp, cb);
    }

    /**
     * This API is used to modify a workspace. This is a console-level API and can only be called in central regions: for the China site, pass in ap-guangzhou; for the international site, pass in ap-singapore. If it is called in other regions, UnsupportedRegion will be returned.
     * @param {UpdateWorkspaceRequest} req
     * @param {function(string, UpdateWorkspaceResponse):void} cb
     * @public
     */
    UpdateWorkspace(req, cb) {
        let resp = new UpdateWorkspaceResponse();
        this.request("UpdateWorkspace", req, resp, cb);
    }

    /**
     * This API is used to modify schema information.
Use case: This API is used to modify the comment of a schema. Pass in the NewComment field as needed.
Prerequisite: The schema must exist.
     * @param {UpdateSchemaRequest} req
     * @param {function(string, UpdateSchemaResponse):void} cb
     * @public
     */
    UpdateSchema(req, cb) {
        let resp = new UpdateSchemaResponse();
        this.request("UpdateSchema", req, resp, cb);
    }

    /**
     * This API is used to obtain model details.
     * @param {GetModelRequest} req
     * @param {function(string, GetModelResponse):void} cb
     * @public
     */
    GetModel(req, cb) {
        let resp = new GetModelResponse();
        this.request("GetModel", req, resp, cb);
    }

    /**
     * This API is used to create a volume.
     * @param {CreateVolumeRequest} req
     * @param {function(string, CreateVolumeResponse):void} cb
     * @public
     */
    CreateVolume(req, cb) {
        let resp = new CreateVolumeResponse();
        this.request("CreateVolume", req, resp, cb);
    }

    /**
     * Get folder details.
     * @param {GetFolderRequest} req
     * @param {function(string, GetFolderResponse):void} cb
     * @public
     */
    GetFolder(req, cb) {
        let resp = new GetFolderResponse();
        this.request("GetFolder", req, resp, cb);
    }

    /**
     * This API is used to create an experiment. An experiment is a container for MLflow training tracking, used to hold training run records and logged models. It supports five types: MACHINE_LEARNING/CLASSIFICATION/REGRESSION/FORECASTING/AGENT. For AutoML types (classification/regression/time-series forecasting), AutoMlConf and TrainingData must also be passed in.
     * @param {CreateExperimentRequest} req
     * @param {function(string, CreateExperimentResponse):void} cb
     * @public
     */
    CreateExperiment(req, cb) {
        let resp = new CreateExperimentResponse();
        this.request("CreateExperiment", req, resp, cb);
    }

    /**
     * This API is used to update a SQL script.
     * @param {UpdateQueryRequest} req
     * @param {function(string, UpdateQueryResponse):void} cb
     * @public
     */
    UpdateQuery(req, cb) {
        let resp = new UpdateQueryResponse();
        this.request("UpdateQuery", req, resp, cb);
    }

    /**
     * Unbind workflow Bundle info
Description: This interface is semantically equivalent to Detach in the standard verb list. The name Unbind is retained for compatibility with existing product forms.
     * @param {UnbindWorkflowBundleRequest} req
     * @param {function(string, UnbindWorkflowBundleResponse):void} cb
     * @public
     */
    UnbindWorkflowBundle(req, cb) {
        let resp = new UnbindWorkflowBundleResponse();
        this.request("UnbindWorkflowBundle", req, resp, cb);
    }

    /**
     * This API is used to export semantic assets in YAML format.
     * @param {ExportSemanticModelRequest} req
     * @param {function(string, ExportSemanticModelResponse):void} cb
     * @public
     */
    ExportSemanticModel(req, cb) {
        let resp = new ExportSemanticModelResponse();
        this.request("ExportSemanticModel", req, resp, cb);
    }

    /**
     * This API is used to get model details.
     * @param {GetVolumeRequest} req
     * @param {function(string, GetVolumeResponse):void} cb
     * @public
     */
    GetVolume(req, cb) {
        let resp = new GetVolumeResponse();
        this.request("GetVolume", req, resp, cb);
    }

    /**
     * This API is used to delete an analysis space (soft delete). AnalysisSpaceId can be obtained through CreateAnalysisSpace, ListAnalysisSpaces, or GetAnalysisSpace.
     * @param {DeleteAnalysisSpaceRequest} req
     * @param {function(string, DeleteAnalysisSpaceResponse):void} cb
     * @public
     */
    DeleteAnalysisSpace(req, cb) {
        let resp = new DeleteAnalysisSpaceResponse();
        this.request("DeleteAnalysisSpace", req, resp, cb);
    }

    /**
     * This API is used to move a file to the recycle bin (soft delete) and clear the version records and execution result snapshots of the file.

**Prerequisites**
1. The file corresponding to `FileId` must exist and be in the active state;
2. The caller must have the delete permission on the file;
3. The file is not referenced by any workflow task.

**Error codes (the Module is `Studio` for all)**

| Error Code | InnerCode | Description | Suggestion |
| --- | --- | --- | --- |
| `MissingParameter.WorkspaceId` | 1030001 | `WorkspaceId` is missing. | Pass in `WorkspaceId`. |
| `MissingParameter.FileId` | 1030003 | `FileId` is missing. | Pass in `FileId`. |
| `InvalidParameterValue.FileType` | 1030102 | The value of `FileType` is not supported. | Set `FileType` to `FILE`, `NOTEBOOK_FILE`, or `SQL_FILE`. |
| `ResourceNotFound.FileNotFound` | 1030203 | The file does not exist or has been deleted. | Check `FileId`. |
| `ResourceInUse.FileReferencedByTask` | 1030204 | The file is referenced by a workflow task and cannot be deleted. | Remove the reference from the task before deleting the file. |
| `UnauthorizedOperation.FileDeleteDenied` | 1030303 | You do not have the delete permission on the file. | Contact the file owner or workspace administrator for authorization. |
| `InternalError` | 1030900 | An internal service error occurred. | Contact support with the RequestId. |
     * @param {DeleteFileRequest} req
     * @param {function(string, DeleteFileResponse):void} cb
     * @public
     */
    DeleteFile(req, cb) {
        let resp = new DeleteFileResponse();
        this.request("DeleteFile", req, resp, cb);
    }

    /**
     * This API is used to delete a view.
     * @param {DeleteViewRequest} req
     * @param {function(string, DeleteViewResponse):void} cb
     * @public
     */
    DeleteView(req, cb) {
        let resp = new DeleteViewResponse();
        this.request("DeleteView", req, resp, cb);
    }

    /**
     * This API is used to query the tag list. It supports filtering by conditions and includes pagination.
     * @param {ListTagsRequest} req
     * @param {function(string, ListTagsResponse):void} cb
     * @public
     */
    ListTags(req, cb) {
        let resp = new ListTagsResponse();
        this.request("ListTags", req, resp, cb);
    }

    /**
     * This API is used to update the role of a user group in a workspace.
     * @param {UpdateWorkspaceGroupsRolesRequest} req
     * @param {function(string, UpdateWorkspaceGroupsRolesResponse):void} cb
     * @public
     */
    UpdateWorkspaceGroupsRoles(req, cb) {
        let resp = new UpdateWorkspaceGroupsRolesResponse();
        this.request("UpdateWorkspaceGroupsRoles", req, resp, cb);
    }

    /**
     * Queries the console user list. This API is a console-level API and is only supported in the central region: use ap-guangzhou for the Chinese site and ap-singapore for the international site. Calls from other regions will return UnsupportedRegion.
     * @param {ListConsoleUsersRequest} req
     * @param {function(string, ListConsoleUsersResponse):void} cb
     * @public
     */
    ListConsoleUsers(req, cb) {
        let resp = new ListConsoleUsersResponse();
        this.request("ListConsoleUsers", req, resp, cb);
    }

    /**
     * <p>This API is used to remove console users in batches (up to 10 at a time; if any precheck fails, the entire request is rejected; during execution, a single failure does not interrupt subsequent deletions, and the final result is determined by SuccessUins/FailItems). This is a console-level API and can only be called in the central region: for the China site, pass in ap-guangzhou; for the international site, pass in ap-singapore. Calling it in other regions returns UnsupportedRegion.</p>
     * @param {RemoveConsoleUsersRequest} req
     * @param {function(string, RemoveConsoleUsersResponse):void} cb
     * @public
     */
    RemoveConsoleUsers(req, cb) {
        let resp = new RemoveConsoleUsersResponse();
        this.request("RemoveConsoleUsers", req, resp, cb);
    }

    /**
     * This API is used to stop a compute resource.
     * @param {StopComputeRequest} req
     * @param {function(string, StopComputeResponse):void} cb
     * @public
     */
    StopCompute(req, cb) {
        let resp = new StopComputeResponse();
        this.request("StopCompute", req, resp, cb);
    }

    /**
     * This API is used to query the list of analysis spaces with page-based pagination. Enterprise sharing: visible to all members in the same workspace of the enterprise. The list is sorted by creation time in descending order.
     * @param {ListAnalysisSpacesRequest} req
     * @param {function(string, ListAnalysisSpacesResponse):void} cb
     * @public
     */
    ListAnalysisSpaces(req, cb) {
        let resp = new ListAnalysisSpacesResponse();
        this.request("ListAnalysisSpaces", req, resp, cb);
    }

    /**
     * This API is used to create user groups.
     * @param {AddWorkspaceUsersRequest} req
     * @param {function(string, AddWorkspaceUsersResponse):void} cb
     * @public
     */
    AddWorkspaceUsers(req, cb) {
        let resp = new AddWorkspaceUsersResponse();
        this.request("AddWorkspaceUsers", req, resp, cb);
    }

    /**
     * Queries the console user group list. This API is a console-level API and is only supported in the central region: use ap-guangzhou for the Chinese site and ap-singapore for the international site. Calls from other regions will return UnsupportedRegion.
     * @param {ListConsoleGroupsRequest} req
     * @param {function(string, ListConsoleGroupsResponse):void} cb
     * @public
     */
    ListConsoleGroups(req, cb) {
        let resp = new ListConsoleGroupsResponse();
        this.request("ListConsoleGroups", req, resp, cb);
    }

    /**
     * This API is used to create a SQL script.
     * @param {CreateQueryRequest} req
     * @param {function(string, CreateQueryResponse):void} cb
     * @public
     */
    CreateQuery(req, cb) {
        let resp = new CreateQueryResponse();
        this.request("CreateQuery", req, resp, cb);
    }

    /**
     * This API is used to query the list of user groups in a workspace.
     * @param {ListWorkspaceGroupsRequest} req
     * @param {function(string, ListWorkspaceGroupsResponse):void} cb
     * @public
     */
    ListWorkspaceGroups(req, cb) {
        let resp = new ListWorkspaceGroupsResponse();
        this.request("ListWorkspaceGroups", req, resp, cb);
    }

    /**
     * Queries the console role list. This API is a console-level API and is only supported in the central region: use ap-guangzhou for the Chinese site and ap-singapore for the international site. Calls from other regions will return UnsupportedRegion.
     * @param {ListConsoleRolesRequest} req
     * @param {function(string, ListConsoleRolesResponse):void} cb
     * @public
     */
    ListConsoleRoles(req, cb) {
        let resp = new ListConsoleRolesResponse();
        this.request("ListConsoleRoles", req, resp, cb);
    }

    /**
     * This API is used to modify a console user group. This is a console-level API and can only be called in the central region: for the China site, pass in ap-guangzhou; for the international site, pass in ap-singapore. If it is called in other regions, UnsupportedRegion will be returned.
     * @param {UpdateConsoleGroupRequest} req
     * @param {function(string, UpdateConsoleGroupResponse):void} cb
     * @public
     */
    UpdateConsoleGroup(req, cb) {
        let resp = new UpdateConsoleGroupResponse();
        this.request("UpdateConsoleGroup", req, resp, cb);
    }

    /**
     * This API is used to delete a table.
     * @param {DeleteTableRequest} req
     * @param {function(string, DeleteTableResponse):void} cb
     * @public
     */
    DeleteTable(req, cb) {
        let resp = new DeleteTableResponse();
        this.request("DeleteTable", req, resp, cb);
    }

    /**
     * This API is used to create a workflow.
     * @param {CreateWorkflowRequest} req
     * @param {function(string, CreateWorkflowResponse):void} cb
     * @public
     */
    CreateWorkflow(req, cb) {
        let resp = new CreateWorkflowResponse();
        this.request("CreateWorkflow", req, resp, cb);
    }

    /**
     * This API is used to modify the user tag of a workspace.
This API performs a full overwrite modification: each call replaces all directly bound tags of the specified user with the Tags in the request, rather than appending incrementally.
1. If Tags (including TagId/TagValueId) are passed in: replace with this batch of tags
2. If Tags is not passed in or an empty array is passed in ("Tags": []): all directly bound tags of all users in UserUins will be cleared. This operation is irreversible, so call it with caution.
3. Multiple users will share the same batch of Tags. To modify only a single user, pass only that user in UserUins.
4. Only tags directly bound to users (Source=1) are cleared. Tags inherited from user groups (Source=2) are not affected.
     * @param {UpdateWorkspaceUsersTagsRequest} req
     * @param {function(string, UpdateWorkspaceUsersTagsResponse):void} cb
     * @public
     */
    UpdateWorkspaceUsersTags(req, cb) {
        let resp = new UpdateWorkspaceUsersTagsResponse();
        this.request("UpdateWorkspaceUsersTags", req, resp, cb);
    }

    /**
     * Rerun a workflow
     * @param {RerunWorkflowRunRequest} req
     * @param {function(string, RerunWorkflowRunResponse):void} cb
     * @public
     */
    RerunWorkflowRun(req, cb) {
        let resp = new RerunWorkflowRunResponse();
        this.request("RerunWorkflowRun", req, resp, cb);
    }

    /**
     * This API is used to revoke entity operation permissions in batches.
     * @param {RevokeEntityPermissionRequest} req
     * @param {function(string, RevokeEntityPermissionResponse):void} cb
     * @public
     */
    RevokeEntityPermission(req, cb) {
        let resp = new RevokeEntityPermissionResponse();
        this.request("RevokeEntityPermission", req, resp, cb);
    }

    /**
     * Delete a workspace role.
     * @param {DeleteWorkspaceRoleRequest} req
     * @param {function(string, DeleteWorkspaceRoleResponse):void} cb
     * @public
     */
    DeleteWorkspaceRole(req, cb) {
        let resp = new DeleteWorkspaceRoleResponse();
        this.request("DeleteWorkspaceRole", req, resp, cb);
    }

    /**
     * This API is used to query the database name list by page.
     * @param {ListSchemaNamesRequest} req
     * @param {function(string, ListSchemaNamesResponse):void} cb
     * @public
     */
    ListSchemaNames(req, cb) {
        let resp = new ListSchemaNamesResponse();
        this.request("ListSchemaNames", req, resp, cb);
    }

    /**
     * This API is used to query tag names and tag values in batches by tag ID and value ID. The results correspond to the order of the requested QueryItems.
     * @param {GetTagsRequest} req
     * @param {function(string, GetTagsResponse):void} cb
     * @public
     */
    GetTags(req, cb) {
        let resp = new GetTagsResponse();
        this.request("GetTags", req, resp, cb);
    }

    /**
     * This API is used to query workflow details.
     * @param {GetWorkflowRequest} req
     * @param {function(string, GetWorkflowResponse):void} cb
     * @public
     */
    GetWorkflow(req, cb) {
        let resp = new GetWorkflowResponse();
        this.request("GetWorkflow", req, resp, cb);
    }

    /**
     * This API is used to create a schema.
     * @param {CreateSchemaRequest} req
     * @param {function(string, CreateSchemaResponse):void} cb
     * @public
     */
    CreateSchema(req, cb) {
        let resp = new CreateSchemaResponse();
        this.request("CreateSchema", req, resp, cb);
    }

    /**
     * This API is used to obtain model information by page.
     * @param {ListModelsRequest} req
     * @param {function(string, ListModelsResponse):void} cb
     * @public
     */
    ListModels(req, cb) {
        let resp = new ListModelsResponse();
        this.request("ListModels", req, resp, cb);
    }

    /**
     * This API is used to delete a console user group. This is a console-level API and can only be called in the central region: for the China site, pass in `ap-guangzhou`; for the international site, pass in `ap-singapore`. Calling this API in other regions will return `UnsupportedRegion`.
     * @param {DeleteConsoleGroupsRequest} req
     * @param {function(string, DeleteConsoleGroupsResponse):void} cb
     * @public
     */
    DeleteConsoleGroups(req, cb) {
        let resp = new DeleteConsoleGroupsResponse();
        this.request("DeleteConsoleGroups", req, resp, cb);
    }

    /**
     * This API is used to query the workspace list. This is a console-level API and can only be called in the central region: for the China site, pass in `ap-guangzhou`; for the international site, pass in `ap-singapore`. Calling this API in other regions will return `UnsupportedRegion`.
     * @param {ListWorkspacesRequest} req
     * @param {function(string, ListWorkspacesResponse):void} cb
     * @public
     */
    ListWorkspaces(req, cb) {
        let resp = new ListWorkspacesResponse();
        this.request("ListWorkspaces", req, resp, cb);
    }

    /**
     * This API is used to obtain file metadata, optionally including file content, and supports reading historical snapshots by version.

**Prerequisites**
1. Pass in either `FileId` or `FilePath`, at least one is required. If both are passed in, `FileId` takes precedence;
2. The corresponding file must exist, and the caller must have read permission on the file;
3. If `VersionId` is passed in, the version must exist.

**Error codes (the Module for all is `Studio`)**

| Error Code | InnerCode | Description | Troubleshooting Suggestion |
| --- | --- | --- | --- |
| `MissingParameter.WorkspaceId` | 1030001 | `WorkspaceId` is missing. | Pass in `WorkspaceId`. |
| `MissingParameter.FileId` | 1030003 | Both `FileId` and `FilePath` are empty. | Pass in either `FileId` or `FilePath`, at least one is required. |
| `InvalidParameterValue.FileType` | 1030102 | The value of `FileType` is not supported. | Set `FileType` to `FILE`, `NOTEBOOK_FILE`, or `SQL_FILE`. |
| `ResourceNotFound.FileNotFound` | 1030203 | The file does not exist or has been deleted. | Check `FileId` or `FilePath`. |
| `ResourceNotFound.FileVersionNotFound` | 1030205 | The specified file version does not exist. | Check `VersionId`, or call `ListFileVersions` to obtain it. |
| `UnauthorizedOperation.FileReadDenied` | 1030304 | You do not have read permission on the file. | Contact the file owner or workspace administrator for authorization. |
| `InternalError` | 1030900 | Internal service error. | Contact support with the `RequestId`. |
     * @param {GetFileRequest} req
     * @param {function(string, GetFileResponse):void} cb
     * @public
     */
    GetFile(req, cb) {
        let resp = new GetFileResponse();
        this.request("GetFile", req, resp, cb);
    }

    /**
     * This API is used to query the data table name list by page.
     * @param {ListTableNamesRequest} req
     * @param {function(string, ListTableNamesResponse):void} cb
     * @public
     */
    ListTableNames(req, cb) {
        let resp = new ListTableNamesResponse();
        this.request("ListTableNames", req, resp, cb);
    }

    /**
     * This API is used to query view details.
     * @param {GetViewRequest} req
     * @param {function(string, GetViewResponse):void} cb
     * @public
     */
    GetView(req, cb) {
        let resp = new GetViewResponse();
        this.request("GetView", req, resp, cb);
    }

    /**
     * This API is used to query the tag information of assets in batches.
     * @param {GetAssetTagsRequest} req
     * @param {function(string, GetAssetTagsResponse):void} cb
     * @public
     */
    GetAssetTags(req, cb) {
        let resp = new GetAssetTagsResponse();
        this.request("GetAssetTags", req, resp, cb);
    }

    /**
     * This API is used to query all supported entity types and their display names.
     * @param {ListEntityTypeMetasRequest} req
     * @param {function(string, ListEntityTypeMetasResponse):void} cb
     * @public
     */
    ListEntityTypeMetas(req, cb) {
        let resp = new ListEntityTypeMetasResponse();
        this.request("ListEntityTypeMetas", req, resp, cb);
    }

    /**
     * This API is used to query the feature table list.
     * @param {ListFeatureTablesRequest} req
     * @param {function(string, ListFeatureTablesResponse):void} cb
     * @public
     */
    ListFeatureTables(req, cb) {
        let resp = new ListFeatureTablesResponse();
        this.request("ListFeatureTables", req, resp, cb);
    }

    /**
     * This API is used to create a scheduled task.
     * @param {CreateScheduledTaskRequest} req
     * @param {function(string, CreateScheduledTaskResponse):void} cb
     * @public
     */
    CreateScheduledTask(req, cb) {
        let resp = new CreateScheduledTaskResponse();
        this.request("CreateScheduledTask", req, resp, cb);
    }

    /**
     * This API is used to obtain table metadata in batches. Use case: obtain detailed metadata of tables in batches based on a list of full table names (catalogName.schemaName.tableName). Prerequisites: read permission on the corresponding workspace is required, and only tables in catalogs for which the current workspace has permissions are returned. Permission check: filter tables by obtaining authorized catalog names through getAuthedCatalogNames. Tables that are not within the permission scope are silently skipped. Limitation: FullNames supports a maximum of 20 full table names.
     * @param {GetTablesRequest} req
     * @param {function(string, GetTablesResponse):void} cb
     * @public
     */
    GetTables(req, cb) {
        let resp = new GetTablesResponse();
        this.request("GetTables", req, resp, cb);
    }

    /**
     * This API is used to update a scheduled task (PATCH semantics; only fields that need to be updated are passed in). If SkillIds/ModelId changes, the sandbox Runtime is rebuilt at the next execution. If MCPIds changes, only the prompt soft guidance is refreshed, and the Runtime is not rebuilt. For tri-state fields (SkillIds and MCPIds): if not passed in, the original values are retained; if an empty string is passed in, the values are cleared; if a non-empty value is passed in, the values are overwritten.
     * @param {UpdateScheduledTaskRequest} req
     * @param {function(string, UpdateScheduledTaskResponse):void} cb
     * @public
     */
    UpdateScheduledTask(req, cb) {
        let resp = new UpdateScheduledTaskResponse();
        this.request("UpdateScheduledTask", req, resp, cb);
    }

    /**
     * This API is used to create a workspace. This is a console-level API and can only be called in central regions: for the China site, pass in ap-guangzhou; for the international site, pass in ap-singapore. If it is called in other regions, UnsupportedRegion will be returned.
     * @param {CreateWorkspaceRequest} req
     * @param {function(string, CreateWorkspaceResponse):void} cb
     * @public
     */
    CreateWorkspace(req, cb) {
        let resp = new CreateWorkspaceResponse();
        this.request("CreateWorkspace", req, resp, cb);
    }

    /**
     * This API is used to update entity operation permissions in batches.
     * @param {UpdateEntityPermissionRequest} req
     * @param {function(string, UpdateEntityPermissionResponse):void} cb
     * @public
     */
    UpdateEntityPermission(req, cb) {
        let resp = new UpdateEntityPermissionResponse();
        this.request("UpdateEntityPermission", req, resp, cb);
    }

    /**
     * This API is used to query the list of workspace roles.
     * @param {ListWorkspaceRolesRequest} req
     * @param {function(string, ListWorkspaceRolesResponse):void} cb
     * @public
     */
    ListWorkspaceRoles(req, cb) {
        let resp = new ListWorkspaceRolesResponse();
        this.request("ListWorkspaceRoles", req, resp, cb);
    }

    /**
     * This API is used to delete a data volume.
     * @param {DeleteVolumeRequest} req
     * @param {function(string, DeleteVolumeResponse):void} cb
     * @public
     */
    DeleteVolume(req, cb) {
        let resp = new DeleteVolumeResponse();
        this.request("DeleteVolume", req, resp, cb);
    }

    /**
     * This API is used to obtain model version details.
     * @param {GetModelVersionRequest} req
     * @param {function(string, GetModelVersionResponse):void} cb
     * @public
     */
    GetModelVersion(req, cb) {
        let resp = new GetModelVersionResponse();
        this.request("GetModelVersion", req, resp, cb);
    }

    /**
     * This API is used to query the list of semantic models.
     * @param {ListSemanticModelsRequest} req
     * @param {function(string, ListSemanticModelsResponse):void} cb
     * @public
     */
    ListSemanticModels(req, cb) {
        let resp = new ListSemanticModelsResponse();
        this.request("ListSemanticModels", req, resp, cb);
    }

    /**
     * Creates a workspace role
     * @param {CreateWorkspaceRoleRequest} req
     * @param {function(string, CreateWorkspaceRoleResponse):void} cb
     * @public
     */
    CreateWorkspaceRole(req, cb) {
        let resp = new CreateWorkspaceRoleResponse();
        this.request("CreateWorkspaceRole", req, resp, cb);
    }

    /**
     * Runs the workflow
     * @param {RunWorkflowRequest} req
     * @param {function(string, RunWorkflowResponse):void} cb
     * @public
     */
    RunWorkflow(req, cb) {
        let resp = new RunWorkflowResponse();
        this.request("RunWorkflow", req, resp, cb);
    }

    /**
     * This API is used to update the basic information of an analysis space, including its name, description, and sample questions. If Name and Description are not passed in, they remain unchanged. ExampleQuestions is a required field and overwrites the existing value. To update resource binding, call UpdateAnalysisSpaceResources.
     * @param {UpdateAnalysisSpaceRequest} req
     * @param {function(string, UpdateAnalysisSpaceResponse):void} cb
     * @public
     */
    UpdateAnalysisSpace(req, cb) {
        let resp = new UpdateAnalysisSpaceResponse();
        this.request("UpdateAnalysisSpace", req, resp, cb);
    }

    /**
     * This API is used to query catalog details.
     * @param {GetCatalogRequest} req
     * @param {function(string, GetCatalogResponse):void} cb
     * @public
     */
    GetCatalog(req, cb) {
        let resp = new GetCatalogResponse();
        this.request("GetCatalog", req, resp, cb);
    }

    /**
     * This API is used to create tags and supports creating tags and their tag values in batches.
     * @param {CreateTagsRequest} req
     * @param {function(string, CreateTagsResponse):void} cb
     * @public
     */
    CreateTags(req, cb) {
        let resp = new CreateTagsResponse();
        this.request("CreateTags", req, resp, cb);
    }

    /**
     * This API is used to query the list of users in a workspace user group.
     * @param {ListWorkspaceGroupUsersRequest} req
     * @param {function(string, ListWorkspaceGroupUsersResponse):void} cb
     * @public
     */
    ListWorkspaceGroupUsers(req, cb) {
        let resp = new ListWorkspaceGroupUsersResponse();
        this.request("ListWorkspaceGroupUsers", req, resp, cb);
    }

    /**
     * This API is used to create a file (Notebook, SQL, Python, etc.) in the workspace file tree of Studio (unified development IDE). After successful creation, the complete metadata of the file is returned.

**Prerequisites**
1. The workspace corresponding to `WorkspaceId` exists, and the caller is a member of the workspace;
2. The parent folder corresponding to `ParentFolderPath` must exist, and the caller must have write permission on it (pass `/` for the root directory);
3. `FileName` must be unique within the same parent folder (including the file extension);
4. The extension of `FileName` must match `FileType` (`.ipynb` ↔ `NOTEBOOK_FILE`, `.sql` ↔ `SQL_FILE`);
5. To create a file with content, pass the content through `Storage` (for large files, use COS transfer; for small files, put the content in `Storage.Content`).
     * @param {CreateFileRequest} req
     * @param {function(string, CreateFileResponse):void} cb
     * @public
     */
    CreateFile(req, cb) {
        let resp = new CreateFileResponse();
        this.request("CreateFile", req, resp, cb);
    }

    /**
     * This API is used to publish a SQL script.
     * @param {PublishQueryRequest} req
     * @param {function(string, PublishQueryResponse):void} cb
     * @public
     */
    PublishQuery(req, cb) {
        let resp = new PublishQueryResponse();
        this.request("PublishQuery", req, resp, cb);
    }

    /**
     * This API is used to query table details.
     * @param {GetTableRequest} req
     * @param {function(string, GetTableResponse):void} cb
     * @public
     */
    GetTable(req, cb) {
        let resp = new GetTableResponse();
        this.request("GetTable", req, resp, cb);
    }

    /**
     * This API is used to delete a semantic entity (in YAML format).
     * @param {DeleteSemanticModelRequest} req
     * @param {function(string, DeleteSemanticModelResponse):void} cb
     * @public
     */
    DeleteSemanticModel(req, cb) {
        let resp = new DeleteSemanticModelResponse();
        this.request("DeleteSemanticModel", req, resp, cb);
    }

    /**
     * This API is used to query the execution record list.
     * @param {ListScheduledTaskLogsRequest} req
     * @param {function(string, ListScheduledTaskLogsResponse):void} cb
     * @public
     */
    ListScheduledTaskLogs(req, cb) {
        let resp = new ListScheduledTaskLogsResponse();
        this.request("ListScheduledTaskLogs", req, resp, cb);
    }


}
module.exports = DatabuddyClient;
