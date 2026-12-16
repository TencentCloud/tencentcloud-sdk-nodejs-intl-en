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
const OfflineLibraDBClusterRequest = models.OfflineLibraDBClusterRequest;
const DeleteClusterSaveBackupResponse = models.DeleteClusterSaveBackupResponse;
const ModifyLibraDBClusterDataSourceResponse = models.ModifyLibraDBClusterDataSourceResponse;
const UpgradeProxyVersionResponse = models.UpgradeProxyVersionResponse;
const DescribeInstanceCLSLogDeliveryResponse = models.DescribeInstanceCLSLogDeliveryResponse;
const LibraInstanceSet = models.LibraInstanceSet;
const ModifyMaintainPeriodConfigRequest = models.ModifyMaintainPeriodConfigRequest;
const DescribeRedoLogListByVaultResponse = models.DescribeRedoLogListByVaultResponse;
const BizTaskModifyInstanceParam = models.BizTaskModifyInstanceParam;
const ModifyClusterReadOnlyResponse = models.ModifyClusterReadOnlyResponse;
const DescribeVaultBackupClusterInfo = models.DescribeVaultBackupClusterInfo;
const DescribeResourcePackageDetailResponse = models.DescribeResourcePackageDetailResponse;
const ModifyLibraDBClusterDataSourceRequest = models.ModifyLibraDBClusterDataSourceRequest;
const UpgradeInstanceRequest = models.UpgradeInstanceRequest;
const SearchClusterTablesRequest = models.SearchClusterTablesRequest;
const DescribeMaintainPeriodRequest = models.DescribeMaintainPeriodRequest;
const ModifyBackupDownloadRestrictionResponse = models.ModifyBackupDownloadRestrictionResponse;
const WillDeleteItem = models.WillDeleteItem;
const TransferClusterZoneResponse = models.TransferClusterZoneResponse;
const DescribeClusterDatabaseTablesRequest = models.DescribeClusterDatabaseTablesRequest;
const ModifyClusterBinlogRedoLogAutoCopyVaultRequest = models.ModifyClusterBinlogRedoLogAutoCopyVaultRequest;
const DescribeClusterParamsResponse = models.DescribeClusterParamsResponse;
const RefundResourcePackageResponse = models.RefundResourcePackageResponse;
const ModifyInstanceNameResponse = models.ModifyInstanceNameResponse;
const DescribeParamTemplatesRequest = models.DescribeParamTemplatesRequest;
const DescribeBackupOverviewRequest = models.DescribeBackupOverviewRequest;
const DescribeAuditInstanceListResponse = models.DescribeAuditInstanceListResponse;
const DescribeVaultBackupClusterInfoResponse = models.DescribeVaultBackupClusterInfoResponse;
const DescribeSlaveZonesResponse = models.DescribeSlaveZonesResponse;
const DescribeProxiesResponse = models.DescribeProxiesResponse;
const DescribeInstanceServerlessQuotaRequest = models.DescribeInstanceServerlessQuotaRequest;
const DescribeLibraDBClustersResponse = models.DescribeLibraDBClustersResponse;
const InquirePriceMultiSpecRequest = models.InquirePriceMultiSpecRequest;
const RollbackRoGroupInfo = models.RollbackRoGroupInfo;
const CreateClustersResponse = models.CreateClustersResponse;
const ProxyConfigInfo = models.ProxyConfigInfo;
const CynosdbInstanceGrp = models.CynosdbInstanceGrp;
const ModifyInstanceParamRequest = models.ModifyInstanceParamRequest;
const ModifyInstanceUpgradeLimitDaysResponse = models.ModifyInstanceUpgradeLimitDaysResponse;
const CreateLibraDBClustersResponse = models.CreateLibraDBClustersResponse;
const DatabaseTables = models.DatabaseTables;
const UserHostPrivilege = models.UserHostPrivilege;
const StopCLSDeliveryRequest = models.StopCLSDeliveryRequest;
const OpenWanRequest = models.OpenWanRequest;
const ExportResourcePackageDeductDetailsResponse = models.ExportResourcePackageDeductDetailsResponse;
const DescribeClustersRequest = models.DescribeClustersRequest;
const DescribeSQLExecutionPlanRequest = models.DescribeSQLExecutionPlanRequest;
const OpenReadOnlyInstanceExclusiveAccessResponse = models.OpenReadOnlyInstanceExclusiveAccessResponse;
const SearchClusterDatabasesResponse = models.SearchClusterDatabasesResponse;
const CreateParamTemplateRequest = models.CreateParamTemplateRequest;
const DescribeBackupDownloadUserRestrictionRequest = models.DescribeBackupDownloadUserRestrictionRequest;
const BackupRegionAndIds = models.BackupRegionAndIds;
const DescribeClusterDetailRequest = models.DescribeClusterDetailRequest;
const CopyBackupToVaultResponse = models.CopyBackupToVaultResponse;
const ModifyResourcePackageNameRequest = models.ModifyResourcePackageNameRequest;
const UpgradeProxy = models.UpgradeProxy;
const OpenWanResponse = models.OpenWanResponse;
const OpenAIOptimizerRequest = models.OpenAIOptimizerRequest;
const BackupFileInfo = models.BackupFileInfo;
const UpgradeProxyRequest = models.UpgradeProxyRequest;
const DescribeClusterDetailDatabasesRequest = models.DescribeClusterDetailDatabasesRequest;
const DescribeBinlogDownloadUrlResponse = models.DescribeBinlogDownloadUrlResponse;
const DescribeLibraDBInstanceSpecsResponse = models.DescribeLibraDBInstanceSpecsResponse;
const SparseBackupConfig = models.SparseBackupConfig;
const SwitchClusterVpcRequest = models.SwitchClusterVpcRequest;
const CloseProxyRequest = models.CloseProxyRequest;
const CloseSSLRequest = models.CloseSSLRequest;
const CynosdbInstance = models.CynosdbInstance;
const DescribeClusterPasswordComplexityResponse = models.DescribeClusterPasswordComplexityResponse;
const DescribeAuditRuleWithInstanceIdsRequest = models.DescribeAuditRuleWithInstanceIdsRequest;
const DescribeClusterDatabasesResponse = models.DescribeClusterDatabasesResponse;
const ModifyLibraDBClusterNameRequest = models.ModifyLibraDBClusterNameRequest;
const ResetLibraDBClusterAccountPasswordResponse = models.ResetLibraDBClusterAccountPasswordResponse;
const ModifyInstanceData = models.ModifyInstanceData;
const DescribeInstanceParamsRequest = models.DescribeInstanceParamsRequest;
const ModifyBinlogSaveDaysRequest = models.ModifyBinlogSaveDaysRequest;
const ProxySpec = models.ProxySpec;
const AddInstancesResponse = models.AddInstancesResponse;
const DescribeSaveBackupClustersResponse = models.DescribeSaveBackupClustersResponse;
const BackupLimitClusterRestriction = models.BackupLimitClusterRestriction;
const SlowQueriesItem = models.SlowQueriesItem;
const MonthDay = models.MonthDay;
const ModifyLibraDBClusterAccountHostResponse = models.ModifyLibraDBClusterAccountHostResponse;
const DescribeIntegrateTaskRequest = models.DescribeIntegrateTaskRequest;
const DescribeBinlogListByVaultRequest = models.DescribeBinlogListByVaultRequest;
const ProxyGroupInfo = models.ProxyGroupInfo;
const AssociateSecurityGroupsResponse = models.AssociateSecurityGroupsResponse;
const CreateProxyEndPointRequest = models.CreateProxyEndPointRequest;
const ModifyBackupDownloadUserRestrictionResponse = models.ModifyBackupDownloadUserRestrictionResponse;
const AddLibraDBInstancesResponse = models.AddLibraDBInstancesResponse;
const AuditRuleTemplateInfo = models.AuditRuleTemplateInfo;
const DescribeParamTemplateDetailRequest = models.DescribeParamTemplateDetailRequest;
const OpenReadOnlyInstanceExclusiveAccessRequest = models.OpenReadOnlyInstanceExclusiveAccessRequest;
const AIOptimizerTaskData = models.AIOptimizerTaskData;
const DescribeRedoLogListByVaultItem = models.DescribeRedoLogListByVaultItem;
const StartCLSDeliveryResponse = models.StartCLSDeliveryResponse;
const ParamItemInfo = models.ParamItemInfo;
const UpgradeProxyResponse = models.UpgradeProxyResponse;
const DescribeClusterReadOnlyResponse = models.DescribeClusterReadOnlyResponse;
const DescribeInstanceSpecsRequest = models.DescribeInstanceSpecsRequest;
const ModifyMaintainPeriodConfigResponse = models.ModifyMaintainPeriodConfigResponse;
const DescribeProxyNodesResponse = models.DescribeProxyNodesResponse;
const CreateIntegrateClusterRequest = models.CreateIntegrateClusterRequest;
const ProxyNodeInfo = models.ProxyNodeInfo;
const DescribeZonesResponse = models.DescribeZonesResponse;
const SearchClusterTablesResponse = models.SearchClusterTablesResponse;
const ModifyParamTemplateRequest = models.ModifyParamTemplateRequest;
const OpenAuditServiceResponse = models.OpenAuditServiceResponse;
const SnapshotBackupConfig = models.SnapshotBackupConfig;
const DescribeChangedParamsAfterUpgradeResponse = models.DescribeChangedParamsAfterUpgradeResponse;
const ModifyServerlessStrategyResponse = models.ModifyServerlessStrategyResponse;
const ProxyGroupRwInfo = models.ProxyGroupRwInfo;
const ClusterServerlessQuotaConfig = models.ClusterServerlessQuotaConfig;
const DescribeAuditLogsRequest = models.DescribeAuditLogsRequest;
const InquirePriceCreateResponse = models.InquirePriceCreateResponse;
const DescribeClusterReadOnlyRequest = models.DescribeClusterReadOnlyRequest;
const DescribeIntegrateTaskResponse = models.DescribeIntegrateTaskResponse;
const CreateLibraDBClustersRequest = models.CreateLibraDBClustersRequest;
const CreateClustersRequest = models.CreateClustersRequest;
const DescribeLibraDBInstanceSpecsRequest = models.DescribeLibraDBInstanceSpecsRequest;
const CloseProxyResponse = models.CloseProxyResponse;
const DescribeResourcePackageSaleSpecRequest = models.DescribeResourcePackageSaleSpecRequest;
const UnbindClusterResourcePackagesResponse = models.UnbindClusterResourcePackagesResponse;
const DownloadLibraDBClusterListResponse = models.DownloadLibraDBClusterListResponse;
const RollBackClusterResponse = models.RollBackClusterResponse;
const OpenSSLRequest = models.OpenSSLRequest;
const DescribeVaultsRequest = models.DescribeVaultsRequest;
const CheckTransferClusterZoneResponse = models.CheckTransferClusterZoneResponse;
const DescribeClusterInstanceGrpsResponse = models.DescribeClusterInstanceGrpsResponse;
const ModifyBackupConfigResponse = models.ModifyBackupConfigResponse;
const ModifyClusterDatabaseRequest = models.ModifyClusterDatabaseRequest;
const MigrateObject = models.MigrateObject;
const DescribeServerlessStrategyResponse = models.DescribeServerlessStrategyResponse;
const InstanceCLSDeliveryInfo = models.InstanceCLSDeliveryInfo;
const InquirePriceMultiSpecResponse = models.InquirePriceMultiSpecResponse;
const DescribeRedoLogsRequest = models.DescribeRedoLogsRequest;
const LibraDBClusterSrcInfo = models.LibraDBClusterSrcInfo;
const DescribeLibraDBInstanceDetailRequest = models.DescribeLibraDBInstanceDetailRequest;
const DescribeLibraDBClusterAccountAllPrivilegesRequest = models.DescribeLibraDBClusterAccountAllPrivilegesRequest;
const DisassociateSecurityGroupsRequest = models.DisassociateSecurityGroupsRequest;
const ModifyBackupNameRequest = models.ModifyBackupNameRequest;
const ModifyLibraDBClusterAccountPrivilegeResponse = models.ModifyLibraDBClusterAccountPrivilegeResponse;
const AuditRuleFilters = models.AuditRuleFilters;
const SparseBackupConfigRsp = models.SparseBackupConfigRsp;
const DescribeClusterParamsRequest = models.DescribeClusterParamsRequest;
const DescribeVaultsItem = models.DescribeVaultsItem;
const ModifyAccountHostResponse = models.ModifyAccountHostResponse;
const DeleteCLSDeliveryRequest = models.DeleteCLSDeliveryRequest;
const DescribeLibraDBClusterAccountPrivilegesRequest = models.DescribeLibraDBClusterAccountPrivilegesRequest;
const ProxyEndPointConfigInfo = models.ProxyEndPointConfigInfo;
const CreateCLSDeliveryResponse = models.CreateCLSDeliveryResponse;
const DescribeServerlessInstanceSpecsResponse = models.DescribeServerlessInstanceSpecsResponse;
const ManualBackupData = models.ManualBackupData;
const DescribeBinlogsRequest = models.DescribeBinlogsRequest;
const DescribeSSLStatusResponse = models.DescribeSSLStatusResponse;
const InstanceAuditLogFilter = models.InstanceAuditLogFilter;
const ModifyLibraDBClusterReplicationObjectResponse = models.ModifyLibraDBClusterReplicationObjectResponse;
const UpgradeProxyVersionRequest = models.UpgradeProxyVersionRequest;
const SlaveZoneStockInfo = models.SlaveZoneStockInfo;
const ModifyProxyRwSplitRequest = models.ModifyProxyRwSplitRequest;
const DescribeResourcePackageListResponse = models.DescribeResourcePackageListResponse;
const DescribeLibraDBInstanceDetailResponse = models.DescribeLibraDBInstanceDetailResponse;
const DescribeInstanceSpecsByOperationTypeResponse = models.DescribeInstanceSpecsByOperationTypeResponse;
const ObjectTask = models.ObjectTask;
const ModifyAuditRuleTemplatesRequest = models.ModifyAuditRuleTemplatesRequest;
const CreateClustersData = models.CreateClustersData;
const SaveBackupClusterInfo = models.SaveBackupClusterInfo;
const DescribeProxiesRequest = models.DescribeProxiesRequest;
const ModifySnapBackupCrossRegionConfigRequest = models.ModifySnapBackupCrossRegionConfigRequest;
const ForwardInstanceInfo = models.ForwardInstanceInfo;
const ModifyParamItem = models.ModifyParamItem;
const AssociateSecurityGroupsRequest = models.AssociateSecurityGroupsRequest;
const ParamTemplateListInfo = models.ParamTemplateListInfo;
const CloseProxyEndPointRequest = models.CloseProxyEndPointRequest;
const LibraDBInstanceInitInfo = models.LibraDBInstanceInitInfo;
const DescribeBinlogsResponse = models.DescribeBinlogsResponse;
const OpenAIOptimizerResponse = models.OpenAIOptimizerResponse;
const AuditInstanceInfo = models.AuditInstanceInfo;
const AddClusterSlaveZoneResponse = models.AddClusterSlaveZoneResponse;
const DescribeProxySpecsResponse = models.DescribeProxySpecsResponse;
const BindClusterResourcePackagesRequest = models.BindClusterResourcePackagesRequest;
const IsolateInstanceResponse = models.IsolateInstanceResponse;
const ProxyEndPointItem = models.ProxyEndPointItem;
const CopyClusterPasswordComplexityResponse = models.CopyClusterPasswordComplexityResponse;
const DescribeClusterTransparentEncryptInfoRequest = models.DescribeClusterTransparentEncryptInfoRequest;
const ServerlessQuotaConfig = models.ServerlessQuotaConfig;
const DeleteVaultsResponse = models.DeleteVaultsResponse;
const MigrateOpt = models.MigrateOpt;
const GoodsSpec = models.GoodsSpec;
const DeleteParamTemplateRequest = models.DeleteParamTemplateRequest;
const DescribeLibraDBClusterAutoMapRuleRequest = models.DescribeLibraDBClusterAutoMapRuleRequest;
const DescribeRedoLogsResponse = models.DescribeRedoLogsResponse;
const ServerlessSpec = models.ServerlessSpec;
const ModifyBackupDownloadRestrictionRequest = models.ModifyBackupDownloadRestrictionRequest;
const DescribeClusterDetailDatabasesResponse = models.DescribeClusterDetailDatabasesResponse;
const CreateParamTemplateResponse = models.CreateParamTemplateResponse;
const LogFilter = models.LogFilter;
const UpgradeClusterVersionRequest = models.UpgradeClusterVersionRequest;
const ModifyDbVersionData = models.ModifyDbVersionData;
const DatabasePrivileges = models.DatabasePrivileges;
const DescribeLibraDBClusterTableMappingRequest = models.DescribeLibraDBClusterTableMappingRequest;
const DescribeSupportProxyVersionRequest = models.DescribeSupportProxyVersionRequest;
const DescribeProxySpecsRequest = models.DescribeProxySpecsRequest;
const ResumeServerlessRequest = models.ResumeServerlessRequest;
const InstanceNetInfo = models.InstanceNetInfo;
const ModifyClusterDatabaseResponse = models.ModifyClusterDatabaseResponse;
const InstanceParamItem = models.InstanceParamItem;
const IsolateLibraDBInstanceRequest = models.IsolateLibraDBInstanceRequest;
const DescribeVaultsResponse = models.DescribeVaultsResponse;
const TransferClusterPrepayToPostpayResponse = models.TransferClusterPrepayToPostpayResponse;
const DescribeDBSecurityGroupsRequest = models.DescribeDBSecurityGroupsRequest;
const RollbackData = models.RollbackData;
const UnbindClusterResourcePackagesRequest = models.UnbindClusterResourcePackagesRequest;
const ModifyBackupDownloadUserRestrictionRequest = models.ModifyBackupDownloadUserRestrictionRequest;
const DescribeInstanceParamsResponse = models.DescribeInstanceParamsResponse;
const SwitchClusterVpcResponse = models.SwitchClusterVpcResponse;
const DescribeZonesRequest = models.DescribeZonesRequest;
const Tag = models.Tag;
const RuleTemplateInfo = models.RuleTemplateInfo;
const StopCLSDeliveryResponse = models.StopCLSDeliveryResponse;
const PauseServerlessResponse = models.PauseServerlessResponse;
const CertDetail = models.CertDetail;
const DescribeInstanceDetailResponse = models.DescribeInstanceDetailResponse;
const ProxyZoneStockInfo = models.ProxyZoneStockInfo;
const RestartLibraDBInstanceRequest = models.RestartLibraDBInstanceRequest;
const DeleteAccountsResponse = models.DeleteAccountsResponse;
const RenewLibraDBClustersRequest = models.RenewLibraDBClustersRequest;
const CreateResourcePackageResponse = models.CreateResourcePackageResponse;
const ModifyBinlogConfigRequest = models.ModifyBinlogConfigRequest;
const ModifyLibraDBClusterNameResponse = models.ModifyLibraDBClusterNameResponse;
const DeleteLibraDBClusterAccountsRequest = models.DeleteLibraDBClusterAccountsRequest;
const SetRenewFlagResponse = models.SetRenewFlagResponse;
const CreateClusterDatabaseResponse = models.CreateClusterDatabaseResponse;
const DescribeRedoLogListByVaultRequest = models.DescribeRedoLogListByVaultRequest;
const DescribeClustersResponse = models.DescribeClustersResponse;
const DescribeBackupConfigResponse = models.DescribeBackupConfigResponse;
const AutoCopyConfig = models.AutoCopyConfig;
const DescribeParamTemplatesResponse = models.DescribeParamTemplatesResponse;
const ProxyConfig = models.ProxyConfig;
const CheckItem = models.CheckItem;
const Addr = models.Addr;
const AddServerlessRoInstancesRequest = models.AddServerlessRoInstancesRequest;
const DescribeProjectSecurityGroupsRequest = models.DescribeProjectSecurityGroupsRequest;
const ServerlessZoneStockInfo = models.ServerlessZoneStockInfo;
const DbInfo = models.DbInfo;
const DescribeBackupDownloadUrlRequest = models.DescribeBackupDownloadUrlRequest;
const InstanceAuditStatus = models.InstanceAuditStatus;
const CancelTaskRequest = models.CancelTaskRequest;
const CopyClusterPasswordComplexityRequest = models.CopyClusterPasswordComplexityRequest;
const DescribeClusterInstanceGroupsResponse = models.DescribeClusterInstanceGroupsResponse;
const CreateLibraDBClusterAccountsResponse = models.CreateLibraDBClusterAccountsResponse;
const MigrateTableItem = models.MigrateTableItem;
const CreateProxyEndPointResponse = models.CreateProxyEndPointResponse;
const DescribeSQLExecutionPlanResponse = models.DescribeSQLExecutionPlanResponse;
const NetAddr = models.NetAddr;
const DescribeClusterStorageAutoExpandRequest = models.DescribeClusterStorageAutoExpandRequest;
const DescribeBackupOverviewResponse = models.DescribeBackupOverviewResponse;
const ReplayInstanceAuditLogRequest = models.ReplayInstanceAuditLogRequest;
const ModifyClusterLevelRequest = models.ModifyClusterLevelRequest;
const MigrateDBItem = models.MigrateDBItem;
const RegionInstanceSpecInfo = models.RegionInstanceSpecInfo;
const TransferClusterPrepayToPostpayRequest = models.TransferClusterPrepayToPostpayRequest;
const ModifyAccountPrivilegesResponse = models.ModifyAccountPrivilegesResponse;
const InquirePriceCreateRequest = models.InquirePriceCreateRequest;
const ModifyLibraDBClusterAccountDescriptionRequest = models.ModifyLibraDBClusterAccountDescriptionRequest;
const ModifyAuditServiceRequest = models.ModifyAuditServiceRequest;
const DescribeLibraDBClusterDetailResponse = models.DescribeLibraDBClusterDetailResponse;
const CancelTaskResponse = models.CancelTaskResponse;
const DescribeProxyZoneStocksResponse = models.DescribeProxyZoneStocksResponse;
const ModifyClusterNameResponse = models.ModifyClusterNameResponse;
const CrossRegionBackupItem = models.CrossRegionBackupItem;
const ExportInstanceSlowQueriesRequest = models.ExportInstanceSlowQueriesRequest;
const RestartLibraDBInstanceResponse = models.RestartLibraDBInstanceResponse;
const ModifySSLRequest = models.ModifySSLRequest;
const ResumeServerlessResponse = models.ResumeServerlessResponse;
const DeleteBackupVaultResponse = models.DeleteBackupVaultResponse;
const DescribeBackupDownloadUserRestrictionResponse = models.DescribeBackupDownloadUserRestrictionResponse;
const SaleZone = models.SaleZone;
const InstanceSet = models.InstanceSet;
const ModifySnapBackupCrossRegionConfigResponse = models.ModifySnapBackupCrossRegionConfigResponse;
const SwitchProxyVpcResponse = models.SwitchProxyVpcResponse;
const ModifyLibraDBForwardConfigResponse = models.ModifyLibraDBForwardConfigResponse;
const SlaveZoneAttrItem = models.SlaveZoneAttrItem;
const DeliverSummary = models.DeliverSummary;
const DescribeChangedParamsAfterUpgradeRequest = models.DescribeChangedParamsAfterUpgradeRequest;
const CLSInfo = models.CLSInfo;
const DeleteBackupVaultRequest = models.DeleteBackupVaultRequest;
const AutoMapRule = models.AutoMapRule;
const SwitchProxyVpcRequest = models.SwitchProxyVpcRequest;
const RestartInstanceResponse = models.RestartInstanceResponse;
const DescribeInstanceServerlessQuotaResponse = models.DescribeInstanceServerlessQuotaResponse;
const DescribeBinlogSaveDaysRequest = models.DescribeBinlogSaveDaysRequest;
const DescribeClusterTransparentEncryptInfoResponse = models.DescribeClusterTransparentEncryptInfoResponse;
const ActivateInstanceResponse = models.ActivateInstanceResponse;
const IsolateClusterRequest = models.IsolateClusterRequest;
const AddInstancesRequest = models.AddInstancesRequest;
const InstanceServerlessQuotaInfo = models.InstanceServerlessQuotaInfo;
const ModifyVaultResponse = models.ModifyVaultResponse;
const CynosdbInstanceDetail = models.CynosdbInstanceDetail;
const DescribeBackupDownloadRestrictionRequest = models.DescribeBackupDownloadRestrictionRequest;
const LibraDBClusterDetail = models.LibraDBClusterDetail;
const ResourcePackage = models.ResourcePackage;
const DescribeInstanceErrorLogsRequest = models.DescribeInstanceErrorLogsRequest;
const DescribeInstanceDetailRequest = models.DescribeInstanceDetailRequest;
const Package = models.Package;
const InquirePriceModifyResponse = models.InquirePriceModifyResponse;
const DeleteAccountsRequest = models.DeleteAccountsRequest;
const OpenClusterTransparentEncryptRequest = models.OpenClusterTransparentEncryptRequest;
const ReloadBalanceProxyNodeRequest = models.ReloadBalanceProxyNodeRequest;
const DescribeAccountsResponse = models.DescribeAccountsResponse;
const RollbackTimeRange = models.RollbackTimeRange;
const CreateClusterDatabaseRequest = models.CreateClusterDatabaseRequest;
const OfflineInstanceRequest = models.OfflineInstanceRequest;
const AuditLog = models.AuditLog;
const CreateProxyResponse = models.CreateProxyResponse;
const BizTaskModifyParamsData = models.BizTaskModifyParamsData;
const InstanceInitInfo = models.InstanceInitInfo;
const Module = models.Module;
const OpenClusterTransparentEncryptResponse = models.OpenClusterTransparentEncryptResponse;
const ModifyBackupConfigRequest = models.ModifyBackupConfigRequest;
const DisassociateSecurityGroupsResponse = models.DisassociateSecurityGroupsResponse;
const DescribeClusterDatabasesRequest = models.DescribeClusterDatabasesRequest;
const OfflineLibraDBInstanceResponse = models.OfflineLibraDBInstanceResponse;
const VaultInfo = models.VaultInfo;
const RemoveClusterSlaveZoneRequest = models.RemoveClusterSlaveZoneRequest;
const ModifyResourcePackagesDeductionPriorityRequest = models.ModifyResourcePackagesDeductionPriorityRequest;
const OfflineLibraDBInstanceRequest = models.OfflineLibraDBInstanceRequest;
const DescribeRollbackTimeRangeRequest = models.DescribeRollbackTimeRangeRequest;
const InquirePriceRenewRequest = models.InquirePriceRenewRequest;
const DescribeAccountPrivilegesResponse = models.DescribeAccountPrivilegesResponse;
const DescribeLibraDBClusterAccountsRequest = models.DescribeLibraDBClusterAccountsRequest;
const ProxyInstanceWeight = models.ProxyInstanceWeight;
const CreateResourcePackageRequest = models.CreateResourcePackageRequest;
const CloseProxyEndPointResponse = models.CloseProxyEndPointResponse;
const DescribeBackupConfigRequest = models.DescribeBackupConfigRequest;
const ExchangeInstanceInfo = models.ExchangeInstanceInfo;
const DescribeAccountsRequest = models.DescribeAccountsRequest;
const DescribeVaultBackupClusterInfoRequest = models.DescribeVaultBackupClusterInfoRequest;
const DescribeRollbackTimeRangeResponse = models.DescribeRollbackTimeRangeResponse;
const DescribeBinlogListByVaultItem = models.DescribeBinlogListByVaultItem;
const BinlogRegionInfo = models.BinlogRegionInfo;
const ModifyBackupNameResponse = models.ModifyBackupNameResponse;
const SwitchClusterZoneResponse = models.SwitchClusterZoneResponse;
const ProxyConnectionPoolInfo = models.ProxyConnectionPoolInfo;
const DescribeClusterPasswordComplexityRequest = models.DescribeClusterPasswordComplexityRequest;
const QueryFilter = models.QueryFilter;
const CreateAccountsResponse = models.CreateAccountsResponse;
const CreateProxyEndPointsRequest = models.CreateProxyEndPointsRequest;
const ModifyClusterGlobalEncryptionResponse = models.ModifyClusterGlobalEncryptionResponse;
const CheckTransferClusterZoneRequest = models.CheckTransferClusterZoneRequest;
const CloseWanResponse = models.CloseWanResponse;
const ModifyProxyRwSplitResponse = models.ModifyProxyRwSplitResponse;
const DescribeInstancesResponse = models.DescribeInstancesResponse;
const SalePackageSpec = models.SalePackageSpec;
const Account = models.Account;
const ModifyResourcePackagesDeductionPriorityResponse = models.ModifyResourcePackagesDeductionPriorityResponse;
const CloseWanRequest = models.CloseWanRequest;
const AuditLogFilter = models.AuditLogFilter;
const TableMappingObject = models.TableMappingObject;
const GoodsPrice = models.GoodsPrice;
const ModifyResourcePackageClustersRequest = models.ModifyResourcePackageClustersRequest;
const RuleFilters = models.RuleFilters;
const DescribeFlowResponse = models.DescribeFlowResponse;
const CalculateBackupSaveSecExpiresRequest = models.CalculateBackupSaveSecExpiresRequest;
const ExportInstanceErrorLogsRequest = models.ExportInstanceErrorLogsRequest;
const ExplainRow = models.ExplainRow;
const DescribeLibraDBDataSourceRequest = models.DescribeLibraDBDataSourceRequest;
const ActivateInstanceRequest = models.ActivateInstanceRequest;
const ExecutionPlanDetail = models.ExecutionPlanDetail;
const DescribeLibraDBClusterTableMappingResponse = models.DescribeLibraDBClusterTableMappingResponse;
const DescribeLibraDBForwardConfigRequest = models.DescribeLibraDBForwardConfigRequest;
const CynosdbErrorLogItem = models.CynosdbErrorLogItem;
const ModifyVipVportRequest = models.ModifyVipVportRequest;
const ParamItem = models.ParamItem;
const InstanceAbility = models.InstanceAbility;
const ModifyDBInstanceSecurityGroupsResponse = models.ModifyDBInstanceSecurityGroupsResponse;
const DescribeClusterInstanceGrpsRequest = models.DescribeClusterInstanceGrpsRequest;
const DescribeResourcesByDealNameResponse = models.DescribeResourcesByDealNameResponse;
const CreateAccountsRequest = models.CreateAccountsRequest;
const DeleteAuditRuleTemplatesRequest = models.DeleteAuditRuleTemplatesRequest;
const ExportInstanceSlowQueriesResponse = models.ExportInstanceSlowQueriesResponse;
const SetInstanceServerlessQuotaRequest = models.SetInstanceServerlessQuotaRequest;
const SwitchClusterZoneRequest = models.SwitchClusterZoneRequest;
const DescribeLibraDBClusterAutoMapRuleResponse = models.DescribeLibraDBClusterAutoMapRuleResponse;
const Ability = models.Ability;
const GdnTaskInfo = models.GdnTaskInfo;
const InquirePriceModifyRequest = models.InquirePriceModifyRequest;
const BizTaskInfo = models.BizTaskInfo;
const SetInstanceServerlessQuotaResponse = models.SetInstanceServerlessQuotaResponse;
const RemoveClusterSlaveZoneResponse = models.RemoveClusterSlaveZoneResponse;
const RenewClustersRequest = models.RenewClustersRequest;
const OpenClusterReadOnlyInstanceGroupAccessResponse = models.OpenClusterReadOnlyInstanceGroupAccessResponse;
const AIOptimizerStatus = models.AIOptimizerStatus;
const QueryParamFilter = models.QueryParamFilter;
const NewAccount = models.NewAccount;
const ModifyParamsData = models.ModifyParamsData;
const CreateVaultResponse = models.CreateVaultResponse;
const BindInstanceInfo = models.BindInstanceInfo;
const DescribeAuditRuleWithInstanceIdsResponse = models.DescribeAuditRuleWithInstanceIdsResponse;
const SetLibraDBClusterRenewFlagResponse = models.SetLibraDBClusterRenewFlagResponse;
const SearchClusterDatabasesRequest = models.SearchClusterDatabasesRequest;
const ModifyProxyDescResponse = models.ModifyProxyDescResponse;
const ReplicationObject = models.ReplicationObject;
const CreateIntegrateClusterResponse = models.CreateIntegrateClusterResponse;
const DbTable = models.DbTable;
const ModifyClusterSlaveZoneResponse = models.ModifyClusterSlaveZoneResponse;
const RollbackToNewClusterRequest = models.RollbackToNewClusterRequest;
const BinlogItem = models.BinlogItem;
const ModifyProxyDescRequest = models.ModifyProxyDescRequest;
const ReloadBalanceProxyNodeResponse = models.ReloadBalanceProxyNodeResponse;
const CreateVaultRequest = models.CreateVaultRequest;
const CloseAuditServiceResponse = models.CloseAuditServiceResponse;
const SparsePeriodTime = models.SparsePeriodTime;
const ModifyParamTemplateResponse = models.ModifyParamTemplateResponse;
const ActivateLibraDBClusterResponse = models.ActivateLibraDBClusterResponse;
const BindClusterResourcePackagesResponse = models.BindClusterResourcePackagesResponse;
const LogRuleTemplateInfo = models.LogRuleTemplateInfo;
const StartCLSDeliveryRequest = models.StartCLSDeliveryRequest;
const LibraClusterSet = models.LibraClusterSet;
const CreateProxyRequest = models.CreateProxyRequest;
const DescribeBackupListByVaultItem = models.DescribeBackupListByVaultItem;
const DescribeResourcePackageSaleSpecResponse = models.DescribeResourcePackageSaleSpecResponse;
const OpenClusterReadOnlyInstanceGroupAccessRequest = models.OpenClusterReadOnlyInstanceGroupAccessRequest;
const UpgradeClusterVersionResponse = models.UpgradeClusterVersionResponse;
const QuerySimpleFilter = models.QuerySimpleFilter;
const DescribeResourcesByDealNameRequest = models.DescribeResourcesByDealNameRequest;
const DescribeLibraDBClusterAccountPrivilegesResponse = models.DescribeLibraDBClusterAccountPrivilegesResponse;
const DescribeAuditInstanceListRequest = models.DescribeAuditInstanceListRequest;
const DescribeInstanceSlowQueriesResponse = models.DescribeInstanceSlowQueriesResponse;
const GrantAccountPrivilegesResponse = models.GrantAccountPrivilegesResponse;
const CopyBackupToVaultRequest = models.CopyBackupToVaultRequest;
const CloseClusterPasswordComplexityResponse = models.CloseClusterPasswordComplexityResponse;
const DescribeBackupDownloadUrlResponse = models.DescribeBackupDownloadUrlResponse;
const TradePrice = models.TradePrice;
const DescribeBinlogConfigRequest = models.DescribeBinlogConfigRequest;
const IsolateLibraDBClusterRequest = models.IsolateLibraDBClusterRequest;
const CreateAuditRuleTemplateRequest = models.CreateAuditRuleTemplateRequest;
const ModifyClusterLevelResponse = models.ModifyClusterLevelResponse;
const PauseServerlessRequest = models.PauseServerlessRequest;
const DescribeProxyNodesRequest = models.DescribeProxyNodesRequest;
const DescribeBinlogListByVaultResponse = models.DescribeBinlogListByVaultResponse;
const CynosdbCluster = models.CynosdbCluster;
const DataSourceItem = models.DataSourceItem;
const OfflineClusterResponse = models.OfflineClusterResponse;
const ClusterTaskId = models.ClusterTaskId;
const DeleteLibraDBClusterAccountsResponse = models.DeleteLibraDBClusterAccountsResponse;
const ModifyClusterGlobalEncryptionRequest = models.ModifyClusterGlobalEncryptionRequest;
const ModifyAccountHostRequest = models.ModifyAccountHostRequest;
const DescribeFlowRequest = models.DescribeFlowRequest;
const DescribeLibraDBDataSourceResponse = models.DescribeLibraDBDataSourceResponse;
const DescribeClusterDatabaseTablesResponse = models.DescribeClusterDatabaseTablesResponse;
const ModifyAccountPrivilegesRequest = models.ModifyAccountPrivilegesRequest;
const CreateBackupRequest = models.CreateBackupRequest;
const RedoLogItem = models.RedoLogItem;
const CreateCLSDeliveryRequest = models.CreateCLSDeliveryRequest;
const DescribeMaintainPeriodResponse = models.DescribeMaintainPeriodResponse;
const DescribeBackupListResponse = models.DescribeBackupListResponse;
const DescribeResourcePackageDetailRequest = models.DescribeResourcePackageDetailRequest;
const UpgradeAnalysisInstanceVersionInfo = models.UpgradeAnalysisInstanceVersionInfo;
const ModifyClusterParamRequest = models.ModifyClusterParamRequest;
const ModifyClusterReadOnlyRequest = models.ModifyClusterReadOnlyRequest;
const OfflineInstanceResponse = models.OfflineInstanceResponse;
const CalculateBackupSaveSecExpiresResponse = models.CalculateBackupSaveSecExpiresResponse;
const ModifyClusterSlaveZoneRequest = models.ModifyClusterSlaveZoneRequest;
const DescribeInstanceErrorLogsResponse = models.DescribeInstanceErrorLogsResponse;
const Objects = models.Objects;
const DescribeSupportProxyVersionResponse = models.DescribeSupportProxyVersionResponse;
const DescribeLibraDBForwardConfigResponse = models.DescribeLibraDBForwardConfigResponse;
const ZoneStockInfo4Libra = models.ZoneStockInfo4Libra;
const DeleteClusterDatabaseResponse = models.DeleteClusterDatabaseResponse;
const CynosdbClusterDetail = models.CynosdbClusterDetail;
const ActivateLibraDBInstanceResponse = models.ActivateLibraDBInstanceResponse;
const CreateProxyEndPointsResponse = models.CreateProxyEndPointsResponse;
const RestartInstanceRequest = models.RestartInstanceRequest;
const PackageDetail = models.PackageDetail;
const BackupLimitVpcItem = models.BackupLimitVpcItem;
const DescribeLibraDBClusterAccountsResponse = models.DescribeLibraDBClusterAccountsResponse;
const BinlogConfigInfo = models.BinlogConfigInfo;
const DescribeAccountPrivilegesRequest = models.DescribeAccountPrivilegesRequest;
const DescribeInstanceSpecsByOperationTypeRequest = models.DescribeInstanceSpecsByOperationTypeRequest;
const DescribeInstanceSpecsResponse = models.DescribeInstanceSpecsResponse;
const OpenSSLResponse = models.OpenSSLResponse;
const ModifyAuditServiceResponse = models.ModifyAuditServiceResponse;
const DescribeClusterDetailResponse = models.DescribeClusterDetailResponse;
const ModifyResourcePackageClustersResponse = models.ModifyResourcePackageClustersResponse;
const BackupVolumeInfo = models.BackupVolumeInfo;
const InputAccount = models.InputAccount;
const DescribeSaveBackupClustersRequest = models.DescribeSaveBackupClustersRequest;
const DescribeLibraDBClusterAccountAllPrivilegesResponse = models.DescribeLibraDBClusterAccountAllPrivilegesResponse;
const RollBackClusterRequest = models.RollBackClusterRequest;
const ModifyClusterBinlogRedoLogAutoCopyVaultResponse = models.ModifyClusterBinlogRedoLogAutoCopyVaultResponse;
const ModifyClusterNameRequest = models.ModifyClusterNameRequest;
const InstanceAuditRule = models.InstanceAuditRule;
const DescribeLibraDBClusterDetailRequest = models.DescribeLibraDBClusterDetailRequest;
const ExchangeRoGroupInfo = models.ExchangeRoGroupInfo;
const IsolateLibraDBInstanceResponse = models.IsolateLibraDBInstanceResponse;
const DescribeLibraDBSlowLogsResponse = models.DescribeLibraDBSlowLogsResponse;
const RefundResourcePackageRequest = models.RefundResourcePackageRequest;
const DescribeBinlogDownloadUrlRequest = models.DescribeBinlogDownloadUrlRequest;
const ModifyInstanceNameRequest = models.ModifyInstanceNameRequest;
const RollbackInstanceInfo = models.RollbackInstanceInfo;
const ModifyLibraDBClusterAccountPrivilegeRequest = models.ModifyLibraDBClusterAccountPrivilegeRequest;
const DescribeProxyZoneStocksRequest = models.DescribeProxyZoneStocksRequest;
const ModifySSLResponse = models.ModifySSLResponse;
const DescribeDBSecurityGroupsResponse = models.DescribeDBSecurityGroupsResponse;
const DeleteParamTemplateResponse = models.DeleteParamTemplateResponse;
const DownloadLibraDBClusterListRequest = models.DownloadLibraDBClusterListRequest;
const ClusterInstanceDetail = models.ClusterInstanceDetail;
const CreateBackupVaultItem = models.CreateBackupVaultItem;
const ClusterSlaveData = models.ClusterSlaveData;
const OldAddrInfo = models.OldAddrInfo;
const DescribeTasksResponse = models.DescribeTasksResponse;
const OpenClusterPasswordComplexityRequest = models.OpenClusterPasswordComplexityRequest;
const DescribeAuditLogsResponse = models.DescribeAuditLogsResponse;
const PackagePriority = models.PackagePriority;
const DescribeInstancesWithinSameClusterRequest = models.DescribeInstancesWithinSameClusterRequest;
const AddLibraDBInstancesRequest = models.AddLibraDBInstancesRequest;
const ModifyBinlogConfigResponse = models.ModifyBinlogConfigResponse;
const ModifyAccountDescriptionResponse = models.ModifyAccountDescriptionResponse;
const SetRenewFlagRequest = models.SetRenewFlagRequest;
const DescribeServerlessInstanceSpecsRequest = models.DescribeServerlessInstanceSpecsRequest;
const ActivateLibraDBClusterRequest = models.ActivateLibraDBClusterRequest;
const ProxyGroup = models.ProxyGroup;
const DescribeLibraDBSlowLogsRequest = models.DescribeLibraDBSlowLogsRequest;
const AddClusterSlaveZoneRequest = models.AddClusterSlaveZoneRequest;
const CheckCreateLibraDBInstanceRequest = models.CheckCreateLibraDBInstanceRequest;
const RollbackDatabase = models.RollbackDatabase;
const DeleteLibraDBClusterRequest = models.DeleteLibraDBClusterRequest;
const DescribeTasksRequest = models.DescribeTasksRequest;
const ModifyInstanceUpgradeLimitDaysRequest = models.ModifyInstanceUpgradeLimitDaysRequest;
const ModifyLibraDBClusterAccountHostRequest = models.ModifyLibraDBClusterAccountHostRequest;
const CloseClusterPasswordComplexityRequest = models.CloseClusterPasswordComplexityRequest;
const ModifyLibraDBClusterAccountDescriptionResponse = models.ModifyLibraDBClusterAccountDescriptionResponse;
const DescribeIsolatedInstancesRequest = models.DescribeIsolatedInstancesRequest;
const ResetAccountPasswordRequest = models.ResetAccountPasswordRequest;
const CheckCreateLibraDBInstanceResponse = models.CheckCreateLibraDBInstanceResponse;
const AddServerlessRoInstancesResponse = models.AddServerlessRoInstancesResponse;
const DescribeAuditRuleTemplatesResponse = models.DescribeAuditRuleTemplatesResponse;
const DeleteClusterDatabaseRequest = models.DeleteClusterDatabaseRequest;
const ProxyZone = models.ProxyZone;
const RoAddr = models.RoAddr;
const IntegrateCreateClusterConfig = models.IntegrateCreateClusterConfig;
const DeleteBackupResponse = models.DeleteBackupResponse;
const DescribeProjectSecurityGroupsResponse = models.DescribeProjectSecurityGroupsResponse;
const DeleteLibraDBClusterResponse = models.DeleteLibraDBClusterResponse;
const ParamDetail = models.ParamDetail;
const OfflineClusterRequest = models.OfflineClusterRequest;
const ResetAccountPasswordResponse = models.ResetAccountPasswordResponse;
const CreateLibraDBClusterAccountsRequest = models.CreateLibraDBClusterAccountsRequest;
const DescribeClusterInstanceGroupsRequest = models.DescribeClusterInstanceGroupsRequest;
const OpenAuditServiceRequest = models.OpenAuditServiceRequest;
const ModifyResourcePackageNameResponse = models.ModifyResourcePackageNameResponse;
const DescribeBackupListRequest = models.DescribeBackupListRequest;
const ModifyAccountDescriptionRequest = models.ModifyAccountDescriptionRequest;
const IntegrateInstanceInfo = models.IntegrateInstanceInfo;
const SwitchClusterLogBin = models.SwitchClusterLogBin;
const TransferStoragePrepayToPostpayRequest = models.TransferStoragePrepayToPostpayRequest;
const ModifyVaultRequest = models.ModifyVaultRequest;
const ExportInstanceErrorLogsResponse = models.ExportInstanceErrorLogsResponse;
const DescribeLibraDBClustersRequest = models.DescribeLibraDBClustersRequest;
const LibraDBNodeInfo = models.LibraDBNodeInfo;
const ParamItemDetail = models.ParamItemDetail;
const GrantAccountPrivilegesRequest = models.GrantAccountPrivilegesRequest;
const IsolateClusterResponse = models.IsolateClusterResponse;
const RenewClustersResponse = models.RenewClustersResponse;
const ModifyLibraDBForwardConfigRequest = models.ModifyLibraDBForwardConfigRequest;
const BackupConfigInfo = models.BackupConfigInfo;
const RollbackTableInfo = models.RollbackTableInfo;
const RollbackProcessInfo = models.RollbackProcessInfo;
const ModifyVipVportResponse = models.ModifyVipVportResponse;
const ModifyDBInstanceSecurityGroupsRequest = models.ModifyDBInstanceSecurityGroupsRequest;
const CloseAuditServiceRequest = models.CloseAuditServiceRequest;
const ModifyLibraDBClusterReplicationObjectRequest = models.ModifyLibraDBClusterReplicationObjectRequest;
const ModifyClusterPasswordComplexityResponse = models.ModifyClusterPasswordComplexityResponse;
const AuditInstanceFilters = models.AuditInstanceFilters;
const ParamInfo = models.ParamInfo;
const TransferStoragePrepayToPostpayResponse = models.TransferStoragePrepayToPostpayResponse;
const ModifyClusterParamResponse = models.ModifyClusterParamResponse;
const SecurityGroup = models.SecurityGroup;
const SetLibraDBClusterRenewFlagRequest = models.SetLibraDBClusterRenewFlagRequest;
const ModifyClusterPasswordComplexityRequest = models.ModifyClusterPasswordComplexityRequest;
const SparseBackupConfigInfo = models.SparseBackupConfigInfo;
const BackupLimitRestriction = models.BackupLimitRestriction;
const DescribeLibraDBVersionRequest = models.DescribeLibraDBVersionRequest;
const ModifyInstanceParamResponse = models.ModifyInstanceParamResponse;
const LibraDBVersion = models.LibraDBVersion;
const DeleteVaultsRequest = models.DeleteVaultsRequest;
const TaskProgressInfo = models.TaskProgressInfo;
const ResetLibraDBClusterAccountPasswordRequest = models.ResetLibraDBClusterAccountPasswordRequest;
const TemplateParamInfo = models.TemplateParamInfo;
const CreateBackupResponse = models.CreateBackupResponse;
const DescribeLibraDBVersionResponse = models.DescribeLibraDBVersionResponse;
const DescribeInstancesWithinSameClusterResponse = models.DescribeInstancesWithinSameClusterResponse;
const RollbackToNewClusterResponse = models.RollbackToNewClusterResponse;
const LibraDBClusterSet = models.LibraDBClusterSet;
const DeleteClusterSaveBackupRequest = models.DeleteClusterSaveBackupRequest;
const DescribeSlaveZonesRequest = models.DescribeSlaveZonesRequest;
const RenewLibraDBClustersResponse = models.RenewLibraDBClustersResponse;
const ReplayInstanceAuditLogResponse = models.ReplayInstanceAuditLogResponse;
const BillingResourceInfo = models.BillingResourceInfo;
const InstanceNameWeight = models.InstanceNameWeight;
const DescribeBackupDownloadRestrictionResponse = models.DescribeBackupDownloadRestrictionResponse;
const DescribeInstanceCLSLogDeliveryRequest = models.DescribeInstanceCLSLogDeliveryRequest;
const UpgradeInstanceResponse = models.UpgradeInstanceResponse;
const IsolateLibraDBClusterResponse = models.IsolateLibraDBClusterResponse;
const CreateAuditRuleTemplateResponse = models.CreateAuditRuleTemplateResponse;
const DescribeResourcePackageListRequest = models.DescribeResourcePackageListRequest;
const TransferClusterZoneRequest = models.TransferClusterZoneRequest;
const CloseSSLResponse = models.CloseSSLResponse;
const OfflineLibraDBClusterResponse = models.OfflineLibraDBClusterResponse;
const OpenClusterPasswordComplexityResponse = models.OpenClusterPasswordComplexityResponse;
const DescribeBackupListByVaultResponse = models.DescribeBackupListByVaultResponse;
const DescribeAuditRuleTemplatesRequest = models.DescribeAuditRuleTemplatesRequest;
const InstanceSpec = models.InstanceSpec;
const IsolateInstanceRequest = models.IsolateInstanceRequest;
const ModifyServerlessStrategyRequest = models.ModifyServerlessStrategyRequest;
const DescribeBinlogConfigResponse = models.DescribeBinlogConfigResponse;
const PolicyRule = models.PolicyRule;
const RollbackTable = models.RollbackTable;
const SaleRegion = models.SaleRegion;
const DescribeSSLStatusRequest = models.DescribeSSLStatusRequest;
const ProxyVersionInfo = models.ProxyVersionInfo;
const DescribeInstanceSlowQueriesRequest = models.DescribeInstanceSlowQueriesRequest;
const DescribeIsolatedInstancesResponse = models.DescribeIsolatedInstancesResponse;
const DescribeInstancesRequest = models.DescribeInstancesRequest;
const LogicBackupConfigInfo = models.LogicBackupConfigInfo;
const CynosdbInstanceGroup = models.CynosdbInstanceGroup;
const ActivateLibraDBInstanceRequest = models.ActivateLibraDBInstanceRequest;
const ExportResourcePackageDeductDetailsRequest = models.ExportResourcePackageDeductDetailsRequest;
const ModifiableInfo = models.ModifiableInfo;
const TaskMaintainInfo = models.TaskMaintainInfo;
const DescribeServerlessStrategyRequest = models.DescribeServerlessStrategyRequest;
const TablePrivileges = models.TablePrivileges;
const DescribeClusterStorageAutoExpandResponse = models.DescribeClusterStorageAutoExpandResponse;
const DescribeBinlogSaveDaysResponse = models.DescribeBinlogSaveDaysResponse;
const ModifyLibraDBClusterProjectRequest = models.ModifyLibraDBClusterProjectRequest;
const DeleteBackupRequest = models.DeleteBackupRequest;
const ErrorLogItemExport = models.ErrorLogItemExport;
const DeleteVaultTask = models.DeleteVaultTask;
const DescribeParamTemplateDetailResponse = models.DescribeParamTemplateDetailResponse;
const ModifyBinlogSaveDaysResponse = models.ModifyBinlogSaveDaysResponse;
const ModifyLibraDBClusterProjectResponse = models.ModifyLibraDBClusterProjectResponse;
const DeleteAuditRuleTemplatesResponse = models.DeleteAuditRuleTemplatesResponse;
const ClusterReadOnlyValue = models.ClusterReadOnlyValue;
const DescribeBackupListByVaultRequest = models.DescribeBackupListByVaultRequest;
const ZoneStockInfo = models.ZoneStockInfo;
const DeleteCLSDeliveryResponse = models.DeleteCLSDeliveryResponse;
const InquirePriceRenewResponse = models.InquirePriceRenewResponse;
const ModifyAuditRuleTemplatesResponse = models.ModifyAuditRuleTemplatesResponse;


/**
 * cynosdb client
 * @class
 */
class CynosdbClient extends AbstractClient {

    constructor(credential, region, profile) {
        super("cynosdb.intl.tencentcloudapi.com", "2019-01-07", credential, region, profile);
    }
    
    /**
     * This API is used to purchase a new cluster.
     * @param {CreateIntegrateClusterRequest} req
     * @param {function(string, CreateIntegrateClusterResponse):void} cb
     * @public
     */
    CreateIntegrateCluster(req, cb) {
        let resp = new CreateIntegrateClusterResponse();
        this.request("CreateIntegrateCluster", req, resp, cb);
    }

    /**
     * This API is used to upgrade the database proxy version.
     * @param {UpgradeProxyVersionRequest} req
     * @param {function(string, UpgradeProxyVersionResponse):void} cb
     * @public
     */
    UpgradeProxyVersion(req, cb) {
        let resp = new UpgradeProxyVersionResponse();
        this.request("UpgradeProxyVersion", req, resp, cb);
    }

    /**
     * This API is used to query the instance specifications available for purchase on the purchase page.
     * @param {DescribeInstanceSpecsRequest} req
     * @param {function(string, DescribeInstanceSpecsResponse):void} cb
     * @public
     */
    DescribeInstanceSpecs(req, cb) {
        let resp = new DescribeInstanceSpecsResponse();
        this.request("DescribeInstanceSpecs", req, resp, cb);
    }

    /**
     * Replay instance audit logs
     * @param {ReplayInstanceAuditLogRequest} req
     * @param {function(string, ReplayInstanceAuditLogResponse):void} cb
     * @public
     */
    ReplayInstanceAuditLog(req, cb) {
        let resp = new ReplayInstanceAuditLogResponse();
        this.request("ReplayInstanceAuditLog", req, resp, cb);
    }

    /**
     * This API is used to modify the Binlog configuration.
     * @param {ModifyBinlogConfigRequest} req
     * @param {function(string, ModifyBinlogConfigResponse):void} cb
     * @public
     */
    ModifyBinlogConfig(req, cb) {
        let resp = new ModifyBinlogConfigResponse();
        this.request("ModifyBinlogConfig", req, resp, cb);
    }

    /**
     * This API is used to query and analyze cluster accounts.
     * @param {DescribeLibraDBClusterAccountsRequest} req
     * @param {function(string, DescribeLibraDBClusterAccountsResponse):void} cb
     * @public
     */
    DescribeLibraDBClusterAccounts(req, cb) {
        let resp = new DescribeLibraDBClusterAccountsResponse();
        this.request("DescribeLibraDBClusterAccounts", req, resp, cb);
    }

    /**
     * This API is used to create a database proxy connection point.
     * @param {CreateProxyEndPointRequest} req
     * @param {function(string, CreateProxyEndPointResponse):void} cb
     * @public
     */
    CreateProxyEndPoint(req, cb) {
        let resp = new CreateProxyEndPointResponse();
        this.request("CreateProxyEndPoint", req, resp, cb);
    }

    /**
     * This API is used to replace an SSL certificate.
     * @param {ModifySSLRequest} req
     * @param {function(string, ModifySSLResponse):void} cb
     * @public
     */
    ModifySSL(req, cb) {
        let resp = new ModifySSLResponse();
        this.request("ModifySSL", req, resp, cb);
    }

    /**
     * This API is used to create an audit rule template.
     * @param {CreateAuditRuleTemplateRequest} req
     * @param {function(string, CreateAuditRuleTemplateResponse):void} cb
     * @public
     */
    CreateAuditRuleTemplate(req, cb) {
        let resp = new CreateAuditRuleTemplateResponse();
        this.request("CreateAuditRuleTemplate", req, resp, cb);
    }

    /**
     * This API is used to modify the automatic forwarding parameters of a read-only analysis instance.
     * @param {ModifyLibraDBForwardConfigRequest} req
     * @param {function(string, ModifyLibraDBForwardConfigResponse):void} cb
     * @public
     */
    ModifyLibraDBForwardConfig(req, cb) {
        let resp = new ModifyLibraDBForwardConfigResponse();
        this.request("ModifyLibraDBForwardConfig", req, resp, cb);
    }

    /**
     * Queries binlog backups in a vault
     * @param {DescribeBinlogListByVaultRequest} req
     * @param {function(string, DescribeBinlogListByVaultResponse):void} cb
     * @public
     */
    DescribeBinlogListByVault(req, cb) {
        let resp = new DescribeBinlogListByVaultResponse();
        this.request("DescribeBinlogListByVault", req, resp, cb);
    }

    /**
     * This API is used to query the cluster information list associated with a backup safe.
     * @param {DescribeVaultBackupClusterInfoRequest} req
     * @param {function(string, DescribeVaultBackupClusterInfoResponse):void} cb
     * @public
     */
    DescribeVaultBackupClusterInfo(req, cb) {
        let resp = new DescribeVaultBackupClusterInfoResponse();
        this.request("DescribeVaultBackupClusterInfo", req, resp, cb);
    }

    /**
     * This API is used to roll back to a new cluster.
     * @param {RollbackToNewClusterRequest} req
     * @param {function(string, RollbackToNewClusterResponse):void} cb
     * @public
     */
    RollbackToNewCluster(req, cb) {
        let resp = new RollbackToNewClusterResponse();
        this.request("RollbackToNewCluster", req, resp, cb);
    }

    /**
     * This API is used to query the backup usage overview.
     * @param {DescribeBackupOverviewRequest} req
     * @param {function(string, DescribeBackupOverviewResponse):void} cb
     * @public
     */
    DescribeBackupOverview(req, cb) {
        let resp = new DescribeBackupOverviewResponse();
        this.request("DescribeBackupOverview", req, resp, cb);
    }

    /**
     * Query backup file list based on safe ID
     * @param {DescribeBackupListByVaultRequest} req
     * @param {function(string, DescribeBackupListByVaultResponse):void} cb
     * @public
     */
    DescribeBackupListByVault(req, cb) {
        let resp = new DescribeBackupListByVaultResponse();
        this.request("DescribeBackupListByVault", req, resp, cb);
    }

    /**
     * This API is used to modify the security group bound to the instance.
     * @param {ModifyDBInstanceSecurityGroupsRequest} req
     * @param {function(string, ModifyDBInstanceSecurityGroupsResponse):void} cb
     * @public
     */
    ModifyDBInstanceSecurityGroups(req, cb) {
        let resp = new ModifyDBInstanceSecurityGroupsResponse();
        this.request("ModifyDBInstanceSecurityGroups", req, resp, cb);
    }

    /**
     * This API is used to close the database audit service for a TDSQL-C MySQL instance.
     * @param {CloseAuditServiceRequest} req
     * @param {function(string, CloseAuditServiceResponse):void} cb
     * @public
     */
    CloseAuditService(req, cb) {
        let resp = new CloseAuditServiceResponse();
        this.request("CloseAuditService", req, resp, cb);
    }

    /**
     * Queries the backup vault list, supporting pagination, filtering, and sorting.
     * @param {DescribeVaultsRequest} req
     * @param {function(string, DescribeVaultsResponse):void} cb
     * @public
     */
    DescribeVaults(req, cb) {
        let resp = new DescribeVaultsResponse();
        this.request("DescribeVaults", req, resp, cb);
    }

    /**
     * Cancel to be executed tasks
     * @param {CancelTaskRequest} req
     * @param {function(string, CancelTaskResponse):void} cb
     * @public
     */
    CancelTask(req, cb) {
        let resp = new CancelTaskResponse();
        this.request("CancelTask", req, resp, cb);
    }

    /**
     * This API is used to enable the AI optimizer switch for an instance.
     * @param {OpenAIOptimizerRequest} req
     * @param {function(string, OpenAIOptimizerResponse):void} cb
     * @public
     */
    OpenAIOptimizer(req, cb) {
        let resp = new OpenAIOptimizerResponse();
        this.request("OpenAIOptimizer", req, resp, cb);
    }

    /**
     * This API is used to query supported database proxy versions.
     * @param {DescribeSupportProxyVersionRequest} req
     * @param {function(string, DescribeSupportProxyVersionResponse):void} cb
     * @public
     */
    DescribeSupportProxyVersion(req, cb) {
        let resp = new DescribeSupportProxyVersionResponse();
        this.request("DescribeSupportProxyVersion", req, resp, cb);
    }

    /**
     * Modify the configuration of a backup safe, including the name, description, retention duration, encryption key, and lock time.
     * @param {ModifyVaultRequest} req
     * @param {function(string, ModifyVaultResponse):void} cb
     * @public
     */
    ModifyVault(req, cb) {
        let resp = new ModifyVaultResponse();
        this.request("ModifyVault", req, resp, cb);
    }

    /**
     * This API is used to query the list of analysis clusters.
     * @param {DescribeLibraDBClustersRequest} req
     * @param {function(string, DescribeLibraDBClustersResponse):void} cb
     * @public
     */
    DescribeLibraDBClusters(req, cb) {
        let resp = new DescribeLibraDBClustersResponse();
        this.request("DescribeLibraDBClusters", req, resp, cb);
    }

    /**
     * Modify the configuration for automatically copying cluster Binlog and RedoLog to the safe.
     * @param {ModifyClusterBinlogRedoLogAutoCopyVaultRequest} req
     * @param {function(string, ModifyClusterBinlogRedoLogAutoCopyVaultResponse):void} cb
     * @public
     */
    ModifyClusterBinlogRedoLogAutoCopyVault(req, cb) {
        let resp = new ModifyClusterBinlogRedoLogAutoCopyVaultResponse();
        this.request("ModifyClusterBinlogRedoLogAutoCopyVault", req, resp, cb);
    }

    /**
     * Query the secondary AZ
     * @param {DescribeSlaveZonesRequest} req
     * @param {function(string, DescribeSlaveZonesResponse):void} cb
     * @public
     */
    DescribeSlaveZones(req, cb) {
        let resp = new DescribeSlaveZonesResponse();
        this.request("DescribeSlaveZones", req, resp, cb);
    }

    /**
     * This API is used to close the database proxy connection address.
     * @param {CloseProxyEndPointRequest} req
     * @param {function(string, CloseProxyEndPointResponse):void} cb
     * @public
     */
    CloseProxyEndPoint(req, cb) {
        let resp = new CloseProxyEndPointResponse();
        this.request("CloseProxyEndPoint", req, resp, cb);
    }

    /**
     * This API is used to shut down the database proxy service of a cluster.
     * @param {CloseProxyRequest} req
     * @param {function(string, CloseProxyResponse):void} cb
     * @public
     */
    CloseProxy(req, cb) {
        let resp = new CloseProxyResponse();
        this.request("CloseProxy", req, resp, cb);
    }

    /**
     * This API is used to terminate clusters.
     * @param {OfflineClusterRequest} req
     * @param {function(string, OfflineClusterResponse):void} cb
     * @public
     */
    OfflineCluster(req, cb) {
        let resp = new OfflineClusterResponse();
        this.request("OfflineCluster", req, resp, cb);
    }

    /**
     * This API is used to query database proxy specifications.
     * @param {DescribeProxySpecsRequest} req
     * @param {function(string, DescribeProxySpecsResponse):void} cb
     * @public
     */
    DescribeProxySpecs(req, cb) {
        let resp = new DescribeProxySpecsResponse();
        this.request("DescribeProxySpecs", req, resp, cb);
    }

    /**
     * Inquires about the price of changing the configuration of a prepaid cluster
     * @param {InquirePriceModifyRequest} req
     * @param {function(string, InquirePriceModifyResponse):void} cb
     * @public
     */
    InquirePriceModify(req, cb) {
        let resp = new InquirePriceModifyResponse();
        this.request("InquirePriceModify", req, resp, cb);
    }

    /**
     * This API is used to convert a standard cluster into a Serverless cluster.
     * @param {SetInstanceServerlessQuotaRequest} req
     * @param {function(string, SetInstanceServerlessQuotaResponse):void} cb
     * @public
     */
    SetInstanceServerlessQuota(req, cb) {
        let resp = new SetInstanceServerlessQuotaResponse();
        this.request("SetInstanceServerlessQuota", req, resp, cb);
    }

    /**
     * This API is used to display cluster details.
     * @param {DescribeClusterDetailRequest} req
     * @param {function(string, DescribeClusterDetailResponse):void} cb
     * @public
     */
    DescribeClusterDetail(req, cb) {
        let resp = new DescribeClusterDetailResponse();
        this.request("DescribeClusterDetail", req, resp, cb);
    }

    /**
     * This API is used to query the task list.
     * @param {DescribeTasksRequest} req
     * @param {function(string, DescribeTasksResponse):void} cb
     * @public
     */
    DescribeTasks(req, cb) {
        let resp = new DescribeTasksResponse();
        this.request("DescribeTasks", req, resp, cb);
    }

    /**
     * This API is used to obtain the backup configuration information of a specified cluster, including the full backup time period and backup file retention time.
     * @param {DescribeBackupConfigRequest} req
     * @param {function(string, DescribeBackupConfigResponse):void} cb
     * @public
     */
    DescribeBackupConfig(req, cb) {
        let resp = new DescribeBackupConfigResponse();
        this.request("DescribeBackupConfig", req, resp, cb);
    }

    /**
     * This API is used to query the download URL of a Binlog.
     * @param {DescribeBinlogDownloadUrlRequest} req
     * @param {function(string, DescribeBinlogDownloadUrlResponse):void} cb
     * @public
     */
    DescribeBinlogDownloadUrl(req, cb) {
        let resp = new DescribeBinlogDownloadUrlResponse();
        this.request("DescribeBinlogDownloadUrl", req, resp, cb);
    }

    /**
     * Deleting a TDSQL-C Analysis Cluster
     * @param {DeleteLibraDBClusterRequest} req
     * @param {function(string, DeleteLibraDBClusterResponse):void} cb
     * @public
     */
    DeleteLibraDBCluster(req, cb) {
        let resp = new DeleteLibraDBClusterResponse();
        this.request("DeleteLibraDBCluster", req, resp, cb);
    }

    /**
     * This API is used to copy the password complexity of a replication cluster.
     * @param {CopyClusterPasswordComplexityRequest} req
     * @param {function(string, CopyClusterPasswordComplexityResponse):void} cb
     * @public
     */
    CopyClusterPasswordComplexity(req, cb) {
        let resp = new CopyClusterPasswordComplexityResponse();
        this.request("CopyClusterPasswordComplexity", req, resp, cb);
    }

    /**
     * Add a read-only instance to a serverless cluster
     * @param {AddServerlessRoInstancesRequest} req
     * @param {function(string, AddServerlessRoInstancesResponse):void} cb
     * @public
     */
    AddServerlessRoInstances(req, cb) {
        let resp = new AddServerlessRoInstancesResponse();
        this.request("AddServerlessRoInstances", req, resp, cb);
    }

    /**
     * Download the analysis cluster list
     * @param {DownloadLibraDBClusterListRequest} req
     * @param {function(string, DownloadLibraDBClusterListResponse):void} cb
     * @public
     */
    DownloadLibraDBClusterList(req, cb) {
        let resp = new DownloadLibraDBClusterListResponse();
        this.request("DownloadLibraDBClusterList", req, resp, cb);
    }

    /**
     * This API is used to query the redo log list.
     * @param {DescribeRedoLogsRequest} req
     * @param {function(string, DescribeRedoLogsResponse):void} cb
     * @public
     */
    DescribeRedoLogs(req, cb) {
        let resp = new DescribeRedoLogsResponse();
        this.request("DescribeRedoLogs", req, resp, cb);
    }

    /**
     * This API is used to search the cluster database list.
     * @param {SearchClusterDatabasesRequest} req
     * @param {function(string, SearchClusterDatabasesResponse):void} cb
     * @public
     */
    SearchClusterDatabases(req, cb) {
        let resp = new SearchClusterDatabasesResponse();
        this.request("SearchClusterDatabases", req, resp, cb);
    }

    /**
     * This API is used to restore access to isolated instances.
     * @param {ActivateInstanceRequest} req
     * @param {function(string, ActivateInstanceResponse):void} cb
     * @public
     */
    ActivateInstance(req, cb) {
        let resp = new ActivateInstanceResponse();
        this.request("ActivateInstance", req, resp, cb);
    }

    /**
     * This API is used to query the proxy node list.
     * @param {DescribeProxyNodesRequest} req
     * @param {function(string, DescribeProxyNodesResponse):void} cb
     * @public
     */
    DescribeProxyNodes(req, cb) {
        let resp = new DescribeProxyNodesResponse();
        this.request("DescribeProxyNodes", req, resp, cb);
    }

    /**
     * Renew a cluster
     * @param {RenewClustersRequest} req
     * @param {function(string, RenewClustersResponse):void} cb
     * @public
     */
    RenewClusters(req, cb) {
        let resp = new RenewClustersResponse();
        this.request("RenewClusters", req, resp, cb);
    }

    /**
     * This API is used to initiate cross-AZ migration.
     * @param {TransferClusterZoneRequest} req
     * @param {function(string, TransferClusterZoneResponse):void} cb
     * @public
     */
    TransferClusterZone(req, cb) {
        let resp = new TransferClusterZoneResponse();
        this.request("TransferClusterZone", req, resp, cb);
    }

    /**
     * Isolate a TDSQL-C analysis cluster
     * @param {IsolateLibraDBClusterRequest} req
     * @param {function(string, IsolateLibraDBClusterResponse):void} cb
     * @public
     */
    IsolateLibraDBCluster(req, cb) {
        let resp = new IsolateLibraDBClusterResponse();
        this.request("IsolateLibraDBCluster", req, resp, cb);
    }

    /**
     * This API is used to unbind cloud resources from security groups in batches.
     * @param {DisassociateSecurityGroupsRequest} req
     * @param {function(string, DisassociateSecurityGroupsResponse):void} cb
     * @public
     */
    DisassociateSecurityGroups(req, cb) {
        let resp = new DisassociateSecurityGroupsResponse();
        this.request("DisassociateSecurityGroups", req, resp, cb);
    }

    /**
     * Queries cluster transparent encryption information
     * @param {DescribeClusterTransparentEncryptInfoRequest} req
     * @param {function(string, DescribeClusterTransparentEncryptInfoResponse):void} cb
     * @public
     */
    DescribeClusterTransparentEncryptInfo(req, cb) {
        let resp = new DescribeClusterTransparentEncryptInfoResponse();
        this.request("DescribeClusterTransparentEncryptInfo", req, resp, cb);
    }

    /**
     * This API is used to export slow logs of an instance.
     * @param {ExportInstanceSlowQueriesRequest} req
     * @param {function(string, ExportInstanceSlowQueriesResponse):void} cb
     * @public
     */
    ExportInstanceSlowQueries(req, cb) {
        let resp = new ExportInstanceSlowQueriesResponse();
        this.request("ExportInstanceSlowQueries", req, resp, cb);
    }

    /**
     * This API is used to delete log delivery.
     * @param {DeleteCLSDeliveryRequest} req
     * @param {function(string, DeleteCLSDeliveryResponse):void} cb
     * @public
     */
    DeleteCLSDelivery(req, cb) {
        let resp = new DeleteCLSDeliveryResponse();
        this.request("DeleteCLSDelivery", req, resp, cb);
    }

    /**
     * This API is used to query the parameter comparison for scaling.
     * @param {DescribeChangedParamsAfterUpgradeRequest} req
     * @param {function(string, DescribeChangedParamsAfterUpgradeResponse):void} cb
     * @public
     */
    DescribeChangedParamsAfterUpgrade(req, cb) {
        let resp = new DescribeChangedParamsAfterUpgradeResponse();
        this.request("DescribeChangedParamsAfterUpgrade", req, resp, cb);
    }

    /**
     * This API is used to query the permissions of an account.
     * @param {DescribeAccountPrivilegesRequest} req
     * @param {function(string, DescribeAccountPrivilegesResponse):void} cb
     * @public
     */
    DescribeAccountPrivileges(req, cb) {
        let resp = new DescribeAccountPrivilegesResponse();
        this.request("DescribeAccountPrivileges", req, resp, cb);
    }

    /**
     * This API is used to enable read-only instance group access.
     * @param {OpenClusterReadOnlyInstanceGroupAccessRequest} req
     * @param {function(string, OpenClusterReadOnlyInstanceGroupAccessResponse):void} cb
     * @public
     */
    OpenClusterReadOnlyInstanceGroupAccess(req, cb) {
        let resp = new OpenClusterReadOnlyInstanceGroupAccessResponse();
        this.request("OpenClusterReadOnlyInstanceGroupAccess", req, resp, cb);
    }

    /**
     * This API is used to disable password complexity for a cluster.
     * @param {CloseClusterPasswordComplexityRequest} req
     * @param {function(string, CloseClusterPasswordComplexityResponse):void} cb
     * @public
     */
    CloseClusterPasswordComplexity(req, cb) {
        let resp = new CloseClusterPasswordComplexityResponse();
        this.request("CloseClusterPasswordComplexity", req, resp, cb);
    }

    /**
     * This API is used to roll back a cluster.
     * @param {RollBackClusterRequest} req
     * @param {function(string, RollBackClusterResponse):void} cb
     * @public
     */
    RollBackCluster(req, cb) {
        let resp = new RollBackClusterResponse();
        this.request("RollBackCluster", req, resp, cb);
    }

    /**
     * This API is used to decommission an analysis cluster.
     * @param {OfflineLibraDBClusterRequest} req
     * @param {function(string, OfflineLibraDBClusterResponse):void} cb
     * @public
     */
    OfflineLibraDBCluster(req, cb) {
        let resp = new OfflineLibraDBClusterResponse();
        this.request("OfflineLibraDBCluster", req, resp, cb);
    }

    /**
     * This API is used to query the Binlog retention days of a cluster.
     * @param {DescribeBinlogSaveDaysRequest} req
     * @param {function(string, DescribeBinlogSaveDaysResponse):void} cb
     * @public
     */
    DescribeBinlogSaveDays(req, cb) {
        let resp = new DescribeBinlogSaveDaysResponse();
        this.request("DescribeBinlogSaveDays", req, resp, cb);
    }

    /**
     * This API is used to search the cluster data table list.
     * @param {SearchClusterTablesRequest} req
     * @param {function(string, SearchClusterTablesResponse):void} cb
     * @public
     */
    SearchClusterTables(req, cb) {
        let resp = new SearchClusterTablesResponse();
        this.request("SearchClusterTables", req, resp, cb);
    }

    /**
     * This API is used to query instance group information. This API is deprecated. DescribeClusterInstanceGroups is recommended.
     * @param {DescribeClusterInstanceGrpsRequest} req
     * @param {function(string, DescribeClusterInstanceGrpsResponse):void} cb
     * @public
     */
    DescribeClusterInstanceGrps(req, cb) {
        let resp = new DescribeClusterInstanceGrpsResponse();
        this.request("DescribeClusterInstanceGrps", req, resp, cb);
    }

    /**
     * This API is used to query the recycle bin instance list.
     * @param {DescribeIsolatedInstancesRequest} req
     * @param {function(string, DescribeIsolatedInstancesResponse):void} cb
     * @public
     */
    DescribeIsolatedInstances(req, cb) {
        let resp = new DescribeIsolatedInstancesResponse();
        this.request("DescribeIsolatedInstances", req, resp, cb);
    }

    /**
     * This API is used to modify the sync objects of an analysis cluster.
     * @param {ModifyLibraDBClusterReplicationObjectRequest} req
     * @param {function(string, ModifyLibraDBClusterReplicationObjectResponse):void} cb
     * @public
     */
    ModifyLibraDBClusterReplicationObject(req, cb) {
        let resp = new ModifyLibraDBClusterReplicationObjectResponse();
        this.request("ModifyLibraDBClusterReplicationObject", req, resp, cb);
    }

    /**
     * This API is used to modify cluster names.
     * @param {ModifyClusterNameRequest} req
     * @param {function(string, ModifyClusterNameResponse):void} cb
     * @public
     */
    ModifyClusterName(req, cb) {
        let resp = new ModifyClusterNameResponse();
        this.request("ModifyClusterName", req, resp, cb);
    }

    /**
     * Modify the analytical cluster name
     * @param {ModifyLibraDBClusterNameRequest} req
     * @param {function(string, ModifyLibraDBClusterNameResponse):void} cb
     * @public
     */
    ModifyLibraDBClusterName(req, cb) {
        let resp = new ModifyLibraDBClusterNameResponse();
        this.request("ModifyLibraDBClusterName", req, resp, cb);
    }

    /**
     * This API is used to configure read-write separation for database proxy.
     * @param {ModifyProxyRwSplitRequest} req
     * @param {function(string, ModifyProxyRwSplitResponse):void} cb
     * @public
     */
    ModifyProxyRwSplit(req, cb) {
        let resp = new ModifyProxyRwSplitResponse();
        this.request("ModifyProxyRwSplit", req, resp, cb);
    }

    /**
     * Renews an analysis cluster
     * @param {RenewLibraDBClustersRequest} req
     * @param {function(string, RenewLibraDBClustersResponse):void} cb
     * @public
     */
    RenewLibraDBClusters(req, cb) {
        let resp = new RenewLibraDBClustersResponse();
        this.request("RenewLibraDBClusters", req, resp, cb);
    }

    /**
     * This API is used to view advanced mapping rules for an analysis cluster.
     * @param {DescribeLibraDBClusterAutoMapRuleRequest} req
     * @param {function(string, DescribeLibraDBClusterAutoMapRuleResponse):void} cb
     * @public
     */
    DescribeLibraDBClusterAutoMapRule(req, cb) {
        let resp = new DescribeLibraDBClusterAutoMapRuleResponse();
        this.request("DescribeLibraDBClusterAutoMapRule", req, resp, cb);
    }

    /**
     * This API is used to modify the ip and port of an instance group.
     * @param {ModifyVipVportRequest} req
     * @param {function(string, ModifyVipVportResponse):void} cb
     * @public
     */
    ModifyVipVport(req, cb) {
        let resp = new ModifyVipVportResponse();
        this.request("ModifyVipVport", req, resp, cb);
    }

    /**
     * This API is used to delete a user-created parameter template.
     * @param {DeleteParamTemplateRequest} req
     * @param {function(string, DeleteParamTemplateResponse):void} cb
     * @public
     */
    DeleteParamTemplate(req, cb) {
        let resp = new DeleteParamTemplateResponse();
        this.request("DeleteParamTemplate", req, resp, cb);
    }

    /**
     * This API is used to modify the description of a database proxy.
     * @param {ModifyProxyDescRequest} req
     * @param {function(string, ModifyProxyDescResponse):void} cb
     * @public
     */
    ModifyProxyDesc(req, cb) {
        let resp = new ModifyProxyDescResponse();
        this.request("ModifyProxyDesc", req, resp, cb);
    }

    /**
     * This API is used to create a parameter template.
     * @param {CreateParamTemplateRequest} req
     * @param {function(string, CreateParamTemplateResponse):void} cb
     * @public
     */
    CreateParamTemplate(req, cb) {
        let resp = new CreateParamTemplateResponse();
        this.request("CreateParamTemplate", req, resp, cb);
    }

    /**
     * This API is used to modify the replica AZ of a cluster.
     * @param {ModifyClusterSlaveZoneRequest} req
     * @param {function(string, ModifyClusterSlaveZoneResponse):void} cb
     * @public
     */
    ModifyClusterSlaveZone(req, cb) {
        let resp = new ModifyClusterSlaveZoneResponse();
        this.request("ModifyClusterSlaveZone", req, resp, cb);
    }

    /**
     * This API is used to modify the binding relationship between a resource package and clusters.
     * @param {ModifyResourcePackageClustersRequest} req
     * @param {function(string, ModifyResourcePackageClustersResponse):void} cb
     * @public
     */
    ModifyResourcePackageClusters(req, cb) {
        let resp = new ModifyResourcePackageClustersResponse();
        this.request("ModifyResourcePackageClusters", req, resp, cb);
    }

    /**
     * This API is used to modify or enable cluster password complexity.
     * @param {ModifyClusterPasswordComplexityRequest} req
     * @param {function(string, ModifyClusterPasswordComplexityResponse):void} cb
     * @public
     */
    ModifyClusterPasswordComplexity(req, cb) {
        let resp = new ModifyClusterPasswordComplexityResponse();
        this.request("ModifyClusterPasswordComplexity", req, resp, cb);
    }

    /**
     * Set whether to renew a TDSQL-C analysis cluster
     * @param {SetLibraDBClusterRenewFlagRequest} req
     * @param {function(string, SetLibraDBClusterRenewFlagResponse):void} cb
     * @public
     */
    SetLibraDBClusterRenewFlag(req, cb) {
        let resp = new SetLibraDBClusterRenewFlagResponse();
        this.request("SetLibraDBClusterRenewFlag", req, resp, cb);
    }

    /**
     * This API is used to create a manual backup for a cluster.
     * @param {CreateBackupRequest} req
     * @param {function(string, CreateBackupResponse):void} cb
     * @public
     */
    CreateBackup(req, cb) {
        let resp = new CreateBackupResponse();
        this.request("CreateBackup", req, resp, cb);
    }

    /**
     * This API is used to destroy an instance.
     * @param {OfflineInstanceRequest} req
     * @param {function(string, OfflineInstanceResponse):void} cb
     * @public
     */
    OfflineInstance(req, cb) {
        let resp = new OfflineInstanceResponse();
        this.request("OfflineInstance", req, resp, cb);
    }

    /**
     * This API is used to isolate a cluster.
     * @param {IsolateClusterRequest} req
     * @param {function(string, IsolateClusterResponse):void} cb
     * @public
     */
    IsolateCluster(req, cb) {
        let resp = new IsolateClusterResponse();
        this.request("IsolateCluster", req, resp, cb);
    }

    /**
     * This API is used to query the instance list under the same cluster.
     * @param {DescribeInstancesWithinSameClusterRequest} req
     * @param {function(string, DescribeInstancesWithinSameClusterResponse):void} cb
     * @public
     */
    DescribeInstancesWithinSameCluster(req, cb) {
        let resp = new DescribeInstancesWithinSameClusterResponse();
        this.request("DescribeInstancesWithinSameCluster", req, resp, cb);
    }

    /**
     * This API is used to reboot an instance.
     * @param {RestartInstanceRequest} req
     * @param {function(string, RestartInstanceResponse):void} cb
     * @public
     */
    RestartInstance(req, cb) {
        let resp = new RestartInstanceResponse();
        this.request("RestartInstance", req, resp, cb);
    }

    /**
     * This API is used to upgrade the database proxy configuration.
     * @param {UpgradeProxyRequest} req
     * @param {function(string, UpgradeProxyResponse):void} cb
     * @public
     */
    UpgradeProxy(req, cb) {
        let resp = new UpgradeProxyResponse();
        this.request("UpgradeProxy", req, resp, cb);
    }

    /**
     * This API is used to query the list of supported versions for the read-only analysis engine.
     * @param {DescribeLibraDBVersionRequest} req
     * @param {function(string, DescribeLibraDBVersionResponse):void} cb
     * @public
     */
    DescribeLibraDBVersion(req, cb) {
        let resp = new DescribeLibraDBVersionResponse();
        this.request("DescribeLibraDBVersion", req, resp, cb);
    }

    /**
     * This API is used to describe clusters.
     * @param {DescribeClustersRequest} req
     * @param {function(string, DescribeClustersResponse):void} cb
     * @public
     */
    DescribeClusters(req, cb) {
        let resp = new DescribeClustersResponse();
        this.request("DescribeClusters", req, resp, cb);
    }

    /**
     * This API is used to disable the log delivery feature.
     * @param {StopCLSDeliveryRequest} req
     * @param {function(string, StopCLSDeliveryResponse):void} cb
     * @public
     */
    StopCLSDelivery(req, cb) {
        let resp = new StopCLSDeliveryResponse();
        this.request("StopCLSDelivery", req, resp, cb);
    }

    /**
     * This API is used to disable public network.
     * @param {CloseWanRequest} req
     * @param {function(string, CloseWanResponse):void} cb
     * @public
     */
    CloseWan(req, cb) {
        let resp = new CloseWanResponse();
        this.request("CloseWan", req, resp, cb);
    }

    /**
     * This API is used to query project security group information.
     * @param {DescribeProjectSecurityGroupsRequest} req
     * @param {function(string, DescribeProjectSecurityGroupsResponse):void} cb
     * @public
     */
    DescribeProjectSecurityGroups(req, cb) {
        let resp = new DescribeProjectSecurityGroupsResponse();
        this.request("DescribeProjectSecurityGroups", req, resp, cb);
    }

    /**
     * This API is used to modify account authorization for a database.
     * @param {ModifyClusterDatabaseRequest} req
     * @param {function(string, ModifyClusterDatabaseResponse):void} cb
     * @public
     */
    ModifyClusterDatabase(req, cb) {
        let resp = new ModifyClusterDatabaseResponse();
        this.request("ModifyClusterDatabase", req, resp, cb);
    }

    /**
     * This API is used to modify an audit rule template.
     * @param {ModifyAuditRuleTemplatesRequest} req
     * @param {function(string, ModifyAuditRuleTemplatesResponse):void} cb
     * @public
     */
    ModifyAuditRuleTemplates(req, cb) {
        let resp = new ModifyAuditRuleTemplatesResponse();
        this.request("ModifyAuditRuleTemplates", req, resp, cb);
    }

    /**
     * This API is used to query the default backup download access restrictions for user-level settings in the current region.
     * @param {DescribeBackupDownloadUserRestrictionRequest} req
     * @param {function(string, DescribeBackupDownloadUserRestrictionResponse):void} cb
     * @public
     */
    DescribeBackupDownloadUserRestriction(req, cb) {
        let resp = new DescribeBackupDownloadUserRestrictionResponse();
        this.request("DescribeBackupDownloadUserRestriction", req, resp, cb);
    }

    /**
     * This API is used to modify user parameter templates.
     * @param {ModifyParamTemplateRequest} req
     * @param {function(string, ModifyParamTemplateResponse):void} cb
     * @public
     */
    ModifyParamTemplate(req, cb) {
        let resp = new ModifyParamTemplateResponse();
        this.request("ModifyParamTemplate", req, resp, cb);
    }

    /**
     * This API is used to query order associated instances.
     * @param {DescribeResourcesByDealNameRequest} req
     * @param {function(string, DescribeResourcesByDealNameResponse):void} cb
     * @public
     */
    DescribeResourcesByDealName(req, cb) {
        let resp = new DescribeResourcesByDealNameResponse();
        this.request("DescribeResourcesByDealName", req, resp, cb);
    }

    /**
     * Modify the deduction priority of bound resource packages.
     * @param {ModifyResourcePackagesDeductionPriorityRequest} req
     * @param {function(string, ModifyResourcePackagesDeductionPriorityResponse):void} cb
     * @public
     */
    ModifyResourcePackagesDeductionPriority(req, cb) {
        let resp = new ModifyResourcePackagesDeductionPriorityResponse();
        this.request("ModifyResourcePackagesDeductionPriority", req, resp, cb);
    }

    /**
     * This API is used to query the instance parameter list.
     * @param {DescribeInstanceParamsRequest} req
     * @param {function(string, DescribeInstanceParamsResponse):void} cb
     * @public
     */
    DescribeInstanceParams(req, cb) {
        let resp = new DescribeInstanceParamsResponse();
        this.request("DescribeInstanceParams", req, resp, cb);
    }

    /**
     * This API is used to modify the account description of an analysis cluster.
     * @param {ModifyLibraDBClusterAccountDescriptionRequest} req
     * @param {function(string, ModifyLibraDBClusterAccountDescriptionResponse):void} cb
     * @public
     */
    ModifyLibraDBClusterAccountDescription(req, cb) {
        let resp = new ModifyLibraDBClusterAccountDescriptionResponse();
        this.request("ModifyLibraDBClusterAccountDescription", req, resp, cb);
    }

    /**
     * This API is used to query the slow log details of an instance. Subject to platform return size limits, return results may be truncated if they are too large.
     * @param {DescribeInstanceSlowQueriesRequest} req
     * @param {function(string, DescribeInstanceSlowQueriesResponse):void} cb
     * @public
     */
    DescribeInstanceSlowQueries(req, cb) {
        let resp = new DescribeInstanceSlowQueriesResponse();
        this.request("DescribeInstanceSlowQueries", req, resp, cb);
    }

    /**
     * This API is used to query regional inventory for database proxy.
     * @param {DescribeProxyZoneStocksRequest} req
     * @param {function(string, DescribeProxyZoneStocksResponse):void} cb
     * @public
     */
    DescribeProxyZoneStocks(req, cb) {
        let resp = new DescribeProxyZoneStocksResponse();
        this.request("DescribeProxyZoneStocks", req, resp, cb);
    }

    /**
     * This API is used to query user parameter template details.
     * @param {DescribeParamTemplateDetailRequest} req
     * @param {function(string, DescribeParamTemplateDetailResponse):void} cb
     * @public
     */
    DescribeParamTemplateDetail(req, cb) {
        let resp = new DescribeParamTemplateDetailResponse();
        this.request("DescribeParamTemplateDetail", req, resp, cb);
    }

    /**
     * This API is used to obtain the cluster database list.
     * @param {DescribeClusterDatabasesRequest} req
     * @param {function(string, DescribeClusterDatabasesResponse):void} cb
     * @public
     */
    DescribeClusterDatabases(req, cb) {
        let resp = new DescribeClusterDatabasesResponse();
        this.request("DescribeClusterDatabases", req, resp, cb);
    }

    /**
     * This API is used to modify cluster parameters.
     * @param {ModifyClusterParamRequest} req
     * @param {function(string, ModifyClusterParamResponse):void} cb
     * @public
     */
    ModifyClusterParam(req, cb) {
        let resp = new ModifyClusterParamResponse();
        this.request("ModifyClusterParam", req, resp, cb);
    }

    /**
     * This API is used to create a cluster.
     * @param {CreateClustersRequest} req
     * @param {function(string, CreateClustersResponse):void} cb
     * @public
     */
    CreateClusters(req, cb) {
        let resp = new CreateClustersResponse();
        this.request("CreateClusters", req, resp, cb);
    }

    /**
     * This API is used to modify the download source limits for backup files of a user in the current region. It can be set to allow downloads from both private and public networks, only from a private network, or from designated VPCs and IPs within a private network.
     * @param {ModifyBackupDownloadUserRestrictionRequest} req
     * @param {function(string, ModifyBackupDownloadUserRestrictionResponse):void} cb
     * @public
     */
    ModifyBackupDownloadUserRestriction(req, cb) {
        let resp = new ModifyBackupDownloadUserRestrictionResponse();
        this.request("ModifyBackupDownloadUserRestriction", req, resp, cb);
    }

    /**
     * This API is used to create user accounts.
     * @param {CreateAccountsRequest} req
     * @param {function(string, CreateAccountsResponse):void} cb
     * @public
     */
    CreateAccounts(req, cb) {
        let resp = new CreateAccountsResponse();
        this.request("CreateAccounts", req, resp, cb);
    }

    /**
     * This API is used to convert a prepaid cluster to a postpaid cluster.
     * @param {TransferClusterPrepayToPostpayRequest} req
     * @param {function(string, TransferClusterPrepayToPostpayResponse):void} cb
     * @public
     */
    TransferClusterPrepayToPostpay(req, cb) {
        let resp = new TransferClusterPrepayToPostpayResponse();
        this.request("TransferClusterPrepayToPostpay", req, resp, cb);
    }

    /**
     * This API is used to create a resource package.
     * @param {CreateResourcePackageRequest} req
     * @param {function(string, CreateResourcePackageResponse):void} cb
     * @public
     */
    CreateResourcePackage(req, cb) {
        let resp = new CreateResourcePackageResponse();
        this.request("CreateResourcePackage", req, resp, cb);
    }

    /**
     * This API is used to query the permissions of a cluster account.
     * @param {DescribeLibraDBClusterAccountPrivilegesRequest} req
     * @param {function(string, DescribeLibraDBClusterAccountPrivilegesResponse):void} cb
     * @public
     */
    DescribeLibraDBClusterAccountPrivileges(req, cb) {
        let resp = new DescribeLibraDBClusterAccountPrivilegesResponse();
        this.request("DescribeLibraDBClusterAccountPrivileges", req, resp, cb);
    }

    /**
     * This API is used to delete a database.
     * @param {DeleteClusterDatabaseRequest} req
     * @param {function(string, DeleteClusterDatabaseResponse):void} cb
     * @public
     */
    DeleteClusterDatabase(req, cb) {
        let resp = new DeleteClusterDatabaseResponse();
        this.request("DeleteClusterDatabase", req, resp, cb);
    }

    /**
     * This API is used to switch the primary and secondary AZs of a cluster.
     * @param {SwitchClusterZoneRequest} req
     * @param {function(string, SwitchClusterZoneResponse):void} cb
     * @public
     */
    SwitchClusterZone(req, cb) {
        let resp = new SwitchClusterZoneResponse();
        this.request("SwitchClusterZone", req, resp, cb);
    }

    /**
     * This API is used to delete cluster accounts.
     * @param {DeleteLibraDBClusterAccountsRequest} req
     * @param {function(string, DeleteLibraDBClusterAccountsResponse):void} cb
     * @public
     */
    DeleteLibraDBClusterAccounts(req, cb) {
        let resp = new DeleteLibraDBClusterAccountsResponse();
        this.request("DeleteLibraDBClusterAccounts", req, resp, cb);
    }

    /**
     * This API is used to modify the maintenance time configuration.
     * @param {ModifyMaintainPeriodConfigRequest} req
     * @param {function(string, ModifyMaintainPeriodConfigResponse):void} cb
     * @public
     */
    ModifyMaintainPeriodConfig(req, cb) {
        let resp = new ModifyMaintainPeriodConfigResponse();
        this.request("ModifyMaintainPeriodConfig", req, resp, cb);
    }

    /**
     * This API is used to isolate a read-only analysis engine instance.
     * @param {IsolateLibraDBInstanceRequest} req
     * @param {function(string, IsolateLibraDBInstanceResponse):void} cb
     * @public
     */
    IsolateLibraDBInstance(req, cb) {
        let resp = new IsolateLibraDBInstanceResponse();
        this.request("IsolateLibraDBInstance", req, resp, cb);
    }

    /**
     * This API is used to add instances to a cluster.
     * @param {AddInstancesRequest} req
     * @param {function(string, AddInstancesResponse):void} cb
     * @public
     */
    AddInstances(req, cb) {
        let resp = new AddInstancesResponse();
        this.request("AddInstances", req, resp, cb);
    }

    /**
     * This API is used to resume a serverless cluster.
     * @param {ResumeServerlessRequest} req
     * @param {function(string, ResumeServerlessResponse):void} cb
     * @public
     */
    ResumeServerless(req, cb) {
        let resp = new ResumeServerlessResponse();
        this.request("ResumeServerless", req, resp, cb);
    }

    /**
     * This API is used to modify the upgrade time limit for the kernel minor version of an instance.
     * @param {ModifyInstanceUpgradeLimitDaysRequest} req
     * @param {function(string, ModifyInstanceUpgradeLimitDaysResponse):void} cb
     * @public
     */
    ModifyInstanceUpgradeLimitDays(req, cb) {
        let resp = new ModifyInstanceUpgradeLimitDaysResponse();
        this.request("ModifyInstanceUpgradeLimitDays", req, resp, cb);
    }

    /**
     * This API is used to delete user accounts.
     * @param {DeleteAccountsRequest} req
     * @param {function(string, DeleteAccountsResponse):void} cb
     * @public
     */
    DeleteAccounts(req, cb) {
        let resp = new DeleteAccountsResponse();
        this.request("DeleteAccounts", req, resp, cb);
    }

    /**
     * This API is used to modify account permissions of an analysis cluster.
     * @param {ModifyLibraDBClusterAccountPrivilegeRequest} req
     * @param {function(string, ModifyLibraDBClusterAccountPrivilegeResponse):void} cb
     * @public
     */
    ModifyLibraDBClusterAccountPrivilege(req, cb) {
        let resp = new ModifyLibraDBClusterAccountPrivilegeResponse();
        this.request("ModifyLibraDBClusterAccountPrivilege", req, resp, cb);
    }

    /**
     * Query instance specifications according to the operation type.
     * @param {DescribeInstanceSpecsByOperationTypeRequest} req
     * @param {function(string, DescribeInstanceSpecsByOperationTypeResponse):void} cb
     * @public
     */
    DescribeInstanceSpecsByOperationType(req, cb) {
        let resp = new DescribeInstanceSpecsByOperationTypeResponse();
        this.request("DescribeInstanceSpecsByOperationType", req, resp, cb);
    }

    /**
     * Enable transparent encryption for the cluster.
     * @param {OpenClusterTransparentEncryptRequest} req
     * @param {function(string, OpenClusterTransparentEncryptResponse):void} cb
     * @public
     */
    OpenClusterTransparentEncrypt(req, cb) {
        let resp = new OpenClusterTransparentEncryptResponse();
        this.request("OpenClusterTransparentEncrypt", req, resp, cb);
    }

    /**
     * Modifies the project ID of an analysis cluster
     * @param {ModifyLibraDBClusterProjectRequest} req
     * @param {function(string, ModifyLibraDBClusterProjectResponse):void} cb
     * @public
     */
    ModifyLibraDBClusterProject(req, cb) {
        let resp = new ModifyLibraDBClusterProjectResponse();
        this.request("ModifyLibraDBClusterProject", req, resp, cb);
    }

    /**
     * This API is used to query all parameter template information under a user-specified product.
     * @param {DescribeParamTemplatesRequest} req
     * @param {function(string, DescribeParamTemplatesResponse):void} cb
     * @public
     */
    DescribeParamTemplates(req, cb) {
        let resp = new DescribeParamTemplatesResponse();
        this.request("DescribeParamTemplates", req, resp, cb);
    }

    /**
     * This API is used to delete a manual backup for a cluster. Auto-backups cannot be deleted.
     * @param {DeleteBackupRequest} req
     * @param {function(string, DeleteBackupResponse):void} cb
     * @public
     */
    DeleteBackup(req, cb) {
        let resp = new DeleteBackupResponse();
        this.request("DeleteBackup", req, resp, cb);
    }

    /**
     * Restart the read-only analysis engine
     * @param {RestartLibraDBInstanceRequest} req
     * @param {function(string, RestartLibraDBInstanceResponse):void} cb
     * @public
     */
    RestartLibraDBInstance(req, cb) {
        let resp = new RestartLibraDBInstanceResponse();
        this.request("RestartLibraDBInstance", req, resp, cb);
    }

    /**
     * Bulk deletion of backup safes
     * @param {DeleteVaultsRequest} req
     * @param {function(string, DeleteVaultsResponse):void} cb
     * @public
     */
    DeleteVaults(req, cb) {
        let resp = new DeleteVaultsResponse();
        this.request("DeleteVaults", req, resp, cb);
    }

    /**
     * Queries a serverless policy.
     * @param {DescribeServerlessStrategyRequest} req
     * @param {function(string, DescribeServerlessStrategyResponse):void} cb
     * @public
     */
    DescribeServerlessStrategy(req, cb) {
        let resp = new DescribeServerlessStrategyResponse();
        this.request("DescribeServerlessStrategy", req, resp, cb);
    }

    /**
     * This API is used to suspend a serverless cluster.
     * @param {PauseServerlessRequest} req
     * @param {function(string, PauseServerlessResponse):void} cb
     * @public
     */
    PauseServerless(req, cb) {
        let resp = new PauseServerlessResponse();
        this.request("PauseServerless", req, resp, cb);
    }

    /**
     * This API is used to modify the account host.
     * @param {ModifyAccountHostRequest} req
     * @param {function(string, ModifyAccountHostResponse):void} cb
     * @public
     */
    ModifyAccountHost(req, cb) {
        let resp = new ModifyAccountHostResponse();
        this.request("ModifyAccountHost", req, resp, cb);
    }

    /**
     * This API is used to modify database account passwords.
     * @param {ResetAccountPasswordRequest} req
     * @param {function(string, ResetAccountPasswordResponse):void} cb
     * @public
     */
    ResetAccountPassword(req, cb) {
        let resp = new ResetAccountPasswordResponse();
        this.request("ResetAccountPassword", req, resp, cb);
    }

    /**
     * This API is used to query instance details.
     * @param {DescribeInstanceDetailRequest} req
     * @param {function(string, DescribeInstanceDetailResponse):void} cb
     * @public
     */
    DescribeInstanceDetail(req, cb) {
        let resp = new DescribeInstanceDetailResponse();
        this.request("DescribeInstanceDetail", req, resp, cb);
    }

    /**
     * This API is used to obtain the instance list of database audit.
     * @param {DescribeAuditInstanceListRequest} req
     * @param {function(string, DescribeAuditInstanceListResponse):void} cb
     * @public
     */
    DescribeAuditInstanceList(req, cb) {
        let resp = new DescribeAuditInstanceListResponse();
        this.request("DescribeAuditInstanceList", req, resp, cb);
    }

    /**
     * This API is used to grant account permissions in batches.
     * @param {GrantAccountPrivilegesRequest} req
     * @param {function(string, GrantAccountPrivilegesResponse):void} cb
     * @public
     */
    GrantAccountPrivileges(req, cb) {
        let resp = new GrantAccountPrivilegesResponse();
        this.request("GrantAccountPrivileges", req, resp, cb);
    }

    /**
     * This API is used to query the rollback time range.
     * @param {DescribeRollbackTimeRangeRequest} req
     * @param {function(string, DescribeRollbackTimeRangeResponse):void} cb
     * @public
     */
    DescribeRollbackTimeRange(req, cb) {
        let resp = new DescribeRollbackTimeRangeResponse();
        this.request("DescribeRollbackTimeRange", req, resp, cb);
    }

    /**
     * This API is used to query task flow information.
     * @param {DescribeFlowRequest} req
     * @param {function(string, DescribeFlowResponse):void} cb
     * @public
     */
    DescribeFlow(req, cb) {
        let resp = new DescribeFlowResponse();
        this.request("DescribeFlow", req, resp, cb);
    }

    /**
     * This API is used to modify instance parameters.
     * @param {ModifyInstanceParamRequest} req
     * @param {function(string, ModifyInstanceParamResponse):void} cb
     * @public
     */
    ModifyInstanceParam(req, cb) {
        let resp = new ModifyInstanceParamResponse();
        this.request("ModifyInstanceParam", req, resp, cb);
    }

    /**
     * This API is used to query instance log delivery information.
     * @param {DescribeInstanceCLSLogDeliveryRequest} req
     * @param {function(string, DescribeInstanceCLSLogDeliveryResponse):void} cb
     * @public
     */
    DescribeInstanceCLSLogDelivery(req, cb) {
        let resp = new DescribeInstanceCLSLogDeliveryResponse();
        this.request("DescribeInstanceCLSLogDelivery", req, resp, cb);
    }

    /**
     * This API is used to replace the vpc of a database proxy.
     * @param {SwitchProxyVpcRequest} req
     * @param {function(string, SwitchProxyVpcResponse):void} cb
     * @public
     */
    SwitchProxyVpc(req, cb) {
        let resp = new SwitchProxyVpcResponse();
        this.request("SwitchProxyVpc", req, resp, cb);
    }

    /**
     * Modify cluster
     * @param {ModifyClusterLevelRequest} req
     * @param {function(string, ModifyClusterLevelResponse):void} cb
     * @public
     */
    ModifyClusterLevel(req, cb) {
        let resp = new ModifyClusterLevelResponse();
        this.request("ModifyClusterLevel", req, resp, cb);
    }

    /**
     * This API is used to bind resource packages to a cluster.
     * @param {BindClusterResourcePackagesRequest} req
     * @param {function(string, BindClusterResourcePackagesResponse):void} cb
     * @public
     */
    BindClusterResourcePackages(req, cb) {
        let resp = new BindClusterResourcePackagesResponse();
        this.request("BindClusterResourcePackages", req, resp, cb);
    }

    /**
     * Query the available specifications of a Serverless instance
     * @param {DescribeServerlessInstanceSpecsRequest} req
     * @param {function(string, DescribeServerlessInstanceSpecsResponse):void} cb
     * @public
     */
    DescribeServerlessInstanceSpecs(req, cb) {
        let resp = new DescribeServerlessInstanceSpecsResponse();
        this.request("DescribeServerlessInstanceSpecs", req, resp, cb);
    }

    /**
     * This API is used to query database audit logs.
     * @param {DescribeAuditLogsRequest} req
     * @param {function(string, DescribeAuditLogsResponse):void} cb
     * @public
     */
    DescribeAuditLogs(req, cb) {
        let resp = new DescribeAuditLogsResponse();
        this.request("DescribeAuditLogs", req, resp, cb);
    }

    /**
     * This API is used to query legacy backup cluster information.
     * @param {DescribeSaveBackupClustersRequest} req
     * @param {function(string, DescribeSaveBackupClustersResponse):void} cb
     * @public
     */
    DescribeSaveBackupClusters(req, cb) {
        let resp = new DescribeSaveBackupClustersResponse();
        this.request("DescribeSaveBackupClusters", req, resp, cb);
    }

    /**
     * This API is used to delete residual backups for a cluster.
     * @param {DeleteClusterSaveBackupRequest} req
     * @param {function(string, DeleteClusterSaveBackupResponse):void} cb
     * @public
     */
    DeleteClusterSaveBackup(req, cb) {
        let resp = new DeleteClusterSaveBackupResponse();
        this.request("DeleteClusterSaveBackup", req, resp, cb);
    }

    /**
     * This API is used to unbind resource packages from clusters.
     * @param {UnbindClusterResourcePackagesRequest} req
     * @param {function(string, UnbindClusterResourcePackagesResponse):void} cb
     * @public
     */
    UnbindClusterResourcePackages(req, cb) {
        let resp = new UnbindClusterResourcePackagesResponse();
        this.request("UnbindClusterResourcePackages", req, resp, cb);
    }

    /**
     * This API is used to query the database proxy list.
     * @param {DescribeProxiesRequest} req
     * @param {function(string, DescribeProxiesResponse):void} cb
     * @public
     */
    DescribeProxies(req, cb) {
        let resp = new DescribeProxiesResponse();
        this.request("DescribeProxies", req, resp, cb);
    }

    /**
     * This API is used to modify the cross-region configuration for snapshot backup of a specified cluster.
     * @param {ModifySnapBackupCrossRegionConfigRequest} req
     * @param {function(string, ModifySnapBackupCrossRegionConfigResponse):void} cb
     * @public
     */
    ModifySnapBackupCrossRegionConfig(req, cb) {
        let resp = new ModifySnapBackupCrossRegionConfigResponse();
        this.request("ModifySnapBackupCrossRegionConfig", req, resp, cb);
    }

    /**
     * This API is used to decommission a read-only analysis engine instance.
     * @param {OfflineLibraDBInstanceRequest} req
     * @param {function(string, OfflineLibraDBInstanceResponse):void} cb
     * @public
     */
    OfflineLibraDBInstance(req, cb) {
        let resp = new OfflineLibraDBInstanceResponse();
        this.request("OfflineLibraDBInstance", req, resp, cb);
    }

    /**
     * This API is used to enable public network access.
     * @param {OpenWanRequest} req
     * @param {function(string, OpenWanResponse):void} cb
     * @public
     */
    OpenWan(req, cb) {
        let resp = new OpenWanResponse();
        this.request("OpenWan", req, resp, cb);
    }

    /**
     * This API is used to add read-only analysis engine to a cluster.
     * @param {AddLibraDBInstancesRequest} req
     * @param {function(string, AddLibraDBInstancesResponse):void} cb
     * @public
     */
    AddLibraDBInstances(req, cb) {
        let resp = new AddLibraDBInstancesResponse();
        this.request("AddLibraDBInstances", req, resp, cb);
    }

    /**
     * This API is used to unbind an isolated read-only analysis engine instance.
     * @param {ActivateLibraDBInstanceRequest} req
     * @param {function(string, ActivateLibraDBInstanceResponse):void} cb
     * @public
     */
    ActivateLibraDBInstance(req, cb) {
        let resp = new ActivateLibraDBInstanceResponse();
        this.request("ActivateLibraDBInstance", req, resp, cb);
    }

    /**
     * This API is used to modify the login host info of an analysis cluster account.
     * @param {ModifyLibraDBClusterAccountHostRequest} req
     * @param {function(string, ModifyLibraDBClusterAccountHostResponse):void} cb
     * @public
     */
    ModifyLibraDBClusterAccountHost(req, cb) {
        let resp = new ModifyLibraDBClusterAccountHostResponse();
        this.request("ModifyLibraDBClusterAccountHost", req, resp, cb);
    }

    /**
     * This API is used to query and analyze all permissions of a cluster account.
     * @param {DescribeLibraDBClusterAccountAllPrivilegesRequest} req
     * @param {function(string, DescribeLibraDBClusterAccountAllPrivilegesResponse):void} cb
     * @public
     */
    DescribeLibraDBClusterAccountAllPrivileges(req, cb) {
        let resp = new DescribeLibraDBClusterAccountAllPrivilegesResponse();
        this.request("DescribeLibraDBClusterAccountAllPrivileges", req, resp, cb);
    }

    /**
     * This API is used to query the price of a newly purchased cluster.
     * @param {InquirePriceCreateRequest} req
     * @param {function(string, InquirePriceCreateResponse):void} cb
     * @public
     */
    InquirePriceCreate(req, cb) {
        let resp = new InquirePriceCreateResponse();
        this.request("InquirePriceCreate", req, resp, cb);
    }

    /**
     * This API is used to bulk bind security groups to cloud resources.
     * @param {AssociateSecurityGroupsRequest} req
     * @param {function(string, AssociateSecurityGroupsResponse):void} cb
     * @public
     */
    AssociateSecurityGroups(req, cb) {
        let resp = new AssociateSecurityGroupsResponse();
        this.request("AssociateSecurityGroups", req, resp, cb);
    }

    /**
     * This API is used to query the specification information list supported for read-only analysis engines in the region.
     * @param {DescribeLibraDBInstanceSpecsRequest} req
     * @param {function(string, DescribeLibraDBInstanceSpecsResponse):void} cb
     * @public
     */
    DescribeLibraDBInstanceSpecs(req, cb) {
        let resp = new DescribeLibraDBInstanceSpecsResponse();
        this.request("DescribeLibraDBInstanceSpecs", req, resp, cb);
    }

    /**
     * This API is used to query the cluster read-only switch.
     * @param {DescribeClusterReadOnlyRequest} req
     * @param {function(string, DescribeClusterReadOnlyResponse):void} cb
     * @public
     */
    DescribeClusterReadOnly(req, cb) {
        let resp = new DescribeClusterReadOnlyResponse();
        this.request("DescribeClusterReadOnly", req, resp, cb);
    }

    /**
     * This API is used to query resource package specifications.
     * @param {DescribeResourcePackageSaleSpecRequest} req
     * @param {function(string, DescribeResourcePackageSaleSpecResponse):void} cb
     * @public
     */
    DescribeResourcePackageSaleSpec(req, cb) {
        let resp = new DescribeResourcePackageSaleSpecResponse();
        this.request("DescribeResourcePackageSaleSpec", req, resp, cb);
    }

    /**
     * This API is used to modify account database/table permissions.
     * @param {ModifyAccountPrivilegesRequest} req
     * @param {function(string, ModifyAccountPrivilegesResponse):void} cb
     * @public
     */
    ModifyAccountPrivileges(req, cb) {
        let resp = new ModifyAccountPrivilegesResponse();
        this.request("ModifyAccountPrivileges", req, resp, cb);
    }

    /**
     * This API is used to query the forwarding parameters of the analysis engine.
     * @param {DescribeLibraDBForwardConfigRequest} req
     * @param {function(string, DescribeLibraDBForwardConfigResponse):void} cb
     * @public
     */
    DescribeLibraDBForwardConfig(req, cb) {
        let resp = new DescribeLibraDBForwardConfigResponse();
        this.request("DescribeLibraDBForwardConfig", req, resp, cb);
    }

    /**
     * This API is used to obtain audit rules of the instance.
     * @param {DescribeAuditRuleWithInstanceIdsRequest} req
     * @param {function(string, DescribeAuditRuleWithInstanceIdsResponse):void} cb
     * @public
     */
    DescribeAuditRuleWithInstanceIds(req, cb) {
        let resp = new DescribeAuditRuleWithInstanceIdsResponse();
        this.request("DescribeAuditRuleWithInstanceIds", req, resp, cb);
    }

    /**
     * This API is used to query the SSL status of an instance.
     * @param {DescribeSSLStatusRequest} req
     * @param {function(string, DescribeSSLStatusResponse):void} cb
     * @public
     */
    DescribeSSLStatus(req, cb) {
        let resp = new DescribeSSLStatusResponse();
        this.request("DescribeSSLStatus", req, resp, cb);
    }

    /**
     * This API is used to export instance error logs.
     * @param {ExportInstanceErrorLogsRequest} req
     * @param {function(string, ExportInstanceErrorLogsResponse):void} cb
     * @public
     */
    ExportInstanceErrorLogs(req, cb) {
        let resp = new ExportInstanceErrorLogsResponse();
        this.request("ExportInstanceErrorLogs", req, resp, cb);
    }

    /**
     * This API is used to enable multi-AZ deployment for a cluster.
     * @param {AddClusterSlaveZoneRequest} req
     * @param {function(string, AddClusterSlaveZoneResponse):void} cb
     * @public
     */
    AddClusterSlaveZone(req, cb) {
        let resp = new AddClusterSlaveZoneResponse();
        this.request("AddClusterSlaveZone", req, resp, cb);
    }

    /**
     * This API is used to modify the backup file remark name.
     * @param {ModifyBackupNameRequest} req
     * @param {function(string, ModifyBackupNameResponse):void} cb
     * @public
     */
    ModifyBackupName(req, cb) {
        let resp = new ModifyBackupNameResponse();
        this.request("ModifyBackupName", req, resp, cb);
    }

    /**
     * This API is used to query the database account list.
     * @param {DescribeAccountsRequest} req
     * @param {function(string, DescribeAccountsResponse):void} cb
     * @public
     */
    DescribeAccounts(req, cb) {
        let resp = new DescribeAccountsResponse();
        this.request("DescribeAccounts", req, resp, cb);
    }

    /**
     * This API is used to verify whether it is possible to add a read-only analysis engine instance to the cluster.
     * @param {CheckCreateLibraDBInstanceRequest} req
     * @param {function(string, CheckCreateLibraDBInstanceResponse):void} cb
     * @public
     */
    CheckCreateLibraDBInstance(req, cb) {
        let resp = new CheckCreateLibraDBInstanceResponse();
        this.request("CheckCreateLibraDBInstance", req, resp, cb);
    }

    /**
     * This API is used to set the auto-renewal feature of an instance.
     * @param {SetRenewFlagRequest} req
     * @param {function(string, SetRenewFlagResponse):void} cb
     * @public
     */
    SetRenewFlag(req, cb) {
        let resp = new SetRenewFlagResponse();
        this.request("SetRenewFlag", req, resp, cb);
    }

    /**
     * This API is used to query the automated storage expansion configuration.
     * @param {DescribeClusterStorageAutoExpandRequest} req
     * @param {function(string, DescribeClusterStorageAutoExpandResponse):void} cb
     * @public
     */
    DescribeClusterStorageAutoExpand(req, cb) {
        let resp = new DescribeClusterStorageAutoExpandResponse();
        this.request("DescribeClusterStorageAutoExpand", req, resp, cb);
    }

    /**
     * This API is used to query the renewal price of a cluster.
     * @param {InquirePriceRenewRequest} req
     * @param {function(string, InquirePriceRenewResponse):void} cb
     * @public
     */
    InquirePriceRenew(req, cb) {
        let resp = new InquirePriceRenewResponse();
        this.request("InquirePriceRenew", req, resp, cb);
    }

    /**
     * This API is used to query cluster tasks.
     * @param {DescribeIntegrateTaskRequest} req
     * @param {function(string, DescribeIntegrateTaskResponse):void} cb
     * @public
     */
    DescribeIntegrateTask(req, cb) {
        let resp = new DescribeIntegrateTaskResponse();
        this.request("DescribeIntegrateTask", req, resp, cb);
    }

    /**
     * This API is used to enable log delivery.
     * @param {StartCLSDeliveryRequest} req
     * @param {function(string, StartCLSDeliveryResponse):void} cb
     * @public
     */
    StartCLSDelivery(req, cb) {
        let resp = new StartCLSDeliveryResponse();
        this.request("StartCLSDelivery", req, resp, cb);
    }

    /**
     * This API is used to load balance database proxy.
     * @param {ReloadBalanceProxyNodeRequest} req
     * @param {function(string, ReloadBalanceProxyNodeResponse):void} cb
     * @public
     */
    ReloadBalanceProxyNode(req, cb) {
        let resp = new ReloadBalanceProxyNodeResponse();
        this.request("ReloadBalanceProxyNode", req, resp, cb);
    }

    /**
     * This API is used to create a backup vault.
     * @param {CreateVaultRequest} req
     * @param {function(string, CreateVaultResponse):void} cb
     * @public
     */
    CreateVault(req, cb) {
        let resp = new CreateVaultResponse();
        this.request("CreateVault", req, resp, cb);
    }

    /**
     * This API is used to query the details of a query execution plan.
     * @param {DescribeSQLExecutionPlanRequest} req
     * @param {function(string, DescribeSQLExecutionPlanResponse):void} cb
     * @public
     */
    DescribeSQLExecutionPlan(req, cb) {
        let resp = new DescribeSQLExecutionPlanResponse();
        this.request("DescribeSQLExecutionPlan", req, resp, cb);
    }

    /**
     * This API is used to view the mapping relationship between databases and tables in an analysis cluster.
     * @param {DescribeLibraDBClusterTableMappingRequest} req
     * @param {function(string, DescribeLibraDBClusterTableMappingResponse):void} cb
     * @public
     */
    DescribeLibraDBClusterTableMapping(req, cb) {
        let resp = new DescribeLibraDBClusterTableMappingResponse();
        this.request("DescribeLibraDBClusterTableMapping", req, resp, cb);
    }

    /**
     * This API is used to query the default backup download access restrictions configured by the user in the current region.
     * @param {DescribeBackupDownloadRestrictionRequest} req
     * @param {function(string, DescribeBackupDownloadRestrictionResponse):void} cb
     * @public
     */
    DescribeBackupDownloadRestriction(req, cb) {
        let resp = new DescribeBackupDownloadRestrictionResponse();
        this.request("DescribeBackupDownloadRestriction", req, resp, cb);
    }

    /**
     * This API is used to query source instance information of the analysis cluster.
     * @param {DescribeLibraDBDataSourceRequest} req
     * @param {function(string, DescribeLibraDBDataSourceResponse):void} cb
     * @public
     */
    DescribeLibraDBDataSource(req, cb) {
        let resp = new DescribeLibraDBDataSourceResponse();
        this.request("DescribeLibraDBDataSource", req, resp, cb);
    }

    /**
     * Access the table list.
     * @param {DescribeClusterDatabaseTablesRequest} req
     * @param {function(string, DescribeClusterDatabaseTablesResponse):void} cb
     * @public
     */
    DescribeClusterDatabaseTables(req, cb) {
        let resp = new DescribeClusterDatabaseTablesResponse();
        this.request("DescribeClusterDatabaseTables", req, resp, cb);
    }

    /**
     * Release the analysis cluster from quarantined state
     * @param {ActivateLibraDBClusterRequest} req
     * @param {function(string, ActivateLibraDBClusterResponse):void} cb
     * @public
     */
    ActivateLibraDBCluster(req, cb) {
        let resp = new ActivateLibraDBClusterResponse();
        this.request("ActivateLibraDBCluster", req, resp, cb);
    }

    /**
     * Calculate the backup file list that will expire and be deleted after the backup retention period is modified.
     * @param {CalculateBackupSaveSecExpiresRequest} req
     * @param {function(string, CalculateBackupSaveSecExpiresResponse):void} cb
     * @public
     */
    CalculateBackupSaveSecExpires(req, cb) {
        let resp = new CalculateBackupSaveSecExpiresResponse();
        this.request("CalculateBackupSaveSecExpires", req, resp, cb);
    }

    /**
     * This API is used to query the serverless elastic configuration of a cluster.
     * @param {DescribeInstanceServerlessQuotaRequest} req
     * @param {function(string, DescribeInstanceServerlessQuotaResponse):void} cb
     * @public
     */
    DescribeInstanceServerlessQuota(req, cb) {
        let resp = new DescribeInstanceServerlessQuotaResponse();
        this.request("DescribeInstanceServerlessQuota", req, resp, cb);
    }

    /**
     * This API is used to query slow SQL details of the read-only analysis engine.
     * @param {DescribeLibraDBSlowLogsRequest} req
     * @param {function(string, DescribeLibraDBSlowLogsResponse):void} cb
     * @public
     */
    DescribeLibraDBSlowLogs(req, cb) {
        let resp = new DescribeLibraDBSlowLogsResponse();
        this.request("DescribeLibraDBSlowLogs", req, resp, cb);
    }

    /**
     * This API is used to query the backup file list of a cluster.
     * @param {DescribeBackupListRequest} req
     * @param {function(string, DescribeBackupListResponse):void} cb
     * @public
     */
    DescribeBackupList(req, cb) {
        let resp = new DescribeBackupListResponse();
        this.request("DescribeBackupList", req, resp, cb);
    }

    /**
     * This API is used to convert prepaid storage to postpaid storage.
     * @param {TransferStoragePrepayToPostpayRequest} req
     * @param {function(string, TransferStoragePrepayToPostpayResponse):void} cb
     * @public
     */
    TransferStoragePrepayToPostpay(req, cb) {
        let resp = new TransferStoragePrepayToPostpayResponse();
        this.request("TransferStoragePrepayToPostpay", req, resp, cb);
    }

    /**
     * This API is used to modify database account description information.
     * @param {ModifyAccountDescriptionRequest} req
     * @param {function(string, ModifyAccountDescriptionResponse):void} cb
     * @public
     */
    ModifyAccountDescription(req, cb) {
        let resp = new ModifyAccountDescriptionResponse();
        this.request("ModifyAccountDescription", req, resp, cb);
    }

    /**
     * Modify a serverless policy
     * @param {ModifyServerlessStrategyRequest} req
     * @param {function(string, ModifyServerlessStrategyResponse):void} cb
     * @public
     */
    ModifyServerlessStrategy(req, cb) {
        let resp = new ModifyServerlessStrategyResponse();
        this.request("ModifyServerlessStrategy", req, resp, cb);
    }

    /**
     * This API is used to create a database.
     * @param {CreateClusterDatabaseRequest} req
     * @param {function(string, CreateClusterDatabaseResponse):void} cb
     * @public
     */
    CreateClusterDatabase(req, cb) {
        let resp = new CreateClusterDatabaseResponse();
        this.request("CreateClusterDatabase", req, resp, cb);
    }

    /**
     * This API is used to enable the database audit service for an instance.
     * @param {OpenAuditServiceRequest} req
     * @param {function(string, OpenAuditServiceResponse):void} cb
     * @public
     */
    OpenAuditService(req, cb) {
        let resp = new OpenAuditServiceResponse();
        this.request("OpenAuditService", req, resp, cb);
    }

    /**
     * Copy the backup file to the designated backup safe.
     * @param {CopyBackupToVaultRequest} req
     * @param {function(string, CopyBackupToVaultResponse):void} cb
     * @public
     */
    CopyBackupToVault(req, cb) {
        let resp = new CopyBackupToVaultResponse();
        this.request("CopyBackupToVault", req, resp, cb);
    }

    /**
     * This API is used to modify the read-only switch of a cluster.
     * @param {ModifyClusterReadOnlyRequest} req
     * @param {function(string, ModifyClusterReadOnlyResponse):void} cb
     * @public
     */
    ModifyClusterReadOnly(req, cb) {
        let resp = new ModifyClusterReadOnlyResponse();
        this.request("ModifyClusterReadOnly", req, resp, cb);
    }

    /**
     * Queries TDSQL-C analysis cluster information
     * @param {DescribeLibraDBClusterDetailRequest} req
     * @param {function(string, DescribeLibraDBClusterDetailResponse):void} cb
     * @public
     */
    DescribeLibraDBClusterDetail(req, cb) {
        let resp = new DescribeLibraDBClusterDetailResponse();
        this.request("DescribeLibraDBClusterDetail", req, resp, cb);
    }

    /**
     * This API is used to query the information of audit rule templates.
     * @param {DescribeAuditRuleTemplatesRequest} req
     * @param {function(string, DescribeAuditRuleTemplatesResponse):void} cb
     * @public
     */
    DescribeAuditRuleTemplates(req, cb) {
        let resp = new DescribeAuditRuleTemplatesResponse();
        this.request("DescribeAuditRuleTemplates", req, resp, cb);
    }

    /**
     * This API is used to query resource package usage details.
     * @param {DescribeResourcePackageDetailRequest} req
     * @param {function(string, DescribeResourcePackageDetailResponse):void} cb
     * @public
     */
    DescribeResourcePackageDetail(req, cb) {
        let resp = new DescribeResourcePackageDetailResponse();
        this.request("DescribeResourcePackageDetail", req, resp, cb);
    }

    /**
     * This API is used to modify the backup configuration of a specified cluster.
     * @param {ModifyBackupConfigRequest} req
     * @param {function(string, ModifyBackupConfigResponse):void} cb
     * @public
     */
    ModifyBackupConfig(req, cb) {
        let resp = new ModifyBackupConfigResponse();
        this.request("ModifyBackupConfig", req, resp, cb);
    }

    /**
     * This API is used to modify the data source of a TDSQL-C analytical cluster.
     * @param {ModifyLibraDBClusterDataSourceRequest} req
     * @param {function(string, ModifyLibraDBClusterDataSourceResponse):void} cb
     * @public
     */
    ModifyLibraDBClusterDataSource(req, cb) {
        let resp = new ModifyLibraDBClusterDataSourceResponse();
        this.request("ModifyLibraDBClusterDataSource", req, resp, cb);
    }

    /**
     * Query RedoLog backups
     * @param {DescribeRedoLogListByVaultRequest} req
     * @param {function(string, DescribeRedoLogListByVaultResponse):void} cb
     * @public
     */
    DescribeRedoLogListByVault(req, cb) {
        let resp = new DescribeRedoLogListByVaultResponse();
        this.request("DescribeRedoLogListByVault", req, resp, cb);
    }

    /**
     * This API is used to query the instance list.
     * @param {DescribeInstancesRequest} req
     * @param {function(string, DescribeInstancesResponse):void} cb
     * @public
     */
    DescribeInstances(req, cb) {
        let resp = new DescribeInstancesResponse();
        this.request("DescribeInstances", req, resp, cb);
    }

    /**
     * This API is used to query the binlog configuration.
     * @param {DescribeBinlogConfigRequest} req
     * @param {function(string, DescribeBinlogConfigResponse):void} cb
     * @public
     */
    DescribeBinlogConfig(req, cb) {
        let resp = new DescribeBinlogConfigResponse();
        this.request("DescribeBinlogConfig", req, resp, cb);
    }

    /**
     * Delete the specified backup file from the backup safe.
     * @param {DeleteBackupVaultRequest} req
     * @param {function(string, DeleteBackupVaultResponse):void} cb
     * @public
     */
    DeleteBackupVault(req, cb) {
        let resp = new DeleteBackupVaultResponse();
        this.request("DeleteBackupVault", req, resp, cb);
    }

    /**
     * This API is used to batch inquire prices.
     * @param {InquirePriceMultiSpecRequest} req
     * @param {function(string, InquirePriceMultiSpecResponse):void} cb
     * @public
     */
    InquirePriceMultiSpec(req, cb) {
        let resp = new InquirePriceMultiSpecResponse();
        this.request("InquirePriceMultiSpec", req, resp, cb);
    }

    /**
     * This API is used to update the kernel minor version.
     * @param {UpgradeClusterVersionRequest} req
     * @param {function(string, UpgradeClusterVersionResponse):void} cb
     * @public
     */
    UpgradeClusterVersion(req, cb) {
        let resp = new UpgradeClusterVersionResponse();
        this.request("UpgradeClusterVersion", req, resp, cb);
    }

    /**
     * This API is used to enable SSL encryption.
     * @param {OpenSSLRequest} req
     * @param {function(string, OpenSSLResponse):void} cb
     * @public
     */
    OpenSSL(req, cb) {
        let resp = new OpenSSLResponse();
        this.request("OpenSSL", req, resp, cb);
    }

    /**
     * This API is used to query the resource package list.
     * @param {DescribeResourcePackageListRequest} req
     * @param {function(string, DescribeResourcePackageListResponse):void} cb
     * @public
     */
    DescribeResourcePackageList(req, cb) {
        let resp = new DescribeResourcePackageListResponse();
        this.request("DescribeResourcePackageList", req, resp, cb);
    }

    /**
     * This API is used to query cluster parameters.
     * @param {DescribeClusterParamsRequest} req
     * @param {function(string, DescribeClusterParamsResponse):void} cb
     * @public
     */
    DescribeClusterParams(req, cb) {
        let resp = new DescribeClusterParamsResponse();
        this.request("DescribeClusterParams", req, resp, cb);
    }

    /**
     * Modifies the account password of an analysis cluster
     * @param {ResetLibraDBClusterAccountPasswordRequest} req
     * @param {function(string, ResetLibraDBClusterAccountPasswordResponse):void} cb
     * @public
     */
    ResetLibraDBClusterAccountPassword(req, cb) {
        let resp = new ResetLibraDBClusterAccountPasswordResponse();
        this.request("ResetLibraDBClusterAccountPassword", req, resp, cb);
    }

    /**
     * This API is used to create database proxy connection points in batches.
     * @param {CreateProxyEndPointsRequest} req
     * @param {function(string, CreateProxyEndPointsResponse):void} cb
     * @public
     */
    CreateProxyEndPoints(req, cb) {
        let resp = new CreateProxyEndPointsResponse();
        this.request("CreateProxyEndPoints", req, resp, cb);
    }

    /**
     * This API is used to refund a resource package.
     * @param {RefundResourcePackageRequest} req
     * @param {function(string, RefundResourcePackageResponse):void} cb
     * @public
     */
    RefundResourcePackage(req, cb) {
        let resp = new RefundResourcePackageResponse();
        this.request("RefundResourcePackage", req, resp, cb);
    }

    /**
     * This API is used to modify instance name.
     * @param {ModifyInstanceNameRequest} req
     * @param {function(string, ModifyInstanceNameResponse):void} cb
     * @public
     */
    ModifyInstanceName(req, cb) {
        let resp = new ModifyInstanceNameResponse();
        this.request("ModifyInstanceName", req, resp, cb);
    }

    /**
     * This API is used to query instance maintenance window.
     * @param {DescribeMaintainPeriodRequest} req
     * @param {function(string, DescribeMaintainPeriodResponse):void} cb
     * @public
     */
    DescribeMaintainPeriod(req, cb) {
        let resp = new DescribeMaintainPeriodResponse();
        this.request("DescribeMaintainPeriod", req, resp, cb);
    }

    /**
     * Export resource package usage details
     * @param {ExportResourcePackageDeductDetailsRequest} req
     * @param {function(string, ExportResourcePackageDeductDetailsResponse):void} cb
     * @public
     */
    ExportResourcePackageDeductDetails(req, cb) {
        let resp = new ExportResourcePackageDeductDetailsResponse();
        this.request("ExportResourcePackageDeductDetails", req, resp, cb);
    }

    /**
     * This API is used to query the database list.
     * @param {DescribeClusterDetailDatabasesRequest} req
     * @param {function(string, DescribeClusterDetailDatabasesResponse):void} cb
     * @public
     */
    DescribeClusterDetailDatabases(req, cb) {
        let resp = new DescribeClusterDetailDatabasesResponse();
        this.request("DescribeClusterDetailDatabases", req, resp, cb);
    }

    /**
     * This API is used to modify the audit log retention period, audit rules, and other service settings of CDB.
     * @param {ModifyAuditServiceRequest} req
     * @param {function(string, ModifyAuditServiceResponse):void} cb
     * @public
     */
    ModifyAuditService(req, cb) {
        let resp = new ModifyAuditServiceResponse();
        this.request("ModifyAuditService", req, resp, cb);
    }

    /**
     * This API is used to check whether cross-AZ migration can be initiated.
     * @param {CheckTransferClusterZoneRequest} req
     * @param {function(string, CheckTransferClusterZoneResponse):void} cb
     * @public
     */
    CheckTransferClusterZone(req, cb) {
        let resp = new CheckTransferClusterZoneResponse();
        this.request("CheckTransferClusterZone", req, resp, cb);
    }

    /**
     * This API is used to query the information of marketable regional availability zones.
     * @param {DescribeZonesRequest} req
     * @param {function(string, DescribeZonesResponse):void} cb
     * @public
     */
    DescribeZones(req, cb) {
        let resp = new DescribeZonesResponse();
        this.request("DescribeZones", req, resp, cb);
    }

    /**
     * This API is used to query the download URL of cluster backup files.
     * @param {DescribeBackupDownloadUrlRequest} req
     * @param {function(string, DescribeBackupDownloadUrlResponse):void} cb
     * @public
     */
    DescribeBackupDownloadUrl(req, cb) {
        let resp = new DescribeBackupDownloadUrlResponse();
        this.request("DescribeBackupDownloadUrl", req, resp, cb);
    }

    /**
     * This API is used to replace the cluster vpc.
     * @param {SwitchClusterVpcRequest} req
     * @param {function(string, SwitchClusterVpcResponse):void} cb
     * @public
     */
    SwitchClusterVpc(req, cb) {
        let resp = new SwitchClusterVpcResponse();
        this.request("SwitchClusterVpc", req, resp, cb);
    }

    /**
     * This API is used to query read-only analysis engine details.
     * @param {DescribeLibraDBInstanceDetailRequest} req
     * @param {function(string, DescribeLibraDBInstanceDetailResponse):void} cb
     * @public
     */
    DescribeLibraDBInstanceDetail(req, cb) {
        let resp = new DescribeLibraDBInstanceDetailResponse();
        this.request("DescribeLibraDBInstanceDetail", req, resp, cb);
    }

    /**
     * This API is used to enable the database proxy for a cluster.
     * @param {CreateProxyRequest} req
     * @param {function(string, CreateProxyResponse):void} cb
     * @public
     */
    CreateProxy(req, cb) {
        let resp = new CreateProxyResponse();
        this.request("CreateProxy", req, resp, cb);
    }

    /**
     * This API is used to modify the backup file download access restrictions for users in the current region. It can be set to allow downloads from both private and public networks, only private networks, or designated VPCs and IPs within the private network.
     * @param {ModifyBackupDownloadRestrictionRequest} req
     * @param {function(string, ModifyBackupDownloadRestrictionResponse):void} cb
     * @public
     */
    ModifyBackupDownloadRestriction(req, cb) {
        let resp = new ModifyBackupDownloadRestrictionResponse();
        this.request("ModifyBackupDownloadRestriction", req, resp, cb);
    }

    /**
     * This API is used to create log delivery.
     * @param {CreateCLSDeliveryRequest} req
     * @param {function(string, CreateCLSDeliveryResponse):void} cb
     * @public
     */
    CreateCLSDelivery(req, cb) {
        let resp = new CreateCLSDeliveryResponse();
        this.request("CreateCLSDelivery", req, resp, cb);
    }

    /**
     * This API is used to modify the retention days of cluster binlogs.
     * @param {ModifyBinlogSaveDaysRequest} req
     * @param {function(string, ModifyBinlogSaveDaysResponse):void} cb
     * @public
     */
    ModifyBinlogSaveDays(req, cb) {
        let resp = new ModifyBinlogSaveDaysResponse();
        this.request("ModifyBinlogSaveDays", req, resp, cb);
    }

    /**
     * This API is used to enable dedicated access groups for read-only instances.
     * @param {OpenReadOnlyInstanceExclusiveAccessRequest} req
     * @param {function(string, OpenReadOnlyInstanceExclusiveAccessResponse):void} cb
     * @public
     */
    OpenReadOnlyInstanceExclusiveAccess(req, cb) {
        let resp = new OpenReadOnlyInstanceExclusiveAccessResponse();
        this.request("OpenReadOnlyInstanceExclusiveAccess", req, resp, cb);
    }

    /**
     * Toggle global encryption
     * @param {ModifyClusterGlobalEncryptionRequest} req
     * @param {function(string, ModifyClusterGlobalEncryptionResponse):void} cb
     * @public
     */
    ModifyClusterGlobalEncryption(req, cb) {
        let resp = new ModifyClusterGlobalEncryptionResponse();
        this.request("ModifyClusterGlobalEncryption", req, resp, cb);
    }

    /**
     * This API is used to view the password complexity details of a cluster.
     * @param {DescribeClusterPasswordComplexityRequest} req
     * @param {function(string, DescribeClusterPasswordComplexityResponse):void} cb
     * @public
     */
    DescribeClusterPasswordComplexity(req, cb) {
        let resp = new DescribeClusterPasswordComplexityResponse();
        this.request("DescribeClusterPasswordComplexity", req, resp, cb);
    }

    /**
     * This API is used to delete audit rule templates.
     * @param {DeleteAuditRuleTemplatesRequest} req
     * @param {function(string, DeleteAuditRuleTemplatesResponse):void} cb
     * @public
     */
    DeleteAuditRuleTemplates(req, cb) {
        let resp = new DeleteAuditRuleTemplatesResponse();
        this.request("DeleteAuditRuleTemplates", req, resp, cb);
    }

    /**
     * This API is used to create a TDSQL-C analysis cluster
     * @param {CreateLibraDBClustersRequest} req
     * @param {function(string, CreateLibraDBClustersResponse):void} cb
     * @public
     */
    CreateLibraDBClusters(req, cb) {
        let resp = new CreateLibraDBClustersResponse();
        this.request("CreateLibraDBClusters", req, resp, cb);
    }

    /**
     * This API is used to upgrade or downgrade the configuration of an instance.
     * @param {UpgradeInstanceRequest} req
     * @param {function(string, UpgradeInstanceResponse):void} cb
     * @public
     */
    UpgradeInstance(req, cb) {
        let resp = new UpgradeInstanceResponse();
        this.request("UpgradeInstance", req, resp, cb);
    }

    /**
     * This API is used to query the Binlog list of a cluster.
     * @param {DescribeBinlogsRequest} req
     * @param {function(string, DescribeBinlogsResponse):void} cb
     * @public
     */
    DescribeBinlogs(req, cb) {
        let resp = new DescribeBinlogsResponse();
        this.request("DescribeBinlogs", req, resp, cb);
    }

    /**
     * This API is used to create an analysis cluster account.
     * @param {CreateLibraDBClusterAccountsRequest} req
     * @param {function(string, CreateLibraDBClusterAccountsResponse):void} cb
     * @public
     */
    CreateLibraDBClusterAccounts(req, cb) {
        let resp = new CreateLibraDBClusterAccountsResponse();
        this.request("CreateLibraDBClusterAccounts", req, resp, cb);
    }

    /**
     * This API is used to query instance group information.
     * @param {DescribeClusterInstanceGroupsRequest} req
     * @param {function(string, DescribeClusterInstanceGroupsResponse):void} cb
     * @public
     */
    DescribeClusterInstanceGroups(req, cb) {
        let resp = new DescribeClusterInstanceGroupsResponse();
        this.request("DescribeClusterInstanceGroups", req, resp, cb);
    }

    /**
     * This API is used to query instance security group information.
     * @param {DescribeDBSecurityGroupsRequest} req
     * @param {function(string, DescribeDBSecurityGroupsResponse):void} cb
     * @public
     */
    DescribeDBSecurityGroups(req, cb) {
        let resp = new DescribeDBSecurityGroupsResponse();
        this.request("DescribeDBSecurityGroups", req, resp, cb);
    }

    /**
     * This API is used to enable the custom password complexity feature.
     * @param {OpenClusterPasswordComplexityRequest} req
     * @param {function(string, OpenClusterPasswordComplexityResponse):void} cb
     * @public
     */
    OpenClusterPasswordComplexity(req, cb) {
        let resp = new OpenClusterPasswordComplexityResponse();
        this.request("OpenClusterPasswordComplexity", req, resp, cb);
    }

    /**
     * This API is used to modify resource package name.
     * @param {ModifyResourcePackageNameRequest} req
     * @param {function(string, ModifyResourcePackageNameResponse):void} cb
     * @public
     */
    ModifyResourcePackageName(req, cb) {
        let resp = new ModifyResourcePackageNameResponse();
        this.request("ModifyResourcePackageName", req, resp, cb);
    }

    /**
     * This API is used to disable multi-AZ deployment for a cluster.
     * @param {RemoveClusterSlaveZoneRequest} req
     * @param {function(string, RemoveClusterSlaveZoneResponse):void} cb
     * @public
     */
    RemoveClusterSlaveZone(req, cb) {
        let resp = new RemoveClusterSlaveZoneResponse();
        this.request("RemoveClusterSlaveZone", req, resp, cb);
    }

    /**
     * This API is used to disable SSL encryption.
     * @param {CloseSSLRequest} req
     * @param {function(string, CloseSSLResponse):void} cb
     * @public
     */
    CloseSSL(req, cb) {
        let resp = new CloseSSLResponse();
        this.request("CloseSSL", req, resp, cb);
    }

    /**
     * This API is used to query the list of instance error logs.
     * @param {DescribeInstanceErrorLogsRequest} req
     * @param {function(string, DescribeInstanceErrorLogsResponse):void} cb
     * @public
     */
    DescribeInstanceErrorLogs(req, cb) {
        let resp = new DescribeInstanceErrorLogsResponse();
        this.request("DescribeInstanceErrorLogs", req, resp, cb);
    }

    /**
     * This API is used to isolate an instance.
     * @param {IsolateInstanceRequest} req
     * @param {function(string, IsolateInstanceResponse):void} cb
     * @public
     */
    IsolateInstance(req, cb) {
        let resp = new IsolateInstanceResponse();
        this.request("IsolateInstance", req, resp, cb);
    }


}
module.exports = CynosdbClient;
