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
const DeployConfigGroupVersionRequest = models.DeployConfigGroupVersionRequest;
const DescribeSecurityAPIResourceResponse = models.DescribeSecurityAPIResourceResponse;
const TopEntryValue = models.TopEntryValue;
const ModifyZoneWorkModeRequest = models.ModifyZoneWorkModeRequest;
const Compression = models.Compression;
const DescribeFunctionsResponse = models.DescribeFunctionsResponse;
const RequestFieldsForException = models.RequestFieldsForException;
const DeleteL4ProxyRulesRequest = models.DeleteL4ProxyRulesRequest;
const DescribeOriginGroupResponse = models.DescribeOriginGroupResponse;
const ModifySecurityJSInjectionRuleRequest = models.ModifySecurityJSInjectionRuleRequest;
const CreateLogAnalysisDownloadTaskResponse = models.CreateLogAnalysisDownloadTaskResponse;
const DescribeSecurityIPGroupInfoResponse = models.DescribeSecurityIPGroupInfoResponse;
const AdaptiveFrequencyControl = models.AdaptiveFrequencyControl;
const DescribeAvailableCustomActionsForRuleEngineRequest = models.DescribeAvailableCustomActionsForRuleEngineRequest;
const RenewFlag = models.RenewFlag;
const DescribeWebSecurityTemplatesRequest = models.DescribeWebSecurityTemplatesRequest;
const SecurityAction = models.SecurityAction;
const IPReputation = models.IPReputation;
const InferenceProbe = models.InferenceProbe;
const CreateSecurityAPIServiceRequest = models.CreateSecurityAPIServiceRequest;
const RateLimitingRules = models.RateLimitingRules;
const DescribeMultiPathGatewayLineRequest = models.DescribeMultiPathGatewayLineRequest;
const OriginACLEntity = models.OriginACLEntity;
const SourceIDC = models.SourceIDC;
const CompressionParameters = models.CompressionParameters;
const DescribeConfigGroupVersionDetailResponse = models.DescribeConfigGroupVersionDetailResponse;
const OriginDetail = models.OriginDetail;
const InferenceHardwareSpecification = models.InferenceHardwareSpecification;
const DescribeSecurityClientAttesterResponse = models.DescribeSecurityClientAttesterResponse;
const CustomVariable = models.CustomVariable;
const MultiPathGatewayOriginACLInfo = models.MultiPathGatewayOriginACLInfo;
const DescribeTimingFunctionAnalysisDataResponse = models.DescribeTimingFunctionAnalysisDataResponse;
const HeaderAction = models.HeaderAction;
const ModifyEdgeKVNamespaceRequest = models.ModifyEdgeKVNamespaceRequest;
const PrepaidPlanParam = models.PrepaidPlanParam;
const MinimalRequestBodyTransferRate = models.MinimalRequestBodyTransferRate;
const ManagedRuleAction = models.ManagedRuleAction;
const AccessURLRedirectQueryString = models.AccessURLRedirectQueryString;
const BrowserImpersonationDetectionRule = models.BrowserImpersonationDetectionRule;
const DescribeInferenceAPITokensRequest = models.DescribeInferenceAPITokensRequest;
const ModifyFunctionRulePriorityRequest = models.ModifyFunctionRulePriorityRequest;
const ModifyAccelerationDomainResponse = models.ModifyAccelerationDomainResponse;
const DeleteSecurityAPIResourceRequest = models.DeleteSecurityAPIResourceRequest;
const ShieldParameters = models.ShieldParameters;
const FunctionRegionSelection = models.FunctionRegionSelection;
const DescribeInferenceServiceMonitorDataResponse = models.DescribeInferenceServiceMonitorDataResponse;
const DescribeHostsSettingResponse = models.DescribeHostsSettingResponse;
const OperateInferenceServiceRequest = models.OperateInferenceServiceRequest;
const DescribeWebSecurityTemplateResponse = models.DescribeWebSecurityTemplateResponse;
const Origin = models.Origin;
const DescribeRulesResponse = models.DescribeRulesResponse;
const TimingDataRecord = models.TimingDataRecord;
const CreateCLSIndexResponse = models.CreateCLSIndexResponse;
const DescribeRealtimeLogDeliveryTasksRequest = models.DescribeRealtimeLogDeliveryTasksRequest;
const DescribeOriginProtectionResponse = models.DescribeOriginProtectionResponse;
const TCEOCaptchaOption = models.TCEOCaptchaOption;
const DescribeBillingDataRequest = models.DescribeBillingDataRequest;
const LogFormat = models.LogFormat;
const DescribeEnvironmentsRequest = models.DescribeEnvironmentsRequest;
const CreateInferenceServiceRequest = models.CreateInferenceServiceRequest;
const MultiPathGateway = models.MultiPathGateway;
const DescribeAliasDomainsRequest = models.DescribeAliasDomainsRequest;
const QUICParameters = models.QUICParameters;
const ManagedRuleGroupMeta = models.ManagedRuleGroupMeta;
const RateLimitConfig = models.RateLimitConfig;
const DescribeInferenceServiceDeploymentLogsResponse = models.DescribeInferenceServiceDeploymentLogsResponse;
const CreateRealtimeLogDeliveryTaskRequest = models.CreateRealtimeLogDeliveryTaskRequest;
const ModifyAccelerationDomainStatusesResponse = models.ModifyAccelerationDomainStatusesResponse;
const DeployRecord = models.DeployRecord;
const RuleExtraParameter = models.RuleExtraParameter;
const ModifyL7AccRulePriorityRequest = models.ModifyL7AccRulePriorityRequest;
const EdgeKVListRequest = models.EdgeKVListRequest;
const SlowPostConfig = models.SlowPostConfig;
const WebSocket = models.WebSocket;
const ModifyAccelerationDomainRequest = models.ModifyAccelerationDomainRequest;
const EdgeKVGetRequest = models.EdgeKVGetRequest;
const InferenceProbeTCPSocketConfig = models.InferenceProbeTCPSocketConfig;
const ModifyContentIdentifierResponse = models.ModifyContentIdentifierResponse;
const DeleteEdgeKVNamespaceResponse = models.DeleteEdgeKVNamespaceResponse;
const DeleteSecurityAPIServiceResponse = models.DeleteSecurityAPIServiceResponse;
const RuleAndConditions = models.RuleAndConditions;
const CreateAliasDomainRequest = models.CreateAliasDomainRequest;
const InferenceScheduledScalingAction = models.InferenceScheduledScalingAction;
const CLSTopic = models.CLSTopic;
const CreatePrefetchTaskRequest = models.CreatePrefetchTaskRequest;
const ModifyL4ProxyStatusRequest = models.ModifyL4ProxyStatusRequest;
const DescribeApplicationProxiesResponse = models.DescribeApplicationProxiesResponse;
const VanityNameServers = models.VanityNameServers;
const DescribeTopL7AnalysisDataRequest = models.DescribeTopL7AnalysisDataRequest;
const CreateMultiPathGatewaySecretKeyResponse = models.CreateMultiPathGatewaySecretKeyResponse;
const DescribeAccelerationDomainsResponse = models.DescribeAccelerationDomainsResponse;
const SwitchConfig = models.SwitchConfig;
const IdentifyZoneResponse = models.IdentifyZoneResponse;
const DescribeSecurityAPIServiceRequest = models.DescribeSecurityAPIServiceRequest;
const UpstreamRequestQueryString = models.UpstreamRequestQueryString;
const CreateLogStoreResponse = models.CreateLogStoreResponse;
const DeleteJustInTimeTranscodeTemplatesRequest = models.DeleteJustInTimeTranscodeTemplatesRequest;
const ConfigGroupFunctionRegionSelection = models.ConfigGroupFunctionRegionSelection;
const ModifyLoadBalancerResponse = models.ModifyLoadBalancerResponse;
const ModifyL4ProxyResponse = models.ModifyL4ProxyResponse;
const InferenceAutoScalingConfig = models.InferenceAutoScalingConfig;
const HealthChecker = models.HealthChecker;
const CreateFunctionRuleRequest = models.CreateFunctionRuleRequest;
const InferenceServiceMonitorItem = models.InferenceServiceMonitorItem;
const InferenceTCRRepositoryConfig = models.InferenceTCRRepositoryConfig;
const RuleBranch = models.RuleBranch;
const ComponentReference = models.ComponentReference;
const ConfirmOriginACLUpdateResponse = models.ConfirmOriginACLUpdateResponse;
const ModifyEdgeKVNamespaceResponse = models.ModifyEdgeKVNamespaceResponse;
const DescribeAliasDomainsResponse = models.DescribeAliasDomainsResponse;
const EnvInfo = models.EnvInfo;
const AudioTemplateInfo = models.AudioTemplateInfo;
const ModifyLoadBalancerRequest = models.ModifyLoadBalancerRequest;
const PlanInfo = models.PlanInfo;
const DescribeTimingL7CacheDataRequest = models.DescribeTimingL7CacheDataRequest;
const ModifySecurityAPIResourceRequest = models.ModifySecurityAPIResourceRequest;
const IPv6Parameters = models.IPv6Parameters;
const CreateFunctionRequest = models.CreateFunctionRequest;
const PrefetchOriginLimit = models.PrefetchOriginLimit;
const PostMaxSizeParameters = models.PostMaxSizeParameters;
const S3 = models.S3;
const DescribeDDoSAttackEventResponse = models.DescribeDDoSAttackEventResponse;
const DescribeTimingL7OriginPullDataResponse = models.DescribeTimingL7OriginPullDataResponse;
const DescribeCustomGroupsResponse = models.DescribeCustomGroupsResponse;
const ForceRedirect = models.ForceRedirect;
const InferenceServiceMonitorRecord = models.InferenceServiceMonitorRecord;
const CodeAction = models.CodeAction;
const ZoneConfigParameters = models.ZoneConfigParameters;
const CreateL7AccRulesResponse = models.CreateL7AccRulesResponse;
const SiteFailoverParameters = models.SiteFailoverParameters;
const CachePrefresh = models.CachePrefresh;
const DescribePurgeTasksRequest = models.DescribePurgeTasksRequest;
const DescribeTimingL7AnalysisDataResponse = models.DescribeTimingL7AnalysisDataResponse;
const ImageOptimize = models.ImageOptimize;
const CreateL7AccRulesRequest = models.CreateL7AccRulesRequest;
const RealtimeLogDeliveryTask = models.RealtimeLogDeliveryTask;
const DeleteFunctionReplicaResponse = models.DeleteFunctionReplicaResponse;
const RulesProperties = models.RulesProperties;
const DescribeSecurityJSInjectionRuleResponse = models.DescribeSecurityJSInjectionRuleResponse;
const OriginACLInfo = models.OriginACLInfo;
const OriginGroupReference = models.OriginGroupReference;
const DeleteLoadBalancerRequest = models.DeleteLoadBalancerRequest;
const CacheKeyCookie = models.CacheKeyCookie;
const ModifyLogStoreRequest = models.ModifyLogStoreRequest;
const DescribeInferenceServicesResponse = models.DescribeInferenceServicesResponse;
const ExceptUserRule = models.ExceptUserRule;
const SecEntry = models.SecEntry;
const ModifyCustomErrorPageResponse = models.ModifyCustomErrorPageResponse;
const ModifySecurityAPIServiceRequest = models.ModifySecurityAPIServiceRequest;
const CreateInferenceAPITokenResponse = models.CreateInferenceAPITokenResponse;
const InferenceServiceDeploymentLogInfo = models.InferenceServiceDeploymentLogInfo;
const LogStoreDeliveryInfo = models.LogStoreDeliveryInfo;
const StandardDebugParameters = models.StandardDebugParameters;
const ConfigGroupVersionInfo = models.ConfigGroupVersionInfo;
const VerifyOwnershipResponse = models.VerifyOwnershipResponse;
const DescribeSecurityIPGroupContentResponse = models.DescribeSecurityIPGroupContentResponse;
const DescribeCustomGroupResponse = models.DescribeCustomGroupResponse;
const Sv = models.Sv;
const Rule = models.Rule;
const DownloadL4LogsRequest = models.DownloadL4LogsRequest;
const SiteFailover = models.SiteFailover;
const ZoneInfo = models.ZoneInfo;
const EdgeKVGetResponse = models.EdgeKVGetResponse;
const CAPTCHAPageChallenge = models.CAPTCHAPageChallenge;
const ModifyZoneSettingRequest = models.ModifyZoneSettingRequest;
const DetectLengthLimitRule = models.DetectLengthLimitRule;
const IPSSLConfig = models.IPSSLConfig;
const DescribeL4ProxyResponse = models.DescribeL4ProxyResponse;
const OriginGroupHealthStatus = models.OriginGroupHealthStatus;
const ModifyDnsRecordsResponse = models.ModifyDnsRecordsResponse;
const BillingDataFilter = models.BillingDataFilter;
const DeleteCustomErrorPageResponse = models.DeleteCustomErrorPageResponse;
const DescribeTimingL7CacheDataResponse = models.DescribeTimingL7CacheDataResponse;
const DescribeDefaultCertificatesRequest = models.DescribeDefaultCertificatesRequest;
const DescribeZonesResponse = models.DescribeZonesResponse;
const DeleteMultiPathGatewayRequest = models.DeleteMultiPathGatewayRequest;
const DeleteCustomErrorPageRequest = models.DeleteCustomErrorPageRequest;
const CustomField = models.CustomField;
const RangeOriginPullParameters = models.RangeOriginPullParameters;
const ModifyCustomGroupResponse = models.ModifyCustomGroupResponse;
const ApplyFreeCertificateResponse = models.ApplyFreeCertificateResponse;
const FloatTimingTypeValue = models.FloatTimingTypeValue;
const BrowserImpersonationDetectionAction = models.BrowserImpersonationDetectionAction;
const CacheKeyHeader = models.CacheKeyHeader;
const DeleteZoneRequest = models.DeleteZoneRequest;
const DeleteFunctionResponse = models.DeleteFunctionResponse;
const BotManagedRule = models.BotManagedRule;
const CurrentOriginACL = models.CurrentOriginACL;
const DescribeIPGroupReferencesResponse = models.DescribeIPGroupReferencesResponse;
const CreateEdgeKVNamespaceRequest = models.CreateEdgeKVNamespaceRequest;
const SecurityConfig = models.SecurityConfig;
const CreateSecurityIPGroupRequest = models.CreateSecurityIPGroupRequest;
const CheckResourceRequest = models.CheckResourceRequest;
const ModifyPlanRequest = models.ModifyPlanRequest;
const DescribeOriginACLResponse = models.DescribeOriginACLResponse;
const SharedCNAMEInfo = models.SharedCNAMEInfo;
const DefaultDenySecurityActionParameters = models.DefaultDenySecurityActionParameters;
const DescribePrefetchTasksRequest = models.DescribePrefetchTasksRequest;
const ModifyL4ProxyRulesRequest = models.ModifyL4ProxyRulesRequest;
const DescribeRulesSettingRequest = models.DescribeRulesSettingRequest;
const EntityStatus = models.EntityStatus;
const StatisticsRecord = models.StatisticsRecord;
const SmartRoutingParameters = models.SmartRoutingParameters;
const DisableOriginACLResponse = models.DisableOriginACLResponse;
const CreateFunctionRuleResponse = models.CreateFunctionRuleResponse;
const CreateMultiPathGatewaySecretKeyRequest = models.CreateMultiPathGatewaySecretKeyRequest;
const DeleteCustomGroupResponse = models.DeleteCustomGroupResponse;
const DescribeMultiPathGatewayRequest = models.DescribeMultiPathGatewayRequest;
const PrivateParameter = models.PrivateParameter;
const CacheKeyConfigParameters = models.CacheKeyConfigParameters;
const MaxNewSessionTriggerConfig = models.MaxNewSessionTriggerConfig;
const CreateOriginGroupRequest = models.CreateOriginGroupRequest;
const ModifyDDoSProtectionRequest = models.ModifyDDoSProtectionRequest;
const DescribeDDoSProtectionResponse = models.DescribeDDoSProtectionResponse;
const CreateSecurityIPGroupResponse = models.CreateSecurityIPGroupResponse;
const CreateSharedCNAMEResponse = models.CreateSharedCNAMEResponse;
const StatusCodeCacheParam = models.StatusCodeCacheParam;
const DeleteMultiPathGatewayResponse = models.DeleteMultiPathGatewayResponse;
const DescribeAvailablePlansResponse = models.DescribeAvailablePlansResponse;
const RateLimitTemplate = models.RateLimitTemplate;
const ConfigGroupWorkModeInfo = models.ConfigGroupWorkModeInfo;
const ContentCompressionParameters = models.ContentCompressionParameters;
const AccelerationDomainCertificate = models.AccelerationDomainCertificate;
const DescribeFunctionComponentBindingsResponse = models.DescribeFunctionComponentBindingsResponse;
const DescribeSecurityTemplateBindingsRequest = models.DescribeSecurityTemplateBindingsRequest;
const DescribeInferenceAPITokensResponse = models.DescribeInferenceAPITokensResponse;
const AlgDetectResult = models.AlgDetectResult;
const EdgeKVListResponse = models.EdgeKVListResponse;
const ModifySharedCNAMERequest = models.ModifySharedCNAMERequest;
const DefaultServerCertInfo = models.DefaultServerCertInfo;
const RuleEngineItem = models.RuleEngineItem;
const ModifySecurityAPIServiceResponse = models.ModifySecurityAPIServiceResponse;
const DescribeInferenceServiceInstancesRequest = models.DescribeInferenceServiceInstancesRequest;
const OCSPStaplingParameters = models.OCSPStaplingParameters;
const CreateL4ProxyRulesRequest = models.CreateL4ProxyRulesRequest;
const DescribeDDoSAttackTopDataResponse = models.DescribeDDoSAttackTopDataResponse;
const SubRule = models.SubRule;
const ModifyPrefetchOriginLimitResponse = models.ModifyPrefetchOriginLimitResponse;
const DescribeCustomGroupRequest = models.DescribeCustomGroupRequest;
const LoadBalancer = models.LoadBalancer;
const OperateInferenceDomainRequest = models.OperateInferenceDomainRequest;
const CustomExpressionField = models.CustomExpressionField;
const DescribeFunctionReplicasResponse = models.DescribeFunctionReplicasResponse;
const CreateSecurityAPIServiceResponse = models.CreateSecurityAPIServiceResponse;
const HostName = models.HostName;
const DeleteRulesRequest = models.DeleteRulesRequest;
const ExceptUserRuleCondition = models.ExceptUserRuleCondition;
const DeleteWebSecurityTemplateResponse = models.DeleteWebSecurityTemplateResponse;
const ModifyL7AccRuleRequest = models.ModifyL7AccRuleRequest;
const MaxAge = models.MaxAge;
const DescribeCustomErrorPagesResponse = models.DescribeCustomErrorPagesResponse;
const DeleteApplicationProxyResponse = models.DeleteApplicationProxyResponse;
const AlgDetectRule = models.AlgDetectRule;
const ModifyOriginACLRequest = models.ModifyOriginACLRequest;
const DescribeSecurityAPIResourceRequest = models.DescribeSecurityAPIResourceRequest;
const OriginACLFamilyInfo = models.OriginACLFamilyInfo;
const DiffIPWhitelist = models.DiffIPWhitelist;
const DeleteSecurityIPGroupResponse = models.DeleteSecurityIPGroupResponse;
const ModifyRuleRequest = models.ModifyRuleRequest;
const DescribeSharedCNAMEResponse = models.DescribeSharedCNAMEResponse;
const RenewPlanRequest = models.RenewPlanRequest;
const DescribePrefetchTasksResponse = models.DescribePrefetchTasksResponse;
const InferenceResourceConfig = models.InferenceResourceConfig;
const ManagedRuleDetail = models.ManagedRuleDetail;
const NextOriginACL = models.NextOriginACL;
const DescribeMultiPathGatewayRegionsRequest = models.DescribeMultiPathGatewayRegionsRequest;
const DescribeZoneSettingRequest = models.DescribeZoneSettingRequest;
const AdvancedOriginRoutingParameters = models.AdvancedOriginRoutingParameters;
const ModifyL4ProxyStatusResponse = models.ModifyL4ProxyStatusResponse;
const FileVerification = models.FileVerification;
const ModifyWebSecurityTemplateResponse = models.ModifyWebSecurityTemplateResponse;
const ModifySecurityPolicyRequest = models.ModifySecurityPolicyRequest;
const CreateFunctionReplicaRequest = models.CreateFunctionReplicaRequest;
const ModifySharedCNAMEResponse = models.ModifySharedCNAMEResponse;
const DeleteL7AccRulesRequest = models.DeleteL7AccRulesRequest;
const SmartRouting = models.SmartRouting;
const CreateApplicationProxyResponse = models.CreateApplicationProxyResponse;
const BotUserRule = models.BotUserRule;
const Task = models.Task;
const CreateZoneRequest = models.CreateZoneRequest;
const CreateInferenceAPITokenRequest = models.CreateInferenceAPITokenRequest;
const LogStoreDataSource = models.LogStoreDataSource;
const DescribeSecurityIPGroupRequest = models.DescribeSecurityIPGroupRequest;
const ZoneConfig = models.ZoneConfig;
const DescribeTimingL7OriginPullDataRequest = models.DescribeTimingL7OriginPullDataRequest;
const ModifyContentIdentifierRequest = models.ModifyContentIdentifierRequest;
const CustomizedHeader = models.CustomizedHeader;
const ModifyDDoSProtectionResponse = models.ModifyDDoSProtectionResponse;
const DescribeFunctionsRequest = models.DescribeFunctionsRequest;
const DescribeLogAnalysisStatisticsResponse = models.DescribeLogAnalysisStatisticsResponse;
const ModifyDnsRecordsStatusRequest = models.ModifyDnsRecordsStatusRequest;
const ManagedRuleAutoUpdate = models.ManagedRuleAutoUpdate;
const CustomRule = models.CustomRule;
const BotExtendAction = models.BotExtendAction;
const CustomAction = models.CustomAction;
const CreatePurgeTaskResponse = models.CreatePurgeTaskResponse;
const DeleteApplicationProxyRuleResponse = models.DeleteApplicationProxyRuleResponse;
const DescribeTopFunctionAnalysisDataRequest = models.DescribeTopFunctionAnalysisDataRequest;
const URLPath = models.URLPath;
const DeleteFunctionRulesResponse = models.DeleteFunctionRulesResponse;
const ExceptionRules = models.ExceptionRules;
const ExceptConfig = models.ExceptConfig;
const RedirectActionParameters = models.RedirectActionParameters;
const DeleteOriginGroupRequest = models.DeleteOriginGroupRequest;
const DescribeDDoSProtectionRequest = models.DescribeDDoSProtectionRequest;
const AclCondition = models.AclCondition;
const DescribeJustInTimeTranscodeTemplatesResponse = models.DescribeJustInTimeTranscodeTemplatesResponse;
const Identification = models.Identification;
const RequestBodyTransferTimeout = models.RequestBodyTransferTimeout;
const L7OfflineLog = models.L7OfflineLog;
const ModifyRuleResponse = models.ModifyRuleResponse;
const ApplicationProxyRule = models.ApplicationProxyRule;
const UpstreamCertInfo = models.UpstreamCertInfo;
const Zone = models.Zone;
const HTTPUpstreamTimeoutParameters = models.HTTPUpstreamTimeoutParameters;
const DescribeCustomGroupReferencesRequest = models.DescribeCustomGroupReferencesRequest;
const DescribeRulesSettingResponse = models.DescribeRulesSettingResponse;
const BindSecurityTemplateToEntityResponse = models.BindSecurityTemplateToEntityResponse;
const BasicBotSettings = models.BasicBotSettings;
const ModifyL4ProxyRulesResponse = models.ModifyL4ProxyRulesResponse;
const DDoSAttackEvent = models.DDoSAttackEvent;
const ClientIpHeader = models.ClientIpHeader;
const DummyParseZoneFullConfigRequest = models.DummyParseZoneFullConfigRequest;
const DescribeConfigGroupVersionDetailRequest = models.DescribeConfigGroupVersionDetailRequest;
const ModifyPlanResponse = models.ModifyPlanResponse;
const DescribeAvailableOriginACLFamilyResponse = models.DescribeAvailableOriginACLFamilyResponse;
const CnameStatus = models.CnameStatus;
const DescribeLogAnalysisDownloadTasksResponse = models.DescribeLogAnalysisDownloadTasksResponse;
const WafConfig = models.WafConfig;
const BandwidthAbuseDefense = models.BandwidthAbuseDefense;
const ServerCertInfo = models.ServerCertInfo;
const DescribeZonesRequest = models.DescribeZonesRequest;
const DescribeZoneConfigImportResultResponse = models.DescribeZoneConfigImportResultResponse;
const ModifyInferenceServiceRequest = models.ModifyInferenceServiceRequest;
const ModifyFunctionComponentBindingsResponse = models.ModifyFunctionComponentBindingsResponse;
const BindSharedCNAMEResponse = models.BindSharedCNAMEResponse;
const DeleteSharedCNAMERequest = models.DeleteSharedCNAMERequest;
const CustomRules = models.CustomRules;
const ModifyRealtimeLogDeliveryTaskRequest = models.ModifyRealtimeLogDeliveryTaskRequest;
const VideoTemplateInfo = models.VideoTemplateInfo;
const TopDataRecord = models.TopDataRecord;
const HandleFunctionRuntimeEnvironmentResponse = models.HandleFunctionRuntimeEnvironmentResponse;
const DestroyPlanRequest = models.DestroyPlanRequest;
const BlockIPActionParameters = models.BlockIPActionParameters;
const CreatePlanRequest = models.CreatePlanRequest;
const DetectLengthLimitConfig = models.DetectLengthLimitConfig;
const DescribeFunctionRuntimeEnvironmentRequest = models.DescribeFunctionRuntimeEnvironmentRequest;
const IPGroup = models.IPGroup;
const CustomActionParameter = models.CustomActionParameter;
const DescribeDnsRecordsRequest = models.DescribeDnsRecordsRequest;
const CreatePrefetchTaskResponse = models.CreatePrefetchTaskResponse;
const CreateSecurityJSInjectionRuleRequest = models.CreateSecurityJSInjectionRuleRequest;
const DescribeMultiPathGatewaysResponse = models.DescribeMultiPathGatewaysResponse;
const MaxAgeParameters = models.MaxAgeParameters;
const ModifyApplicationProxyRuleResponse = models.ModifyApplicationProxyRuleResponse;
const DeleteFunctionReplicaRequest = models.DeleteFunctionReplicaRequest;
const LogAnalysisDownloadTask = models.LogAnalysisDownloadTask;
const DDoS = models.DDoS;
const ModifyL7AccRulePriorityResponse = models.ModifyL7AccRulePriorityResponse;
const DescribeZoneCustomVariablesResponse = models.DescribeZoneCustomVariablesResponse;
const APIService = models.APIService;
const CreateConfigGroupVersionResponse = models.CreateConfigGroupVersionResponse;
const ConfirmOriginACLUpdateRequest = models.ConfirmOriginACLUpdateRequest;
const CreateJustInTimeTranscodeTemplateResponse = models.CreateJustInTimeTranscodeTemplateResponse;
const DownloadL7LogsRequest = models.DownloadL7LogsRequest;
const DNSPodDetail = models.DNSPodDetail;
const RuleCodeActionParams = models.RuleCodeActionParams;
const DescribeSecurityClientAttesterRequest = models.DescribeSecurityClientAttesterRequest;
const DescribeLogAnalysisDetailRequest = models.DescribeLogAnalysisDetailRequest;
const WebSocketParameters = models.WebSocketParameters;
const RuleItem = models.RuleItem;
const SlowRateConfig = models.SlowRateConfig;
const Cache = models.Cache;
const CustomTime = models.CustomTime;
const CreateInferenceServiceResponse = models.CreateInferenceServiceResponse;
const FunctionWeightedSelection = models.FunctionWeightedSelection;
const DetailHost = models.DetailHost;
const DescribeInferenceHardwareSpecificationsResponse = models.DescribeInferenceHardwareSpecificationsResponse;
const InferenceServiceConfig = models.InferenceServiceConfig;
const TopEntry = models.TopEntry;
const JSInjectionRule = models.JSInjectionRule;
const DescribeConfigGroupVersionsResponse = models.DescribeConfigGroupVersionsResponse;
const FunctionEnvironmentVariable = models.FunctionEnvironmentVariable;
const DeleteRealtimeLogDeliveryTaskResponse = models.DeleteRealtimeLogDeliveryTaskResponse;
const RuleCondition = models.RuleCondition;
const DescribeOverviewL7DataResponse = models.DescribeOverviewL7DataResponse;
const DescribeSecurityPolicyRequest = models.DescribeSecurityPolicyRequest;
const OriginGroup = models.OriginGroup;
const DescribeTimingFunctionAnalysisDataRequest = models.DescribeTimingFunctionAnalysisDataRequest;
const DescribeEnvironmentsResponse = models.DescribeEnvironmentsResponse;
const CacheParameters = models.CacheParameters;
const OriginAuthenticationRequestProperties = models.OriginAuthenticationRequestProperties;
const ModifyRealtimeLogDeliveryTaskResponse = models.ModifyRealtimeLogDeliveryTaskResponse;
const RateLimitUserRule = models.RateLimitUserRule;
const DescribeInferenceServiceDeploymentRecordsResponse = models.DescribeInferenceServiceDeploymentRecordsResponse;
const DescribeOriginACLRequest = models.DescribeOriginACLRequest;
const CreatePlanForZoneRequest = models.CreatePlanForZoneRequest;
const DeviceProfile = models.DeviceProfile;
const ConfirmMultiPathGatewayOriginACLResponse = models.ConfirmMultiPathGatewayOriginACLResponse;
const CreateJustInTimeTranscodeTemplateRequest = models.CreateJustInTimeTranscodeTemplateRequest;
const FunctionReplica = models.FunctionReplica;
const TimingDataItem = models.TimingDataItem;
const DescribeZoneCustomVariablesRequest = models.DescribeZoneCustomVariablesRequest;
const InferenceProbeGRPCConfig = models.InferenceProbeGRPCConfig;
const ModifyFunctionRuleResponse = models.ModifyFunctionRuleResponse;
const ModifyFunctionReplicaResponse = models.ModifyFunctionReplicaResponse;
const DescribeL7AccRulesRequest = models.DescribeL7AccRulesRequest;
const ConfigGroupRuleEngineItem = models.ConfigGroupRuleEngineItem;
const DescribeFunctionRulesResponse = models.DescribeFunctionRulesResponse;
const CacheKey = models.CacheKey;
const DownloadL4LogsResponse = models.DownloadL4LogsResponse;
const DescribeMultiPathGatewayOriginACLResponse = models.DescribeMultiPathGatewayOriginACLResponse;
const BindSharedCNAMERequest = models.BindSharedCNAMERequest;
const CreateCustomGroupResponse = models.CreateCustomGroupResponse;
const IpTableConfig = models.IpTableConfig;
const ModifyApplicationProxyStatusRequest = models.ModifyApplicationProxyStatusRequest;
const DeleteOriginGroupResponse = models.DeleteOriginGroupResponse;
const ModifyOriginParameters = models.ModifyOriginParameters;
const DescribeMultiPathGatewayRegionsResponse = models.DescribeMultiPathGatewayRegionsResponse;
const HostCertInfo = models.HostCertInfo;
const DeleteEdgeKVNamespaceRequest = models.DeleteEdgeKVNamespaceRequest;
const DescribeL4ProxyRequest = models.DescribeL4ProxyRequest;
const DescribeIdentificationsRequest = models.DescribeIdentificationsRequest;
const ModifyHostsCertificateResponse = models.ModifyHostsCertificateResponse;
const DescribeSecurityAPIServiceResponse = models.DescribeSecurityAPIServiceResponse;
const InferenceProbeHTTPGetConfig = models.InferenceProbeHTTPGetConfig;
const CreateAccelerationDomainRequest = models.CreateAccelerationDomainRequest;
const BotRatings = models.BotRatings;
const ReferenceHolder = models.ReferenceHolder;
const NormalAction = models.NormalAction;
const DenyActionParameters = models.DenyActionParameters;
const TopDetailData = models.TopDetailData;
const KVNamespace = models.KVNamespace;
const DescribeZoneSettingResponse = models.DescribeZoneSettingResponse;
const CreateMultiPathGatewayResponse = models.CreateMultiPathGatewayResponse;
const DeleteJustInTimeTranscodeTemplatesResponse = models.DeleteJustInTimeTranscodeTemplatesResponse;
const SecurityHeadersToOrigin = models.SecurityHeadersToOrigin;
const DeleteRulesResponse = models.DeleteRulesResponse;
const ModifyDnsRecordsRequest = models.ModifyDnsRecordsRequest;
const DescribeLogAnalysisDetailResponse = models.DescribeLogAnalysisDetailResponse;
const CacheConfig = models.CacheConfig;
const ClientAttestationRules = models.ClientAttestationRules;
const DescribeL7AccSettingRequest = models.DescribeL7AccSettingRequest;
const DescribeEdgeKVNamespacesResponse = models.DescribeEdgeKVNamespacesResponse;
const UpgradePlanResponse = models.UpgradePlanResponse;
const AclConfig = models.AclConfig;
const IntelligenceRuleItem = models.IntelligenceRuleItem;
const JITVideoProcess = models.JITVideoProcess;
const OfflineCache = models.OfflineCache;
const IntelligenceRule = models.IntelligenceRule;
const CreateLoadBalancerResponse = models.CreateLoadBalancerResponse;
const CreateConfigGroupVersionRequest = models.CreateConfigGroupVersionRequest;
const AclUserRule = models.AclUserRule;
const DescribeLoadBalancerListRequest = models.DescribeLoadBalancerListRequest;
const IPExpireInfo = models.IPExpireInfo;
const DescribeFunctionComponentBindingsRequest = models.DescribeFunctionComponentBindingsRequest;
const AccessURLRedirectParameters = models.AccessURLRedirectParameters;
const CacheConfigParameters = models.CacheConfigParameters;
const InferenceServiceDeploymentRecord = models.InferenceServiceDeploymentRecord;
const FunctionComponentBinding = models.FunctionComponentBinding;
const DeleteCustomGroupRequest = models.DeleteCustomGroupRequest;
const CacheKeyParameters = models.CacheKeyParameters;
const ModifyFunctionResponse = models.ModifyFunctionResponse;
const ModifyMultiPathGatewayRequest = models.ModifyMultiPathGatewayRequest;
const CustomGroupItem = models.CustomGroupItem;
const CreateL4ProxyRulesResponse = models.CreateL4ProxyRulesResponse;
const DescribeOriginGroupRequest = models.DescribeOriginGroupRequest;
const KnownBotCategories = models.KnownBotCategories;
const CreateSecurityClientAttesterRequest = models.CreateSecurityClientAttesterRequest;
const DescribeIPRegionRequest = models.DescribeIPRegionRequest;
const BindDomainInfo = models.BindDomainInfo;
const TimingTypeValue = models.TimingTypeValue;
const CreatePlanForZoneResponse = models.CreatePlanForZoneResponse;
const ClientAttester = models.ClientAttester;
const ModifyL4ProxyRulesStatusResponse = models.ModifyL4ProxyRulesStatusResponse;
const CreateFunctionReplicaResponse = models.CreateFunctionReplicaResponse;
const CheckCnameStatusResponse = models.CheckCnameStatusResponse;
const ImportZoneConfigResponse = models.ImportZoneConfigResponse;
const ModifyWebSecurityTemplateRequest = models.ModifyWebSecurityTemplateRequest;
const InferenceServiceInstance = models.InferenceServiceInstance;
const DescribeWebSecurityTemplateRequest = models.DescribeWebSecurityTemplateRequest;
const ClientAttestationRule = models.ClientAttestationRule;
const CustomEndpoint = models.CustomEndpoint;
const WebSecurityTemplates = models.WebSecurityTemplates;
const AccountProtectionSettings = models.AccountProtectionSettings;
const ModifyCustomErrorPageRequest = models.ModifyCustomErrorPageRequest;
const ModifyOriginACLResponse = models.ModifyOriginACLResponse;
const VerifyOwnershipRequest = models.VerifyOwnershipRequest;
const InferenceContainerConfigForModify = models.InferenceContainerConfigForModify;
const ResponseSpeedLimitParameters = models.ResponseSpeedLimitParameters;
const ModifyMultiPathGatewayResponse = models.ModifyMultiPathGatewayResponse;
const BotManagement = models.BotManagement;
const DeleteL4ProxyRequest = models.DeleteL4ProxyRequest;
const DeleteApplicationProxyRequest = models.DeleteApplicationProxyRequest;
const ConfigGroupFunctionWeightedSelection = models.ConfigGroupFunctionWeightedSelection;
const AccelerateMainlandParameters = models.AccelerateMainlandParameters;
const ModifyZoneStatusRequest = models.ModifyZoneStatusRequest;
const UpstreamURLRewriteParameters = models.UpstreamURLRewriteParameters;
const FailReason = models.FailReason;
const ConfigGroupFunctionTrigger = models.ConfigGroupFunctionTrigger;
const ModifyHostsCertificateRequest = models.ModifyHostsCertificateRequest;
const DescribeLogStoresRequest = models.DescribeLogStoresRequest;
const ModifyOriginGroupResponse = models.ModifyOriginGroupResponse;
const DeleteAccelerationDomainsRequest = models.DeleteAccelerationDomainsRequest;
const DescribeLogStoresResponse = models.DescribeLogStoresResponse;
const RenewPlanResponse = models.RenewPlanResponse;
const CustomErrorPage = models.CustomErrorPage;
const DescribeDeployHistoryRequest = models.DescribeDeployHistoryRequest;
const Header = models.Header;
const CreateMultiPathGatewayLineResponse = models.CreateMultiPathGatewayLineResponse;
const BillingData = models.BillingData;
const ModifySecurityPolicyResponse = models.ModifySecurityPolicyResponse;
const DescribePlansRequest = models.DescribePlansRequest;
const CreateSecurityJSInjectionRuleResponse = models.CreateSecurityJSInjectionRuleResponse;
const ModifyOriginGroupRequest = models.ModifyOriginGroupRequest;
const RefreshMultiPathGatewaySecretKeyResponse = models.RefreshMultiPathGatewaySecretKeyResponse;
const DeleteZoneResponse = models.DeleteZoneResponse;
const CreateRuleResponse = models.CreateRuleResponse;
const ModifyL7AccSettingResponse = models.ModifyL7AccSettingResponse;
const InferenceScheduledScalingEffectiveRange = models.InferenceScheduledScalingEffectiveRange;
const DescribeInferenceDomainsResponse = models.DescribeInferenceDomainsResponse;
const DeleteSecurityJSInjectionRuleResponse = models.DeleteSecurityJSInjectionRuleResponse;
const ReturnCustomPageActionParameters = models.ReturnCustomPageActionParameters;
const DescribeSecurityIPGroupContentRequest = models.DescribeSecurityIPGroupContentRequest;
const BindZoneToPlanResponse = models.BindZoneToPlanResponse;
const DeleteWebSecurityTemplateRequest = models.DeleteWebSecurityTemplateRequest;
const DescribeL7AccSettingResponse = models.DescribeL7AccSettingResponse;
const UpstreamHTTP2Parameters = models.UpstreamHTTP2Parameters;
const ModifyAliasDomainRequest = models.ModifyAliasDomainRequest;
const LogStore = models.LogStore;
const OriginInfo = models.OriginInfo;
const CreateDnsRecordRequest = models.CreateDnsRecordRequest;
const ModifyCustomGroupRequest = models.ModifyCustomGroupRequest;
const BrowserImpersonationDetection = models.BrowserImpersonationDetection;
const ModifyApplicationProxyRequest = models.ModifyApplicationProxyRequest;
const DomainDDoSProtection = models.DomainDDoSProtection;
const ModifyAliasDomainStatusRequest = models.ModifyAliasDomainStatusRequest;
const DeleteFunctionRequest = models.DeleteFunctionRequest;
const BindSharedCNAMEMap = models.BindSharedCNAMEMap;
const DeleteRealtimeLogDeliveryTaskRequest = models.DeleteRealtimeLogDeliveryTaskRequest;
const RulesSettingAction = models.RulesSettingAction;
const ForceRedirectHTTPSParameters = models.ForceRedirectHTTPSParameters;
const MutualTLS = models.MutualTLS;
const ClientBehaviorDetection = models.ClientBehaviorDetection;
const DescribeLogAnalysisDownloadTasksRequest = models.DescribeLogAnalysisDownloadTasksRequest;
const ModifyApplicationProxyRuleRequest = models.ModifyApplicationProxyRuleRequest;
const InferenceManualInstanceConfig = models.InferenceManualInstanceConfig;
const CreateFunctionResponse = models.CreateFunctionResponse;
const DescribeLoadBalancerListResponse = models.DescribeLoadBalancerListResponse;
const AlgDetectJS = models.AlgDetectJS;
const SubRuleItem = models.SubRuleItem;
const DescribeL7AccRulesResponse = models.DescribeL7AccRulesResponse;
const DeleteSecurityIPGroupRequest = models.DeleteSecurityIPGroupRequest;
const OriginHealthStatus = models.OriginHealthStatus;
const CustomVariableOperationRuleBranch = models.CustomVariableOperationRuleBranch;
const Grpc = models.Grpc;
const CreateAliasDomainResponse = models.CreateAliasDomainResponse;
const CreateCustomGroupRequest = models.CreateCustomGroupRequest;
const ClientIpCountry = models.ClientIpCountry;
const DeleteSecurityClientAttesterRequest = models.DeleteSecurityClientAttesterRequest;
const DeleteApplicationProxyRuleRequest = models.DeleteApplicationProxyRuleRequest;
const HostsCertificate = models.HostsCertificate;
const ModifyL7AccRuleResponse = models.ModifyL7AccRuleResponse;
const CustomVariableOperationRuleAction = models.CustomVariableOperationRuleAction;
const FileAscriptionInfo = models.FileAscriptionInfo;
const CreateRealtimeLogDeliveryTaskResponse = models.CreateRealtimeLogDeliveryTaskResponse;
const FloatTimingDataItem = models.FloatTimingDataItem;
const DescribeTopL7CacheDataResponse = models.DescribeTopL7CacheDataResponse;
const DescribeFunctionRuntimeEnvironmentResponse = models.DescribeFunctionRuntimeEnvironmentResponse;
const DescribeInferenceServiceDeploymentLogsRequest = models.DescribeInferenceServiceDeploymentLogsRequest;
const GrpcParameters = models.GrpcParameters;
const SetParameters = models.SetParameters;
const BotManagementCustomRules = models.BotManagementCustomRules;
const MultiPathGatewayNextOriginACL = models.MultiPathGatewayNextOriginACL;
const RuleChoicePropertiesItem = models.RuleChoicePropertiesItem;
const WafRule = models.WafRule;
const DescribeSecurityTemplateBindingsResponse = models.DescribeSecurityTemplateBindingsResponse;
const SetContentIdentifierParameters = models.SetContentIdentifierParameters;
const ModifyAliasDomainStatusResponse = models.ModifyAliasDomainStatusResponse;
const CustomVariableOperationSubRule = models.CustomVariableOperationSubRule;
const DeleteFunctionRulesRequest = models.DeleteFunctionRulesRequest;
const CreateInferenceDomainRequest = models.CreateInferenceDomainRequest;
const NoCache = models.NoCache;
const DescribeLogAnalysisStatisticsRequest = models.DescribeLogAnalysisStatisticsRequest;
const ModifyFunctionRequest = models.ModifyFunctionRequest;
const ManagedRuleGroup = models.ManagedRuleGroup;
const DummyParseZoneFullConfigResponse = models.DummyParseZoneFullConfigResponse;
const BotSessionValidation = models.BotSessionValidation;
const SecurityPolicy = models.SecurityPolicy;
const AscriptionInfo = models.AscriptionInfo;
const DescribeInferenceServiceDeploymentRecordsRequest = models.DescribeInferenceServiceDeploymentRecordsRequest;
const ModifySecurityClientAttesterResponse = models.ModifySecurityClientAttesterResponse;
const CheckFreeCertificateVerificationResponse = models.CheckFreeCertificateVerificationResponse;
const FirstPartConfig = models.FirstPartConfig;
const Waf = models.Waf;
const CreateApplicationProxyRuleRequest = models.CreateApplicationProxyRuleRequest;
const JustInTimeTranscodeTemplate = models.JustInTimeTranscodeTemplate;
const ModifyInferenceServiceResponse = models.ModifyInferenceServiceResponse;
const DDosProtectionConfig = models.DDosProtectionConfig;
const CreateWebSecurityTemplateRequest = models.CreateWebSecurityTemplateRequest;
const CreateL4ProxyRequest = models.CreateL4ProxyRequest;
const InferenceEnvironmentVariable = models.InferenceEnvironmentVariable;
const CreatePlanResponse = models.CreatePlanResponse;
const DescribeApplicationProxiesRequest = models.DescribeApplicationProxiesRequest;
const DescribeContentQuotaRequest = models.DescribeContentQuotaRequest;
const MultiPathGatewayLine = models.MultiPathGatewayLine;
const AllowActionParameters = models.AllowActionParameters;
const LogItem = models.LogItem;
const InferenceResourceConfigForModify = models.InferenceResourceConfigForModify;
const Hsts = models.Hsts;
const OwnershipVerification = models.OwnershipVerification;
const CreateRuleRequest = models.CreateRuleRequest;
const DescribeCustomGroupReferencesResponse = models.DescribeCustomGroupReferencesResponse;
const DescribeSecurityPolicyResponse = models.DescribeSecurityPolicyResponse;
const Plan = models.Plan;
const DescribeInferenceServiceMonitorDataRequest = models.DescribeInferenceServiceMonitorDataRequest;
const CreateApplicationProxyRuleResponse = models.CreateApplicationProxyRuleResponse;
const OriginRecord = models.OriginRecord;
const RateLimitingRule = models.RateLimitingRule;
const CertificateInfo = models.CertificateInfo;
const CreateApplicationProxyRequest = models.CreateApplicationProxyRequest;
const ConfirmMultiPathGatewayOriginACLRequest = models.ConfirmMultiPathGatewayOriginACLRequest;
const CC = models.CC;
const HandleFunctionRuntimeEnvironmentRequest = models.HandleFunctionRuntimeEnvironmentRequest;
const ModifyL4ProxyRulesStatusRequest = models.ModifyL4ProxyRulesStatusRequest;
const DescribeCustomErrorPagesRequest = models.DescribeCustomErrorPagesRequest;
const GatewayRegion = models.GatewayRegion;
const CachePrefreshParameters = models.CachePrefreshParameters;
const RuleEngineCustomAction = models.RuleEngineCustomAction;
const Action = models.Action;
const DescribeTimingL7AnalysisDataRequest = models.DescribeTimingL7AnalysisDataRequest;
const UpstreamFollowRedirectParameters = models.UpstreamFollowRedirectParameters;
const DeleteSecurityAPIServiceRequest = models.DeleteSecurityAPIServiceRequest;
const ApplicationProxy = models.ApplicationProxy;
const ModifyApplicationProxyResponse = models.ModifyApplicationProxyResponse;
const ModifySecurityIPGroupResponse = models.ModifySecurityIPGroupResponse;
const SecurityType = models.SecurityType;
const DeleteLogStoreResponse = models.DeleteLogStoreResponse;
const ZoneSetting = models.ZoneSetting;
const ModifyL4ProxyRequest = models.ModifyL4ProxyRequest;
const DescribeSecurityJSInjectionRuleRequest = models.DescribeSecurityJSInjectionRuleRequest;
const DropPageConfig = models.DropPageConfig;
const DescribeSecurityIPGroupInfoRequest = models.DescribeSecurityIPGroupInfoRequest;
const ExceptUserRuleScope = models.ExceptUserRuleScope;
const InferenceHealthCheckConfig = models.InferenceHealthCheckConfig;
const CreateLogAnalysisDownloadTaskRequest = models.CreateLogAnalysisDownloadTaskRequest;
const PartialModule = models.PartialModule;
const DescribeZoneConfigImportResultRequest = models.DescribeZoneConfigImportResultRequest;
const ModifyApplicationProxyRuleStatusRequest = models.ModifyApplicationProxyRuleStatusRequest;
const AccelerateType = models.AccelerateType;
const DeliveryCondition = models.DeliveryCondition;
const InferenceAPIToken = models.InferenceAPIToken;
const ExceptionRule = models.ExceptionRule;
const FollowOrigin = models.FollowOrigin;
const OperateInferenceDomainResponse = models.OperateInferenceDomainResponse;
const EdgeKVDeleteRequest = models.EdgeKVDeleteRequest;
const DescribeMultiPathGatewayResponse = models.DescribeMultiPathGatewayResponse;
const IPRegionInfo = models.IPRegionInfo;
const CustomGroupReference = models.CustomGroupReference;
const DeleteLogStoreRequest = models.DeleteLogStoreRequest;
const DestroyPlanResponse = models.DestroyPlanResponse;
const DescribeInferenceServiceInstancesResponse = models.DescribeInferenceServiceInstancesResponse;
const CreateSecurityAPIResourceRequest = models.CreateSecurityAPIResourceRequest;
const TLSConfigParameters = models.TLSConfigParameters;
const QueryCondition = models.QueryCondition;
const RuleRewriteActionParams = models.RuleRewriteActionParams;
const DescribeL4ProxyRulesResponse = models.DescribeL4ProxyRulesResponse;
const ClientIPHeaderParameters = models.ClientIPHeaderParameters;
const L4OfflineLog = models.L4OfflineLog;
const ModifyAliasDomainResponse = models.ModifyAliasDomainResponse;
const DeleteDnsRecordsRequest = models.DeleteDnsRecordsRequest;
const DescribeAvailableCustomActionsForRuleEngineResponse = models.DescribeAvailableCustomActionsForRuleEngineResponse;
const OfflineCacheParameters = models.OfflineCacheParameters;
const CustomActionParameters = models.CustomActionParameters;
const DeleteAliasDomainRequest = models.DeleteAliasDomainRequest;
const DeleteAccelerationDomainsResponse = models.DeleteAccelerationDomainsResponse;
const DescribeTopL7AnalysisDataResponse = models.DescribeTopL7AnalysisDataResponse;
const DescribeInferenceDomainsRequest = models.DescribeInferenceDomainsRequest;
const DeleteMultiPathGatewayLineRequest = models.DeleteMultiPathGatewayLineRequest;
const Resource = models.Resource;
const DDoSProtection = models.DDoSProtection;
const ModifyResponseHeaderParameters = models.ModifyResponseHeaderParameters;
const DescribeOriginProtectionRequest = models.DescribeOriginProtectionRequest;
const DeleteContentIdentifierResponse = models.DeleteContentIdentifierResponse;
const DescribeHostsSettingRequest = models.DescribeHostsSettingRequest;
const CreateLogStoreRequest = models.CreateLogStoreRequest;
const DescribeDDoSAttackEventRequest = models.DescribeDDoSAttackEventRequest;
const ModifyLogStoreResponse = models.ModifyLogStoreResponse;
const ModifySecurityIPGroupRequest = models.ModifySecurityIPGroupRequest;
const DescribeFunctionReplicasRequest = models.DescribeFunctionReplicasRequest;
const ZoneFullConfig = models.ZoneFullConfig;
const IdentifyZoneRequest = models.IdentifyZoneRequest;
const ModifyZoneCustomVariablesResponse = models.ModifyZoneCustomVariablesResponse;
const VaryParameters = models.VaryParameters;
const L4Proxy = models.L4Proxy;
const AWSS3 = models.AWSS3;
const SkipCondition = models.SkipCondition;
const CreateSharedCNAMERequest = models.CreateSharedCNAMERequest;
const UpstreamHttp2 = models.UpstreamHttp2;
const EnableOriginACLResponse = models.EnableOriginACLResponse;
const DeleteAliasDomainResponse = models.DeleteAliasDomainResponse;
const ComplianceRestriction = models.ComplianceRestriction;
const DeleteSecurityJSInjectionRuleRequest = models.DeleteSecurityJSInjectionRuleRequest;
const BotConfig = models.BotConfig;
const DescribeTopFunctionAnalysisDataResponse = models.DescribeTopFunctionAnalysisDataResponse;
const WebSecurity = models.WebSecurity;
const NSDetail = models.NSDetail;
const EnableOriginACLRequest = models.EnableOriginACLRequest;
const CreateEdgeKVNamespaceResponse = models.CreateEdgeKVNamespaceResponse;
const ModifyZoneResponse = models.ModifyZoneResponse;
const DeleteMultiPathGatewayLineResponse = models.DeleteMultiPathGatewayLineResponse;
const ClientFiltering = models.ClientFiltering;
const DescribePrefetchOriginLimitRequest = models.DescribePrefetchOriginLimitRequest;
const DescribeTopL7CacheDataRequest = models.DescribeTopL7CacheDataRequest;
const InferenceHardwareConfig = models.InferenceHardwareConfig;
const SessionRateControl = models.SessionRateControl;
const CreateLoadBalancerRequest = models.CreateLoadBalancerRequest;
const Https = models.Https;
const DescribeOriginGroupHealthStatusRequest = models.DescribeOriginGroupHealthStatusRequest;
const DescribeContentIdentifiersRequest = models.DescribeContentIdentifiersRequest;
const ExportZoneConfigRequest = models.ExportZoneConfigRequest;
const OriginGroupHealthStatusDetail = models.OriginGroupHealthStatusDetail;
const L4ProxyRule = models.L4ProxyRule;
const NetworkErrorLoggingParameters = models.NetworkErrorLoggingParameters;
const CacheKeyQueryString = models.CacheKeyQueryString;
const ModifyMultiPathGatewayLineRequest = models.ModifyMultiPathGatewayLineRequest;
const AdvancedFilter = models.AdvancedFilter;
const DescribeDDoSAttackDataResponse = models.DescribeDDoSAttackDataResponse;
const TemplateConfig = models.TemplateConfig;
const BotManagementActionOverrides = models.BotManagementActionOverrides;
const ErrorPageReference = models.ErrorPageReference;
const DescribeIdentificationsResponse = models.DescribeIdentificationsResponse;
const BotManagementCustomRule = models.BotManagementCustomRule;
const DeleteL4ProxyResponse = models.DeleteL4ProxyResponse;
const ModifyApplicationProxyRuleStatusResponse = models.ModifyApplicationProxyRuleStatusResponse;
const DisableOriginACLRequest = models.DisableOriginACLRequest;
const TCCaptchaOption = models.TCCaptchaOption;
const ClientIPCountryParameters = models.ClientIPCountryParameters;
const DescribeInferenceServicesRequest = models.DescribeInferenceServicesRequest;
const HostPolicy = models.HostPolicy;
const IncreasePlanQuotaResponse = models.IncreasePlanQuotaResponse;
const DescribeIPRegionResponse = models.DescribeIPRegionResponse;
const DescribeAvailablePlansRequest = models.DescribeAvailablePlansRequest;
const CustomVariableOperation = models.CustomVariableOperation;
const ModifyMultiPathGatewayStatusResponse = models.ModifyMultiPathGatewayStatusResponse;
const IPReputationGroup = models.IPReputationGroup;
const EdgeKVDeleteResponse = models.EdgeKVDeleteResponse;
const DnsVerification = models.DnsVerification;
const AlgDetectSession = models.AlgDetectSession;
const ModifyZoneStatusResponse = models.ModifyZoneStatusResponse;
const DeleteContentIdentifierRequest = models.DeleteContentIdentifierRequest;
const CreateInferenceDomainResponse = models.CreateInferenceDomainResponse;
const RefreshMultiPathGatewaySecretKeyRequest = models.RefreshMultiPathGatewaySecretKeyRequest;
const CreateContentIdentifierRequest = models.CreateContentIdentifierRequest;
const OriginProtectionInfo = models.OriginProtectionInfo;
const DeleteInferenceAPITokenRequest = models.DeleteInferenceAPITokenRequest;
const ModifyPrefetchOriginLimitRequest = models.ModifyPrefetchOriginLimitRequest;
const ModifyDnsRecordsStatusResponse = models.ModifyDnsRecordsStatusResponse;
const ModifySecurityJSInjectionRuleResponse = models.ModifySecurityJSInjectionRuleResponse;
const AliasDomain = models.AliasDomain;
const ImportZoneConfigRequest = models.ImportZoneConfigRequest;
const IpTableRule = models.IpTableRule;
const DescribeDnsRecordsResponse = models.DescribeDnsRecordsResponse;
const UserRiskProfile = models.UserRiskProfile;
const ModifyFunctionRuleRequest = models.ModifyFunctionRuleRequest;
const DescribeSecurityIPGroupResponse = models.DescribeSecurityIPGroupResponse;
const IncreasePlanQuotaRequest = models.IncreasePlanQuotaRequest;
const FunctionRule = models.FunctionRule;
const UpstreamRequestCookie = models.UpstreamRequestCookie;
const NetworkErrorLogging = models.NetworkErrorLogging;
const KeyValuePair = models.KeyValuePair;
const DescribeDDoSAttackTopDataRequest = models.DescribeDDoSAttackTopDataRequest;
const Quic = models.Quic;
const DescribeDDoSAttackDataRequest = models.DescribeDDoSAttackDataRequest;
const SlowAttackDefense = models.SlowAttackDefense;
const CreateCLSIndexRequest = models.CreateCLSIndexRequest;
const DescribeRulesRequest = models.DescribeRulesRequest;
const DescribeContentQuotaResponse = models.DescribeContentQuotaResponse;
const ModifyZoneSettingResponse = models.ModifyZoneSettingResponse;
const DownloadL7LogsResponse = models.DownloadL7LogsResponse;
const AccelerationDomain = models.AccelerationDomain;
const ContentIdentifier = models.ContentIdentifier;
const CreateCustomizeErrorPageResponse = models.CreateCustomizeErrorPageResponse;
const DescribeMultiPathGatewayOriginACLRequest = models.DescribeMultiPathGatewayOriginACLRequest;
const Ipv6 = models.Ipv6;
const ApplyFreeCertificateRequest = models.ApplyFreeCertificateRequest;
const StatusCodeCacheParameters = models.StatusCodeCacheParameters;
const RewriteAction = models.RewriteAction;
const TemplateScope = models.TemplateScope;
const AICrawlerDetection = models.AICrawlerDetection;
const ErrorPage = models.ErrorPage;
const APIResource = models.APIResource;
const SecEntryValue = models.SecEntryValue;
const HTTP2Parameters = models.HTTP2Parameters;
const InferenceAffinityConfig = models.InferenceAffinityConfig;
const DescribeOverviewL7DataRequest = models.DescribeOverviewL7DataRequest;
const CreateMultiPathGatewayRequest = models.CreateMultiPathGatewayRequest;
const RuleNormalActionParams = models.RuleNormalActionParams;
const DeleteSharedCNAMEResponse = models.DeleteSharedCNAMEResponse;
const ModifyMultiPathGatewaySecretKeyResponse = models.ModifyMultiPathGatewaySecretKeyResponse;
const DescribeMultiPathGatewaySecretKeyRequest = models.DescribeMultiPathGatewaySecretKeyRequest;
const DDoSBlockData = models.DDoSBlockData;
const IPSSLSetting = models.IPSSLSetting;
const ModifyFunctionComponentBindingsRequest = models.ModifyFunctionComponentBindingsRequest;
const ModifyZoneCustomVariablesRequest = models.ModifyZoneCustomVariablesRequest;
const DescribeIPGroupReferencesRequest = models.DescribeIPGroupReferencesRequest;
const DescribeAvailableOriginACLFamilyRequest = models.DescribeAvailableOriginACLFamilyRequest;
const ModifyFunctionReplicaRequest = models.ModifyFunctionReplicaRequest;
const DescribeMultiPathGatewaysRequest = models.DescribeMultiPathGatewaysRequest;
const BotPortraitRule = models.BotPortraitRule;
const DeleteL4ProxyRulesResponse = models.DeleteL4ProxyRulesResponse;
const ModifyMultiPathGatewaySecretKeyRequest = models.ModifyMultiPathGatewaySecretKeyRequest;
const L4ProxyRemoteAuth = models.L4ProxyRemoteAuth;
const DnsRecord = models.DnsRecord;
const InferenceContainerConfig = models.InferenceContainerConfig;
const OriginPrivateParameters = models.OriginPrivateParameters;
const RuleEngineCustomActionParameterSchema = models.RuleEngineCustomActionParameterSchema;
const ModifyZoneWorkModeResponse = models.ModifyZoneWorkModeResponse;
const HSTSParameters = models.HSTSParameters;
const Tag = models.Tag;
const DeleteSecurityAPIResourceResponse = models.DeleteSecurityAPIResourceResponse;
const BindZoneToPlanRequest = models.BindZoneToPlanRequest;
const DescribeCustomGroupsRequest = models.DescribeCustomGroupsRequest;
const BotManagementLite = models.BotManagementLite;
const IPWhitelist = models.IPWhitelist;
const DescribeSharedCNAMERequest = models.DescribeSharedCNAMERequest;
const AccessURLRedirectPort = models.AccessURLRedirectPort;
const ModifyZoneRequest = models.ModifyZoneRequest;
const ModifyL7AccSettingRequest = models.ModifyL7AccSettingRequest;
const ModifyFunctionRulePriorityResponse = models.ModifyFunctionRulePriorityResponse;
const CreateCustomizeErrorPageRequest = models.CreateCustomizeErrorPageRequest;
const InferenceScheduledScalingPolicy = models.InferenceScheduledScalingPolicy;
const DescribeRealtimeLogDeliveryTasksResponse = models.DescribeRealtimeLogDeliveryTasksResponse;
const ModifyApplicationProxyStatusResponse = models.ModifyApplicationProxyStatusResponse;
const DescribeInferenceHardwareSpecificationsRequest = models.DescribeInferenceHardwareSpecificationsRequest;
const DescribeMultiPathGatewayLineResponse = models.DescribeMultiPathGatewayLineResponse;
const SessionIdAffinityConfig = models.SessionIdAffinityConfig;
const OriginGroupInLoadBalancer = models.OriginGroupInLoadBalancer;
const FunctionRuleCondition = models.FunctionRuleCondition;
const HTTPResponseParameters = models.HTTPResponseParameters;
const DescribeEdgeKVNamespacesRequest = models.DescribeEdgeKVNamespacesRequest;
const UpstreamRequestParameters = models.UpstreamRequestParameters;
const ModifyMultiPathGatewayStatusRequest = models.ModifyMultiPathGatewayStatusRequest;
const DeleteSecurityClientAttesterResponse = models.DeleteSecurityClientAttesterResponse;
const TCRCEOption = models.TCRCEOption;
const ErrorPageParameters = models.ErrorPageParameters;
const NsVerification = models.NsVerification;
const AccelerateMainland = models.AccelerateMainland;
const InferenceDomain = models.InferenceDomain;
const ChallengeActionParameters = models.ChallengeActionParameters;
const SecurityPolicyTemplateInfo = models.SecurityPolicyTemplateInfo;
const StandardDebug = models.StandardDebug;
const RateLimitTemplateDetail = models.RateLimitTemplateDetail;
const AuthenticationParameters = models.AuthenticationParameters;
const BindSecurityTemplateToEntityRequest = models.BindSecurityTemplateToEntityRequest;
const RuleEngineSubRule = models.RuleEngineSubRule;
const InferenceHardwareConfigForModify = models.InferenceHardwareConfigForModify;
const ExportZoneConfigResponse = models.ExportZoneConfigResponse;
const PostMaxSize = models.PostMaxSize;
const DescribeBillingDataResponse = models.DescribeBillingDataResponse;
const Filter = models.Filter;
const CreateAccelerationDomainResponse = models.CreateAccelerationDomainResponse;
const ModifyAccelerationDomainStatusesRequest = models.ModifyAccelerationDomainStatusesRequest;
const CreateZoneResponse = models.CreateZoneResponse;
const CreateL4ProxyResponse = models.CreateL4ProxyResponse;
const CustomGroup = models.CustomGroup;
const EdgeKVPutRequest = models.EdgeKVPutRequest;
const EdgeKVPutResponse = models.EdgeKVPutResponse;
const DeleteLoadBalancerResponse = models.DeleteLoadBalancerResponse;
const DeleteL7AccRulesResponse = models.DeleteL7AccRulesResponse;
const DescribeOriginGroupHealthStatusResponse = models.DescribeOriginGroupHealthStatusResponse;
const DescribeContentIdentifiersResponse = models.DescribeContentIdentifiersResponse;
const CacheConfigCustomTime = models.CacheConfigCustomTime;
const ManagedRules = models.ManagedRules;
const SecurityTemplateBinding = models.SecurityTemplateBinding;
const DescribeMultiPathGatewaySecretKeyResponse = models.DescribeMultiPathGatewaySecretKeyResponse;
const CreateSecurityAPIResourceResponse = models.CreateSecurityAPIResourceResponse;
const OriginPullProtocolParameters = models.OriginPullProtocolParameters;
const CacheTag = models.CacheTag;
const CreateSecurityClientAttesterResponse = models.CreateSecurityClientAttesterResponse;
const SecurityWeightedAction = models.SecurityWeightedAction;
const ModifyMultiPathGatewayLineResponse = models.ModifyMultiPathGatewayLineResponse;
const DescribeDefaultCertificatesResponse = models.DescribeDefaultCertificatesResponse;
const SemanticAnalysisRules = models.SemanticAnalysisRules;
const CreateOriginGroupResponse = models.CreateOriginGroupResponse;
const CreateMultiPathGatewayLineRequest = models.CreateMultiPathGatewayLineRequest;
const IPGroupReference = models.IPGroupReference;
const ZoneCustomVariables = models.ZoneCustomVariables;
const CreateContentIdentifierResponse = models.CreateContentIdentifierResponse;
const HostHeaderParameters = models.HostHeaderParameters;
const DescribeConfigGroupVersionsRequest = models.DescribeConfigGroupVersionsRequest;
const MultiPathGatewayCurrentOriginACL = models.MultiPathGatewayCurrentOriginACL;
const OperateInferenceServiceResponse = models.OperateInferenceServiceResponse;
const DescribeL4ProxyRulesRequest = models.DescribeL4ProxyRulesRequest;
const AiRule = models.AiRule;
const Function = models.Function;
const DropPageDetail = models.DropPageDetail;
const DescribeWebSecurityTemplatesResponse = models.DescribeWebSecurityTemplatesResponse;
const KVNamespaceParameters = models.KVNamespaceParameters;
const DescribePrefetchOriginLimitResponse = models.DescribePrefetchOriginLimitResponse;
const Quota = models.Quota;
const CheckCnameStatusRequest = models.CheckCnameStatusRequest;
const CheckFreeCertificateVerificationRequest = models.CheckFreeCertificateVerificationRequest;
const DetectLengthLimitCondition = models.DetectLengthLimitCondition;
const CheckResourceResponse = models.CheckResourceResponse;
const InferenceService = models.InferenceService;
const DeleteInferenceAPITokenResponse = models.DeleteInferenceAPITokenResponse;
const ModifySecurityAPIResourceResponse = models.ModifySecurityAPIResourceResponse;
const DescribePlansResponse = models.DescribePlansResponse;
const UpgradePlanRequest = models.UpgradePlanRequest;
const CreatePurgeTaskRequest = models.CreatePurgeTaskRequest;
const DeleteDnsRecordsResponse = models.DeleteDnsRecordsResponse;
const ModifyRequestHeaderParameters = models.ModifyRequestHeaderParameters;
const InferenceScalingPolicy = models.InferenceScalingPolicy;
const CreateWebSecurityTemplateResponse = models.CreateWebSecurityTemplateResponse;
const BotIntelligence = models.BotIntelligence;
const OriginCertificateVerify = models.OriginCertificateVerify;
const SearchEngineBots = models.SearchEngineBots;
const DescribePurgeTasksResponse = models.DescribePurgeTasksResponse;
const HttpDDoSProtection = models.HttpDDoSProtection;
const CheckRegionHealthStatus = models.CheckRegionHealthStatus;
const FrequentScanningProtection = models.FrequentScanningProtection;
const DescribeFunctionRulesRequest = models.DescribeFunctionRulesRequest;
const DeployConfigGroupVersionResponse = models.DeployConfigGroupVersionResponse;
const Addresses = models.Addresses;
const RateLimitIntelligence = models.RateLimitIntelligence;
const DescribeDeployHistoryResponse = models.DescribeDeployHistoryResponse;
const DescribeJustInTimeTranscodeTemplatesRequest = models.DescribeJustInTimeTranscodeTemplatesRequest;
const QueryString = models.QueryString;
const ModifySecurityClientAttesterRequest = models.ModifySecurityClientAttesterRequest;
const DescribeAccelerationDomainsRequest = models.DescribeAccelerationDomainsRequest;
const CreateDnsRecordResponse = models.CreateDnsRecordResponse;
const DescribeTimingL4DataRequest = models.DescribeTimingL4DataRequest;
const URLNormalizationParameters = models.URLNormalizationParameters;
const DescribeTimingL4DataResponse = models.DescribeTimingL4DataResponse;
const CNAMEDetail = models.CNAMEDetail;
const OriginAuthenticationParameters = models.OriginAuthenticationParameters;
const RuleEngineAction = models.RuleEngineAction;
const VanityNameServersIps = models.VanityNameServersIps;


/**
 * teo client
 * @class
 */
class TeoClient extends AbstractClient {

    constructor(credential, region, profile) {
        super("teo.intl.tencentcloudapi.com", "2022-09-01", credential, region, profile);
    }
    
    /**
     * This API is used to terminate a billing plan when you need to stop billing for an Edgeone plan.
> The following conditions must be met to terminate a billing plan:
1. The plan has expired (except for the Enterprise Edition Plan);
2. All sites under the package have been shut down or deleted.

> The site status can be queried through the [Query Site List](https://www.tencentcloud.com/document/product/1552/80713?from_cn_redirect=1) interface.
A site can be deactivated by switching the site to a closed status through the [Switch Site Status](https://www.tencentcloud.com/document/product/1552/80707?from_cn_redirect=1) interface.
A site can be deleted by using the Delete Site API.
     * @param {DestroyPlanRequest} req
     * @param {function(string, DestroyPlanResponse):void} cb
     * @public
     */
    DestroyPlan(req, cb) {
        let resp = new DestroyPlanResponse();
        this.request("DestroyPlan", req, resp, cb);
    }

    /**
     * After a site is created and accessed in NS mode, you can create DNS records through this API.
     * @param {CreateDnsRecordRequest} req
     * @param {function(string, CreateDnsRecordResponse):void} cb
     * @public
     */
    CreateDnsRecord(req, cb) {
        let resp = new CreateDnsRecordResponse();
        this.request("CreateDnsRecord", req, resp, cb);
    }

    /**
     * This API is used to export site configuration by users based on desired configuration items. The exported configuration is used for import via the site configuration import API.
     * @param {ExportZoneConfigRequest} req
     * @param {function(string, ExportZoneConfigResponse):void} cb
     * @public
     */
    ExportZoneConfig(req, cb) {
        let resp = new ExportZoneConfigResponse();
        this.request("ExportZoneConfig", req, resp, cb);
    }

    /**
     * This API is used to query content identifiers in batches. They can be filtered by ID, description, status, or tags. Deleted content identifiers queried by status are only retained for three months. This feature is only open in the allowlist.
     * @param {DescribeContentIdentifiersRequest} req
     * @param {function(string, DescribeContentIdentifiersResponse):void} cb
     * @public
     */
    DescribeContentIdentifiers(req, cb) {
        let resp = new DescribeContentIdentifiersResponse();
        this.request("DescribeContentIdentifiers", req, resp, cb);
    }

    /**
     * This API is used to delete an edge function. Once deleted, the function cannot be recovered, and associated trigger rules, environment variables, and replicas are also deleted.
     * @param {DeleteFunctionRequest} req
     * @param {function(string, DeleteFunctionResponse):void} cb
     * @public
     */
    DeleteFunction(req, cb) {
        let resp = new DeleteFunctionResponse();
        this.request("DeleteFunction", req, resp, cb);
    }

    /**
     * When origin server resources update but the node cache TTL has not expired, users still access old resources. At this point, use this API to update node resources. The following two methods can trigger updates: <li>Direct deletion: Delete the node cache without any validation. User requests trigger origin-pull.</li><li>Mark expiration: Mark node resources as expired. User requests trigger back-to-origin validation, which sends HTTP conditional requests with If-None-Match and If-Modified-Since headers. If the origin server responds with 200, the node fetches new resources from the origin and updates the cache. If the origin server responds with 304, the cache will not be updated.</li>

For details on purging cache tasks, see [Purge Cache](https://www.tencentcloud.com/document/product/1552/70759?from_cn_redirect=1).
     * @param {CreatePurgeTaskRequest} req
     * @param {function(string, CreatePurgeTaskResponse):void} cb
     * @public
     */
    CreatePurgeTask(req, cb) {
        let resp = new CreatePurgeTaskResponse();
        this.request("CreatePurgeTask", req, resp, cb);
    }

    /**
     * This API is used to query exclusive DDoS protection info of a site.
     * @param {DescribeDDoSProtectionRequest} req
     * @param {function(string, DescribeDDoSProtectionResponse):void} cb
     * @public
     */
    DescribeDDoSProtection(req, cb) {
        let resp = new DescribeDDoSProtectionResponse();
        this.request("DescribeDDoSProtection", req, resp, cb);
    }

    /**
     * This API is used to query the available region list of user-created multi-channel security acceleration gateways.
     * @param {DescribeMultiPathGatewayRegionsRequest} req
     * @param {function(string, DescribeMultiPathGatewayRegionsResponse):void} cb
     * @public
     */
    DescribeMultiPathGatewayRegions(req, cb) {
        let resp = new DescribeMultiPathGatewayRegionsResponse();
        this.request("DescribeMultiPathGatewayRegions", req, resp, cb);
    }

    /**
     * This API is used to query L7 cache analysis time series traffic data. This API is to be deprecated. Please use the <a href="https://www.tencentcloud.com/document/product/1552/80648?from_cn_redirect=1">DescribeTimingL7AnalysisData</a> API.
     * @param {DescribeTimingL7CacheDataRequest} req
     * @param {function(string, DescribeTimingL7CacheDataResponse):void} cb
     * @public
     */
    DescribeTimingL7CacheData(req, cb) {
        let resp = new DescribeTimingL7CacheDataResponse();
        this.request("DescribeTimingL7CacheData", req, resp, cb);
    }

    /**
     * Purchase a package for the selected site not bound to a package.
     * @param {CreatePlanForZoneRequest} req
     * @param {function(string, CreatePlanForZoneResponse):void} cb
     * @public
     */
    CreatePlanForZone(req, cb) {
        let resp = new CreatePlanForZoneResponse();
        this.request("CreatePlanForZone", req, resp, cb);
    }

    /**
     * Query the content management API quota
     * @param {DescribeContentQuotaRequest} req
     * @param {function(string, DescribeContentQuotaResponse):void} cb
     * @public
     */
    DescribeContentQuota(req, cb) {
        let resp = new DescribeContentQuotaResponse();
        this.request("DescribeContentQuota", req, resp, cb);
    }

    /**
     * Create a security policy configuration template
     * @param {CreateWebSecurityTemplateRequest} req
     * @param {function(string, CreateWebSecurityTemplateResponse):void} cb
     * @public
     */
    CreateWebSecurityTemplate(req, cb) {
        let resp = new CreateWebSecurityTemplateResponse();
        this.request("CreateWebSecurityTemplate", req, resp, cb);
    }

    /**
     * This API is used to query real-time log delivery task list.
     * @param {DescribeRealtimeLogDeliveryTasksRequest} req
     * @param {function(string, DescribeRealtimeLogDeliveryTasksResponse):void} cb
     * @public
     */
    DescribeRealtimeLogDeliveryTasks(req, cb) {
        let resp = new DescribeRealtimeLogDeliveryTasksResponse();
        this.request("DescribeRealtimeLogDeliveryTasks", req, resp, cb);
    }

    /**
     * Modifies site information.
     * @param {ModifyZoneRequest} req
     * @param {function(string, ModifyZoneResponse):void} cb
     * @public
     */
    ModifyZone(req, cb) {
        let resp = new ModifyZoneResponse();
        this.request("ModifyZone", req, resp, cb);
    }

    /**
     * This API is used to modify an edge function. It supports modifying the function content and description. The function will take effect immediately after modification and redeployment.
     * @param {ModifyFunctionRequest} req
     * @param {function(string, ModifyFunctionResponse):void} cb
     * @public
     */
    ModifyFunction(req, cb) {
        let resp = new ModifyFunctionResponse();
        this.request("ModifyFunction", req, resp, cb);
    }

    /**
     * Queries security policy configuration template details
     * @param {DescribeWebSecurityTemplateRequest} req
     * @param {function(string, DescribeWebSecurityTemplateResponse):void} cb
     * @public
     */
    DescribeWebSecurityTemplate(req, cb) {
        let resp = new DescribeWebSecurityTemplateResponse();
        this.request("DescribeWebSecurityTemplate", req, resp, cb);
    }

    /**
     * This API is used to query the deployment history list of an inference service. It returns the operation type, status, duration, configuration snapshot, and whether it is the currently effective configuration for each deployment. Pagination and sorting are supported.
     * @param {DescribeInferenceServiceDeploymentRecordsRequest} req
     * @param {function(string, DescribeInferenceServiceDeploymentRecordsResponse):void} cb
     * @public
     */
    DescribeInferenceServiceDeploymentRecords(req, cb) {
        let resp = new DescribeInferenceServiceDeploymentRecordsResponse();
        this.request("DescribeInferenceServiceDeploymentRecords", req, resp, cb);
    }

    /**
     * Creates a trigger rule for an edge function. It supports customized filter conditions to determine whether to execute a function. When a function needs to be executed, multiple ways are provided to select the target function, including directly specifying, selecting based on the client's associated region, and weight-based selection.
     * @param {CreateFunctionRuleRequest} req
     * @param {function(string, CreateFunctionRuleResponse):void} cb
     * @public
     */
    CreateFunctionRule(req, cb) {
        let resp = new CreateFunctionRuleResponse();
        this.request("CreateFunctionRule", req, resp, cb);
    }

    /**
     * This API is used to delete a trigger rule for an edge function.
     * @param {DeleteFunctionRulesRequest} req
     * @param {function(string, DeleteFunctionRulesResponse):void} cb
     * @public
     */
    DeleteFunctionRules(req, cb) {
        let resp = new DeleteFunctionRulesResponse();
        this.request("DeleteFunctionRules", req, resp, cb);
    }

    /**
     * This API is used to enable or disable the status of layer-4 proxy rules, supporting both individual and batch operation.
     * @param {ModifyL4ProxyRulesStatusRequest} req
     * @param {function(string, ModifyL4ProxyRulesStatusResponse):void} cb
     * @public
     */
    ModifyL4ProxyRulesStatus(req, cb) {
        let resp = new ModifyL4ProxyRulesStatusResponse();
        this.request("ModifyL4ProxyRulesStatus", req, resp, cb);
    }

    /**
     * Used to verify site ownership.
     * @param {IdentifyZoneRequest} req
     * @param {function(string, IdentifyZoneResponse):void} cb
     * @public
     */
    IdentifyZone(req, cb) {
        let resp = new IdentifyZoneResponse();
        this.request("IdentifyZone", req, resp, cb);
    }

    /**
     * Query the default certificate list
<p style="color: red;">Note: This earlier version interface is no longer updated. New features will only be provided in the latest version interface. Existing capacities supported by the earlier version interface will not be affected. To query the cert configured for a domain name, please use DescribeAccelerationDomains.</p>
     * @param {DescribeDefaultCertificatesRequest} req
     * @param {function(string, DescribeDefaultCertificatesResponse):void} cb
     * @public
     */
    DescribeDefaultCertificates(req, cb) {
        let resp = new DescribeDefaultCertificatesResponse();
        this.request("DescribeDefaultCertificates", req, resp, cb);
    }

    /**
     * This API is used to query the log download task list for log analysis. Note: Only download task records from the last three days are retained.
     * @param {DescribeLogAnalysisDownloadTasksRequest} req
     * @param {function(string, DescribeLogAnalysisDownloadTasksResponse):void} cb
     * @public
     */
    DescribeLogAnalysisDownloadTasks(req, cb) {
        let resp = new DescribeLogAnalysisDownloadTasksResponse();
        this.request("DescribeLogAnalysisDownloadTasks", req, resp, cb);
    }

    /**
     * This API is used to update the multi-channel security gateway status.
     * @param {ModifyMultiPathGatewayStatusRequest} req
     * @param {function(string, ModifyMultiPathGatewayStatusResponse):void} cb
     * @public
     */
    ModifyMultiPathGatewayStatus(req, cb) {
        let resp = new ModifyMultiPathGatewayStatusResponse();
        this.request("ModifyMultiPathGatewayStatus", req, resp, cb);
    }

    /**
     * This API is used to modify a rule in the [rule engine](https://www.tencentcloud.com/document/product/1552/70901?from_cn_redirect=1). Only one rule can be modified at a time.
     * @param {ModifyL7AccRuleRequest} req
     * @param {function(string, ModifyL7AccRuleResponse):void} cb
     * @public
     */
    ModifyL7AccRule(req, cb) {
        let resp = new ModifyL7AccRuleResponse();
        this.request("ModifyL7AccRule", req, resp, cb);
    }

    /**
     * This API is used to view domain information under a site, including acceleration domain names, origin servers, and domain name status. You can view information of all domains under a site, or specify filter conditions to query specific domain information.
     * @param {DescribeAccelerationDomainsRequest} req
     * @param {function(string, DescribeAccelerationDomainsResponse):void} cb
     * @public
     */
    DescribeAccelerationDomains(req, cb) {
        let resp = new DescribeAccelerationDomainsResponse();
        this.request("DescribeAccelerationDomains", req, resp, cb);
    }

    /**
     * This API is used to query the runtime environment of an edge function, including environment variables.
     * @param {DescribeFunctionRuntimeEnvironmentRequest} req
     * @param {function(string, DescribeFunctionRuntimeEnvironmentResponse):void} cb
     * @public
     */
    DescribeFunctionRuntimeEnvironment(req, cb) {
        let resp = new DescribeFunctionRuntimeEnvironmentResponse();
        this.request("DescribeFunctionRuntimeEnvironment", req, resp, cb);
    }

    /**
     * Query client authentication option configurations.
     * @param {DescribeSecurityClientAttesterRequest} req
     * @param {function(string, DescribeSecurityClientAttesterResponse):void} cb
     * @public
     */
    DescribeSecurityClientAttester(req, cb) {
        let resp = new DescribeSecurityClientAttesterResponse();
        this.request("DescribeSecurityClientAttester", req, resp, cb);
    }

    /**
     * Modify origin group configuration. Newly submitted origin records will overwrite the original origin records in the origin group.
     * @param {ModifyOriginGroupRequest} req
     * @param {function(string, ModifyOriginGroupResponse):void} cb
     * @public
     */
    ModifyOriginGroup(req, cb) {
        let resp = new ModifyOriginGroupResponse();
        this.request("ModifyOriginGroup", req, resp, cb);
    }

    /**
     * Used to delete API resources.
     * @param {DeleteSecurityAPIResourceRequest} req
     * @param {function(string, DeleteSecurityAPIResourceResponse):void} cb
     * @public
     */
    DeleteSecurityAPIResource(req, cb) {
        let resp = new DeleteSecurityAPIResourceResponse();
        this.request("DeleteSecurityAPIResource", req, resp, cb);
    }

    /**
     * This API is on an earlier version. If you want to call it, switch to the latest version. For details, see Deleting a Layer 4 Proxy Instance.
](https://www.tencentcloud.com/document/product/1552/103415?from_cn_redirect=1) .
     * @param {DeleteApplicationProxyRequest} req
     * @param {function(string, DeleteApplicationProxyResponse):void} cb
     * @public
     */
    DeleteApplicationProxy(req, cb) {
        let resp = new DeleteApplicationProxyResponse();
        this.request("DeleteApplicationProxy", req, resp, cb);
    }

    /**
     * This API is used to modify the global configuration of site acceleration.
     * @param {ModifyL7AccSettingRequest} req
     * @param {function(string, ModifyL7AccSettingResponse):void} cb
     * @public
     */
    ModifyL7AccSetting(req, cb) {
        let resp = new ModifyL7AccSettingResponse();
        this.request("ModifyL7AccSetting", req, resp, cb);
    }

    /**
     * Used to create API resources.
     * @param {CreateSecurityAPIResourceRequest} req
     * @param {function(string, CreateSecurityAPIResourceResponse):void} cb
     * @public
     */
    CreateSecurityAPIResource(req, cb) {
        let resp = new CreateSecurityAPIResourceResponse();
        this.request("CreateSecurityAPIResource", req, resp, cb);
    }

    /**
     * This API is used to modify the configuration for connecting lines to the multi-channel security acceleration gateway, including EdgeOne Layer 4 proxy lines and custom lines.
     * @param {ModifyMultiPathGatewayLineRequest} req
     * @param {function(string, ModifyMultiPathGatewayLineResponse):void} cb
     * @public
     */
    ModifyMultiPathGatewayLine(req, cb) {
        let resp = new ModifyMultiPathGatewayLineResponse();
        this.request("ModifyMultiPathGatewayLine", req, resp, cb);
    }

    /**
     * This API is used to enable or disable an L4 proxy instance.
     * @param {ModifyL4ProxyStatusRequest} req
     * @param {function(string, ModifyL4ProxyStatusResponse):void} cb
     * @public
     */
    ModifyL4ProxyStatus(req, cb) {
        let resp = new ModifyL4ProxyStatusResponse();
        this.request("ModifyL4ProxyStatus", req, resp, cb);
    }

    /**
     * This API is used to obtain the offline log download link for an L7 domain.
**Note:** EO stores offline logs and provides a download service only when the offline log feature is enabled. For specific features, see the [document](https://www.tencentcloud.com/document/product/1552/73660?from_cn_redirect=1).
     * @param {DownloadL7LogsRequest} req
     * @param {function(string, DownloadL7LogsResponse):void} cb
     * @public
     */
    DownloadL7Logs(req, cb) {
        let resp = new DownloadL7LogsResponse();
        this.request("DownloadL7Logs", req, resp, cb);
    }

    /**
     * This API is used to create a content identifier. You can set the description, tag, and other information. At the same time, you need to bind an enterprise package for billing data statistics. A content identifier can only be bound to one billing package, while a billing package can bind multiple content identifiers. This functionality is only available to allowlisted users.
     * @param {CreateContentIdentifierRequest} req
     * @param {function(string, CreateContentIdentifierResponse):void} cb
     * @public
     */
    CreateContentIdentifier(req, cb) {
        let resp = new CreateContentIdentifierResponse();
        this.request("CreateContentIdentifier", req, resp, cb);
    }

    /**
     * This API is used to query the binding relationship between L7 acceleration domains/L4 proxy instances and origin IP ranges under a site, as well as origin IP range details. If you want to periodically get the latest version of origin IP ranges through an automation script, you can poll this API at a low frequency (once every three days is recommended). If the NextOriginACL field has a return value, synchronize the latest origin IP ranges to the origin server firewall configuration.
     * @param {DescribeOriginACLRequest} req
     * @param {function(string, DescribeOriginACLResponse):void} cb
     * @public
     */
    DescribeOriginACL(req, cb) {
        let resp = new DescribeOriginACLResponse();
        this.request("DescribeOriginACL", req, resp, cb);
    }

    /**
     * This API is on an earlier version. If you want to call it, switch to the latest version. For details, see Deleting L4 Proxy Rules (https://www.tencentcloud.com/document/product/1552/103414?from_cn_redirect=1).
     * @param {DeleteApplicationProxyRuleRequest} req
     * @param {function(string, DeleteApplicationProxyRuleResponse):void} cb
     * @public
     */
    DeleteApplicationProxyRule(req, cb) {
        let resp = new DeleteApplicationProxyRuleResponse();
        this.request("DeleteApplicationProxyRule", req, resp, cb);
    }

    /**
     * When the site access type is CNAME, all domain names under the site must complete CNAME record configuration as specified by the CNAME domain assigned by EdgeOne.
This API is used to obtain the CNAME domain name assigned by EdgeOne for the integrated domain name, and to validate the CNAME configuration status of the integrated domain name.
     * @param {CheckCnameStatusRequest} req
     * @param {function(string, CheckCnameStatusResponse):void} cb
     * @public
     */
    CheckCnameStatus(req, cb) {
        let resp = new CheckCnameStatusResponse();
        this.request("CheckCnameStatus", req, resp, cb);
    }

    /**
     * This API is used to query log analysis details. The data comes from the log data pushed by real-time log push tasks under the site with the destination "log-analysis".
     * @param {DescribeLogAnalysisDetailRequest} req
     * @param {function(string, DescribeLogAnalysisDetailResponse):void} cb
     * @public
     */
    DescribeLogAnalysisDetail(req, cb) {
        let resp = new DescribeLogAnalysisDetailResponse();
        this.request("DescribeLogAnalysisDetail", req, resp, cb);
    }

    /**
     * Delete a specified IP group. If a rule references the IP group, deletion is not allowed.
     * @param {DeleteSecurityIPGroupRequest} req
     * @param {function(string, DeleteSecurityIPGroupResponse):void} cb
     * @public
     */
    DeleteSecurityIPGroup(req, cb) {
        let resp = new DeleteSecurityIPGroupResponse();
        this.request("DeleteSecurityIPGroup", req, resp, cb);
    }

    /**
     * This API is used to obtain policy settings that use IP grouping.
     * @param {DescribeIPGroupReferencesRequest} req
     * @param {function(string, DescribeIPGroupReferencesResponse):void} cb
     * @public
     */
    DescribeIPGroupReferences(req, cb) {
        let resp = new DescribeIPGroupReferencesResponse();
        this.request("DescribeIPGroupReferences", req, resp, cb);
    }

    /**
     * Modify client authentication options.
     * @param {ModifySecurityClientAttesterRequest} req
     * @param {function(string, ModifySecurityClientAttesterResponse):void} cb
     * @public
     */
    ModifySecurityClientAttester(req, cb) {
        let resp = new ModifySecurityClientAttesterResponse();
        this.request("ModifySecurityClientAttester", req, resp, cb);
    }

    /**
     * This API is on an earlier version. EdgeOne has completed a comprehensive upgrade of rule engine APIs. For details, see [ModifyL7AccSetting](https://www.tencentcloud.com/document/product/1552/115817?from_cn_redirect=1).
     * @param {ModifyZoneSettingRequest} req
     * @param {function(string, ModifyZoneSettingResponse):void} cb
     * @public
     */
    ModifyZoneSetting(req, cb) {
        let resp = new ModifyZoneSettingResponse();
        this.request("ModifyZoneSetting", req, resp, cb);
    }

    /**
     * This API is used to create a multi-channel security acceleration gateway, including Cloud Gateway and Private Gateway. Use the DescribeMultiPathGateway interface to query the status. If the status is online, the creation succeeded.
     * @param {CreateMultiPathGatewayRequest} req
     * @param {function(string, CreateMultiPathGatewayResponse):void} cb
     * @public
     */
    CreateMultiPathGateway(req, cb) {
        let resp = new CreateMultiPathGatewayResponse();
        this.request("CreateMultiPathGateway", req, resp, cb);
    }

    /**
     * This API is used to obtain the offline log download link for a Layer 4 proxy business.
**Note:** EO stores offline logs and provides a download service only when the offline log feature is enabled. For specific features, see the [document](https://www.tencentcloud.com/document/product/1552/73660?from_cn_redirect=1).
     * @param {DownloadL4LogsRequest} req
     * @param {function(string, DownloadL4LogsResponse):void} cb
     * @public
     */
    DownloadL4Logs(req, cb) {
        let resp = new DownloadL4LogsResponse();
        this.request("DownloadL4Logs", req, resp, cb);
    }

    /**
     * This API is used to create a preheating task.
     * @param {CreatePrefetchTaskRequest} req
     * @param {function(string, CreatePrefetchTaskResponse):void} cb
     * @public
     */
    CreatePrefetchTask(req, cb) {
        let resp = new CreatePrefetchTaskResponse();
        this.request("CreatePrefetchTask", req, resp, cb);
    }

    /**
     * Delete an alias domain name.
This feature is only supported in the enterprise plan and is currently in beta test. To use it, please [contact us](https://www.tencentcloud.com/contact-us).
     * @param {DeleteAliasDomainRequest} req
     * @param {function(string, DeleteAliasDomainResponse):void} cb
     * @public
     */
    DeleteAliasDomain(req, cb) {
        let resp = new DeleteAliasDomainResponse();
        this.request("DeleteAliasDomain", req, resp, cb);
    }

    /**
     * This API is used to query layer-7 monitoring time series traffic Data. This API is to be deprecated. Please use the <a href="https://www.tencentcloud.com/document/product/1552/80648?from_cn_redirect=1">DescribeTimingL7AnalysisData</a> API.
     * @param {DescribeOverviewL7DataRequest} req
     * @param {function(string, DescribeOverviewL7DataResponse):void} cb
     * @public
     */
    DescribeOverviewL7Data(req, cb) {
        let resp = new DescribeOverviewL7DataResponse();
        this.request("DescribeOverviewL7Data", req, resp, cb);
    }

    /**
     * This API is used to modify a shared CNAME. Currently, it only supports modifying the description and settings of a shared CNAME, and associating an IP SSL domain name with an IP SSL shared CNAME. Once created, a shared CNAME itself cannot be modified. This feature is in beta test.
     * @param {ModifySharedCNAMERequest} req
     * @param {function(string, ModifySharedCNAMEResponse):void} cb
     * @public
     */
    ModifySharedCNAME(req, cb) {
        let resp = new ModifySharedCNAMEResponse();
        this.request("ModifySharedCNAME", req, resp, cb);
    }

    /**
     * After creating a site, you can create an acceleration domain name through this API. 

In CNAME mode, if site ownership verification is ongoing, this API will return domain ownership verification info. You can verify domain ownership separately. For details, see [Site/Domain Name Ownership Verification](https://www.tencentcloud.com/document/product/1552/70789?from_cn_redirect=1).
     * @param {CreateAccelerationDomainRequest} req
     * @param {function(string, CreateAccelerationDomainResponse):void} cb
     * @public
     */
    CreateAccelerationDomain(req, cb) {
        let resp = new CreateAccelerationDomainResponse();
        this.request("CreateAccelerationDomain", req, resp, cb);
    }

    /**
     * This API is used to modify the content of a custom group. GroupType cannot be modified after creation. When modifying entries in the group, you can specify replacement, append, or removal operations through GroupItemOperation.
     * @param {ModifyCustomGroupRequest} req
     * @param {function(string, ModifyCustomGroupResponse):void} cb
     * @public
     */
    ModifyCustomGroup(req, cb) {
        let resp = new ModifyCustomGroupResponse();
        this.request("ModifyCustomGroup", req, resp, cb);
    }

    /**
     * This API is used to create lines for integrating with the multi-channel security acceleration gateway, including EdgeOne Layer 4 proxy lines and custom lines.
     * @param {CreateMultiPathGatewayLineRequest} req
     * @param {function(string, CreateMultiPathGatewayLineResponse):void} cb
     * @public
     */
    CreateMultiPathGatewayLine(req, cb) {
        let resp = new CreateMultiPathGatewayLineResponse();
        this.request("CreateMultiPathGatewayLine", req, resp, cb);
    }

    /**
     * This API is used to delete one or more key-value pair data in a specified namespace. Batch deletion supported. Data cannot be recovered after deletion.
     * @param {EdgeKVDeleteRequest} req
     * @param {function(string, EdgeKVDeleteResponse):void} cb
     * @public
     */
    EdgeKVDelete(req, cb) {
        let resp = new EdgeKVDeleteResponse();
        this.request("EdgeKVDelete", req, resp, cb);
    }

    /**
     * Modify an alias domain name.
This feature is only supported in the enterprise plan and is currently in beta test. To use it, please [contact us](https://www.tencentcloud.com/contact-us).
     * @param {ModifyAliasDomainRequest} req
     * @param {function(string, ModifyAliasDomainResponse):void} cb
     * @public
     */
    ModifyAliasDomain(req, cb) {
        let resp = new ModifyAliasDomainResponse();
        this.request("ModifyAliasDomain", req, resp, cb);
    }

    /**
     * This API is used to query site information you have permission to access. You can filter sites based on different query conditions.
     * @param {DescribeZonesRequest} req
     * @param {function(string, DescribeZonesResponse):void} cb
     * @public
     */
    DescribeZones(req, cb) {
        let resp = new DescribeZonesResponse();
        this.request("DescribeZones", req, resp, cb);
    }

    /**
     * This API is used to create a KV namespace at a specified site.
     * @param {CreateEdgeKVNamespaceRequest} req
     * @param {function(string, CreateEdgeKVNamespaceResponse):void} cb
     * @public
     */
    CreateEdgeKVNamespace(req, cb) {
        let resp = new CreateEdgeKVNamespaceResponse();
        this.request("CreateEdgeKVNamespace", req, resp, cb);
    }

    /**
     * This API is used to delete an EdgeOne log store. Specify `ZoneId + LogStoreId` to delete a log store.
When deleting a log store, the system checks whether data sources still exist in `LogStore.DataSources`. If so, the deletion is rejected and `ResourceInUse.LogStoreInUse` is returned.
If you need to delete a log store that has data sources, you must first clean up the data sources. Based on the information in `LogStore.DataSources`, you can use the `DescribeRealtimeLogDeliveryTasks` API to find the corresponding real-time log delivery tasks, and then delete the delivery tasks or modify the delivery task destinations.
     * @param {DeleteLogStoreRequest} req
     * @param {function(string, DeleteLogStoreResponse):void} cb
     * @public
     */
    DeleteLogStore(req, cb) {
        let resp = new DeleteLogStoreResponse();
        this.request("DeleteLogStore", req, resp, cb);
    }

    /**
     * Create an inference API Token for authentication when accessing the inference service. The Token content is returned only once when creating, and each site can create up to 100 tokens.
     * @param {CreateInferenceAPITokenRequest} req
     * @param {function(string, CreateInferenceAPITokenResponse):void} cb
     * @public
     */
    CreateInferenceAPIToken(req, cb) {
        let resp = new CreateInferenceAPITokenResponse();
        this.request("CreateInferenceAPIToken", req, resp, cb);
    }

    /**
     * This API is used to query the rule list of the [rule engine](https://www.tencentcloud.com/document/product/1552/70901?from_cn_redirect=1).
     * @param {DescribeL7AccRulesRequest} req
     * @param {function(string, DescribeL7AccRulesResponse):void} cb
     * @public
     */
    DescribeL7AccRules(req, cb) {
        let resp = new DescribeL7AccRulesResponse();
        this.request("DescribeL7AccRules", req, resp, cb);
    }

    /**
     * Operate a security policy template. This API is used to bind or rebind a domain name to a designated policy template, or unbind it from a designated policy template.
     * @param {BindSecurityTemplateToEntityRequest} req
     * @param {function(string, BindSecurityTemplateToEntityResponse):void} cb
     * @public
     */
    BindSecurityTemplateToEntity(req, cb) {
        let resp = new BindSecurityTemplateToEntityResponse();
        this.request("BindSecurityTemplateToEntity", req, resp, cb);
    }

    /**
     * This API is used to modify the origin protection configuration of a site. The following operations are supported: <li>**Resource addition and deletion**: enable or disable origin-pull from specific origin IP ranges for layer-7 accelerated domains/layer-4 proxy instances. This applies to resource adjustment in **specified protection mode**, and unspecified resources will not change;</li><li>**Mode switching**: adjust the origin protection mode of layer-7 accelerated domains/layer-4 proxy instances. After switching to all, the list of accelerated domains or layer-4 proxy instances under the site will be automatically added to the origin protection list in real time, and subsequent resource changes will also be automatically adjusted without manual intervention; after switching to specific, only the mode is changed, and resources already included in protection remain unchanged;</li><li>**IP range version switching**: for whitelisted customers, it supports switching to other available origin protection IP range versions, such as the simplified version, to reduce origin-pull IP ranges.</li>

Instructions for specified protection mode:
<li>The maximum number of layer-7 accelerated domains that can be submitted at a time is 200, and the maximum number of layer-4 proxy instances is 100. Mixed submission of layer-7 accelerated domains/layer-4 proxy instances is supported, with a maximum total of 200 instances;</li>
<li>When more than 200 resources need to be changed, submit them in batches through this API. For example, to add 500 layer-7 accelerated domains, first submit 200 domains through this API, and then submit the remaining 300 domains in two batches, with no more than 200 domains each time.</li>
     * @param {ModifyOriginACLRequest} req
     * @param {function(string, ModifyOriginACLResponse):void} cb
     * @public
     */
    ModifyOriginACL(req, cb) {
        let resp = new ModifyOriginACLResponse();
        this.request("ModifyOriginACL", req, resp, cb);
    }

    /**
     * This API is on an earlier version. If you want to call it, switch to the latest version. For details, see Modifying Layer 4 Proxy Forwarding Rule Status.
](https://www.tencentcloud.com/document/product/1552/103409?from_cn_redirect=1) .
     * @param {ModifyApplicationProxyRuleStatusRequest} req
     * @param {function(string, ModifyApplicationProxyRuleStatusResponse):void} cb
     * @public
     */
    ModifyApplicationProxyRuleStatus(req, cb) {
        let resp = new ModifyApplicationProxyRuleStatusResponse();
        this.request("ModifyApplicationProxyRuleStatus", req, resp, cb);
    }

    /**
     * This API is used to query the commit history and execution progress of preheating tasks. Tasks submitted via the CreatePrefetchTasks API can be queried through this API.
     * @param {DescribePrefetchTasksRequest} req
     * @param {function(string, DescribePrefetchTasksResponse):void} cb
     * @public
     */
    DescribePrefetchTasks(req, cb) {
        let resp = new DescribePrefetchTasksResponse();
        this.request("DescribePrefetchTasks", req, resp, cb);
    }

    /**
     * Operate an inference service domain name. You can stop, enable, and delete it. Resources cannot be recovered after deletion.
     * @param {OperateInferenceDomainRequest} req
     * @param {function(string, OperateInferenceDomainResponse):void} cb
     * @public
     */
    OperateInferenceDomain(req, cb) {
        let resp = new OperateInferenceDomainResponse();
        this.request("OperateInferenceDomain", req, resp, cb);
    }

    /**
     * This API is used to obtain the security policy configuration that uses a custom group.
     * @param {DescribeCustomGroupReferencesRequest} req
     * @param {function(string, DescribeCustomGroupReferencesResponse):void} cb
     * @public
     */
    DescribeCustomGroupReferences(req, cb) {
        let resp = new DescribeCustomGroupReferencesResponse();
        this.request("DescribeCustomGroupReferences", req, resp, cb);
    }

    /**
     * Delete an origin group. If the origin group is still referenced by a service (for example, Layer 4 proxy, DNS, load balancing, or a rule), deletion is not allowed.
     * @param {DeleteOriginGroupRequest} req
     * @param {function(string, DeleteOriginGroupResponse):void} cb
     * @public
     */
    DeleteOriginGroup(req, cb) {
        let resp = new DeleteOriginGroupResponse();
        this.request("DeleteOriginGroup", req, resp, cb);
    }

    /**
     * This API is used to query the load balancing instance list. The load balancer feature is in beta test. If you need to use it, [contact us](https://www.tencentcloud.com/contact-us).
     * @param {DescribeLoadBalancerListRequest} req
     * @param {function(string, DescribeLoadBalancerListResponse):void} cb
     * @public
     */
    DescribeLoadBalancerList(req, cb) {
        let resp = new DescribeLoadBalancerListResponse();
        this.request("DescribeLoadBalancerList", req, resp, cb);
    }

    /**
     * Create a security IP group
     * @param {CreateSecurityIPGroupRequest} req
     * @param {function(string, CreateSecurityIPGroupResponse):void} cb
     * @public
     */
    CreateSecurityIPGroup(req, cb) {
        let resp = new CreateSecurityIPGroupResponse();
        this.request("CreateSecurityIPGroup", req, resp, cb);
    }

    /**
     * This API is used to query if the IP is an EdgeOne IP.
     * @param {DescribeIPRegionRequest} req
     * @param {function(string, DescribeIPRegionResponse):void} cb
     * @public
     */
    DescribeIPRegion(req, cb) {
        let resp = new DescribeIPRegionResponse();
        this.request("DescribeIPRegion", req, resp, cb);
    }

    /**
     * This API is used to modify LoadBalancer configuration. The load balancing feature is in beta test. If you need to use it, [contact us](https://www.tencentcloud.com/contact-us).
     * @param {ModifyLoadBalancerRequest} req
     * @param {function(string, ModifyLoadBalancerResponse):void} cb
     * @public
     */
    ModifyLoadBalancer(req, cb) {
        let resp = new ModifyLoadBalancerResponse();
        this.request("ModifyLoadBalancer", req, resp, cb);
    }

    /**
     * When you need features available only in higher-tier plans, you can upgrade your plan through this interface. Upgrades are only supported for Personal and Basic Edition Plans.
> For differences between different types of Edgeone billing plans, see Edgeone billing plan comparison (https://www.tencentcloud.com/document/product/1552/94165?from_cn_redirect=1)
For billing package upgrade rules and pricing details, see Edgeone billing package upgrade instructions (https://www.tencentcloud.com/document/product/1552/95291?from_cn_redirect=1)
If your plan needs to upgrade to the Enterprise Edition, please [contact us](https://www.tencentcloud.com/contact-us).
     * @param {UpgradePlanRequest} req
     * @param {function(string, UpgradePlanResponse):void} cb
     * @public
     */
    UpgradePlan(req, cb) {
        let resp = new UpgradePlanResponse();
        this.request("UpgradePlan", req, resp, cb);
    }

    /**
     * Delete acceleration domain names in batches.
     * @param {DeleteAccelerationDomainsRequest} req
     * @param {function(string, DeleteAccelerationDomainsResponse):void} cb
     * @public
     */
    DeleteAccelerationDomains(req, cb) {
        let resp = new DeleteAccelerationDomainsResponse();
        this.request("DeleteAccelerationDomains", req, resp, cb);
    }

    /**
     * This API is used to delete JavaScript injection rules.
     * @param {DeleteSecurityJSInjectionRuleRequest} req
     * @param {function(string, DeleteSecurityJSInjectionRuleResponse):void} cb
     * @public
     */
    DeleteSecurityJSInjectionRule(req, cb) {
        let resp = new DeleteSecurityJSInjectionRuleResponse();
        this.request("DeleteSecurityJSInjectionRule", req, resp, cb);
    }

    /**
     * This API is used to refresh the key of a multi-channel security acceleration gateway. Customers integrate with the multi-channel security acceleration gateway based on key signatures. Each site contains only one key, which can be used to integrate all gateways under the site. After the key is refreshed, the original key becomes invalid.
     * @param {RefreshMultiPathGatewaySecretKeyRequest} req
     * @param {function(string, RefreshMultiPathGatewaySecretKeyResponse):void} cb
     * @public
     */
    RefreshMultiPathGatewaySecretKey(req, cb) {
        let resp = new RefreshMultiPathGatewaySecretKeyResponse();
        this.request("RefreshMultiPathGatewaySecretKey", req, resp, cb);
    }

    /**
     * This API is used to query the inference service domain name list and return the Cname address, ownership verification, and certificate information of the domain.
     * @param {DescribeInferenceDomainsRequest} req
     * @param {function(string, DescribeInferenceDomainsResponse):void} cb
     * @public
     */
    DescribeInferenceDomains(req, cb) {
        let resp = new DescribeInferenceDomainsResponse();
        this.request("DescribeInferenceDomains", req, resp, cb);
    }

    /**
     * This API is used to create a real-time log delivery task.

**Limits**

For the same entity (L7 domain name, layer-4 proxy instance, or edge function instance), only one task of each `TaskType` can be created under the same `LogType` + `Area` combination. The mutual exclusion rules for different `LogType` values are as follows:

| LogType | Mutually exclusive TaskType |
| --- | --- |
| Layer-4 proxy logs, edge function runtime logs | Choose one of `custom_endpoint`, `s3`, and `aws_s3` |

When `TaskType` is `log_analysis` or `edgeone_logstore`:

- Only `LogType` of `l7-access-logs` or `web-attack` is supported.
- Under the same `ZoneId` + `Area`, only one task can be created for each `LogType`, and `log_analysis` and `edgeone_logstore` are mutually exclusive.

**Suggestion**: Before creating a task, call [DescribeRealtimeLogDeliveryTasks](https://www.tencentcloud.com/document/product/1552/104110?from_cn_redirect=1) to query existing tasks to avoid duplicate additions.
     * @param {CreateRealtimeLogDeliveryTaskRequest} req
     * @param {function(string, CreateRealtimeLogDeliveryTaskResponse):void} cb
     * @public
     */
    CreateRealtimeLogDeliveryTask(req, cb) {
        let resp = new CreateRealtimeLogDeliveryTaskResponse();
        this.request("CreateRealtimeLogDeliveryTask", req, resp, cb);
    }

    /**
     * This API is used to modify the configuration of a layer 4 proxy instance.
     * @param {ModifyL4ProxyRequest} req
     * @param {function(string, ModifyL4ProxyResponse):void} cb
     * @public
     */
    ModifyL4Proxy(req, cb) {
        let resp = new ModifyL4ProxyResponse();
        this.request("ModifyL4Proxy", req, resp, cb);
    }

    /**
     * This API is used to query the EdgeOne log store list. You can filter data by multiple query conditions such as log store ID (`log-store-id`), log type (`log-type`), and data area (`area`). Pagination is supported for queries.
     * @param {DescribeLogStoresRequest} req
     * @param {function(string, DescribeLogStoresResponse):void} cb
     * @public
     */
    DescribeLogStores(req, cb) {
        let resp = new DescribeLogStoresResponse();
        this.request("DescribeLogStores", req, resp, cb);
    }

    /**
     * This API is used to verify a free certificate and obtain the application result. If verification is passed, you can query the free certificate information for the corresponding domain through this API. If the application failed, this API will return the corresponding failure description.
After triggering the free certificate application API (https://www.tencentcloud.com/document/product/1552/90437?from_cn_redirect=1), you can check the free certificate application result through this API. Once the free certificate application is successful, you need to configure it through the domain certificate configuration API (https://www.tencentcloud.com/document/product/1552/80764?from_cn_redirect=1) to deploy the free certificate to the acceleration domain.
     * @param {CheckFreeCertificateVerificationRequest} req
     * @param {function(string, CheckFreeCertificateVerificationResponse):void} cb
     * @public
     */
    CheckFreeCertificateVerification(req, cb) {
        let resp = new CheckFreeCertificateVerificationResponse();
        this.request("CheckFreeCertificateVerification", req, resp, cb);
    }

    /**
     * This API is used to modify Layer 4 proxy forwarding rules, supporting both individual and batch modification.
     * @param {ModifyL4ProxyRulesRequest} req
     * @param {function(string, ModifyL4ProxyRulesResponse):void} cb
     * @public
     */
    ModifyL4ProxyRules(req, cb) {
        let resp = new ModifyL4ProxyRulesResponse();
        this.request("ModifyL4ProxyRules", req, resp, cb);
    }

    /**
     * This API is used to modify the priority of the rule list in the rule engine (https://www.tencentcloud.com/document/product/1552/70901?from_cn_redirect=1). It requires the input of the complete rule ID list under the site ID. The rule ID list can be obtained through the API for querying layer-7 acceleration rules (https://www.tencentcloud.com/document/product/1552/115820?from_cn_redirect=1). The final priority order will be adjusted to the order of the rule ID list, executed from front to back.
     * @param {ModifyL7AccRulePriorityRequest} req
     * @param {function(string, ModifyL7AccRulePriorityResponse):void} cb
     * @public
     */
    ModifyL7AccRulePriority(req, cb) {
        let resp = new ModifyL7AccRulePriorityResponse();
        this.request("ModifyL7AccRulePriority", req, resp, cb);
    }

    /**
     * Queries verification information of a site.
     * @param {DescribeIdentificationsRequest} req
     * @param {function(string, DescribeIdentificationsResponse):void} cb
     * @public
     */
    DescribeIdentifications(req, cb) {
        let resp = new DescribeIdentificationsResponse();
        this.request("DescribeIdentifications", req, resp, cb);
    }

    /**
     * Operate an inference service. You can stop, start, and delete it. Resources cannot be recovered after deletion.
     * @param {OperateInferenceServiceRequest} req
     * @param {function(string, OperateInferenceServiceResponse):void} cb
     * @public
     */
    OperateInferenceService(req, cb) {
        let resp = new OperateInferenceServiceResponse();
        this.request("OperateInferenceService", req, resp, cb);
    }

    /**
     * This API is used to query the topN data of Edge Functions by a specified dimension. Note that the data returned by this API has a delay of about 10 minutes. We recommend that you query the data generated at least 10 minutes before the current time.
     * @param {DescribeTopFunctionAnalysisDataRequest} req
     * @param {function(string, DescribeTopFunctionAnalysisDataResponse):void} cb
     * @public
     */
    DescribeTopFunctionAnalysisData(req, cb) {
        let resp = new DescribeTopFunctionAnalysisDataResponse();
        this.request("DescribeTopFunctionAnalysisData", req, resp, cb);
    }

    /**
     * You can use this API to batch modify DNS records.
     * @param {ModifyDnsRecordsRequest} req
     * @param {function(string, ModifyDnsRecordsResponse):void} cb
     * @public
     */
    ModifyDnsRecords(req, cb) {
        let resp = new ModifyDnsRecordsResponse();
        this.request("ModifyDnsRecords", req, resp, cb);
    }

    /**
     * This API is used to query the list of custom groups under a specified site. This API returns only the first 500 entries of each custom group. To query all entries in a group, use the DescribeSecurityCustomGroup API.
     * @param {DescribeCustomGroupsRequest} req
     * @param {function(string, DescribeCustomGroupsResponse):void} cb
     * @public
     */
    DescribeCustomGroups(req, cb) {
        let resp = new DescribeCustomGroupsResponse();
        this.request("DescribeCustomGroups", req, resp, cb);
    }

    /**
     * This API is used to list all keys in the specified namespace, with prefix filtering supported. Cursor-based traversal is implemented, and the next cursor is returned for continued querying. It is suitable for traversing all keys in a namespace.
     * @param {EdgeKVListRequest} req
     * @param {function(string, EdgeKVListResponse):void} cb
     * @public
     */
    EdgeKVList(req, cb) {
        let resp = new EdgeKVListResponse();
        this.request("EdgeKVList", req, resp, cb);
    }

    /**
     * In CNAME access mode, you need to verify the ownership of the site or domain name. This API is used to trigger the verification. If the site passes ownership verification, no need to verify again when adding domains subsequently. For details, see [Site/Domain Name Ownership Verification](https://www.tencentcloud.com/document/product/1552/70789?from_cn_redirect=1).

In NS access mode, you can also query through this API whether the NS server switch is successful. For details, see [Modify DNS Server](https://www.tencentcloud.com/document/product/1552/90452?from_cn_redirect=1).
     * @param {VerifyOwnershipRequest} req
     * @param {function(string, VerifyOwnershipResponse):void} cb
     * @public
     */
    VerifyOwnership(req, cb) {
        let resp = new VerifyOwnershipResponse();
        this.request("VerifyOwnership", req, resp, cb);
    }

    /**
     * This API is used to create copies of a specified edge function. After creating copies, when client requests match the configured trigger rules or default domain name, you can access a specific function copy by adding EO-Function-Replica-Name:[copy name] to the request header. Each function supports creating two copies by default.
     * @param {CreateFunctionReplicaRequest} req
     * @param {function(string, CreateFunctionReplicaResponse):void} cb
     * @public
     */
    CreateFunctionReplica(req, cb) {
        let resp = new CreateFunctionReplicaResponse();
        this.request("CreateFunctionReplica", req, resp, cb);
    }

    /**
     * In version management mode, this API is used to query the version list of a specified configuration group. The version management feature is in beta test and currently only available to the allowlist.
     * @param {DescribeConfigGroupVersionsRequest} req
     * @param {function(string, DescribeConfigGroupVersionsResponse):void} cb
     * @public
     */
    DescribeConfigGroupVersions(req, cb) {
        let resp = new DescribeConfigGroupVersionsResponse();
        this.request("DescribeConfigGroupVersions", req, resp, cb);
    }

    /**
     * This API is used to batch read key values from a specified namespace. It supports querying up to 20 keys in a single query.
     * @param {EdgeKVGetRequest} req
     * @param {function(string, EdgeKVGetResponse):void} cb
     * @public
     */
    EdgeKVGet(req, cb) {
        let resp = new EdgeKVGetResponse();
        this.request("EdgeKVGet", req, resp, cb);
    }

    /**
     * Modifies a security policy configuration template
     * @param {ModifyWebSecurityTemplateRequest} req
     * @param {function(string, ModifyWebSecurityTemplateResponse):void} cb
     * @public
     */
    ModifyWebSecurityTemplate(req, cb) {
        let resp = new ModifyWebSecurityTemplateResponse();
        this.request("ModifyWebSecurityTemplate", req, resp, cb);
    }

    /**
     * This API is used to query the IP address list in a specified IP group by page. When the number of IP addresses in an IP group exceeds 2000, you can use this API to perform a paging query to obtain the complete IP address list.
     * @param {DescribeSecurityIPGroupContentRequest} req
     * @param {function(string, DescribeSecurityIPGroupContentResponse):void} cb
     * @public
     */
    DescribeSecurityIPGroupContent(req, cb) {
        let resp = new DescribeSecurityIPGroupContentResponse();
        this.request("DescribeSecurityIPGroupContent", req, resp, cb);
    }

    /**
     * This API is used to modify a trigger rule for an edge function. It supports modifying rule conditions, execution functions, and description. You can first use the DescribeFunctionRules API to get the RuleId of the rule to be modified, then input the modified rule content. The original rule content will be overwritten.
     * @param {ModifyFunctionRuleRequest} req
     * @param {function(string, ModifyFunctionRuleResponse):void} cb
     * @public
     */
    ModifyFunctionRule(req, cb) {
        let resp = new ModifyFunctionRuleResponse();
        this.request("ModifyFunctionRule", req, resp, cb);
    }

    /**
     * In version management mode, this API is used to obtain detailed version information, including version ID, description, status, creation time, associated configuration group information, and the content of the version configuration file. The version management feature is in beta test and currently only available to the allowlist.
     * @param {DescribeConfigGroupVersionDetailRequest} req
     * @param {function(string, DescribeConfigGroupVersionDetailResponse):void} cb
     * @public
     */
    DescribeConfigGroupVersionDetail(req, cb) {
        let resp = new DescribeConfigGroupVersionDetailResponse();
        this.request("DescribeConfigGroupVersionDetail", req, resp, cb);
    }

    /**
     * This API is used to modify the content and description of a specified edge function replica.
     * @param {ModifyFunctionReplicaRequest} req
     * @param {function(string, ModifyFunctionReplicaResponse):void} cb
     * @public
     */
    ModifyFunctionReplica(req, cb) {
        let resp = new ModifyFunctionReplicaResponse();
        this.request("ModifyFunctionReplica", req, resp, cb);
    }

    /**
     * This API is used to configure origin-pull rate limiting. This feature is in allowlist beta test.
This API is used to create, modify, and delete preheated origin-pull rate limits. Each account supports up to 100 limits.
     * @param {ModifyPrefetchOriginLimitRequest} req
     * @param {function(string, ModifyPrefetchOriginLimitResponse):void} cb
     * @public
     */
    ModifyPrefetchOriginLimit(req, cb) {
        let resp = new ModifyPrefetchOriginLimitResponse();
        this.request("ModifyPrefetchOriginLimit", req, resp, cb);
    }

    /**
     * This API is used to create an alias domain name.
This feature is only supported in the enterprise plan and is currently in beta test. To use it, please [contact us](https://www.tencentcloud.com/contact-us).
     * @param {CreateAliasDomainRequest} req
     * @param {function(string, CreateAliasDomainResponse):void} cb
     * @public
     */
    CreateAliasDomain(req, cb) {
        let resp = new CreateAliasDomainResponse();
        this.request("CreateAliasDomain", req, resp, cb);
    }

    /**
     * Modify the status of an alias domain name.
This feature is only supported in the enterprise plan and is currently in beta test. To use it, please [contact us](https://www.tencentcloud.com/contact-us).
     * @param {ModifyAliasDomainStatusRequest} req
     * @param {function(string, ModifyAliasDomainStatusResponse):void} cb
     * @public
     */
    ModifyAliasDomainStatus(req, cb) {
        let resp = new ModifyAliasDomainStatusResponse();
        this.request("ModifyAliasDomainStatus", req, resp, cb);
    }

    /**
     * This API is used to query the configuration information of a security IP group, including its ID, name, and content. In the query result of this API, each IP group returns up to 2,000 IPs or CIDR blocks. If an ultra-large IP group exceeds 2,000 IPs or CIDR blocks, call DescribeSecurityIPGroupContent for paging query.
     * @param {DescribeSecurityIPGroupRequest} req
     * @param {function(string, DescribeSecurityIPGroupResponse):void} cb
     * @public
     */
    DescribeSecurityIPGroup(req, cb) {
        let resp = new DescribeSecurityIPGroupResponse();
        this.request("DescribeSecurityIPGroup", req, resp, cb);
    }

    /**
     * This API is used to create Layer 4 proxy instance rules and supports individual and batch creation.
     * @param {CreateL4ProxyRulesRequest} req
     * @param {function(string, CreateL4ProxyRulesResponse):void} cb
     * @public
     */
    CreateL4ProxyRules(req, cb) {
        let resp = new CreateL4ProxyRulesResponse();
        this.request("CreateL4ProxyRules", req, resp, cb);
    }

    /**
     * <p>This API is used to query the L4 time series Data list.</p>
     * @param {DescribeTimingL4DataRequest} req
     * @param {function(string, DescribeTimingL4DataResponse):void} cb
     * @public
     */
    DescribeTimingL4Data(req, cb) {
        let resp = new DescribeTimingL4DataResponse();
        this.request("DescribeTimingL4Data", req, resp, cb);
    }

    /**
     * This API is used to query L7 cache analysis topN data. This API is to be deprecated. Please use the <a href="https://www.tencentcloud.com/document/product/1552/80646?from_cn_redirect=1"> DescribeTopL7AnalysisData</a> API.
     * @param {DescribeTopL7CacheDataRequest} req
     * @param {function(string, DescribeTopL7CacheDataResponse):void} cb
     * @public
     */
    DescribeTopL7CacheData(req, cb) {
        let resp = new DescribeTopL7CacheDataResponse();
        this.request("DescribeTopL7CacheData", req, resp, cb);
    }

    /**
     * This API is on an earlier version for modifying rule engine APIs. EdgeOne comprehensively upgraded rule engine-related APIs on January 21, 2025. For details on the new version API for modifying layer-7 acceleration rules, refer to [ModifyL7AccRule](https://www.tencentcloud.com/document/product/1552/115818?from_cn_redirect=1).
<p style="color: red;">Note: Starting from January 21, 2025, the legacy version API will stop update and iteration. New features will only be provided in the latest version API. The existing capacity supported by the legacy version API will not be affected. To avoid data field conflict when using the legacy version API, migrate to the latest version rule engine API as soon as possible.</p>
     * @param {ModifyRuleRequest} req
     * @param {function(string, ModifyRuleResponse):void} cb
     * @public
     */
    ModifyRule(req, cb) {
        let resp = new ModifyRuleResponse();
        this.request("ModifyRule", req, resp, cb);
    }

    /**
     * This API is used to query the list of user-created multi-channel security acceleration gateways. Pagination is supported.
     * @param {DescribeMultiPathGatewaysRequest} req
     * @param {function(string, DescribeMultiPathGatewaysResponse):void} cb
     * @public
     */
    DescribeMultiPathGateways(req, cb) {
        let resp = new DescribeMultiPathGatewaysResponse();
        this.request("DescribeMultiPathGateways", req, resp, cb);
    }

    /**
     * This API is used to query the detailed information of a custom group, including all entries in the group (returned with pagination via Limit/Offset). The DescribeCustomGroups list API returns up to the first 500 entries for each group. To obtain all entries, use this API. The GroupId can be obtained from the response of CreateCustomGroup or by querying DescribeCustomGroups.
     * @param {DescribeCustomGroupRequest} req
     * @param {function(string, DescribeCustomGroupResponse):void} cb
     * @public
     */
    DescribeCustomGroup(req, cb) {
        let resp = new DescribeCustomGroupResponse();
        this.request("DescribeCustomGroup", req, resp, cb);
    }

    /**
     * Query API services under a site.
     * @param {DescribeSecurityAPIServiceRequest} req
     * @param {function(string, DescribeSecurityAPIServiceResponse):void} cb
     * @public
     */
    DescribeSecurityAPIService(req, cb) {
        let resp = new DescribeSecurityAPIServiceResponse();
        this.request("DescribeSecurityAPIService", req, resp, cb);
    }

    /**
     * You can use this API to delete DNS records in batches.
     * @param {DeleteDnsRecordsRequest} req
     * @param {function(string, DeleteDnsRecordsResponse):void} cb
     * @public
     */
    DeleteDnsRecords(req, cb) {
        let resp = new DeleteDnsRecordsResponse();
        this.request("DeleteDnsRecords", req, resp, cb);
    }

    /**
     * This API is used to query the custom error page list.
     * @param {DescribeCustomErrorPagesRequest} req
     * @param {function(string, DescribeCustomErrorPagesResponse):void} cb
     * @public
     */
    DescribeCustomErrorPages(req, cb) {
        let resp = new DescribeCustomErrorPagesResponse();
        this.request("DescribeCustomErrorPages", req, resp, cb);
    }

    /**
     * Modify Web & Bot security configuration.
     * @param {ModifySecurityPolicyRequest} req
     * @param {function(string, ModifySecurityPolicyResponse):void} cb
     * @public
     */
    ModifySecurityPolicy(req, cb) {
        let resp = new ModifySecurityPolicyResponse();
        this.request("ModifySecurityPolicy", req, resp, cb);
    }

    /**
     * This API is used to query lines connected to the multi-channel security acceleration gateway, including direct connections, EdgeOne Layer 4 proxy lines, and custom lines.
     * @param {DescribeMultiPathGatewayLineRequest} req
     * @param {function(string, DescribeMultiPathGatewayLineResponse):void} cb
     * @public
     */
    DescribeMultiPathGatewayLine(req, cb) {
        let resp = new DescribeMultiPathGatewayLineResponse();
        this.request("DescribeMultiPathGatewayLine", req, resp, cb);
    }

    /**
     * This API is used to delete rules from the rule engine (https://www.tencentcloud.com/document/product/1552/70901?from_cn_redirect=1). Batch deletion supported.
     * @param {DeleteL7AccRulesRequest} req
     * @param {function(string, DeleteL7AccRulesResponse):void} cb
     * @public
     */
    DeleteL7AccRules(req, cb) {
        let resp = new DeleteL7AccRulesResponse();
        this.request("DeleteL7AccRules", req, resp, cb);
    }

    /**
     * Bind the selected site not bound to a package to an existing package.
     * @param {BindZoneToPlanRequest} req
     * @param {function(string, BindZoneToPlanResponse):void} cb
     * @public
     */
    BindZoneToPlan(req, cb) {
        let resp = new BindZoneToPlanResponse();
        this.request("BindZoneToPlan", req, resp, cb);
    }

    /**
     * This API is used to query the list of DDoS attack events.
     * @param {DescribeDDoSAttackEventRequest} req
     * @param {function(string, DescribeDDoSAttackEventResponse):void} cb
     * @public
     */
    DescribeDDoSAttackEvent(req, cb) {
        let resp = new DescribeDDoSAttackEventResponse();
        this.request("DescribeDDoSAttackEvent", req, resp, cb);
    }

    /**
     * This API is used to delete l4 proxy rules and supports both individual and batch operation.
     * @param {DeleteL4ProxyRulesRequest} req
     * @param {function(string, DeleteL4ProxyRulesResponse):void} cb
     * @public
     */
    DeleteL4ProxyRules(req, cb) {
        let resp = new DeleteL4ProxyRulesResponse();
        this.request("DeleteL4ProxyRules", req, resp, cb);
    }

    /**
     * This API is used to create a custom response page.
     * @param {CreateCustomizeErrorPageRequest} req
     * @param {function(string, CreateCustomizeErrorPageResponse):void} cb
     * @public
     */
    CreateCustomizeErrorPage(req, cb) {
        let resp = new CreateCustomizeErrorPageResponse();
        this.request("CreateCustomizeErrorPage", req, resp, cb);
    }

    /**
     * Modify acceleration domain name information
     * @param {ModifyAccelerationDomainRequest} req
     * @param {function(string, ModifyAccelerationDomainResponse):void} cb
     * @public
     */
    ModifyAccelerationDomain(req, cb) {
        let resp = new ModifyAccelerationDomainResponse();
        this.request("ModifyAccelerationDomain", req, resp, cb);
    }

    /**
     * This API is used to create a layer 4 proxy instance.
     * @param {CreateL4ProxyRequest} req
     * @param {function(string, CreateL4ProxyResponse):void} cb
     * @public
     */
    CreateL4Proxy(req, cb) {
        let resp = new CreateL4ProxyResponse();
        this.request("CreateL4Proxy", req, resp, cb);
    }

    /**
     * This API is used to purchase additional quotas when the number of sites bound to your plan, the number of rules under "Web Protection - Custom Rules - Precision Matching Policy", or the rules under "Web Protection - Rate Limiting - Precision Rate Limiting Module" reach the plan's quota limit.
> This interface only supports the Enterprise Edition Plan.
     * @param {IncreasePlanQuotaRequest} req
     * @param {function(string, IncreasePlanQuotaResponse):void} cb
     * @public
     */
    IncreasePlanQuota(req, cb) {
        let resp = new IncreasePlanQuotaResponse();
        this.request("IncreasePlanQuota", req, resp, cb);
    }

    /**
     * This API is used to modify API resources.
     * @param {ModifySecurityAPIResourceRequest} req
     * @param {function(string, ModifySecurityAPIResourceResponse):void} cb
     * @public
     */
    ModifySecurityAPIResource(req, cb) {
        let resp = new ModifySecurityAPIResourceResponse();
        this.request("ModifySecurityAPIResource", req, resp, cb);
    }

    /**
     * This API is on an earlier version. If you want to call it, switch to the latest version. For details, see [modify layer 4 proxy instance status](https://www.tencentcloud.com/document/product/1552/103408?from_cn_redirect=1).
     * @param {ModifyApplicationProxyStatusRequest} req
     * @param {function(string, ModifyApplicationProxyStatusResponse):void} cb
     * @public
     */
    ModifyApplicationProxyStatus(req, cb) {
        let resp = new ModifyApplicationProxyStatusResponse();
        this.request("ModifyApplicationProxyStatus", req, resp, cb);
    }

    /**
     * This API is used to delete a load balancing instance. If the load balancing instance is referenced by other services, such as a Layer 4 proxy, it cannot be deleted. Remove the reference relationship first. The load balancer feature is in beta test. If you need to use it, [contact us](https://www.tencentcloud.com/contact-us).
     * @param {DeleteLoadBalancerRequest} req
     * @param {function(string, DeleteLoadBalancerResponse):void} cb
     * @public
     */
    DeleteLoadBalancer(req, cb) {
        let resp = new DeleteLoadBalancerResponse();
        this.request("DeleteLoadBalancer", req, resp, cb);
    }

    /**
     * Create an inference service domain name for accessing the inference service through a custom domain name. An inference service supports creating a maximum of 5 custom domain names.
After successful creation, complete the following steps to make the domain name function normally for external access:
1. To validate the CNAME configuration status of a domain, see the CheckCnameStatus api.
2. To verify ownership, refer to the VerifyOwnership API (https://www.tencentcloud.com/document/api/1552/98879?from_cn_redirect=1);
3. To configure domain name certificates, refer to the ModifyHostsCertificate api.
     * @param {CreateInferenceDomainRequest} req
     * @param {function(string, CreateInferenceDomainResponse):void} cb
     * @public
     */
    CreateInferenceDomain(req, cb) {
        let resp = new CreateInferenceDomainResponse();
        this.request("CreateInferenceDomain", req, resp, cb);
    }

    /**
     * This API is used to query the top N data of the L7 domain name business by specified dimension.
Note:
1. This API queries data with a delay of about 10 minutes. It is recommended to pull data from 10 minutes before the current time.
2. This interface returns post-protection traffic request data by default. Users can use `Filters.mitigatedByWebSecurity` to custom query defended data.
     * @param {DescribeTopL7AnalysisDataRequest} req
     * @param {function(string, DescribeTopL7AnalysisDataResponse):void} cb
     * @public
     */
    DescribeTopL7AnalysisData(req, cb) {
        let resp = new DescribeTopL7AnalysisDataResponse();
        this.request("DescribeTopL7AnalysisData", req, resp, cb);
    }

    /**
     * This API is used to create and deploy an edge function to EdgeOne edge nodes.
     * @param {CreateFunctionRequest} req
     * @param {function(string, CreateFunctionResponse):void} cb
     * @public
     */
    CreateFunction(req, cb) {
        let resp = new CreateFunctionResponse();
        this.request("CreateFunction", req, resp, cb);
    }

    /**
     * This API is on an earlier version. If you want to call it, switch to the latest version. The latest version splits into two APIs: one for querying the Layer 4 proxy instance list and the other for querying Layer 4 forwarding rules. For details, see [Query Layer 4 Proxy Instance List](https://www.tencentcloud.com/document/product/1552/103413?from_cn_redirect=1) and [Query Layer 4 Proxy Forwarding Rule List](https://www.tencentcloud.com/document/product/1552/103412?from_cn_redirect=1).
     * @param {DescribeApplicationProxiesRequest} req
     * @param {function(string, DescribeApplicationProxiesResponse):void} cb
     * @public
     */
    DescribeApplicationProxies(req, cb) {
        let resp = new DescribeApplicationProxiesResponse();
        this.request("DescribeApplicationProxies", req, resp, cb);
    }

    /**
     * This API is used to query origin-pull rate limits. This feature is in beta test for allowlisted users.
     * @param {DescribePrefetchOriginLimitRequest} req
     * @param {function(string, DescribePrefetchOriginLimitResponse):void} cb
     * @public
     */
    DescribePrefetchOriginLimit(req, cb) {
        let resp = new DescribePrefetchOriginLimitResponse();
        this.request("DescribePrefetchOriginLimit", req, resp, cb);
    }

    /**
     * This API is used to create an EdgeOne log store. When creating, you need to specify the site (`ZoneId`), data region (`Area`), log type (`LogType`), and log retention period (`RetentionDays`). If the creation succeeds, the log set ID (`LogStoreId`) is returned.
Only one log store can be created under the same `ZoneId` and the same `LogType` + `Area` combination.
     * @param {CreateLogStoreRequest} req
     * @param {function(string, CreateLogStoreResponse):void} cb
     * @public
     */
    CreateLogStore(req, cb) {
        let resp = new CreateLogStoreResponse();
        this.request("CreateLogStore", req, resp, cb);
    }

    /**
     * This API is used to modify multi-channel security acceleration gateway information, such as name, gateway ID, IP, and port.
     * @param {ModifyMultiPathGatewayRequest} req
     * @param {function(string, ModifyMultiPathGatewayResponse):void} cb
     * @public
     */
    ModifyMultiPathGateway(req, cb) {
        let resp = new ModifyMultiPathGatewayResponse();
        this.request("ModifyMultiPathGateway", req, resp, cb);
    }

    /**
     * Used to create a shared CNAME. This feature is in beta test.
     * @param {CreateSharedCNAMERequest} req
     * @param {function(string, CreateSharedCNAMEResponse):void} cb
     * @public
     */
    CreateSharedCNAME(req, cb) {
        let resp = new CreateSharedCNAMEResponse();
        this.request("CreateSharedCNAME", req, resp, cb);
    }

    /**
     * This API is used to confirm that the latest origin-pull IP ranges have been updated to the origin server firewall when the origin-pull IP ranges of the multi-channel security acceleration gateway change.
     * @param {ConfirmMultiPathGatewayOriginACLRequest} req
     * @param {function(string, ConfirmMultiPathGatewayOriginACLResponse):void} cb
     * @public
     */
    ConfirmMultiPathGatewayOriginACL(req, cb) {
        let resp = new ConfirmMultiPathGatewayOriginACLResponse();
        this.request("ConfirmMultiPathGatewayOriginACL", req, resp, cb);
    }

    /**
     * This API is used to query JavaScript injection rules.
     * @param {DescribeSecurityJSInjectionRuleRequest} req
     * @param {function(string, DescribeSecurityJSInjectionRuleResponse):void} cb
     * @public
     */
    DescribeSecurityJSInjectionRule(req, cb) {
        let resp = new DescribeSecurityJSInjectionRuleResponse();
        this.request("DescribeSecurityJSInjectionRule", req, resp, cb);
    }

    /**
     * This API is used to modify the attribute information of a specified KV namespace. Currently, only namespace description modification is supported.
     * @param {ModifyEdgeKVNamespaceRequest} req
     * @param {function(string, ModifyEdgeKVNamespaceResponse):void} cb
     * @public
     */
    ModifyEdgeKVNamespace(req, cb) {
        let resp = new ModifyEdgeKVNamespaceResponse();
        this.request("ModifyEdgeKVNamespace", req, resp, cb);
    }

    /**
     * This API is on an earlier version for creating rule engine APIs. EdgeOne comprehensively upgraded the rule engine APIs on January 21, 2025. For details on the new API for creating layer-7 acceleration rules, refer to [CreateL7AccRules](https://www.tencentcloud.com/document/product/1552/115822?from_cn_redirect=1).
<p style="color: red;">Note: Starting from January 21, 2025, the old version APIs will stop update and iteration. New features will only be provided by the latest version interface. The existing capacity supported by the old version APIs will not be affected. To avoid data field conflicts when using the old version APIs, migrate to the new version rule engine APIs as soon as possible.</p>
     * @param {CreateRuleRequest} req
     * @param {function(string, CreateRuleResponse):void} cb
     * @public
     */
    CreateRule(req, cb) {
        let resp = new CreateRuleResponse();
        this.request("CreateRule", req, resp, cb);
    }

    /**
     * In version management mode, this API is used to create a new version of a specified configuration group.
     * @param {CreateConfigGroupVersionRequest} req
     * @param {function(string, CreateConfigGroupVersionResponse):void} cb
     * @public
     */
    CreateConfigGroupVersion(req, cb) {
        let resp = new CreateConfigGroupVersionResponse();
        this.request("CreateConfigGroupVersion", req, resp, cb);
    }

    /**
     * This API is used to check whether a resource exists.
     * @param {CheckResourceRequest} req
     * @param {function(string, CheckResourceResponse):void} cb
     * @public
     */
    CheckResource(req, cb) {
        let resp = new CheckResourceResponse();
        this.request("CheckResource", req, resp, cb);
    }

    /**
     * This API is used to query the layer 4 proxy instance list.
     * @param {DescribeL4ProxyRequest} req
     * @param {function(string, DescribeL4ProxyResponse):void} cb
     * @public
     */
    DescribeL4Proxy(req, cb) {
        let resp = new DescribeL4ProxyResponse();
        this.request("DescribeL4Proxy", req, resp, cb);
    }

    /**
     * This API is used to modify a log repository.
This API is used to modify the configuration of a log repository by specifying the site ID (ZoneId) and log repository ID (LogStoreId). The ID of the log repository to be modified can be queried through the `DescribeLogStores` API.
Currently, the retention period of logs in a log repository (RetentionDays) can be modified.
     * @param {ModifyLogStoreRequest} req
     * @param {function(string, ModifyLogStoreResponse):void} cb
     * @public
     */
    ModifyLogStore(req, cb) {
        let resp = new ModifyLogStoreResponse();
        this.request("ModifyLogStore", req, resp, cb);
    }

    /**
     * This API is on an earlier version. If you want to call it, switch to the latest version. For details, refer to [Modify Layer 4 Proxy Instance].
](https://www.tencentcloud.com/document/product/1552/103411?from_cn_redirect=1) .
     * @param {ModifyApplicationProxyRequest} req
     * @param {function(string, ModifyApplicationProxyResponse):void} cb
     * @public
     */
    ModifyApplicationProxy(req, cb) {
        let resp = new ModifyApplicationProxyResponse();
        this.request("ModifyApplicationProxy", req, resp, cb);
    }

    /**
     * EdgeOne offers three access methods: CNAME, NS, and domainless access. You need to finalize site creation through this API first. For CNAME and NS connected site scenarios, see [Quickly access EdgeOne from scratch](https://www.tencentcloud.com/document/product/1552/87601?from_cn_redirect=1). For domainless access scenarios, see [Quickly enable layer 4 proxy service](https://www.tencentcloud.com/document/product/1552/96051?from_cn_redirect=1).

> It is recommended to call this API to create a site when a package already exists under the account. Please input `PlanId` in the parameter to directly bind the site to the package. If `PlanId` is not input, the created site will be inactive and unable to provide normal services. You need to complete package binding through [BindZoneToPlan](https://www.tencentcloud.com/document/product/1552/83042?from_cn_redirect=1) before the site can provide services normally. If you currently have no bindable package, go to the console to purchase a package to finalize site creation.
     * @param {CreateZoneRequest} req
     * @param {function(string, CreateZoneResponse):void} cb
     * @public
     */
    CreateZone(req, cb) {
        let resp = new CreateZoneResponse();
        this.request("CreateZone", req, resp, cb);
    }

    /**
     * Queries the security policy configuration template list.
     * @param {DescribeWebSecurityTemplatesRequest} req
     * @param {function(string, DescribeWebSecurityTemplatesResponse):void} cb
     * @public
     */
    DescribeWebSecurityTemplates(req, cb) {
        let resp = new DescribeWebSecurityTemplatesResponse();
        this.request("DescribeWebSecurityTemplates", req, resp, cb);
    }

    /**
     * This API is on an earlier version. EdgeOne has completed a comprehensive upgrade of rule engine APIs. For details, see [RuleEngineAction](https://www.tencentcloud.com/document/product/1552/80721?from_cn_redirect=1#RuleEngineAction).
     * @param {DescribeRulesSettingRequest} req
     * @param {function(string, DescribeRulesSettingResponse):void} cb
     * @public
     */
    DescribeRulesSetting(req, cb) {
        let resp = new DescribeRulesSettingResponse();
        this.request("DescribeRulesSetting", req, resp, cb);
    }

    /**
     * Query the list of available package information for the current account.
     * @param {DescribeAvailablePlansRequest} req
     * @param {function(string, DescribeAvailablePlansResponse):void} cb
     * @public
     */
    DescribeAvailablePlans(req, cb) {
        let resp = new DescribeAvailablePlansResponse();
        this.request("DescribeAvailablePlans", req, resp, cb);
    }

    /**
     * This API is used to create an inference service. You can set the service name, listening port, container image configuration, and resource configuration. An access address is provided after successful creation.
     * @param {CreateInferenceServiceRequest} req
     * @param {function(string, CreateInferenceServiceResponse):void} cb
     * @public
     */
    CreateInferenceService(req, cb) {
        let resp = new CreateInferenceServiceResponse();
        this.request("CreateInferenceService", req, resp, cb);
    }

    /**
     * Query the package information list with pagination.
     * @param {DescribePlansRequest} req
     * @param {function(string, DescribePlansResponse):void} cb
     * @public
     */
    DescribePlans(req, cb) {
        let resp = new DescribePlansResponse();
        this.request("DescribePlans", req, resp, cb);
    }

    /**
     * Create client authentication options.
     * @param {CreateSecurityClientAttesterRequest} req
     * @param {function(string, CreateSecurityClientAttesterResponse):void} cb
     * @public
     */
    CreateSecurityClientAttester(req, cb) {
        let resp = new CreateSecurityClientAttesterResponse();
        this.request("CreateSecurityClientAttester", req, resp, cb);
    }

    /**
     * This API is used to manage site-level custom variables, supporting the creation, modification, and deletion of variable definitions and variable operations. The submitted list will override the corresponding existing configuration. To clear the configuration, pass in an empty list. Configuration items not passed in remain unchanged. The default values for variable definitions and variable operations are both empty.

For rule-level custom variable related operations, call the CreateL7AccRules or ModifyL7AccRule API.
     * @param {ModifyZoneCustomVariablesRequest} req
     * @param {function(string, ModifyZoneCustomVariablesResponse):void} cb
     * @public
     */
    ModifyZoneCustomVariables(req, cb) {
        let resp = new ModifyZoneCustomVariablesResponse();
        this.request("ModifyZoneCustomVariables", req, resp, cb);
    }

    /**
     * This API is used to disable origin protection for a site. Once disabled, resources related to the origin will no longer use only the origin IP range provided by origin protection to request your origin, and update notifications on origin IP ranges will stop simultaneously.
     * @param {DisableOriginACLRequest} req
     * @param {function(string, DisableOriginACLResponse):void} cb
     * @public
     */
    DisableOriginACL(req, cb) {
        let resp = new DisableOriginACLResponse();
        this.request("DisableOriginACL", req, resp, cb);
    }

    /**
     * Modify the plan settings. Currently, only the auto-renewal switch of prepaid plans can be modified.
     * @param {ModifyPlanRequest} req
     * @param {function(string, ModifyPlanResponse):void} cb
     * @public
     */
    ModifyPlan(req, cb) {
        let resp = new ModifyPlanResponse();
        this.request("ModifyPlan", req, resp, cb);
    }

    /**
     * Delete the specified content identifier. The feature is open only in the allowlist.
     * @param {DeleteContentIdentifierRequest} req
     * @param {function(string, DeleteContentIdentifierResponse):void} cb
     * @public
     */
    DeleteContentIdentifier(req, cb) {
        let resp = new DeleteContentIdentifierResponse();
        this.request("DeleteContentIdentifier", req, resp, cb);
    }

    /**
     * This API is used to query the replica list of edge functions.
     * @param {DescribeFunctionReplicasRequest} req
     * @param {function(string, DescribeFunctionReplicasResponse):void} cb
     * @public
     */
    DescribeFunctionReplicas(req, cb) {
        let resp = new DescribeFunctionReplicasResponse();
        this.request("DescribeFunctionReplicas", req, resp, cb);
    }

    /**
     * Batch modify accelerated domain status
     * @param {ModifyAccelerationDomainStatusesRequest} req
     * @param {function(string, ModifyAccelerationDomainStatusesResponse):void} cb
     * @public
     */
    ModifyAccelerationDomainStatuses(req, cb) {
        let resp = new ModifyAccelerationDomainStatusesResponse();
        this.request("ModifyAccelerationDomainStatuses", req, resp, cb);
    }

    /**
     * This API is used to query the inference hardware specification list and return the CPU, memory, GPU, and video memory configurations of each specification. You can select the required specification from the list when creating a service.
     * @param {DescribeInferenceHardwareSpecificationsRequest} req
     * @param {function(string, DescribeInferenceHardwareSpecificationsResponse):void} cb
     * @public
     */
    DescribeInferenceHardwareSpecifications(req, cb) {
        let resp = new DescribeInferenceHardwareSpecificationsResponse();
        this.request("DescribeInferenceHardwareSpecifications", req, resp, cb);
    }

    /**
     * This API is used to query the list of trigger rules for an edge function. It supports filtering by rule ID, function ID, rule description, and so on.
     * @param {DescribeFunctionRulesRequest} req
     * @param {function(string, DescribeFunctionRulesResponse):void} cb
     * @public
     */
    DescribeFunctionRules(req, cb) {
        let resp = new DescribeFunctionRulesResponse();
        this.request("DescribeFunctionRules", req, resp, cb);
    }

    /**
     * This API is used to delete a real-time log delivery task.
     * @param {DeleteRealtimeLogDeliveryTaskRequest} req
     * @param {function(string, DeleteRealtimeLogDeliveryTaskResponse):void} cb
     * @public
     */
    DeleteRealtimeLogDeliveryTask(req, cb) {
        let resp = new DeleteRealtimeLogDeliveryTaskResponse();
        this.request("DeleteRealtimeLogDeliveryTask", req, resp, cb);
    }

    /**
     * This API is used to create JavaScript injection rules.
     * @param {CreateSecurityJSInjectionRuleRequest} req
     * @param {function(string, CreateSecurityJSInjectionRuleResponse):void} cb
     * @public
     */
    CreateSecurityJSInjectionRule(req, cb) {
        let resp = new CreateSecurityJSInjectionRuleResponse();
        this.request("CreateSecurityJSInjectionRule", req, resp, cb);
    }

    /**
     * Used to enable or disable a site.
     * @param {ModifyZoneStatusRequest} req
     * @param {function(string, ModifyZoneStatusResponse):void} cb
     * @public
     */
    ModifyZoneStatus(req, cb) {
        let resp = new ModifyZoneStatusResponse();
        this.request("ModifyZoneStatus", req, resp, cb);
    }

    /**
     * This API is used to create rules in the [rule engine](https://www.tencentcloud.com/document/product/1552/70901?from_cn_redirect=1), with support for batch creation.
     * @param {CreateL7AccRulesRequest} req
     * @param {function(string, CreateL7AccRulesResponse):void} cb
     * @public
     */
    CreateL7AccRules(req, cb) {
        let resp = new CreateL7AccRulesResponse();
        this.request("CreateL7AccRules", req, resp, cb);
    }

    /**
     * This API is used to query submitted URL refresh and directory refresh records and task progress. All tasks submitted via the CreatePurgeTasks API can be queried through this API.
     * @param {DescribePurgeTasksRequest} req
     * @param {function(string, DescribePurgeTasksResponse):void} cb
     * @public
     */
    DescribePurgeTasks(req, cb) {
        let resp = new DescribePurgeTasksResponse();
        this.request("DescribePurgeTasks", req, resp, cb);
    }

    /**
     * This API is used to modify an inference service, including the listening port, request path, container image, resource configuration, and description. Only the parameters passed in are modified, and the parameters not passed in remain unchanged.
     * @param {ModifyInferenceServiceRequest} req
     * @param {function(string, ModifyInferenceServiceResponse):void} cb
     * @public
     */
    ModifyInferenceService(req, cb) {
        let resp = new ModifyInferenceServiceResponse();
        this.request("ModifyInferenceService", req, resp, cb);
    }

    /**
     * This API is used to query details of a multi-channel security acceleration gateway, such as name, Gateway ID, IP, port, and type.
     * @param {DescribeMultiPathGatewayRequest} req
     * @param {function(string, DescribeMultiPathGatewayResponse):void} cb
     * @public
     */
    DescribeMultiPathGateway(req, cb) {
        let resp = new DescribeMultiPathGatewayResponse();
        this.request("DescribeMultiPathGateway", req, resp, cb);
    }

    /**
     * This API is on an earlier version for deleting rule engine APIs. EdgeOne completed a comprehensive upgrade of rule engine APIs on January 21, 2025. For details on the new API for deleting L7 acceleration rules, see [DeleteL7AccRules](https://www.tencentcloud.com/document/product/1552/115821?from_cn_redirect=1).
<p style="color: red;">Note: Starting from January 21, 2025, the old version API will stop update and iteration. New features will only be provided in the new version API, and the existing capabilities supported by the old version API will not be affected. To avoid data field conflicts when using the old version API, migrate to the new version rule engine API as soon as possible.</p>
     * @param {DeleteRulesRequest} req
     * @param {function(string, DeleteRulesResponse):void} cb
     * @public
     */
    DeleteRules(req, cb) {
        let resp = new DeleteRulesResponse();
        this.request("DeleteRules", req, resp, cb);
    }

    /**
     * Used to delete an API service.
     * @param {DeleteSecurityAPIServiceRequest} req
     * @param {function(string, DeleteSecurityAPIServiceResponse):void} cb
     * @public
     */
    DeleteSecurityAPIService(req, cb) {
        let resp = new DeleteSecurityAPIServiceResponse();
        this.request("DeleteSecurityAPIService", req, resp, cb);
    }

    /**
     * This API is used to delete multi-channel security acceleration gateways, including private gateways and Cloud Gateways.
     * @param {DeleteMultiPathGatewayRequest} req
     * @param {function(string, DeleteMultiPathGatewayResponse):void} cb
     * @public
     */
    DeleteMultiPathGateway(req, cb) {
        let resp = new DeleteMultiPathGatewayResponse();
        this.request("DeleteMultiPathGateway", req, resp, cb);
    }

    /**
     * This API is used to delete a custom response page.
     * @param {DeleteCustomErrorPageRequest} req
     * @param {function(string, DeleteCustomErrorPageResponse):void} cb
     * @public
     */
    DeleteCustomErrorPage(req, cb) {
        let resp = new DeleteCustomErrorPageResponse();
        this.request("DeleteCustomErrorPage", req, resp, cb);
    }

    /**
     * This API is used to operate the runtime environment of an edge function. It supports related settings for environment variables.
After the environment variables are set, they can be used in the function code and function replica code. For details, see [Edge Functions Referencing Environment Variables](https://www.tencentcloud.com/document/product/1552/109151?from_cn_redirect=1#0151fd9a-8b0e-407b-ae37-54553a60ded6).
     * @param {HandleFunctionRuntimeEnvironmentRequest} req
     * @param {function(string, HandleFunctionRuntimeEnvironmentResponse):void} cb
     * @public
     */
    HandleFunctionRuntimeEnvironment(req, cb) {
        let resp = new HandleFunctionRuntimeEnvironmentResponse();
        this.request("HandleFunctionRuntimeEnvironment", req, resp, cb);
    }

    /**
     * This API is used to modify API services.
     * @param {ModifySecurityAPIServiceRequest} req
     * @param {function(string, ModifySecurityAPIServiceResponse):void} cb
     * @public
     */
    ModifySecurityAPIService(req, cb) {
        let resp = new ModifySecurityAPIServiceResponse();
        this.request("ModifySecurityAPIService", req, resp, cb);
    }

    /**
     * Modification content identifier. Only description modification is supported. The feature is open in the allowlist only.
     * @param {ModifyContentIdentifierRequest} req
     * @param {function(string, ModifyContentIdentifierResponse):void} cb
     * @public
     */
    ModifyContentIdentifier(req, cb) {
        let resp = new ModifyContentIdentifierResponse();
        this.request("ModifyContentIdentifier", req, resp, cb);
    }

    /**
     * Delete a security policy configuration template
     * @param {DeleteWebSecurityTemplateRequest} req
     * @param {function(string, DeleteWebSecurityTemplateResponse):void} cb
     * @public
     */
    DeleteWebSecurityTemplate(req, cb) {
        let resp = new DeleteWebSecurityTemplateResponse();
        this.request("DeleteWebSecurityTemplate", req, resp, cb);
    }

    /**
     * This API is used to create a custom group. A custom group is used to centrally manage a set of reusable matching entries. For example, you can save multiple JA3/JA4 TLS fingerprints as a TLS fingerprint group and directly reference the group in security rules, avoiding the need to maintain the same fingerprint list in multiple rules.
     * @param {CreateCustomGroupRequest} req
     * @param {function(string, CreateCustomGroupResponse):void} cb
     * @public
     */
    CreateCustomGroup(req, cb) {
        let resp = new CreateCustomGroupResponse();
        this.request("CreateCustomGroup", req, resp, cb);
    }

    /**
     * Query security protection configuration details.
     * @param {DescribeSecurityPolicyRequest} req
     * @param {function(string, DescribeSecurityPolicyResponse):void} cb
     * @public
     */
    DescribeSecurityPolicy(req, cb) {
        let resp = new DescribeSecurityPolicyResponse();
        this.request("DescribeSecurityPolicy", req, resp, cb);
    }

    /**
     * Delete client authentication options.
     * @param {DeleteSecurityClientAttesterRequest} req
     * @param {function(string, DeleteSecurityClientAttesterResponse):void} cb
     * @public
     */
    DeleteSecurityClientAttester(req, cb) {
        let resp = new DeleteSecurityClientAttesterResponse();
        this.request("DeleteSecurityClientAttester", req, resp, cb);
    }

    /**
     * Queries the KV namespace list under a specified site. Supports pagination, sorting, and conditional filtering. Returns basic namespace info, storage capacity utilization, and reference relationships. If no data is found, an empty array is returned.
     * @param {DescribeEdgeKVNamespacesRequest} req
     * @param {function(string, DescribeEdgeKVNamespacesResponse):void} cb
     * @public
     */
    DescribeEdgeKVNamespaces(req, cb) {
        let resp = new DescribeEdgeKVNamespacesResponse();
        this.request("DescribeEdgeKVNamespaces", req, resp, cb);
    }

    /**
     * This API is used to query detailed information about the origin protection IP range control domain, including the version number and specific IP range information.
The main difference between standard control domain and streamlined control domain is the number of IP ranges provided. The latter has fewer IP ranges, but has some usage restrictions. For specific restrictions, consult the product. The format description is as follows:
Standard control domain:
<li>gaz: standard global control domain;</li>
<li>mlc: Standard China control domain;</li>
<li>emc: standard overseas (worldwide excluding China) control domain;</li>
Streamline the control domain.
<li>plat-gaz: simplified global control domain;</li>
<li>plat-mlc: Simplified China control domain;</li>
<li>plat-emc: Simplified overseas (global excluding China) control domain;</li>
<li>plat-specific-gaz: custom edition global availability zone control domain;</li>
<li>plat-specific-mlc: custom edition for controlling the Chinese mainland availability zone control domain;</li>
<li>plat-specific-emc: custom edition control domain for availability zones worldwide (excluding Chinese mainland);</li>
Abbreviation description:
<li>gaz:Global AZ Availability Zone;</li>
<li>mlc:mainlandChina;</li>
<li>emc:Exclude mainlandChina.</li>
     * @param {DescribeAvailableOriginACLFamilyRequest} req
     * @param {function(string, DescribeAvailableOriginACLFamilyResponse):void} cb
     * @public
     */
    DescribeAvailableOriginACLFamily(req, cb) {
        let resp = new DescribeAvailableOriginACLFamilyResponse();
        this.request("DescribeAvailableOriginACLFamily", req, resp, cb);
    }

    /**
     * This API is used to modify the priority of trigger rules for an edge function.
     * @param {ModifyFunctionRulePriorityRequest} req
     * @param {function(string, ModifyFunctionRulePriorityResponse):void} cb
     * @public
     */
    ModifyFunctionRulePriority(req, cb) {
        let resp = new ModifyFunctionRulePriorityResponse();
        this.request("ModifyFunctionRulePriority", req, resp, cb);
    }

    /**
     * This API is used to delete a specified KV namespace. After deletion, all key-value pair data in the namespace will be cleared and cannot be recovered. If the namespace is referenced by an edge function, unbind the relationship before deletion.
     * @param {DeleteEdgeKVNamespaceRequest} req
     * @param {function(string, DeleteEdgeKVNamespaceResponse):void} cb
     * @public
     */
    DeleteEdgeKVNamespace(req, cb) {
        let resp = new DeleteEdgeKVNamespaceResponse();
        this.request("DeleteEdgeKVNamespace", req, resp, cb);
    }

    /**
     * This API is used to modify the key for integrating a multi-channel security acceleration gateway. Customers sign with the integration key to access the multi-channel security acceleration gateway. After modification, the original key becomes invalid.
     * @param {ModifyMultiPathGatewaySecretKeyRequest} req
     * @param {function(string, ModifyMultiPathGatewaySecretKeyResponse):void} cb
     * @public
     */
    ModifyMultiPathGatewaySecretKey(req, cb) {
        let resp = new ModifyMultiPathGatewaySecretKeyResponse();
        this.request("ModifyMultiPathGatewaySecretKey", req, resp, cb);
    }

    /**
     * This API is on an earlier version for querying rule engine rules. EdgeOne comprehensively upgraded the rule engine APIs on January 21, 2025. For details on the new version API for querying L7 acceleration rules, see [DescribeL7AccRules](https://www.tencentcloud.com/document/product/1552/115820?from_cn_redirect=1).
<p style="color: red;">Note: Starting from January 21, 2025, the legacy version API will stop update and iteration. New features will only be provided in the new version API. The existing capacity supported by the legacy version API will not be affected. To avoid data field conflicts when using the legacy version API, migrate to the new version rule engine API as soon as possible.</p>
     * @param {DescribeRulesRequest} req
     * @param {function(string, DescribeRulesResponse):void} cb
     * @public
     */
    DescribeRules(req, cb) {
        let resp = new DescribeRulesResponse();
        this.request("DescribeRules", req, resp, cb);
    }

    /**
     * This API is used to create key-value indexes for delivered log fields in the corresponding Tencent Cloud CLS log topic for a specified real-time log delivery task (task-id). If indexes have been created in CLS, this API will append indexes through merging.
     * @param {CreateCLSIndexRequest} req
     * @param {function(string, CreateCLSIndexResponse):void} cb
     * @public
     */
    CreateCLSIndex(req, cb) {
        let resp = new CreateCLSIndexResponse();
        this.request("CreateCLSIndex", req, resp, cb);
    }

    /**
     * In version management mode, this API is used to query the version release history of production/test environments. The version management feature is in beta test and currently only available to the allowlist.
     * @param {DescribeDeployHistoryRequest} req
     * @param {function(string, DescribeDeployHistoryResponse):void} cb
     * @public
     */
    DescribeDeployHistory(req, cb) {
        let resp = new DescribeDeployHistoryResponse();
        this.request("DescribeDeployHistory", req, resp, cb);
    }

    /**
     * This API is on an earlier version. If you want to call it, switch to the latest version to create layer 4 proxy instances (https://www.tencentcloud.com/document/product/1552/103417?from_cn_redirect=1).
     * @param {CreateApplicationProxyRequest} req
     * @param {function(string, CreateApplicationProxyResponse):void} cb
     * @public
     */
    CreateApplicationProxy(req, cb) {
        let resp = new CreateApplicationProxyResponse();
        this.request("CreateApplicationProxy", req, resp, cb);
    }

    /**
     * This API is used to query the origin server group list.
     * @param {DescribeOriginGroupRequest} req
     * @param {function(string, DescribeOriginGroupResponse):void} cb
     * @public
     */
    DescribeOriginGroup(req, cb) {
        let resp = new DescribeOriginGroupResponse();
        this.request("DescribeOriginGroup", req, resp, cb);
    }

    /**
     * This API is used to enable origin protection for a site for the first time. After it is enabled, EdgeOne will use specific origin-pull IP ranges to pull from the origin for layer-7 acceleration domains/layer-4 proxy instances.
This API supports two modes: **Automatic Protection Mode** and **Specified Protection Mode**. <li>When **Automatic Protection Mode** is used (L7EnableMode/L4EnableMode is set to all), the acceleration domain list and layer-4 proxy instances under the site will be automatically added to the origin protection list in real time without manual intervention;</li><li>When **Specified Protection Mode** is used (L7EnableMode/L4EnableMode is set to specific), you need to manually specify the resources to be added to origin protection. Unspecified resources will not be added to the origin protection list. If resource adjustment is required, you need to actively call the ModifyOriginACL API to make adjustments.</li>

Instructions for using the Specified Protection Mode:
<li>The maximum number of layer-7 acceleration domains that can be submitted at a time is 200, and the maximum number of layer-4 proxy instances is 100. Mixed submission of layer-7 acceleration domains/layer-4 proxy instances is supported, with a maximum total of 200 instances;</li>
<li>When more than 200 resources need to be enabled, you need to first configure the resources of the first shard through this API, and then configure the remaining shards through the ModifyOriginACL API. For example, if 500 layer-7 acceleration domains need to be added, first use this API to set 200 domains, and then use the ModifyOriginACL API to configure the remaining 300 domains in two batches, with no more than 200 domains per batch.</li>

Note:
- When enabling, accounts on the allowlist can select other origin-pull IP range versions, such as the simplified version, to achieve the effect of pulling from the origin with fewer IP ranges.
- Calling this API is deemed as your agreement to the [Special Agreement on Enabling Origin Protection](https://www.tencentcloud.com/document/product/1552/120141?from_cn_redirect=1);
- Origin-pull IP ranges are subject to change from time to time. EdgeOne will send notifications 14 days, 7 days, 3 days, and 1 day before the change through one or more methods such as in-site messages, SMS, and emails. To ensure that you can receive notifications of origin-pull IP range changes, make sure that you have selected message notifications related to the EdgeOne product in the [Tencent Cloud Message Center Console](https://console.cloud.tencent.com/message) and configured the correct message recipients. For configuration methods, refer to [Message Subscription Management](https://www.tencentcloud.com/document/product/567/43476?from_cn_redirect=1).
     * @param {EnableOriginACLRequest} req
     * @param {function(string, EnableOriginACLResponse):void} cb
     * @public
     */
    EnableOriginACL(req, cb) {
        let resp = new EnableOriginACLResponse();
        this.request("EnableOriginACL", req, resp, cb);
    }

    /**
     * This API is used to query Top-ranked data of DDoS attacks.
     * @param {DescribeDDoSAttackTopDataRequest} req
     * @param {function(string, DescribeDDoSAttackTopDataResponse):void} cb
     * @public
     */
    DescribeDDoSAttackTopData(req, cb) {
        let resp = new DescribeDDoSAttackTopDataResponse();
        this.request("DescribeDDoSAttackTopData", req, resp, cb);
    }

    /**
     * This API is used to create a LoadBalancer. For details, see [Quickly Create Load Balancers](https://www.tencentcloud.com/document/product/1552/104223?from_cn_redirect=1). The load balancing feature is in beta test. If you need to use it, [contact us](https://www.tencentcloud.com/contact-us).
     * @param {CreateLoadBalancerRequest} req
     * @param {function(string, CreateLoadBalancerResponse):void} cb
     * @public
     */
    CreateLoadBalancer(req, cb) {
        let resp = new CreateLoadBalancerResponse();
        this.request("CreateLoadBalancer", req, resp, cb);
    }

    /**
     * This API is used to query the binding relationship between a multi-channel security acceleration gateway instance and origin IP ranges, as well as origin IP range details. If the MultiPathGatewayNextOriginACL field has a return value, synchronize the latest origin IP ranges to the origin server firewall settings.
     * @param {DescribeMultiPathGatewayOriginACLRequest} req
     * @param {function(string, DescribeMultiPathGatewayOriginACLResponse):void} cb
     * @public
     */
    DescribeMultiPathGatewayOriginACL(req, cb) {
        let resp = new DescribeMultiPathGatewayOriginACLResponse();
        this.request("DescribeMultiPathGatewayOriginACL", req, resp, cb);
    }

    /**
     * This API is used to retrieve the transcoding template detail list based on the just in time transcoding template name, template type, or unique ID. The returned results include all eligible custom templates and preset templates.
     * @param {DescribeJustInTimeTranscodeTemplatesRequest} req
     * @param {function(string, DescribeJustInTimeTranscodeTemplatesResponse):void} cb
     * @public
     */
    DescribeJustInTimeTranscodeTemplates(req, cb) {
        let resp = new DescribeJustInTimeTranscodeTemplatesResponse();
        this.request("DescribeJustInTimeTranscodeTemplates", req, resp, cb);
    }

    /**
     * This API is on an earlier version. If you want to call it, switch to the latest version. For details, see Modifying Layer 4 Proxy Forwarding Rules.
](https://www.tencentcloud.com/document/product/1552/103410?from_cn_redirect=1) .
     * @param {ModifyApplicationProxyRuleRequest} req
     * @param {function(string, ModifyApplicationProxyRuleResponse):void} cb
     * @public
     */
    ModifyApplicationProxyRule(req, cb) {
        let resp = new ModifyApplicationProxyRuleResponse();
        this.request("ModifyApplicationProxyRule", req, resp, cb);
    }

    /**
     * Queries the list of available custom configurations for site rule engine operations.
     * @param {DescribeAvailableCustomActionsForRuleEngineRequest} req
     * @param {function(string, DescribeAvailableCustomActionsForRuleEngineResponse):void} cb
     * @public
     */
    DescribeAvailableCustomActionsForRuleEngine(req, cb) {
        let resp = new DescribeAvailableCustomActionsForRuleEngineResponse();
        this.request("DescribeAvailableCustomActionsForRuleEngine", req, resp, cb);
    }

    /**
     * This API is used to query the global configuration of site acceleration.
     * @param {DescribeL7AccSettingRequest} req
     * @param {function(string, DescribeL7AccSettingResponse):void} cb
     * @public
     */
    DescribeL7AccSetting(req, cb) {
        let resp = new DescribeL7AccSettingResponse();
        this.request("DescribeL7AccSetting", req, resp, cb);
    }

    /**
     * Create an origin server group to manage origin servers by group. The origin server group configured here can be referenced in features such as **adding an acceleration domain name** and **Layer 4 proxy**.
     * @param {CreateOriginGroupRequest} req
     * @param {function(string, CreateOriginGroupResponse):void} cb
     * @public
     */
    CreateOriginGroup(req, cb) {
        let resp = new CreateOriginGroupResponse();
        this.request("CreateOriginGroup", req, resp, cb);
    }

    /**
     * Queries the list of reasoning API tokens and returns the Token ID, name, content, and creation time. Paging query is supported.
     * @param {DescribeInferenceAPITokensRequest} req
     * @param {function(string, DescribeInferenceAPITokensResponse):void} cb
     * @public
     */
    DescribeInferenceAPITokens(req, cb) {
        let resp = new DescribeInferenceAPITokensResponse();
        this.request("DescribeInferenceAPITokens", req, resp, cb);
    }

    /**
     * JIT transcoding already provides preset transcoding templates to meet most needs. For personalized transcoding requirements, you can create custom transcoding templates through this API, with up to 100 custom templates.
To ensure consistency of JIT transcoding effects and avoid video output exceptions caused by template changes during EO cache or M3U8 sharding, the template cannot be modified after creation.
To learn about JIT transcoding capacity, see EdgeOne Video Instant Processing Function Introduction (https://www.tencentcloud.com/document/product/1552/111927?from_cn_redirect=1).
     * @param {CreateJustInTimeTranscodeTemplateRequest} req
     * @param {function(string, CreateJustInTimeTranscodeTemplateResponse):void} cb
     * @public
     */
    CreateJustInTimeTranscodeTemplate(req, cb) {
        let resp = new CreateJustInTimeTranscodeTemplateResponse();
        this.request("CreateJustInTimeTranscodeTemplate", req, resp, cb);
    }

    /**
     * This API is used to confirm that the latest origin-pull IP ranges have been updated to the origin server firewall when the origin-pull IP ranges change. After confirming the update to the latest origin-pull IP ranges, related change notifications will stop being pushed.
     * @param {ConfirmOriginACLUpdateRequest} req
     * @param {function(string, ConfirmOriginACLUpdateResponse):void} cb
     * @public
     */
    ConfirmOriginACLUpdate(req, cb) {
        let resp = new ConfirmOriginACLUpdateResponse();
        this.request("ConfirmOriginACLUpdate", req, resp, cb);
    }

    /**
     * In version management mode, this API is used for version release. You can release a version to the testing environment or production environment by EnvId. The version management feature is in beta test and currently only available to the allowlist.
     * @param {DeployConfigGroupVersionRequest} req
     * @param {function(string, DeployConfigGroupVersionResponse):void} cb
     * @public
     */
    DeployConfigGroupVersion(req, cb) {
        let resp = new DeployConfigGroupVersionResponse();
        this.request("DeployConfigGroupVersion", req, resp, cb);
    }

    /**
     * This API is used to query the shared CNAME list, supporting fuzzy search, pagination, and sorting.
     * @param {DescribeSharedCNAMERequest} req
     * @param {function(string, DescribeSharedCNAMEResponse):void} cb
     * @public
     */
    DescribeSharedCNAME(req, cb) {
        let resp = new DescribeSharedCNAMEResponse();
        this.request("DescribeSharedCNAME", req, resp, cb);
    }

    /**
     * This API is on an earlier version. EdgeOne has completed a comprehensive upgrade of rule engine APIs. You can use [DescribeL7AccSetting](https://www.tencentcloud.com/document/product/1552/115819?from_cn_redirect=1) and [DescribeL7AccRules](https://www.tencentcloud.com/document/product/1552/115820?from_cn_redirect=1) to obtain detailed configuration of a domain.
     * @param {DescribeHostsSettingRequest} req
     * @param {function(string, DescribeHostsSettingResponse):void} cb
     * @public
     */
    DescribeHostsSetting(req, cb) {
        let resp = new DescribeHostsSettingResponse();
        this.request("DescribeHostsSetting", req, resp, cb);
    }

    /**
     * This API is used to query the binding relationship list of a specified policy template.
     * @param {DescribeSecurityTemplateBindingsRequest} req
     * @param {function(string, DescribeSecurityTemplateBindingsResponse):void} cb
     * @public
     */
    DescribeSecurityTemplateBindings(req, cb) {
        let resp = new DescribeSecurityTemplateBindingsResponse();
        this.request("DescribeSecurityTemplateBindings", req, resp, cb);
    }

    /**
     * This API is used to delete a layer 4 proxy instance.
     * @param {DeleteL4ProxyRequest} req
     * @param {function(string, DeleteL4ProxyResponse):void} cb
     * @public
     */
    DeleteL4Proxy(req, cb) {
        let resp = new DeleteL4ProxyResponse();
        this.request("DeleteL4Proxy", req, resp, cb);
    }

    /**
     * Used to bind or unbind a shared CNAME for an acceleration domain name. This feature is in beta test.
     * @param {BindSharedCNAMERequest} req
     * @param {function(string, BindSharedCNAMEResponse):void} cb
     * @public
     */
    BindSharedCNAME(req, cb) {
        let resp = new BindSharedCNAMEResponse();
        this.request("BindSharedCNAME", req, resp, cb);
    }

    /**
     * This API is used to modify the working mode of each configuration module under a site. Each configuration module of a site can enable version management mode or immediate effect mode by configuration group dimension. For details, see Version Management (https://www.tencentcloud.com/document/product/1552/113690?from_cn_redirect=1).
     * @param {ModifyZoneWorkModeRequest} req
     * @param {function(string, ModifyZoneWorkModeResponse):void} cb
     * @public
     */
    ModifyZoneWorkMode(req, cb) {
        let resp = new ModifyZoneWorkModeResponse();
        this.request("ModifyZoneWorkMode", req, resp, cb);
    }

    /**
     * This API is used to modify the configuration of a real-time log shipping task. The following limits apply: <li>Modifying the destination type (TaskType) of a real-time log shipping task is not supported.</li><li>Modifying the data shipping type (LogType) is not supported.</li><li>Modifying the data shipping region (Area) is not supported.</li><li>When the destination of the original real-time log shipping task is Tencent Cloud CLS, modifying the detailed destination configuration, such as the logset or log topic, is not supported.</li>
     * @param {ModifyRealtimeLogDeliveryTaskRequest} req
     * @param {function(string, ModifyRealtimeLogDeliveryTaskResponse):void} cb
     * @public
     */
    ModifyRealtimeLogDeliveryTask(req, cb) {
        let resp = new ModifyRealtimeLogDeliveryTaskResponse();
        this.request("ModifyRealtimeLogDeliveryTask", req, resp, cb);
    }

    /**
     * This API is used to query site-level custom variable configurations, including variable definitions and variable operations. If not configured, both variable definitions and variable operations return empty lists.

If needed, call the DescribeL7AccRules API to query rule-level custom variables.
     * @param {DescribeZoneCustomVariablesRequest} req
     * @param {function(string, DescribeZoneCustomVariablesResponse):void} cb
     * @public
     */
    DescribeZoneCustomVariables(req, cb) {
        let resp = new DescribeZoneCustomVariablesResponse();
        this.request("DescribeZoneCustomVariables", req, resp, cb);
    }

    /**
     * This API is used to query the monitoring data of inference services, supporting indicators such as CPU, memory, GPU, video memory utilization, and instance count. You can specify the time range and aggregation granularity, and query data from the most recent 30 days.
     * @param {DescribeInferenceServiceMonitorDataRequest} req
     * @param {function(string, DescribeInferenceServiceMonitorDataResponse):void} cb
     * @public
     */
    DescribeInferenceServiceMonitorData(req, cb) {
        let resp = new DescribeInferenceServiceMonitorDataResponse();
        this.request("DescribeInferenceServiceMonitorData", req, resp, cb);
    }

    /**
     * This API is on an earlier version for origin protection queries. EdgeOne comprehensively upgraded the origin protection APIs on June 27, 2025. For details on the new version of the origin protection query API, refer to [DescribeOriginACL](https://www.tencentcloud.com/document/product/1552/120408?from_cn_redirect=1).

<p style="color: red;">Note: Starting from June 27, 2025, earlier version APIs will stop update and iteration, and new features will only be provided in the new version of APIs. To avoid data field conflicts when using earlier version APIs, migrate to the new version of origin protection APIs as soon as possible.</p>
     * @param {DescribeOriginProtectionRequest} req
     * @param {function(string, DescribeOriginProtectionResponse):void} cb
     * @public
     */
    DescribeOriginProtection(req, cb) {
        let resp = new DescribeOriginProtectionResponse();
        this.request("DescribeOriginProtection", req, resp, cb);
    }

    /**
     * This API is used to query log analysis statistics results. Users append an SQL aggregation statement after the query statement ([retrieval condition] | [SQL statement]). The backend executes the aggregation and returns columnar statistics results (column definition + data row).
     * @param {DescribeLogAnalysisStatisticsRequest} req
     * @param {function(string, DescribeLogAnalysisStatisticsResponse):void} cb
     * @public
     */
    DescribeLogAnalysisStatistics(req, cb) {
        let resp = new DescribeLogAnalysisStatisticsResponse();
        this.request("DescribeLogAnalysisStatistics", req, resp, cb);
    }

    /**
     * After domain name creation is completed, you can configure a self-owned certificate for the domain name, or alternatively use the free certificate (https://www.tencentcloud.com/document/product/1552/90437?from_cn_redirect=1) offered by EdgeOne.
If you need to configure a self-owned certificate, upload the certificate to the [SSL certificate console](https://console.cloud.tencent.com/certoverview) first, then import the corresponding certificate ID in this API. For details, see [Deploy self-owned certificates to EdgeOne domain names].
](https://www.tencentcloud.com/document/product/1552/88874?from_cn_redirect=1).
     * @param {ModifyHostsCertificateRequest} req
     * @param {function(string, ModifyHostsCertificateResponse):void} cb
     * @public
     */
    ModifyHostsCertificate(req, cb) {
        let resp = new ModifyHostsCertificateResponse();
        this.request("ModifyHostsCertificate", req, resp, cb);
    }

    /**
     * When your plan needs to be extended, you can use this API to renew it. Plan renewal is only supported for the Personal, Basic, and Standard Editions.
> For cost details, refer to [Plan Cost](https://www.tencentcloud.com/document/product/1552/94158?from_cn_redirect=1).
     * @param {RenewPlanRequest} req
     * @param {function(string, RenewPlanResponse):void} cb
     * @public
     */
    RenewPlan(req, cb) {
        let resp = new RenewPlanResponse();
        this.request("RenewPlan", req, resp, cb);
    }

    /**
     * This API is on an earlier version. EdgeOne has completed a comprehensive upgrade of rule engine APIs. For details, see [DescribeL7AccSetting](https://www.tencentcloud.com/document/product/1552/115819?from_cn_redirect=1).
     * @param {DescribeZoneSettingRequest} req
     * @param {function(string, DescribeZoneSettingResponse):void} cb
     * @public
     */
    DescribeZoneSetting(req, cb) {
        let resp = new DescribeZoneSettingResponse();
        this.request("DescribeZoneSetting", req, resp, cb);
    }

    /**
     * Query API resources under a site.
     * @param {DescribeSecurityAPIResourceRequest} req
     * @param {function(string, DescribeSecurityAPIResourceResponse):void} cb
     * @public
     */
    DescribeSecurityAPIResource(req, cb) {
        let resp = new DescribeSecurityAPIResourceResponse();
        this.request("DescribeSecurityAPIResource", req, resp, cb);
    }

    /**
     * This API is used to query the results of site configuration item import via the site configuration import API.
     * @param {DescribeZoneConfigImportResultRequest} req
     * @param {function(string, DescribeZoneConfigImportResultResponse):void} cb
     * @public
     */
    DescribeZoneConfigImportResult(req, cb) {
        let resp = new DescribeZoneConfigImportResultResponse();
        this.request("DescribeZoneConfigImportResult", req, resp, cb);
    }

    /**
     * Used to create an API service.
     * @param {CreateSecurityAPIServiceRequest} req
     * @param {function(string, CreateSecurityAPIServiceResponse):void} cb
     * @public
     */
    CreateSecurityAPIService(req, cb) {
        let resp = new CreateSecurityAPIServiceResponse();
        this.request("CreateSecurityAPIService", req, resp, cb);
    }

    /**
     * This API is used to delete a specified custom group. If the group is referenced by a rule, deletion is not allowed. Remove the reference first.
     * @param {DeleteCustomGroupRequest} req
     * @param {function(string, DeleteCustomGroupResponse):void} cb
     * @public
     */
    DeleteCustomGroup(req, cb) {
        let resp = new DeleteCustomGroupResponse();
        this.request("DeleteCustomGroup", req, resp, cb);
    }

    /**
     * This API is used to query the inference service list, support filtering by service name, service ID, and status, and return the service configuration, running state, number of instances, and inference access address.
     * @param {DescribeInferenceServicesRequest} req
     * @param {function(string, DescribeInferenceServicesResponse):void} cb
     * @public
     */
    DescribeInferenceServices(req, cb) {
        let resp = new DescribeInferenceServicesResponse();
        this.request("DescribeInferenceServices", req, resp, cb);
    }

    /**
     * This API is on an earlier version. If you want to call it, switch to the latest version. For details, see [Create Layer 4 Proxy Forwarding Rule].
](https://www.tencentcloud.com/document/product/1552/103416?from_cn_redirect=1) .
     * @param {CreateApplicationProxyRuleRequest} req
     * @param {function(string, CreateApplicationProxyRuleResponse):void} cb
     * @public
     */
    CreateApplicationProxyRule(req, cb) {
        let resp = new CreateApplicationProxyRuleResponse();
        this.request("CreateApplicationProxyRule", req, resp, cb);
    }

    /**
     * This API is used to modify JavaScript injection rules.
     * @param {ModifySecurityJSInjectionRuleRequest} req
     * @param {function(string, ModifySecurityJSInjectionRuleResponse):void} cb
     * @public
     */
    ModifySecurityJSInjectionRule(req, cb) {
        let resp = new ModifySecurityJSInjectionRuleResponse();
        this.request("ModifySecurityJSInjectionRule", req, resp, cb);
    }

    /**
     * This API is used to query the key for integrating a multi-channel security acceleration gateway. Customers sign with the integration key to access the multi-channel security acceleration gateway.
     * @param {DescribeMultiPathGatewaySecretKeyRequest} req
     * @param {function(string, DescribeMultiPathGatewaySecretKeyResponse):void} cb
     * @public
     */
    DescribeMultiPathGatewaySecretKey(req, cb) {
        let resp = new DescribeMultiPathGatewaySecretKeyResponse();
        this.request("DescribeMultiPathGatewaySecretKey", req, resp, cb);
    }

    /**
     * Modifies a security IP group.
     * @param {ModifySecurityIPGroupRequest} req
     * @param {function(string, ModifySecurityIPGroupResponse):void} cb
     * @public
     */
    ModifySecurityIPGroup(req, cb) {
        let resp = new ModifySecurityIPGroupResponse();
        this.request("ModifySecurityIPGroup", req, resp, cb);
    }

    /**
     * This API is used to query the list of edge functions. It supports filtering by function ID, name, description, and so on.
     * @param {DescribeFunctionsRequest} req
     * @param {function(string, DescribeFunctionsResponse):void} cb
     * @public
     */
    DescribeFunctions(req, cb) {
        let resp = new DescribeFunctionsResponse();
        this.request("DescribeFunctions", req, resp, cb);
    }

    /**
     * Delete a site.
     * @param {DeleteZoneRequest} req
     * @param {function(string, DeleteZoneResponse):void} cb
     * @public
     */
    DeleteZone(req, cb) {
        let resp = new DeleteZoneResponse();
        this.request("DeleteZone", req, resp, cb);
    }

    /**
     * This API is used to query the origin-pull time series data of an L7 domain.
You can choose to group queries by specifying the query dimension <code>DimensionName</code>, which returns multiple groups of time series data. For detailed directions and usage limits, see [How to Use APIs to Implement Group Query in a Single Call](https://www.tencentcloud.com/document/product/1552/127501?from_cn_redirect=1).
     * @param {DescribeTimingL7OriginPullDataRequest} req
     * @param {function(string, DescribeTimingL7OriginPullDataResponse):void} cb
     * @public
     */
    DescribeTimingL7OriginPullData(req, cb) {
        let resp = new DescribeTimingL7OriginPullDataResponse();
        this.request("DescribeTimingL7OriginPullData", req, resp, cb);
    }

    /**
     * When applying for a free certificate, if you need to apply through DNS delegation verification or file verification, you can call this API to initiate the certificate application and get the corresponding verification content based on the application method. The order in which to call the API is as follows:
Step 1: Call ApplyFreeCertificate to specify the verification method for the free certificate application and obtain the verification content.
Step 2: Configure the content for the corresponding domain as required for verification.
Step 3: Call CheckFreeCertificateVerification for verification. The free certificate application is completed after verification passes.
Step 4: Call ModifyHostsCertificate to configure the domain name certificate with an EdgeOne free certificate.

For the introduction to application methods, see the referenced document: Free Certificate Application Description (https://www.tencentcloud.com/document/product/1552/90437?from_cn_redirect=1) 
Description:
-Only the CNAME access mode can call this API to specify the free certificate application method. The NS/DNSPod hosting access mode uses automatic validation to apply for a free certificate, with no need to call this API.
-If you need to switch the verification method for a free certificate, you can call this API again to update it by changing the VerificationMethod field.
-A domain name can only apply for one free certificate. After calling this API, the backend will trigger the free certificate application task. You need to complete the domain name verification info configuration within 2 days, and then complete certificate authentication.
     * @param {ApplyFreeCertificateRequest} req
     * @param {function(string, ApplyFreeCertificateResponse):void} cb
     * @public
     */
    ApplyFreeCertificate(req, cb) {
        let resp = new ApplyFreeCertificateResponse();
        this.request("ApplyFreeCertificate", req, resp, cb);
    }

    /**
     * In version management mode, this API is used to query environment information, including the environment ID, type, and current effective version. The version management feature is in beta test and currently only available to the allowlist.
     * @param {DescribeEnvironmentsRequest} req
     * @param {function(string, DescribeEnvironmentsResponse):void} cb
     * @public
     */
    DescribeEnvironments(req, cb) {
        let resp = new DescribeEnvironmentsResponse();
        this.request("DescribeEnvironments", req, resp, cb);
    }

    /**
     * This API is deprecated and will be discontinued on June 30, 2024. Please use the API for querying security IP groups.
](https://www.tencentcloud.com/document/product/1552/105866?from_cn_redirect=1).

This API is used to query the configuration information of an IP group, including the IP group name, IP group content, and the site the IP group belongs to.
     * @param {DescribeSecurityIPGroupInfoRequest} req
     * @param {function(string, DescribeSecurityIPGroupInfoResponse):void} cb
     * @public
     */
    DescribeSecurityIPGroupInfo(req, cb) {
        let resp = new DescribeSecurityIPGroupInfoResponse();
        this.request("DescribeSecurityIPGroupInfo", req, resp, cb);
    }

    /**
     * If you need to use the Edgeone product, you need to create a billing plan through this interface.
> After creating a package, you need to complete creating a site and binding the plan through [CreateZone](https://www.tencentcloud.com/document/product/1552/80719?from_cn_redirect=1) before Edgeone can provide services properly.
     * @param {CreatePlanRequest} req
     * @param {function(string, CreatePlanResponse):void} cb
     * @public
     */
    CreatePlan(req, cb) {
        let resp = new CreatePlanResponse();
        this.request("CreatePlan", req, resp, cb);
    }

    /**
     * This API is used to view DNS records under a site, including DNS record names, record types, and record content. It supports specifying filter conditions to query specific DNS records.
     * @param {DescribeDnsRecordsRequest} req
     * @param {function(string, DescribeDnsRecordsResponse):void} cb
     * @public
     */
    DescribeDnsRecords(req, cb) {
        let resp = new DescribeDnsRecordsResponse();
        this.request("DescribeDnsRecords", req, resp, cb);
    }

    /**
     * Modify exclusive DDoS protection for a site.
     * @param {ModifyDDoSProtectionRequest} req
     * @param {function(string, ModifyDDoSProtectionResponse):void} cb
     * @public
     */
    ModifyDDoSProtection(req, cb) {
        let resp = new ModifyDDoSProtectionResponse();
        this.request("ModifyDDoSProtection", req, resp, cb);
    }

    /**
     * This API is used to create a log analysis download task. After creation, you can query the download task through the DescribeLogAnalysisDownloadTasks API.
Note:
1. Supports up to 50 million log entries per download.
2. Log files will be retained for 3 days.
3. If multiple tasks exist at the same time, they will be processed sequentially based on task creation time.
     * @param {CreateLogAnalysisDownloadTaskRequest} req
     * @param {function(string, CreateLogAnalysisDownloadTaskResponse):void} cb
     * @public
     */
    CreateLogAnalysisDownloadTask(req, cb) {
        let resp = new CreateLogAnalysisDownloadTaskResponse();
        this.request("CreateLogAnalysisDownloadTask", req, resp, cb);
    }

    /**
     * This API is used to quickly import site configuration files. After the import is initiated, the API will return the corresponding task ID (TaskId). Users need to use the site configuration import result query API to obtain the results of this import task.
     * @param {ImportZoneConfigRequest} req
     * @param {function(string, ImportZoneConfigResponse):void} cb
     * @public
     */
    ImportZoneConfig(req, cb) {
        let resp = new ImportZoneConfigResponse();
        this.request("ImportZoneConfig", req, resp, cb);
    }

    /**
     * This API is used to query time series data of the L7 domain name business.
Note:
1. This API queries data with a delay of about 10 minutes. It is advisable to pull data from 10 minutes before the current time.
2. This interface returns post-protection traffic request data by default. Users can use `Filters.mitigatedByWebSecurity` to custom query defended data.
     * @param {DescribeTimingL7AnalysisDataRequest} req
     * @param {function(string, DescribeTimingL7AnalysisDataResponse):void} cb
     * @public
     */
    DescribeTimingL7AnalysisData(req, cb) {
        let resp = new DescribeTimingL7AnalysisDataResponse();
        this.request("DescribeTimingL7AnalysisData", req, resp, cb);
    }

    /**
     * This API is used to create a key for integrating with a multi-channel security acceleration gateway. Customers integrate with the multi-channel security acceleration gateway based on key signatures. Each site contains only one key, which can be used to integrate all gateways under the site. The key can be queried through the DescribeMultiPathGatewaySecretKey API.
     * @param {CreateMultiPathGatewaySecretKeyRequest} req
     * @param {function(string, CreateMultiPathGatewaySecretKeyResponse):void} cb
     * @public
     */
    CreateMultiPathGatewaySecretKey(req, cb) {
        let resp = new CreateMultiPathGatewaySecretKeyResponse();
        this.request("CreateMultiPathGatewaySecretKey", req, resp, cb);
    }

    /**
     * This API is used to modify a custom response page.
     * @param {ModifyCustomErrorPageRequest} req
     * @param {function(string, ModifyCustomErrorPageResponse):void} cb
     * @public
     */
    ModifyCustomErrorPage(req, cb) {
        let resp = new ModifyCustomErrorPageResponse();
        this.request("ModifyCustomErrorPage", req, resp, cb);
    }

    /**
     * This API is used to query the forwarding rule list under a Layer 4 proxy instance.
     * @param {DescribeL4ProxyRulesRequest} req
     * @param {function(string, DescribeL4ProxyRulesResponse):void} cb
     * @public
     */
    DescribeL4ProxyRules(req, cb) {
        let resp = new DescribeL4ProxyRulesResponse();
        this.request("DescribeL4ProxyRules", req, resp, cb);
    }

    /**
     * This API is used to query DDoS attack time-series data.
     * @param {DescribeDDoSAttackDataRequest} req
     * @param {function(string, DescribeDDoSAttackDataResponse):void} cb
     * @public
     */
    DescribeDDoSAttackData(req, cb) {
        let resp = new DescribeDDoSAttackDataResponse();
        this.request("DescribeDDoSAttackData", req, resp, cb);
    }

    /**
     * Used to delete a shared CNAME. This feature is in beta test.
     * @param {DeleteSharedCNAMERequest} req
     * @param {function(string, DeleteSharedCNAMEResponse):void} cb
     * @public
     */
    DeleteSharedCNAME(req, cb) {
        let resp = new DeleteSharedCNAMEResponse();
        this.request("DeleteSharedCNAME", req, resp, cb);
    }

    /**
     * Modify the binding relationship between edge functions and components. Four operation modes are supported: bind, bind-override, unbind, and rebind. Manage function component binding relationships by specifying the operation type and component list.
     * @param {ModifyFunctionComponentBindingsRequest} req
     * @param {function(string, ModifyFunctionComponentBindingsResponse):void} cb
     * @public
     */
    ModifyFunctionComponentBindings(req, cb) {
        let resp = new ModifyFunctionComponentBindingsResponse();
        this.request("ModifyFunctionComponentBindings", req, resp, cb);
    }

    /**
     * You can use this API to batch modify the status of DNS records and enable or disable records in batches.
     * @param {ModifyDnsRecordsStatusRequest} req
     * @param {function(string, ModifyDnsRecordsStatusResponse):void} cb
     * @public
     */
    ModifyDnsRecordsStatus(req, cb) {
        let resp = new ModifyDnsRecordsStatusResponse();
        this.request("ModifyDnsRecordsStatus", req, resp, cb);
    }

    /**
     * Delete an inference API Token. Once deleted, the Token expires immediately, and requests using it to access the inference service will not pass authentication.
     * @param {DeleteInferenceAPITokenRequest} req
     * @param {function(string, DeleteInferenceAPITokenResponse):void} cb
     * @public
     */
    DeleteInferenceAPIToken(req, cb) {
        let resp = new DeleteInferenceAPITokenResponse();
        this.request("DeleteInferenceAPIToken", req, resp, cb);
    }

    /**
     * Query the list of alias domain names.
This feature is only supported in the enterprise plan and is currently in beta test. To use it, please [contact us](https://www.tencentcloud.com/contact-us).
     * @param {DescribeAliasDomainsRequest} req
     * @param {function(string, DescribeAliasDomainsResponse):void} cb
     * @public
     */
    DescribeAliasDomains(req, cb) {
        let resp = new DescribeAliasDomainsResponse();
        this.request("DescribeAliasDomains", req, resp, cb);
    }

    /**
     * This API is used to query the component binding list of a specified edge function. It supports pagination and conditional filtering, and returns detailed information such as the bound component type, variable name, and configuration parameters. The currently supported binding component type is KV namespace (kv_namespace).
     * @param {DescribeFunctionComponentBindingsRequest} req
     * @param {function(string, DescribeFunctionComponentBindingsResponse):void} cb
     * @public
     */
    DescribeFunctionComponentBindings(req, cb) {
        let resp = new DescribeFunctionComponentBindingsResponse();
        this.request("DescribeFunctionComponentBindings", req, resp, cb);
    }

    /**
     * This API is used to query the instance list of a specified inference service. It is commonly used to view the deployed instances of an inference service and their running status.
     * @param {DescribeInferenceServiceInstancesRequest} req
     * @param {function(string, DescribeInferenceServiceInstancesResponse):void} cb
     * @public
     */
    DescribeInferenceServiceInstances(req, cb) {
        let resp = new DescribeInferenceServiceInstancesResponse();
        this.request("DescribeInferenceServiceInstances", req, resp, cb);
    }

    /**
     * This API is used to delete a specified edge function replica.
     * @param {DeleteFunctionReplicaRequest} req
     * @param {function(string, DeleteFunctionReplicaResponse):void} cb
     * @public
     */
    DeleteFunctionReplica(req, cb) {
        let resp = new DeleteFunctionReplicaResponse();
        this.request("DeleteFunctionReplica", req, resp, cb);
    }

    /**
     * This API is used to delete lines integrated with multi-channel security acceleration gateways. Only custom lines support deletion.
     * @param {DeleteMultiPathGatewayLineRequest} req
     * @param {function(string, DeleteMultiPathGatewayLineResponse):void} cb
     * @public
     */
    DeleteMultiPathGatewayLine(req, cb) {
        let resp = new DeleteMultiPathGatewayLineResponse();
        this.request("DeleteMultiPathGatewayLine", req, resp, cb);
    }

    /**
     * Query billing data via this API.
     * @param {DescribeBillingDataRequest} req
     * @param {function(string, DescribeBillingDataResponse):void} cb
     * @public
     */
    DescribeBillingData(req, cb) {
        let resp = new DescribeBillingDataResponse();
        this.request("DescribeBillingData", req, resp, cb);
    }

    /**
     * Delete a just in time transcoding template based on the unique template identifier under the site ID.
     * @param {DeleteJustInTimeTranscodeTemplatesRequest} req
     * @param {function(string, DeleteJustInTimeTranscodeTemplatesResponse):void} cb
     * @public
     */
    DeleteJustInTimeTranscodeTemplates(req, cb) {
        let resp = new DeleteJustInTimeTranscodeTemplatesResponse();
        this.request("DeleteJustInTimeTranscodeTemplates", req, resp, cb);
    }

    /**
     * This API is used to write key-value pair data to a specified namespace, with support for setting expiration time. If the key already exists, the original value is overwritten. If not, a new key-value pair is created.
     * @param {EdgeKVPutRequest} req
     * @param {function(string, EdgeKVPutResponse):void} cb
     * @public
     */
    EdgeKVPut(req, cb) {
        let resp = new EdgeKVPutResponse();
        this.request("EdgeKVPut", req, resp, cb);
    }

    /**
     * This API is used to query the logs of a specified deployment of an inference service, return log content and generation time, and support time range search, pagination, and sorting.
     * @param {DescribeInferenceServiceDeploymentLogsRequest} req
     * @param {function(string, DescribeInferenceServiceDeploymentLogsResponse):void} cb
     * @public
     */
    DescribeInferenceServiceDeploymentLogs(req, cb) {
        let resp = new DescribeInferenceServiceDeploymentLogsResponse();
        this.request("DescribeInferenceServiceDeploymentLogs", req, resp, cb);
    }

    /**
     * This API is used to query the time series data of edge function analysis. Note that the data queried by this API has a delay of about 10 minutes. It is recommended to pull data from at least 10 minutes before the current time.
     * @param {DescribeTimingFunctionAnalysisDataRequest} req
     * @param {function(string, DescribeTimingFunctionAnalysisDataResponse):void} cb
     * @public
     */
    DescribeTimingFunctionAnalysisData(req, cb) {
        let resp = new DescribeTimingFunctionAnalysisDataResponse();
        this.request("DescribeTimingFunctionAnalysisData", req, resp, cb);
    }

    /**
     * This API is used to define the structure of a complete site configuration for reference only. Note: This API does not return actual data.
     * @param {DummyParseZoneFullConfigRequest} req
     * @param {function(string, DummyParseZoneFullConfigResponse):void} cb
     * @public
     */
    DummyParseZoneFullConfig(req, cb) {
        let resp = new DummyParseZoneFullConfigResponse();
        this.request("DummyParseZoneFullConfig", req, resp, cb);
    }

    /**
     * This API is used to query the health status of origin server groups under a load balancing instance. The load balancer feature is in beta test. If you need to use it, [contact us](https://www.tencentcloud.com/contact-us).
     * @param {DescribeOriginGroupHealthStatusRequest} req
     * @param {function(string, DescribeOriginGroupHealthStatusResponse):void} cb
     * @public
     */
    DescribeOriginGroupHealthStatus(req, cb) {
        let resp = new DescribeOriginGroupHealthStatusResponse();
        this.request("DescribeOriginGroupHealthStatus", req, resp, cb);
    }


}
module.exports = TeoClient;
