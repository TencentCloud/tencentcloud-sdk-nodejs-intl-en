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
const FloatTimingDataItem = models.FloatTimingDataItem;
const DeleteJustInTimeTranscodeTemplatesRequest = models.DeleteJustInTimeTranscodeTemplatesRequest;
const MultiPathGatewayLine = models.MultiPathGatewayLine;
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
const DescribeInferenceServicesResponse = models.DescribeInferenceServicesResponse;
const ExceptUserRule = models.ExceptUserRule;
const SecEntry = models.SecEntry;
const ModifyCustomErrorPageResponse = models.ModifyCustomErrorPageResponse;
const ModifySecurityAPIServiceRequest = models.ModifySecurityAPIServiceRequest;
const CreateInferenceAPITokenResponse = models.CreateInferenceAPITokenResponse;
const InferenceServiceDeploymentLogInfo = models.InferenceServiceDeploymentLogInfo;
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
const ModifyPlanRequest = models.ModifyPlanRequest;
const DescribeOriginACLResponse = models.DescribeOriginACLResponse;
const SharedCNAMEInfo = models.SharedCNAMEInfo;
const DefaultDenySecurityActionParameters = models.DefaultDenySecurityActionParameters;
const DescribePrefetchTasksRequest = models.DescribePrefetchTasksRequest;
const ModifyL4ProxyRulesRequest = models.ModifyL4ProxyRulesRequest;
const DescribeRulesSettingRequest = models.DescribeRulesSettingRequest;
const EntityStatus = models.EntityStatus;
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
const OCSPStaplingParameters = models.OCSPStaplingParameters;
const CreateL4ProxyRulesRequest = models.CreateL4ProxyRulesRequest;
const DescribeDDoSAttackTopDataResponse = models.DescribeDDoSAttackTopDataResponse;
const SubRule = models.SubRule;
const ModifyPrefetchOriginLimitResponse = models.ModifyPrefetchOriginLimitResponse;
const DescribeCustomGroupRequest = models.DescribeCustomGroupRequest;
const LoadBalancer = models.LoadBalancer;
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
const DescribeSecurityIPGroupRequest = models.DescribeSecurityIPGroupRequest;
const ZoneConfig = models.ZoneConfig;
const DescribeTimingL7OriginPullDataRequest = models.DescribeTimingL7OriginPullDataRequest;
const CustomizedHeader = models.CustomizedHeader;
const ModifyDDoSProtectionResponse = models.ModifyDDoSProtectionResponse;
const DescribeFunctionsRequest = models.DescribeFunctionsRequest;
const ModifyDnsRecordsStatusRequest = models.ModifyDnsRecordsStatusRequest;
const ManagedRuleAutoUpdate = models.ManagedRuleAutoUpdate;
const CustomRule = models.CustomRule;
const BotExtendAction = models.BotExtendAction;
const CustomAction = models.CustomAction;
const CreatePurgeTaskResponse = models.CreatePurgeTaskResponse;
const DeleteApplicationProxyRuleResponse = models.DeleteApplicationProxyRuleResponse;
const DescribeTopFunctionAnalysisDataRequest = models.DescribeTopFunctionAnalysisDataRequest;
const URLPath = models.URLPath;
const DeleteAccelerationDomainsResponse = models.DeleteAccelerationDomainsResponse;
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
const DescribeConfigGroupVersionsResponse = models.DescribeConfigGroupVersionsResponse;
const FunctionEnvironmentVariable = models.FunctionEnvironmentVariable;
const DeleteRealtimeLogDeliveryTaskResponse = models.DeleteRealtimeLogDeliveryTaskResponse;
const RuleCondition = models.RuleCondition;
const DescribeOverviewL7DataResponse = models.DescribeOverviewL7DataResponse;
const DescribeSecurityPolicyRequest = models.DescribeSecurityPolicyRequest;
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
const ModifyCustomErrorPageRequest = models.ModifyCustomErrorPageRequest;
const ModifyFunctionRuleResponse = models.ModifyFunctionRuleResponse;
const ModifyFunctionReplicaResponse = models.ModifyFunctionReplicaResponse;
const DescribeL7AccRulesRequest = models.DescribeL7AccRulesRequest;
const L4ProxyRemoteAuth = models.L4ProxyRemoteAuth;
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
const DeleteEdgeKVNamespaceRequest = models.DeleteEdgeKVNamespaceRequest;
const DescribeL4ProxyRequest = models.DescribeL4ProxyRequest;
const DescribeIdentificationsRequest = models.DescribeIdentificationsRequest;
const ModifyHostsCertificateResponse = models.ModifyHostsCertificateResponse;
const DescribeSecurityAPIServiceResponse = models.DescribeSecurityAPIServiceResponse;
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
const DescribeWebSecurityTemplateRequest = models.DescribeWebSecurityTemplateRequest;
const ClientAttestationRule = models.ClientAttestationRule;
const CustomEndpoint = models.CustomEndpoint;
const AccountProtectionSettings = models.AccountProtectionSettings;
const ModifyOriginACLResponse = models.ModifyOriginACLResponse;
const VerifyOwnershipRequest = models.VerifyOwnershipRequest;
const InferenceContainerConfigForModify = models.InferenceContainerConfigForModify;
const ResponseSpeedLimitParameters = models.ResponseSpeedLimitParameters;
const ModifyMultiPathGatewayResponse = models.ModifyMultiPathGatewayResponse;
const BotManagement = models.BotManagement;
const DeleteL4ProxyRequest = models.DeleteL4ProxyRequest;
const DeleteApplicationProxyRequest = models.DeleteApplicationProxyRequest;
const AccelerateMainlandParameters = models.AccelerateMainlandParameters;
const ModifyZoneStatusRequest = models.ModifyZoneStatusRequest;
const UpstreamURLRewriteParameters = models.UpstreamURLRewriteParameters;
const FailReason = models.FailReason;
const DescribeL4ProxyResponse = models.DescribeL4ProxyResponse;
const ModifyHostsCertificateRequest = models.ModifyHostsCertificateRequest;
const ModifyCustomGroupResponse = models.ModifyCustomGroupResponse;
const ModifyOriginGroupResponse = models.ModifyOriginGroupResponse;
const DeleteAccelerationDomainsRequest = models.DeleteAccelerationDomainsRequest;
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
const DeleteSecurityJSInjectionRuleResponse = models.DeleteSecurityJSInjectionRuleResponse;
const ReturnCustomPageActionParameters = models.ReturnCustomPageActionParameters;
const DescribeSecurityIPGroupContentRequest = models.DescribeSecurityIPGroupContentRequest;
const BindZoneToPlanResponse = models.BindZoneToPlanResponse;
const DeleteWebSecurityTemplateRequest = models.DeleteWebSecurityTemplateRequest;
const DescribeL7AccSettingResponse = models.DescribeL7AccSettingResponse;
const UpstreamHTTP2Parameters = models.UpstreamHTTP2Parameters;
const ModifyAliasDomainRequest = models.ModifyAliasDomainRequest;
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
const ManagedRuleAction = models.ManagedRuleAction;
const ModifyL7AccRuleResponse = models.ModifyL7AccRuleResponse;
const CustomVariableOperationRuleAction = models.CustomVariableOperationRuleAction;
const FileAscriptionInfo = models.FileAscriptionInfo;
const CreateRealtimeLogDeliveryTaskResponse = models.CreateRealtimeLogDeliveryTaskResponse;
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
const DescribeTimingL7AnalysisDataRequest = models.DescribeTimingL7AnalysisDataRequest;
const NoCache = models.NoCache;
const ModifyFunctionRequest = models.ModifyFunctionRequest;
const ManagedRuleGroup = models.ManagedRuleGroup;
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
const DescribeDnsRecordsResponse = models.DescribeDnsRecordsResponse;
const CreateWebSecurityTemplateRequest = models.CreateWebSecurityTemplateRequest;
const CreateL4ProxyRequest = models.CreateL4ProxyRequest;
const InferenceEnvironmentVariable = models.InferenceEnvironmentVariable;
const CreatePlanResponse = models.CreatePlanResponse;
const DescribeApplicationProxiesRequest = models.DescribeApplicationProxiesRequest;
const DescribeContentQuotaRequest = models.DescribeContentQuotaRequest;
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
const JSInjectionRule = models.JSInjectionRule;
const UpstreamFollowRedirectParameters = models.UpstreamFollowRedirectParameters;
const DeleteSecurityAPIServiceRequest = models.DeleteSecurityAPIServiceRequest;
const ApplicationProxy = models.ApplicationProxy;
const ModifyApplicationProxyResponse = models.ModifyApplicationProxyResponse;
const ModifySecurityIPGroupResponse = models.ModifySecurityIPGroupResponse;
const SecurityType = models.SecurityType;
const ZoneSetting = models.ZoneSetting;
const ModifyL4ProxyRequest = models.ModifyL4ProxyRequest;
const DescribeSecurityJSInjectionRuleRequest = models.DescribeSecurityJSInjectionRuleRequest;
const DropPageConfig = models.DropPageConfig;
const DescribeSecurityIPGroupInfoRequest = models.DescribeSecurityIPGroupInfoRequest;
const ExceptUserRuleScope = models.ExceptUserRuleScope;
const CreateLogAnalysisDownloadTaskRequest = models.CreateLogAnalysisDownloadTaskRequest;
const PartialModule = models.PartialModule;
const DescribeZoneConfigImportResultRequest = models.DescribeZoneConfigImportResultRequest;
const ModifyApplicationProxyRuleStatusRequest = models.ModifyApplicationProxyRuleStatusRequest;
const AccelerateType = models.AccelerateType;
const DeliveryCondition = models.DeliveryCondition;
const InferenceAPIToken = models.InferenceAPIToken;
const ExceptionRule = models.ExceptionRule;
const FollowOrigin = models.FollowOrigin;
const EdgeKVDeleteRequest = models.EdgeKVDeleteRequest;
const DescribeMultiPathGatewayResponse = models.DescribeMultiPathGatewayResponse;
const IPRegionInfo = models.IPRegionInfo;
const CustomGroupReference = models.CustomGroupReference;
const DestroyPlanResponse = models.DestroyPlanResponse;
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
const DeleteFunctionRulesResponse = models.DeleteFunctionRulesResponse;
const DescribeTopL7AnalysisDataResponse = models.DescribeTopL7AnalysisDataResponse;
const ModifyContentIdentifierRequest = models.ModifyContentIdentifierRequest;
const DeleteMultiPathGatewayLineRequest = models.DeleteMultiPathGatewayLineRequest;
const Resource = models.Resource;
const DDoSProtection = models.DDoSProtection;
const ModifyResponseHeaderParameters = models.ModifyResponseHeaderParameters;
const DescribeOriginProtectionRequest = models.DescribeOriginProtectionRequest;
const DeleteContentIdentifierResponse = models.DeleteContentIdentifierResponse;
const DescribeHostsSettingRequest = models.DescribeHostsSettingRequest;
const DescribeDDoSAttackEventRequest = models.DescribeDDoSAttackEventRequest;
const OriginGroup = models.OriginGroup;
const ModifySecurityIPGroupRequest = models.ModifySecurityIPGroupRequest;
const DescribeFunctionReplicasRequest = models.DescribeFunctionReplicasRequest;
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
const DeleteSecurityJSInjectionRuleRequest = models.DeleteSecurityJSInjectionRuleRequest;
const BotConfig = models.BotConfig;
const DescribeTopFunctionAnalysisDataResponse = models.DescribeTopFunctionAnalysisDataResponse;
const NSDetail = models.NSDetail;
const EnableOriginACLRequest = models.EnableOriginACLRequest;
const CreateEdgeKVNamespaceResponse = models.CreateEdgeKVNamespaceResponse;
const ModifyZoneResponse = models.ModifyZoneResponse;
const DeleteMultiPathGatewayLineResponse = models.DeleteMultiPathGatewayLineResponse;
const ClientFiltering = models.ClientFiltering;
const DescribePrefetchOriginLimitRequest = models.DescribePrefetchOriginLimitRequest;
const DescribeTopL7CacheDataRequest = models.DescribeTopL7CacheDataRequest;
const InferenceScheduledScalingEffectiveRange = models.InferenceScheduledScalingEffectiveRange;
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
const DDosProtectionConfig = models.DDosProtectionConfig;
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
const ModifyZoneRequest = models.ModifyZoneRequest;
const ModifyL7AccSettingRequest = models.ModifyL7AccSettingRequest;
const ModifyFunctionRulePriorityResponse = models.ModifyFunctionRulePriorityResponse;
const CreateCustomizeErrorPageRequest = models.CreateCustomizeErrorPageRequest;
const InferenceScheduledScalingPolicy = models.InferenceScheduledScalingPolicy;
const DescribeRealtimeLogDeliveryTasksResponse = models.DescribeRealtimeLogDeliveryTasksResponse;
const ModifyApplicationProxyStatusResponse = models.ModifyApplicationProxyStatusResponse;
const DescribeInferenceHardwareSpecificationsRequest = models.DescribeInferenceHardwareSpecificationsRequest;
const DescribeMultiPathGatewayLineResponse = models.DescribeMultiPathGatewayLineResponse;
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
const ChallengeActionParameters = models.ChallengeActionParameters;
const SecurityPolicyTemplateInfo = models.SecurityPolicyTemplateInfo;
const StandardDebug = models.StandardDebug;
const RateLimitTemplateDetail = models.RateLimitTemplateDetail;
const AuthenticationParameters = models.AuthenticationParameters;
const BindSecurityTemplateToEntityRequest = models.BindSecurityTemplateToEntityRequest;
const RuleEngineSubRule = models.RuleEngineSubRule;
const IntelligenceRuleItem = models.IntelligenceRuleItem;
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
     * To stop billing for your EdgeOne plan, you can use this interface to terminate the billing plan.
> Terminating a billing plan requires the following conditions:
    1. The plan has expired (except for the Enterprise Edition Plan);
    2. All sites under the plan have been either shut down or deleted.

> The site status can be queried through the [Query Site List](https://www.tencentcloud.com/zh/document/product/1145/50481) interface.
A site can be deactivated by switching the site to a closed status through the [Switch Site Status](https://intl.cloud.tencent.com/document/product/1552/80707?from_cn_redirect=1) interface.
A site can be deleted by using the [Delete Site](https://intl.cloud.tencent.com/document/product/1552/80717?from_cn_redirect=1) interface.
     * @param {DestroyPlanRequest} req
     * @param {function(string, DestroyPlanResponse):void} cb
     * @public
     */
    DestroyPlan(req, cb) {
        let resp = new DestroyPlanResponse();
        this.request("DestroyPlan", req, resp, cb);
    }

    /**
     * After creating a site and the site is accessed in NS mode, you can create DNS records through this API.
     * @param {CreateDnsRecordRequest} req
     * @param {function(string, CreateDnsRecordResponse):void} cb
     * @public
     */
    CreateDnsRecord(req, cb) {
        let resp = new CreateDnsRecordResponse();
        this.request("CreateDnsRecord", req, resp, cb);
    }

    /**
     * This API is used to export site configuration based on desired configuration items. The exported configuration is used for import via the site configuration import API.
     * @param {ExportZoneConfigRequest} req
     * @param {function(string, ExportZoneConfigResponse):void} cb
     * @public
     */
    ExportZoneConfig(req, cb) {
        let resp = new ExportZoneConfigResponse();
        this.request("ExportZoneConfig", req, resp, cb);
    }

    /**
     * Batch query content identifiers, which can be filtered by ID, description, status, or Tag. Deleted content identifiers queried by status are retained for only three months. This feature is only open to the allowlist.
     * @param {DescribeContentIdentifiersRequest} req
     * @param {function(string, DescribeContentIdentifiersResponse):void} cb
     * @public
     */
    DescribeContentIdentifiers(req, cb) {
        let resp = new DescribeContentIdentifiersResponse();
        this.request("DescribeContentIdentifiers", req, resp, cb);
    }

    /**
     * This API is used to delete an edge function. Once deleted, the function cannot be recovered, and associated trigger rules are also deleted.
     * @param {DeleteFunctionRequest} req
     * @param {function(string, DeleteFunctionResponse):void} cb
     * @public
     */
    DeleteFunction(req, cb) {
        let resp = new DeleteFunctionResponse();
        this.request("DeleteFunction", req, resp, cb);
    }

    /**
     * When there are resources updated on the origin with the TTL remaining valid, users cannot access the latest resources. In this case, you can purge the cache using this API. There are two methods: <li>Delete: This method deletes the node cache without verification and retrieves the latest resources from the origin when receiving a request.</li><li>Invalidate: This method marks the node cache as invalid and sends a request with the If-None-Match and If-Modified-Since headers to the origin. If the origin responses with 200, the latest resources are retrieved to be cached on the node. If a 304 response is returned, the latest resources are not cached on the node.

</li>For more details, see [Cache Purge](https://intl.cloud.tencent.com/document/product/1552/70759?from_cn_redirect=1). </li>
     * @param {CreatePurgeTaskRequest} req
     * @param {function(string, CreatePurgeTaskResponse):void} cb
     * @public
     */
    CreatePurgeTask(req, cb) {
        let resp = new CreatePurgeTaskResponse();
        this.request("CreatePurgeTask", req, resp, cb);
    }

    /**
     * This API is used to search for site exclusive Anti-DDoS information.
     * @param {DescribeDDoSProtectionRequest} req
     * @param {function(string, DescribeDDoSProtectionResponse):void} cb
     * @public
     */
    DescribeDDoSProtection(req, cb) {
        let resp = new DescribeDDoSProtectionResponse();
        this.request("DescribeDDoSProtection", req, resp, cb);
    }

    /**
     * This API is used to query the list of available regions for user-created multi-channel security acceleration gateways (Cloud Gateway).
     * @param {DescribeMultiPathGatewayRegionsRequest} req
     * @param {function(string, DescribeMultiPathGatewayRegionsResponse):void} cb
     * @public
     */
    DescribeMultiPathGatewayRegions(req, cb) {
        let resp = new DescribeMultiPathGatewayRegionsResponse();
        this.request("DescribeMultiPathGatewayRegions", req, resp, cb);
    }

    /**
     * This API is used to download L4 logs.
     * @param {DownloadL4LogsRequest} req
     * @param {function(string, DownloadL4LogsResponse):void} cb
     * @public
     */
    DownloadL4Logs(req, cb) {
        let resp = new DownloadL4LogsResponse();
        this.request("DownloadL4Logs", req, resp, cb);
    }

    /**
     * This API is used to purchase a plan for a new site.
     * @param {CreatePlanForZoneRequest} req
     * @param {function(string, CreatePlanForZoneResponse):void} cb
     * @public
     */
    CreatePlanForZone(req, cb) {
        let resp = new CreatePlanForZoneResponse();
        this.request("CreatePlanForZone", req, resp, cb);
    }

    /**
     * This API is used to query content management quotas.
     * @param {DescribeContentQuotaRequest} req
     * @param {function(string, DescribeContentQuotaResponse):void} cb
     * @public
     */
    DescribeContentQuota(req, cb) {
        let resp = new DescribeContentQuotaResponse();
        this.request("DescribeContentQuota", req, resp, cb);
    }

    /**
     * This API is used to create a security policy configuration template.
     * @param {CreateWebSecurityTemplateRequest} req
     * @param {function(string, CreateWebSecurityTemplateResponse):void} cb
     * @public
     */
    CreateWebSecurityTemplate(req, cb) {
        let resp = new CreateWebSecurityTemplateResponse();
        this.request("CreateWebSecurityTemplate", req, resp, cb);
    }

    /**
     * This API is used to query the real-time log delivery task list.
     * @param {DescribeRealtimeLogDeliveryTasksRequest} req
     * @param {function(string, DescribeRealtimeLogDeliveryTasksResponse):void} cb
     * @public
     */
    DescribeRealtimeLogDeliveryTasks(req, cb) {
        let resp = new DescribeRealtimeLogDeliveryTasksResponse();
        this.request("DescribeRealtimeLogDeliveryTasks", req, resp, cb);
    }

    /**
     * This API is used to modify a site.
     * @param {ModifyZoneRequest} req
     * @param {function(string, ModifyZoneResponse):void} cb
     * @public
     */
    ModifyZone(req, cb) {
        let resp = new ModifyZoneResponse();
        this.request("ModifyZone", req, resp, cb);
    }

    /**
     * This API is used to query security policy configuration template details.
     * @param {DescribeWebSecurityTemplateRequest} req
     * @param {function(string, DescribeWebSecurityTemplateResponse):void} cb
     * @public
     */
    DescribeWebSecurityTemplate(req, cb) {
        let resp = new DescribeWebSecurityTemplateResponse();
        this.request("DescribeWebSecurityTemplate", req, resp, cb);
    }

    /**
     * This API is used to query the deployment history list of inference services, returning the operation type, status, duration, configuration snapshot, and whether it is the currently effective configuration for each deployment, with support for pagination and sorting.
     * @param {DescribeInferenceServiceDeploymentRecordsRequest} req
     * @param {function(string, DescribeInferenceServiceDeploymentRecordsResponse):void} cb
     * @public
     */
    DescribeInferenceServiceDeploymentRecords(req, cb) {
        let resp = new DescribeInferenceServiceDeploymentRecordsResponse();
        this.request("DescribeInferenceServiceDeploymentRecords", req, resp, cb);
    }

    /**
     * This API is used to create trigger rules for edge functions. It supports determining whether to execute the function via customized filter conditions. When execution is required, it provides multiple ways to select the target function, including directly specifying, selecting based on client region, and selecting based on weight.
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
     * This API is used to update the status of a multi-channel security gateway.
     * @param {ModifyMultiPathGatewayStatusRequest} req
     * @param {function(string, ModifyMultiPathGatewayStatusResponse):void} cb
     * @public
     */
    ModifyMultiPathGatewayStatus(req, cb) {
        let resp = new ModifyMultiPathGatewayStatusResponse();
        this.request("ModifyMultiPathGatewayStatus", req, resp, cb);
    }

    /**
     * This API is used to verify ownership of the site.
     * @param {IdentifyZoneRequest} req
     * @param {function(string, IdentifyZoneResponse):void} cb
     * @public
     */
    IdentifyZone(req, cb) {
        let resp = new IdentifyZoneResponse();
        this.request("IdentifyZone", req, resp, cb);
    }

    /**
     * This API is used to query a list of default certificates.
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
     * This API is used to modify rules in the [rule engine](https://intl.cloud.tencent.com/document/product/1552/70901?from_cn_redirect=1), supporting only one rule modification per request.
     * @param {ModifyL7AccRuleRequest} req
     * @param {function(string, ModifyL7AccRuleResponse):void} cb
     * @public
     */
    ModifyL7AccRule(req, cb) {
        let resp = new ModifyL7AccRuleResponse();
        this.request("ModifyL7AccRule", req, resp, cb);
    }

    /**
     * This API is used to query domain name information of a site, including the acceleration domain name, origin, and domain name status. You can query the information of all domain names, or specific domain names by specifying filters information.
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
     * This API is used to query client authentication option configuration.
     * @param {DescribeSecurityClientAttesterRequest} req
     * @param {function(string, DescribeSecurityClientAttesterResponse):void} cb
     * @public
     */
    DescribeSecurityClientAttester(req, cb) {
        let resp = new DescribeSecurityClientAttesterResponse();
        this.request("DescribeSecurityClientAttester", req, resp, cb);
    }

    /**
     * This API is used to modify the configuration of an origin group. The original configuration will be overwritten. 
     * @param {ModifyOriginGroupRequest} req
     * @param {function(string, ModifyOriginGroupResponse):void} cb
     * @public
     */
    ModifyOriginGroup(req, cb) {
        let resp = new ModifyOriginGroupResponse();
        this.request("ModifyOriginGroup", req, resp, cb);
    }

    /**
     * This API is used to delete API resources.
     * @param {DeleteSecurityAPIResourceRequest} req
     * @param {function(string, DeleteSecurityAPIResourceResponse):void} cb
     * @public
     */
    DeleteSecurityAPIResource(req, cb) {
        let resp = new DeleteSecurityAPIResourceResponse();
        this.request("DeleteSecurityAPIResource", req, resp, cb);
    }

    /**
     * This API is on an earlier version. If you want to call it, please switch to the latest version. For details, see [DeleteL4Proxy] (https://intl.cloud.tencent.com/document/product/1552/103415?from_cn_redirect=1).
     * @param {DeleteApplicationProxyRequest} req
     * @param {function(string, DeleteApplicationProxyResponse):void} cb
     * @public
     */
    DeleteApplicationProxy(req, cb) {
        let resp = new DeleteApplicationProxyResponse();
        this.request("DeleteApplicationProxy", req, resp, cb);
    }

    /**
     * This API is used to modify the global configuration of [Site Acceleration](https://intl.cloud.tencent.com/document/product/1552/96193?from_cn_redirect=1).
     * @param {ModifyL7AccSettingRequest} req
     * @param {function(string, ModifyL7AccSettingResponse):void} cb
     * @public
     */
    ModifyL7AccSetting(req, cb) {
        let resp = new ModifyL7AccSettingResponse();
        this.request("ModifyL7AccSetting", req, resp, cb);
    }

    /**
     * This API is used to create an API resource.
     * @param {CreateSecurityAPIResourceRequest} req
     * @param {function(string, CreateSecurityAPIResourceResponse):void} cb
     * @public
     */
    CreateSecurityAPIResource(req, cb) {
        let resp = new CreateSecurityAPIResourceResponse();
        this.request("CreateSecurityAPIResource", req, resp, cb);
    }

    /**
     * This API is used to modify the access lines of the multi-channel security acceleration gateway, including EdgeOne Layer-4 proxy lines and custom lines.
     * @param {ModifyMultiPathGatewayLineRequest} req
     * @param {function(string, ModifyMultiPathGatewayLineResponse):void} cb
     * @public
     */
    ModifyMultiPathGatewayLine(req, cb) {
        let resp = new ModifyMultiPathGatewayLineResponse();
        this.request("ModifyMultiPathGatewayLine", req, resp, cb);
    }

    /**
     * This API is used to enable or disable a Layer 4 proxy instance.
     * @param {ModifyL4ProxyStatusRequest} req
     * @param {function(string, ModifyL4ProxyStatusResponse):void} cb
     * @public
     */
    ModifyL4ProxyStatus(req, cb) {
        let resp = new ModifyL4ProxyStatusResponse();
        this.request("ModifyL4ProxyStatus", req, resp, cb);
    }

    /**
     * This API is used to download L7 logs.
     * @param {DownloadL7LogsRequest} req
     * @param {function(string, DownloadL7LogsResponse):void} cb
     * @public
     */
    DownloadL7Logs(req, cb) {
        let resp = new DownloadL7LogsResponse();
        this.request("DownloadL7Logs", req, resp, cb);
    }

    /**
     * This API is used to create content identifiers, where you can set descriptions, tags, and other information. It is also necessary to bind an enterprise edition package for billing data statistics. A content identifier can only bind one billing package, while a billing package can bind multiple content identifiers. This feature is only available to the allowlist.
     * @param {CreateContentIdentifierRequest} req
     * @param {function(string, CreateContentIdentifierResponse):void} cb
     * @public
     */
    CreateContentIdentifier(req, cb) {
        let resp = new CreateContentIdentifierResponse();
        this.request("CreateContentIdentifier", req, resp, cb);
    }

    /**
     * This API is used to query the binding relationship between L7 acceleration domains/L4 proxy instances and origin ACLs under a site, as well as IP range details. If you want to periodically obtain the latest version of origin IP ranges through an automation script, you can poll this API at a low-frequency (recommended every three days). If the NextOriginACL field has a return value, synchronize the latest origin IP ranges to the origin server firewall configuration.
     * @param {DescribeOriginACLRequest} req
     * @param {function(string, DescribeOriginACLResponse):void} cb
     * @public
     */
    DescribeOriginACL(req, cb) {
        let resp = new DescribeOriginACLResponse();
        this.request("DescribeOriginACL", req, resp, cb);
    }

    /**
     * This API is on an earlier version. If you want to call it, please switch to the latest version. For details, see [DeleteL4ProxyRules] (https://intl.cloud.tencent.com/document/product/1552/103414?from_cn_redirect=1).
     * @param {DeleteApplicationProxyRuleRequest} req
     * @param {function(string, DeleteApplicationProxyRuleResponse):void} cb
     * @public
     */
    DeleteApplicationProxyRule(req, cb) {
        let resp = new DeleteApplicationProxyRuleResponse();
        this.request("DeleteApplicationProxyRule", req, resp, cb);
    }

    /**
     * When the site access type is CNAME, all domain names under the site must configure CNAME records as specified by the CNAME domain assigned by EdgeOne.
You can obtain the designated CNAME domain name assigned by EdgeOne for the integration domain through this API, and validate the configuration status of the CNAME for the integration domain through this API.
     * @param {CheckCnameStatusRequest} req
     * @param {function(string, CheckCnameStatusResponse):void} cb
     * @public
     */
    CheckCnameStatus(req, cb) {
        let resp = new CheckCnameStatusResponse();
        this.request("CheckCnameStatus", req, resp, cb);
    }

    /**
     * This API is used to query the log analysis details. The data comes from the log data of the real-time log push task with the destination "log_analysis" under the site.
     * @param {DescribeLogAnalysisDetailRequest} req
     * @param {function(string, DescribeLogAnalysisDetailResponse):void} cb
     * @public
     */
    DescribeLogAnalysisDetail(req, cb) {
        let resp = new DescribeLogAnalysisDetailResponse();
        this.request("DescribeLogAnalysisDetail", req, resp, cb);
    }

    /**
     * This API is used to delete a specified security IP group. Note that the security IP group cannot be deleted if it is referenced in a rule.
     * @param {DeleteSecurityIPGroupRequest} req
     * @param {function(string, DeleteSecurityIPGroupResponse):void} cb
     * @public
     */
    DeleteSecurityIPGroup(req, cb) {
        let resp = new DeleteSecurityIPGroupResponse();
        this.request("DeleteSecurityIPGroup", req, resp, cb);
    }

    /**
     * This API is used to query policy configurations that reference a specified IP group.
     * @param {DescribeIPGroupReferencesRequest} req
     * @param {function(string, DescribeIPGroupReferencesResponse):void} cb
     * @public
     */
    DescribeIPGroupReferences(req, cb) {
        let resp = new DescribeIPGroupReferencesResponse();
        this.request("DescribeIPGroupReferences", req, resp, cb);
    }

    /**
     * This API is used to modify client authentication options.
     * @param {ModifySecurityClientAttesterRequest} req
     * @param {function(string, ModifySecurityClientAttesterResponse):void} cb
     * @public
     */
    ModifySecurityClientAttester(req, cb) {
        let resp = new ModifySecurityClientAttesterResponse();
        this.request("ModifySecurityClientAttester", req, resp, cb);
    }

    /**
     * This API is an older version. EdgeOne has fully upgraded the APIs related to the rule engine. For details, please refer to [ModifyL7AccSetting](https://intl.cloud.tencent.com/document/product/1552/115817?from_cn_redirect=1).
     * @param {ModifyZoneSettingRequest} req
     * @param {function(string, ModifyZoneSettingResponse):void} cb
     * @public
     */
    ModifyZoneSetting(req, cb) {
        let resp = new ModifyZoneSettingResponse();
        this.request("ModifyZoneSetting", req, resp, cb);
    }

    /**
     * Create a multi-channel security acceleration gateway via this API, including Cloud Gateway (gateway created and managed by Tencent Cloud) and private gateway (gateway deployed by users). Query the status using DescribeMultiPathGateway, and creation is successful if the status is online.
     * @param {CreateMultiPathGatewayRequest} req
     * @param {function(string, CreateMultiPathGatewayResponse):void} cb
     * @public
     */
    CreateMultiPathGateway(req, cb) {
        let resp = new CreateMultiPathGatewayResponse();
        this.request("CreateMultiPathGateway", req, resp, cb);
    }

    /**
     * This API is used to create a pre-warming task.
     * @param {CreatePrefetchTaskRequest} req
     * @param {function(string, CreatePrefetchTaskResponse):void} cb
     * @public
     */
    CreatePrefetchTask(req, cb) {
        let resp = new CreatePrefetchTaskResponse();
        this.request("CreatePrefetchTask", req, resp, cb);
    }

    /**
     * This API is used to delete an alias domain name.
The feature is only supported by the enterprise plan and is currently in closed beta testing. If you need to use it, [Contact Us](https://www.tencentcloud.com/contact-us).
     * @param {DeleteAliasDomainRequest} req
     * @param {function(string, DeleteAliasDomainResponse):void} cb
     * @public
     */
    DeleteAliasDomain(req, cb) {
        let resp = new DeleteAliasDomainResponse();
        this.request("DeleteAliasDomain", req, resp, cb);
    }

    /**
     * This API is used to query the time sequence traffic data of the monitoring category in L7. This API is to be discarded. Please use the API <a href="https://intl.cloud.tencent.com/document/product/1552/80648?from_cn_redirect=1">DescribeTimingL7AnalysisData</a>.
     * @param {DescribeOverviewL7DataRequest} req
     * @param {function(string, DescribeOverviewL7DataResponse):void} cb
     * @public
     */
    DescribeOverviewL7Data(req, cb) {
        let resp = new DescribeOverviewL7DataResponse();
        this.request("DescribeOverviewL7Data", req, resp, cb);
    }

    /**
     * This API is used to modify a shared CNAME. Currently only support modifying the description of a shared CNAME and setting the associated IP SSL domain name of a shared CNAME with IP SSL type. The shared CNAME itself cannot be modified after creation. This feature is in beta test.
     * @param {ModifySharedCNAMERequest} req
     * @param {function(string, ModifySharedCNAMEResponse):void} cb
     * @public
     */
    ModifySharedCNAME(req, cb) {
        let resp = new ModifySharedCNAMEResponse();
        this.request("ModifySharedCNAME", req, resp, cb);
    }

    /**
     * This API is used to create an acceleration domain name. 

For sites connected via the CNAME, if you have not verified the ownership of the domain name, the ownership verification information of the domain name is returned. To verify your ownership of the domain name, see [Ownership Verification](https://intl.cloud.tencent.com/document/product/1552/70789?from_cn_redirect=1).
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
     * This API is used to create lines integrated with the multi-channel security acceleration gateway, including EdgeOne Layer-4 proxy and custom lines.
     * @param {CreateMultiPathGatewayLineRequest} req
     * @param {function(string, CreateMultiPathGatewayLineResponse):void} cb
     * @public
     */
    CreateMultiPathGatewayLine(req, cb) {
        let resp = new CreateMultiPathGatewayLineResponse();
        this.request("CreateMultiPathGatewayLine", req, resp, cb);
    }

    /**
     * This API is used to delete one or more key-value pair data in the specified namespace, with batch deletion supported. Data cannot be recovered after deletion.
     * @param {EdgeKVDeleteRequest} req
     * @param {function(string, EdgeKVDeleteResponse):void} cb
     * @public
     */
    EdgeKVDelete(req, cb) {
        let resp = new EdgeKVDeleteResponse();
        this.request("EdgeKVDelete", req, resp, cb);
    }

    /**
     * This API is used to modify an alias domain name.
The feature is only supported in the enterprise plan and is currently in closed beta testing. If you need to use it, [contact us](https://www.tencentcloud.com/contact-us).
     * @param {ModifyAliasDomainRequest} req
     * @param {function(string, ModifyAliasDomainResponse):void} cb
     * @public
     */
    ModifyAliasDomain(req, cb) {
        let resp = new ModifyAliasDomainResponse();
        this.request("ModifyAliasDomain", req, resp, cb);
    }

    /**
     * This API is used to query the information of sites that you have access to. You can filter sites based on different query criteria.
     * @param {DescribeZonesRequest} req
     * @param {function(string, DescribeZonesResponse):void} cb
     * @public
     */
    DescribeZones(req, cb) {
        let resp = new DescribeZonesResponse();
        this.request("DescribeZones", req, resp, cb);
    }

    /**
     * This API is used to create a KV namespace in the specified site.
     * @param {CreateEdgeKVNamespaceRequest} req
     * @param {function(string, CreateEdgeKVNamespaceResponse):void} cb
     * @public
     */
    CreateEdgeKVNamespace(req, cb) {
        let resp = new CreateEdgeKVNamespaceResponse();
        this.request("CreateEdgeKVNamespace", req, resp, cb);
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
     * Create an inference API Token for authenticating access to the inference service. The Token content is returned only once when creating. Each site can create up to 100 tokens.
     * @param {CreateInferenceAPITokenRequest} req
     * @param {function(string, CreateInferenceAPITokenResponse):void} cb
     * @public
     */
    CreateInferenceAPIToken(req, cb) {
        let resp = new CreateInferenceAPITokenResponse();
        this.request("CreateInferenceAPIToken", req, resp, cb);
    }

    /**
     * This API is used to query the rule list of the rule engine (https://intl.cloud.tencent.com/document/product/1552/70901?from_cn_redirect=1).
     * @param {DescribeL7AccRulesRequest} req
     * @param {function(string, DescribeL7AccRulesResponse):void} cb
     * @public
     */
    DescribeL7AccRules(req, cb) {
        let resp = new DescribeL7AccRulesResponse();
        this.request("DescribeL7AccRules", req, resp, cb);
    }

    /**
     * This API is used to bind/unbind a domain name to/from a specific policy template.
     * @param {BindSecurityTemplateToEntityRequest} req
     * @param {function(string, BindSecurityTemplateToEntityResponse):void} cb
     * @public
     */
    BindSecurityTemplateToEntity(req, cb) {
        let resp = new BindSecurityTemplateToEntityResponse();
        this.request("BindSecurityTemplateToEntity", req, resp, cb);
    }

    /**
     * This API is used to enable or disable specific origin IP ranges for L7 acceleration domains or L4 proxy instances. The maximum quantity for single submission is 200 L7 acceleration domains or 100 L4 proxy instances, with mixed submissions supported up to a total of 200 instances. If changes are needed for submissions exceeding 200 instances, please submit in batches via this interface. Meanwhile, allowlisted customers can switch to other available origin protection IP range versions such as the simplified edition, which can reduce origin IP ranges.
     * @param {ModifyOriginACLRequest} req
     * @param {function(string, ModifyOriginACLResponse):void} cb
     * @public
     */
    ModifyOriginACL(req, cb) {
        let resp = new ModifyOriginACLResponse();
        this.request("ModifyOriginACL", req, resp, cb);
    }

    /**
     * This API is on an earlier version. If you want to call it, please switch to the latest version. For details, see [ModifyL4ProxyRulesStatus
] (https://intl.cloud.tencent.com/document/product/1552/103409?from_cn_redirect=1).
     * @param {ModifyApplicationProxyRuleStatusRequest} req
     * @param {function(string, ModifyApplicationProxyRuleStatusResponse):void} cb
     * @public
     */
    ModifyApplicationProxyRuleStatus(req, cb) {
        let resp = new ModifyApplicationProxyRuleStatusResponse();
        this.request("ModifyApplicationProxyRuleStatus", req, resp, cb);
    }

    /**
     * DescribePrefetchTasks is used to query the submission history and execution progress of preheating tasks. This interface can be used to query the tasks submitted by the CreatePrefetchTasks interface.
     * @param {DescribePrefetchTasksRequest} req
     * @param {function(string, DescribePrefetchTasksResponse):void} cb
     * @public
     */
    DescribePrefetchTasks(req, cb) {
        let resp = new DescribePrefetchTasksResponse();
        this.request("DescribePrefetchTasks", req, resp, cb);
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
     * This API is used to delete an origin group. Note that an origin group can not be deleted if it is referenced by services (e.g. L4 Proxy, domain name service, load balancing, rule engines). 
     * @param {DeleteOriginGroupRequest} req
     * @param {function(string, DeleteOriginGroupResponse):void} cb
     * @public
     */
    DeleteOriginGroup(req, cb) {
        let resp = new DeleteOriginGroupResponse();
        this.request("DeleteOriginGroup", req, resp, cb);
    }

    /**
     * This API is used to query the LoadBalancer list. The load balancing feature is in beta test. If you need to use it, [contact us](https://www.tencentcloud.com/contact-us).
     * @param {DescribeLoadBalancerListRequest} req
     * @param {function(string, DescribeLoadBalancerListResponse):void} cb
     * @public
     */
    DescribeLoadBalancerList(req, cb) {
        let resp = new DescribeLoadBalancerListResponse();
        this.request("DescribeLoadBalancerList", req, resp, cb);
    }

    /**
     * This API is used to create a security IP group.
     * @param {CreateSecurityIPGroupRequest} req
     * @param {function(string, CreateSecurityIPGroupResponse):void} cb
     * @public
     */
    CreateSecurityIPGroup(req, cb) {
        let resp = new CreateSecurityIPGroupResponse();
        this.request("CreateSecurityIPGroup", req, resp, cb);
    }

    /**
     * This API is used to check if the IP is an EdgeOne IP.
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
> For differences between EdgeOne billing plans, refer to [Comparison of EdgeOne Plans](https://intl.cloud.tencent.com/document/product/1552/94165?from_cn_redirect=1).
For EdgeOne plan upgrade rules and pricing details, refer to [EdgeOne Plan Upgrade Guide](https://intl.cloud.tencent.com/document/product/1552/95291?from_cn_redirect=1).
If your plan needs to upgrade to the Enterprise Edition, [Contact Us](https://www.tencentcloud.com/contact-us).
     * @param {UpgradePlanRequest} req
     * @param {function(string, UpgradePlanResponse):void} cb
     * @public
     */
    UpgradePlan(req, cb) {
        let resp = new UpgradePlanResponse();
        this.request("UpgradePlan", req, resp, cb);
    }

    /**
     * This API is used to batch remove accelerated domain names.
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
     * This API is used to refresh keys for multi-channel security acceleration gateways. Customers access multi-channel security acceleration gateways based on integration key signatures. Each site has only one access key, which applies to all gateways under that site. After refreshing the key, the original key becomes invalid.
     * @param {RefreshMultiPathGatewaySecretKeyRequest} req
     * @param {function(string, RefreshMultiPathGatewaySecretKeyResponse):void} cb
     * @public
     */
    RefreshMultiPathGatewaySecretKey(req, cb) {
        let resp = new RefreshMultiPathGatewaySecretKeyResponse();
        this.request("RefreshMultiPathGatewaySecretKey", req, resp, cb);
    }

    /**
     * This API is used to create a real-time log delivery task.

**Restrictions**

An entity (a Layer 7 domain name, a Layer 4 proxy instance, or an Edge Function instance) under the same combination of `LogType` and `Area` can only have one task created for each `TaskType`. The mutual exclusion rules for different `LogType` values are as follows:

| LogType | Conflicting TaskType |
|---|---|
| Layer 4 proxy logs, Edge Function execution logs | Choose one of `custom_endpoint`, `s3`, and `aws_s3` |

When `TaskType` is `log_analysis`:

<ul>
<li>Only `LogType` = `l7-access-logs` or `web-attack` is supported.</li>
<li>Under the same combination of `ZoneId` and `Area`, only one task can be created for each `LogType`.</li>
</ul>

**Recommendation**: Before creating a task, call the [DescribeRealtimeLogDeliveryTasks](https://www.tencentcloud.com/document/product/1145/59503) API to query existing tasks and avoid duplicate additions.
     * @param {CreateRealtimeLogDeliveryTaskRequest} req
     * @param {function(string, CreateRealtimeLogDeliveryTaskResponse):void} cb
     * @public
     */
    CreateRealtimeLogDeliveryTask(req, cb) {
        let resp = new CreateRealtimeLogDeliveryTaskResponse();
        this.request("CreateRealtimeLogDeliveryTask", req, resp, cb);
    }

    /**
     * This API is used to modify the configuration of a Layer 4 proxy instance.
     * @param {ModifyL4ProxyRequest} req
     * @param {function(string, ModifyL4ProxyResponse):void} cb
     * @public
     */
    ModifyL4Proxy(req, cb) {
        let resp = new ModifyL4ProxyResponse();
        this.request("ModifyL4Proxy", req, resp, cb);
    }

    /**
     * This API is used to verify a free certificate and obtain the application result. If verified, you can query the free certificate information for the corresponding domain name application through this API. If failed to apply, this API will return the corresponding verification failure message.
This API is used to check the free certificate application result after triggering the [ApplyFreeCertificate](https://www.tencentcloud.com/document/product/1552/124807?from_cn_redirect=1) . Once the application is successful, you need to configure through the [ModifyHostsCertificate](https://www.tencentcloud.com/document/product/1552/80764?from_cn_redirect=1) to deploy the free certificate to the acceleration domain.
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
     * This interface is used to modify the priority of the rule list in the [Rule Engine](https://intl.cloud.tencent.com/document/product/1552/70901?from_cn_redirect=1). This interface requires the complete rule ID list under the site ID to be passed in. The rule ID list can be obtained through the [Query Seven-Layer Acceleration Rules](https://intl.cloud.tencent.com/document/product/1552/115820?from_cn_redirect=1) interface. The final priority order will be adjusted to the order of the rule ID list, and will be executed from front to back.
     * @param {ModifyL7AccRulePriorityRequest} req
     * @param {function(string, ModifyL7AccRulePriorityResponse):void} cb
     * @public
     */
    ModifyL7AccRulePriority(req, cb) {
        let resp = new ModifyL7AccRulePriorityResponse();
        this.request("ModifyL7AccRulePriority", req, resp, cb);
    }

    /**
     * This API is used to query the verification information of a site.
     * @param {DescribeIdentificationsRequest} req
     * @param {function(string, DescribeIdentificationsResponse):void} cb
     * @public
     */
    DescribeIdentifications(req, cb) {
        let resp = new DescribeIdentificationsResponse();
        this.request("DescribeIdentifications", req, resp, cb);
    }

    /**
     * This API is used to operate an inference service, support stopping, starting up, and deleting the inference service. Once deleted, resources cannot be recovered.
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
     * This API is used to bulk modify DNS records.
     * @param {ModifyDnsRecordsRequest} req
     * @param {function(string, ModifyDnsRecordsResponse):void} cb
     * @public
     */
    ModifyDnsRecords(req, cb) {
        let resp = new ModifyDnsRecordsResponse();
        this.request("ModifyDnsRecords", req, resp, cb);
    }

    /**
     * This API is used to query the time series traffic data of the L7 cache analysis. It will be deprecated. Use the <a href="https://intl.cloud.tencent.com/document/product/1552/80648?from_cn_redirect=1">DescribeTimingL7AnalysisData</a> API instead.
     * @param {DescribeTimingL7CacheDataRequest} req
     * @param {function(string, DescribeTimingL7CacheDataResponse):void} cb
     * @public
     */
    DescribeTimingL7CacheData(req, cb) {
        let resp = new DescribeTimingL7CacheDataResponse();
        this.request("DescribeTimingL7CacheData", req, resp, cb);
    }

    /**
     * This API is used to list all keys in the specified namespace with prefix filtering support. It implements cursor traversal through Cursor and returns the next cursor to proceed with querying. Suitable for traversal of all keys in the namespace.
     * @param {EdgeKVListRequest} req
     * @param {function(string, EdgeKVListResponse):void} cb
     * @public
     */
    EdgeKVList(req, cb) {
        let resp = new EdgeKVListResponse();
        this.request("EdgeKVList", req, resp, cb);
    }

    /**
     * This API is used to verify your ownership of a site or domain name. It's required in the CNAME access mode. After a site is verified, you don't need to verify the ownership again for domain names added to it in the future. For details, see [Ownership Verification](https://intl.cloud.tencent.com/document/product/1552/70789?from_cn_redirect=1).

For sites connected via the NS, you can query whether the NS is successfully switched through this API. For details, see [Modifying DNS Servers](https://intl.cloud.tencent.com/document/product/1552/90452?from_cn_redirect=1).
     * @param {VerifyOwnershipRequest} req
     * @param {function(string, VerifyOwnershipResponse):void} cb
     * @public
     */
    VerifyOwnership(req, cb) {
        let resp = new VerifyOwnershipResponse();
        this.request("VerifyOwnership", req, resp, cb);
    }

    /**
     * This API is used to create copies of specified edge functions. After creating copies, when client requests match configured trigger rules or the default domain name, you can access specific function copies by adding EO-Function-Replica-Name:[copy name] to the request header. Each function supports creating two copies by default.
     * @param {CreateFunctionReplicaRequest} req
     * @param {function(string, CreateFunctionReplicaResponse):void} cb
     * @public
     */
    CreateFunctionReplica(req, cb) {
        let resp = new CreateFunctionReplicaResponse();
        this.request("CreateFunctionReplica", req, resp, cb);
    }

    /**
     * This API is used to query the version list for the specified configuration group in version management mode. The version management feature is currently undergoing beta testing and is accessible only to users on the whitelist.
     * @param {DescribeConfigGroupVersionsRequest} req
     * @param {function(string, DescribeConfigGroupVersionsResponse):void} cb
     * @public
     */
    DescribeConfigGroupVersions(req, cb) {
        let resp = new DescribeConfigGroupVersionsResponse();
        this.request("DescribeConfigGroupVersions", req, resp, cb);
    }

    /**
     * This API is used to batch read key values from a specified namespace, supporting a single query of up to 20 keys.
     * @param {EdgeKVGetRequest} req
     * @param {function(string, EdgeKVGetResponse):void} cb
     * @public
     */
    EdgeKVGet(req, cb) {
        let resp = new EdgeKVGetResponse();
        this.request("EdgeKVGet", req, resp, cb);
    }

    /**
     * This API is used to modify the security policy configuration template.
     * @param {ModifyWebSecurityTemplateRequest} req
     * @param {function(string, ModifyWebSecurityTemplateResponse):void} cb
     * @public
     */
    ModifyWebSecurityTemplate(req, cb) {
        let resp = new ModifyWebSecurityTemplateResponse();
        this.request("ModifyWebSecurityTemplate", req, resp, cb);
    }

    /**
     * This API is used to perform a paging query for the IP address list in a designated IP group. When the number of IP addresses in the group exceeds 2000, you can use this API to perform a paging query to obtain the complete IP address list.
     * @param {DescribeSecurityIPGroupContentRequest} req
     * @param {function(string, DescribeSecurityIPGroupContentResponse):void} cb
     * @public
     */
    DescribeSecurityIPGroupContent(req, cb) {
        let resp = new DescribeSecurityIPGroupContentResponse();
        this.request("DescribeSecurityIPGroupContent", req, resp, cb);
    }

    /**
     * This API is used to modify a trigger rule for an edge function. It supports modifying rule conditions, execution functions, and description. You can first use the DescribeFunctionRules API to get the RuleId of the rule that needs to be modified, then input the modified rule content. The original rule content will be overwritten.
     * @param {ModifyFunctionRuleRequest} req
     * @param {function(string, ModifyFunctionRuleResponse):void} cb
     * @public
     */
    ModifyFunctionRule(req, cb) {
        let resp = new ModifyFunctionRuleResponse();
        this.request("ModifyFunctionRule", req, resp, cb);
    }

    /**
     * This API is used to obtain detailed information about a version in version management mode. The response includes the version ID, description, status, creation time, configuration group information, and the content of the version configuration file. The version management feature is currently undergoing beta testing and is accessible only to users on the whitelist.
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
     * This API is used to configure the origin speed limit. This feature is in beta test.
This API is used to create, modify and delete preheating origin speed limit restrictions. Each account supports up to 100 restrictions.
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
The feature is only supported by the enterprise plan and is currently in closed beta testing. If you need to use it, please [contact us](https://www.tencentcloud.com/contact-us).
     * @param {CreateAliasDomainRequest} req
     * @param {function(string, CreateAliasDomainResponse):void} cb
     * @public
     */
    CreateAliasDomain(req, cb) {
        let resp = new CreateAliasDomainResponse();
        this.request("CreateAliasDomain", req, resp, cb);
    }

    /**
     * This API is used to modify the status of an alias domain name.
The feature is only supported in the enterprise plan and is currently in closed beta testing. If you need to use it, [Contact Us](https://www.tencentcloud.com/contact-us).
     * @param {ModifyAliasDomainStatusRequest} req
     * @param {function(string, ModifyAliasDomainStatusResponse):void} cb
     * @public
     */
    ModifyAliasDomainStatus(req, cb) {
        let resp = new ModifyAliasDomainStatusResponse();
        this.request("ModifyAliasDomainStatus", req, resp, cb);
    }

    /**
     * This API is used to query the configuration information of a security IP group, including the ID, name and content of the security IP group. The query result of this API only returns up to 2000 IPs or CIDR blocks for each IP group. If there is a very large IP group exceeding 2000 IPs or CIDR blocks, call DescribeSecurityIPGroupContent to perform a paging query.
     * @param {DescribeSecurityIPGroupRequest} req
     * @param {function(string, DescribeSecurityIPGroupResponse):void} cb
     * @public
     */
    DescribeSecurityIPGroup(req, cb) {
        let resp = new DescribeSecurityIPGroupResponse();
        this.request("DescribeSecurityIPGroup", req, resp, cb);
    }

    /**
     * This API is used to create Layer 4 proxy instance rules, supporting both individual and batch creation.
     * @param {CreateL4ProxyRulesRequest} req
     * @param {function(string, CreateL4ProxyRulesResponse):void} cb
     * @public
     */
    CreateL4ProxyRules(req, cb) {
        let resp = new CreateL4ProxyRulesResponse();
        this.request("CreateL4ProxyRules", req, resp, cb);
    }

    /**
     * <p>This API is used to query time series monitoring data for L4 proxy instences.</p>
     * @param {DescribeTimingL4DataRequest} req
     * @param {function(string, DescribeTimingL4DataResponse):void} cb
     * @public
     */
    DescribeTimingL4Data(req, cb) {
        let resp = new DescribeTimingL4DataResponse();
        this.request("DescribeTimingL4Data", req, resp, cb);
    }

    /**
     * This API is used to query the top N data of the L7 cache analysis. It will be deprecated. Use the <a href="https://intl.cloud.tencent.com/document/product/1552/80646?from_cn_redirect=1"> DescribeTopL7AnalysisData</a> API instead.
     * @param {DescribeTopL7CacheDataRequest} req
     * @param {function(string, DescribeTopL7CacheDataResponse):void} cb
     * @public
     */
    DescribeTopL7CacheData(req, cb) {
        let resp = new DescribeTopL7CacheDataResponse();
        this.request("DescribeTopL7CacheData", req, resp, cb);
    }

    /**
     * This API is on an earlier version. EdgeOne has comprehensively upgraded the relevant APIs of the rule engine on January 21, 2025. For details about the new version of the API for modifying layer-7 acceleration rules, see ModifyL7AccRule(https://intl.cloud.tencent.com/document/product/1552/115818?from_cn_redirect=1).
<p style="color: red;">Note: Starting from January 21, 2025, the old version of the interface will stop updating and iteration. Subsequent new features will only be provided in the new version of the interface, and the original capabilities supported by the old version of the interface will not be affected. To avoid data field conflicts when using the old version of the interface, it is recommended that you migrate to the new version of the rule engine interface as soon as possible. </p>
     * @param {ModifyRuleRequest} req
     * @param {function(string, ModifyRuleResponse):void} cb
     * @public
     */
    ModifyRule(req, cb) {
        let resp = new ModifyRuleResponse();
        this.request("ModifyRule", req, resp, cb);
    }

    /**
     * Query the multi-channel security acceleration gateway list created by the user through this interface. Supports pagination.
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
     * This API is used to query API services under a site.
     * @param {DescribeSecurityAPIServiceRequest} req
     * @param {function(string, DescribeSecurityAPIServiceResponse):void} cb
     * @public
     */
    DescribeSecurityAPIService(req, cb) {
        let resp = new DescribeSecurityAPIServiceResponse();
        this.request("DescribeSecurityAPIService", req, resp, cb);
    }

    /**
     * You can use this API to batch delete DNS records.
     * @param {DeleteDnsRecordsRequest} req
     * @param {function(string, DeleteDnsRecordsResponse):void} cb
     * @public
     */
    DeleteDnsRecords(req, cb) {
        let resp = new DeleteDnsRecordsResponse();
        this.request("DeleteDnsRecords", req, resp, cb);
    }

    /**
     * This API is used to query the custom response page list.
     * @param {DescribeCustomErrorPagesRequest} req
     * @param {function(string, DescribeCustomErrorPagesResponse):void} cb
     * @public
     */
    DescribeCustomErrorPages(req, cb) {
        let resp = new DescribeCustomErrorPagesResponse();
        this.request("DescribeCustomErrorPages", req, resp, cb);
    }

    /**
     * This API is used to modify the web and bot security configurations.
     * @param {ModifySecurityPolicyRequest} req
     * @param {function(string, ModifySecurityPolicyResponse):void} cb
     * @public
     */
    ModifySecurityPolicy(req, cb) {
        let resp = new ModifySecurityPolicyResponse();
        this.request("ModifySecurityPolicy", req, resp, cb);
    }

    /**
     * Use this API to query the lines integrated with the multi-channel security acceleration gateway, including direct connection lines, EdgeOne Layer-4 proxy lines, and custom lines.
     * @param {DescribeMultiPathGatewayLineRequest} req
     * @param {function(string, DescribeMultiPathGatewayLineResponse):void} cb
     * @public
     */
    DescribeMultiPathGatewayLine(req, cb) {
        let resp = new DescribeMultiPathGatewayLineResponse();
        this.request("DescribeMultiPathGatewayLine", req, resp, cb);
    }

    /**
     * This API is used to delete rules of the [rule engine](https://intl.cloud.tencent.com/document/product/1552/70901?from_cn_redirect=1), supporting batch deletion.
     * @param {DeleteL7AccRulesRequest} req
     * @param {function(string, DeleteL7AccRulesResponse):void} cb
     * @public
     */
    DeleteL7AccRules(req, cb) {
        let resp = new DeleteL7AccRulesResponse();
        this.request("DeleteL7AccRules", req, resp, cb);
    }

    /**
     * This API is used to bind a site to a plan.
     * @param {BindZoneToPlanRequest} req
     * @param {function(string, BindZoneToPlanResponse):void} cb
     * @public
     */
    BindZoneToPlan(req, cb) {
        let resp = new BindZoneToPlanResponse();
        this.request("BindZoneToPlan", req, resp, cb);
    }

    /**
     * This API is used to query DDoS attack events.
     * @param {DescribeDDoSAttackEventRequest} req
     * @param {function(string, DescribeDDoSAttackEventResponse):void} cb
     * @public
     */
    DescribeDDoSAttackEvent(req, cb) {
        let resp = new DescribeDDoSAttackEventResponse();
        this.request("DescribeDDoSAttackEvent", req, resp, cb);
    }

    /**
     * This API is used to delete Layer 4 proxy forwarding rules, supporting both individual and batch operation.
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
     * This API is used to modify an accelerated domain name.
     * @param {ModifyAccelerationDomainRequest} req
     * @param {function(string, ModifyAccelerationDomainResponse):void} cb
     * @public
     */
    ModifyAccelerationDomain(req, cb) {
        let resp = new ModifyAccelerationDomainResponse();
        this.request("ModifyAccelerationDomain", req, resp, cb);
    }

    /**
     * This API is used to create Layer 4 proxy instances.
     * @param {CreateL4ProxyRequest} req
     * @param {function(string, CreateL4ProxyResponse):void} cb
     * @public
     */
    CreateL4Proxy(req, cb) {
        let resp = new CreateL4ProxyResponse();
        this.request("CreateL4Proxy", req, resp, cb);
    }

    /**
     * When the number of sites bound to your plan, the number of rules under "Web Protection - Custom Rules - Precision Matching Policy", or the number of rules under "Web Protection - Rate Limiting - Precision Rate Limiting Module" reaches the plan's quota, you can use this interface to purchase additional quotas.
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
     * This API is used to modify an API resource.
     * @param {ModifySecurityAPIResourceRequest} req
     * @param {function(string, ModifySecurityAPIResourceResponse):void} cb
     * @public
     */
    ModifySecurityAPIResource(req, cb) {
        let resp = new ModifySecurityAPIResourceResponse();
        this.request("ModifySecurityAPIResource", req, resp, cb);
    }

    /**
     * This API is on an earlier version. If you want to call it, please switch to the latest version. For details, see [ModifyL4ProxyStatus] (https://intl.cloud.tencent.com/document/product/1552/103408?from_cn_redirect=1).
     * @param {ModifyApplicationProxyStatusRequest} req
     * @param {function(string, ModifyApplicationProxyStatusResponse):void} cb
     * @public
     */
    ModifyApplicationProxyStatus(req, cb) {
        let resp = new ModifyApplicationProxyStatusResponse();
        this.request("ModifyApplicationProxyStatus", req, resp, cb);
    }

    /**
     * This API is used to delete a LoadBalancer. If the LoadBalancer is referenced by other services (for example, Layer-4 proxy), the LoadBalancer cannot be deleted until the reference relationship is removed. The load balancing feature is in beta test. If you need to use it, [contact us](https://www.tencentcloud.com/contact-us).
     * @param {DeleteLoadBalancerRequest} req
     * @param {function(string, DeleteLoadBalancerResponse):void} cb
     * @public
     */
    DeleteLoadBalancer(req, cb) {
        let resp = new DeleteLoadBalancerResponse();
        this.request("DeleteLoadBalancer", req, resp, cb);
    }

    /**
     * This API is used to query time-series data for Layer 7 domain services.
Notes:
1. Data queried by this API has a latency of approximately 10 minutes. It is recommended to pull data from at least 10 minutes prior to the current time.
2. By default, this API returns post-protection traffic request data. Users can customize queries for mitigated data by using `Filters.mitigatedByWebSecurity`.
     * @param {DescribeTimingL7AnalysisDataRequest} req
     * @param {function(string, DescribeTimingL7AnalysisDataResponse):void} cb
     * @public
     */
    DescribeTimingL7AnalysisData(req, cb) {
        let resp = new DescribeTimingL7AnalysisDataResponse();
        this.request("DescribeTimingL7AnalysisData", req, resp, cb);
    }

    /**
     * This API is used to query the top N data of the L7 domain name business by specified dimension.
Create and bind policy Query instance Reset instance access password.
This API is used to query data with a delay of about 10 minutes. It is recommended to pull data from at least 10 minutes before the current time.
This API is used to return post-protection traffic request data by default. Users can query defended data in `Filters.mitigatedByWebSecurity`.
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
     * This API is on an earlier version. If you want to call it, please switch to the latest version. In the latest version, this API has been split into two APIs: one for querying the Layer 4 proxy instance list and the other for querying Layer 4 forwarding rules. For details, see [DescribeL4Proxy] (https://intl.cloud.tencent.com/document/product/1552/103413?from_cn_redirect=1) and [DescribeL4ProxyRules] (https://intl.cloud.tencent.com/document/product/1552/103412?from_cn_redirect=1).
     * @param {DescribeApplicationProxiesRequest} req
     * @param {function(string, DescribeApplicationProxiesResponse):void} cb
     * @public
     */
    DescribeApplicationProxies(req, cb) {
        let resp = new DescribeApplicationProxiesResponse();
        this.request("DescribeApplicationProxies", req, resp, cb);
    }

    /**
     * This API is used to query the origin speed limit. This feature is in closed beta testing.
     * @param {DescribePrefetchOriginLimitRequest} req
     * @param {function(string, DescribePrefetchOriginLimitResponse):void} cb
     * @public
     */
    DescribePrefetchOriginLimit(req, cb) {
        let resp = new DescribePrefetchOriginLimitResponse();
        this.request("DescribePrefetchOriginLimit", req, resp, cb);
    }

    /**
     * This API is used to modify multi-channel security acceleration gateway information, such as name, gateway ID, IP and port.
     * @param {ModifyMultiPathGatewayRequest} req
     * @param {function(string, ModifyMultiPathGatewayResponse):void} cb
     * @public
     */
    ModifyMultiPathGateway(req, cb) {
        let resp = new ModifyMultiPathGatewayResponse();
        this.request("ModifyMultiPathGateway", req, resp, cb);
    }

    /**
     * This API is used to create a shared CNAME. It is now only available to beta users.
     * @param {CreateSharedCNAMERequest} req
     * @param {function(string, CreateSharedCNAMEResponse):void} cb
     * @public
     */
    CreateSharedCNAME(req, cb) {
        let resp = new CreateSharedCNAMEResponse();
        this.request("CreateSharedCNAME", req, resp, cb);
    }

    /**
     * This API is used to confirm the latest origin IP range is updated to the origin server firewall when the multi-channel security acceleration gateway's origin IP range changes.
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
     * This API is used to modify the attribute information of a specified KV namespace. Currently supported is namespace description modification.
     * @param {ModifyEdgeKVNamespaceRequest} req
     * @param {function(string, ModifyEdgeKVNamespaceResponse):void} cb
     * @public
     */
    ModifyEdgeKVNamespace(req, cb) {
        let resp = new ModifyEdgeKVNamespaceResponse();
        this.request("ModifyEdgeKVNamespace", req, resp, cb);
    }

    /**
     * This interface is the old version of the rule engine creation interface. EdgeOne has fully upgraded the rule engine related interfaces on January 21, 2025. For details on the new version of the seven-layer acceleration rule creation interface, please refer to [CreateL7AccRules](https://intl.cloud.tencent.com/document/product/1552/115822?from_cn_redirect=1).<p style="color: red;">Note: Starting from January 21, 2025, the old version of the interface will stop updating and iteration. Subsequent new features will only be provided in the new version of the interface, and the original capabilities supported by the old version of the interface will not be affected. To avoid data field conflicts when using the old version of the interface, it is recommended that you migrate to the new version of the rule engine interface as soon as possible. </p>
     * @param {CreateRuleRequest} req
     * @param {function(string, CreateRuleResponse):void} cb
     * @public
     */
    CreateRule(req, cb) {
        let resp = new CreateRuleResponse();
        this.request("CreateRule", req, resp, cb);
    }

    /**
     * In version management mode, this API is used to create a new version of the specified configuration group.
     * @param {CreateConfigGroupVersionRequest} req
     * @param {function(string, CreateConfigGroupVersionResponse):void} cb
     * @public
     */
    CreateConfigGroupVersion(req, cb) {
        let resp = new CreateConfigGroupVersionResponse();
        this.request("CreateConfigGroupVersion", req, resp, cb);
    }

    /**
     * You can batch modify the status of DNS records through this API, enabling and disabling records in bulk.
     * @param {ModifyDnsRecordsStatusRequest} req
     * @param {function(string, ModifyDnsRecordsStatusResponse):void} cb
     * @public
     */
    ModifyDnsRecordsStatus(req, cb) {
        let resp = new ModifyDnsRecordsStatusResponse();
        this.request("ModifyDnsRecordsStatus", req, resp, cb);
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
     * This API is on an earlier version. If you want to call it, please switch to the latest version. For details, see [ModifyL4Proxy
] (https://intl.cloud.tencent.com/document/product/1552/103411?from_cn_redirect=1).
     * @param {ModifyApplicationProxyRequest} req
     * @param {function(string, ModifyApplicationProxyResponse):void} cb
     * @public
     */
    ModifyApplicationProxy(req, cb) {
        let resp = new ModifyApplicationProxyResponse();
        this.request("ModifyApplicationProxy", req, resp, cb);
    }

    /**
     * This API is used to create a site. After you create the site, you can connect it to EdgeOne via the CNAME or NS (see [Quick Start](https://intl.cloud.tencent.com/document/product/1552/87601?from_cn_redirect=1)), or connect it without a domain name (see [Quick Access to L4 Proxy Service](https://intl.cloud.tencent.com/document/product/1552/96051?from_cn_redirect=1)).

If there are already EdgeOne plans under the current account, it is recommended to pass in the `PlanId` to bind the site with the plan directly. If `PlanId` is not passed in, the created site is not activated. You need to call [BindZoneToPlan](https://intl.cloud.tencent.com/document/product/1552/83042?from_cn_redirect=1) to bind the site with a plan. To purchase a plan, please go to the EdgeOne console.
     * @param {CreateZoneRequest} req
     * @param {function(string, CreateZoneResponse):void} cb
     * @public
     */
    CreateZone(req, cb) {
        let resp = new CreateZoneResponse();
        this.request("CreateZone", req, resp, cb);
    }

    /**
     * This API is used to query the security policy configuration template list.
     * @param {DescribeWebSecurityTemplatesRequest} req
     * @param {function(string, DescribeWebSecurityTemplatesResponse):void} cb
     * @public
     */
    DescribeWebSecurityTemplates(req, cb) {
        let resp = new DescribeWebSecurityTemplatesResponse();
        this.request("DescribeWebSecurityTemplates", req, resp, cb);
    }

    /**
     * This API is an older version. EdgeOne has fully upgraded the APIs related to the rule engine. For details, please refer to [RuleEngineAction](https://intl.cloud.tencent.com/document/product/1552/80721?from_cn_redirect=1#RuleEngineAction).
     * @param {DescribeRulesSettingRequest} req
     * @param {function(string, DescribeRulesSettingResponse):void} cb
     * @public
     */
    DescribeRulesSetting(req, cb) {
        let resp = new DescribeRulesSettingResponse();
        this.request("DescribeRulesSetting", req, resp, cb);
    }

    /**
     * This API is used to query plan options available for purchase.
     * @param {DescribeAvailablePlansRequest} req
     * @param {function(string, DescribeAvailablePlansResponse):void} cb
     * @public
     */
    DescribeAvailablePlans(req, cb) {
        let resp = new DescribeAvailablePlansResponse();
        this.request("DescribeAvailablePlans", req, resp, cb);
    }

    /**
     * This API is used to create an inference service. It allows setting the service name, listening port, container image configuration, and resource configuration. Once created successfully, an inference access address is provided.
     * @param {CreateInferenceServiceRequest} req
     * @param {function(string, CreateInferenceServiceResponse):void} cb
     * @public
     */
    CreateInferenceService(req, cb) {
        let resp = new CreateInferenceServiceResponse();
        this.request("CreateInferenceService", req, resp, cb);
    }

    /**
     * This API is used to query package information list with pagination support.
     * @param {DescribePlansRequest} req
     * @param {function(string, DescribePlansResponse):void} cb
     * @public
     */
    DescribePlans(req, cb) {
        let resp = new DescribePlansResponse();
        this.request("DescribePlans", req, resp, cb);
    }

    /**
     * This API is used to create client authentication options.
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

For operations related to rule-level custom variables, call the CreateL7AccRules or ModifyL7AccRule API.
     * @param {ModifyZoneCustomVariablesRequest} req
     * @param {function(string, ModifyZoneCustomVariablesResponse):void} cb
     * @public
     */
    ModifyZoneCustomVariables(req, cb) {
        let resp = new ModifyZoneCustomVariablesResponse();
        this.request("ModifyZoneCustomVariables", req, resp, cb);
    }

    /**
     * This API is used to disable 'Origin Protection' of a site. Once disabled, resources related to it will no longer use only the origin ACLs provided by "origin protection" to request your origin, and stops sending update notifications on the origin ACLs.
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
     * Delete the specified content identifier. This feature is only available to the allowlist.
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
     * This API is used to batch modify the status of accelerated domains.
     * @param {ModifyAccelerationDomainStatusesRequest} req
     * @param {function(string, ModifyAccelerationDomainStatusesResponse):void} cb
     * @public
     */
    ModifyAccelerationDomainStatuses(req, cb) {
        let resp = new ModifyAccelerationDomainStatusesResponse();
        this.request("ModifyAccelerationDomainStatuses", req, resp, cb);
    }

    /**
     * This API is used to query the reasoning hardware specification list, returning configurations such as CPU, memory, GPU, and memory for each specification. You can select the required specification during service creation.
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
     * This API is used to create a JavaScript injection rule.
     * @param {CreateSecurityJSInjectionRuleRequest} req
     * @param {function(string, CreateSecurityJSInjectionRuleResponse):void} cb
     * @public
     */
    CreateSecurityJSInjectionRule(req, cb) {
        let resp = new CreateSecurityJSInjectionRuleResponse();
        this.request("CreateSecurityJSInjectionRule", req, resp, cb);
    }

    /**
     * This API is used to change the site status.
     * @param {ModifyZoneStatusRequest} req
     * @param {function(string, ModifyZoneStatusResponse):void} cb
     * @public
     */
    ModifyZoneStatus(req, cb) {
        let resp = new ModifyZoneStatusResponse();
        this.request("ModifyZoneStatus", req, resp, cb);
    }

    /**
     * This API is used to create rules in the [rule engine](https://intl.cloud.tencent.com/document/product/1552/70901?from_cn_redirect=1). Batch creation is supported.
     * @param {CreateL7AccRulesRequest} req
     * @param {function(string, CreateL7AccRulesResponse):void} cb
     * @public
     */
    CreateL7AccRules(req, cb) {
        let resp = new CreateL7AccRulesResponse();
        this.request("CreateL7AccRules", req, resp, cb);
    }

    /**
     * DescribePurgeTasks is used to query the submitted URL refreshing and directory refreshing records and execution progress. This interface can be used to query the tasks submitted by the CreatePurgeTasks API.
     * @param {DescribePurgeTasksRequest} req
     * @param {function(string, DescribePurgeTasksResponse):void} cb
     * @public
     */
    DescribePurgeTasks(req, cb) {
        let resp = new DescribePurgeTasksResponse();
        this.request("DescribePurgeTasks", req, resp, cb);
    }

    /**
     * This API is used to modify the inference service, supporting updates to the listening port, request path, container image, resource configuration, and description. Only the passed parameters are modified, while others remain unchanged.
     * @param {ModifyInferenceServiceRequest} req
     * @param {function(string, ModifyInferenceServiceResponse):void} cb
     * @public
     */
    ModifyInferenceService(req, cb) {
        let resp = new ModifyInferenceServiceResponse();
        this.request("ModifyInferenceService", req, resp, cb);
    }

    /**
     * This API is used to query multi-channel security acceleration gateway details such as name, Gateway ID, IP, port and type.
     * @param {DescribeMultiPathGatewayRequest} req
     * @param {function(string, DescribeMultiPathGatewayResponse):void} cb
     * @public
     */
    DescribeMultiPathGateway(req, cb) {
        let resp = new DescribeMultiPathGatewayResponse();
        this.request("DescribeMultiPathGateway", req, resp, cb);
    }

    /**
     * This interface is the old version of the rule engine deletion interface. EdgeOne has fully upgraded the rule engine related interfaces on January 21, 2025. For details on the new version of the seven-layer acceleration rule deletion interface, please refer to [DeleteL7AccRules](https://intl.cloud.tencent.com/document/product/1552/115821?from_cn_redirect=1).<0>Note: Starting from January 21, 2025, the earlier version API will no longer be updated. Subsequent new features will only be provided in the latest version interface. The original capabilities supported by the earlier version API will not be affected. To avoid field conflicts when using the earlier version API, it is recommended that you migrate to the new version rule engine API as soon as possible.</0>.
     * @param {DeleteRulesRequest} req
     * @param {function(string, DeleteRulesResponse):void} cb
     * @public
     */
    DeleteRules(req, cb) {
        let resp = new DeleteRulesResponse();
        this.request("DeleteRules", req, resp, cb);
    }

    /**
     * This API is used to delete the API service.
     * @param {DeleteSecurityAPIServiceRequest} req
     * @param {function(string, DeleteSecurityAPIServiceResponse):void} cb
     * @public
     */
    DeleteSecurityAPIService(req, cb) {
        let resp = new DeleteSecurityAPIServiceResponse();
        this.request("DeleteSecurityAPIService", req, resp, cb);
    }

    /**
     * This API is used to delete a multi-channel security acceleration gateway, including private gateways and Cloud Gateways.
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
After the environment variables are set, they can be used in the function code. For details, see [Edge Functions Referencing Environment Variables](https://intl.cloud.tencent.com/document/product/1552/109151?from_cn_redirect=1#0151fd9a-8b0e-407b-ae37-54553a60ded6).
     * @param {HandleFunctionRuntimeEnvironmentRequest} req
     * @param {function(string, HandleFunctionRuntimeEnvironmentResponse):void} cb
     * @public
     */
    HandleFunctionRuntimeEnvironment(req, cb) {
        let resp = new HandleFunctionRuntimeEnvironmentResponse();
        this.request("HandleFunctionRuntimeEnvironment", req, resp, cb);
    }

    /**
     * This API is used to modify an API service.
     * @param {ModifySecurityAPIServiceRequest} req
     * @param {function(string, ModifySecurityAPIServiceResponse):void} cb
     * @public
     */
    ModifySecurityAPIService(req, cb) {
        let resp = new ModifySecurityAPIServiceResponse();
        this.request("ModifySecurityAPIService", req, resp, cb);
    }

    /**
     * Modify content identifier, only description modification is supported. This feature is only open to the allowlist.
     * @param {ModifyContentIdentifierRequest} req
     * @param {function(string, ModifyContentIdentifierResponse):void} cb
     * @public
     */
    ModifyContentIdentifier(req, cb) {
        let resp = new ModifyContentIdentifierResponse();
        this.request("ModifyContentIdentifier", req, resp, cb);
    }

    /**
     * This API is used to delete a security policy configuration template.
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
     * This API is used to query the web and security protection configurations.
     * @param {DescribeSecurityPolicyRequest} req
     * @param {function(string, DescribeSecurityPolicyResponse):void} cb
     * @public
     */
    DescribeSecurityPolicy(req, cb) {
        let resp = new DescribeSecurityPolicyResponse();
        this.request("DescribeSecurityPolicy", req, resp, cb);
    }

    /**
     * This API is used to delete client authentication options.
     * @param {DeleteSecurityClientAttesterRequest} req
     * @param {function(string, DeleteSecurityClientAttesterResponse):void} cb
     * @public
     */
    DeleteSecurityClientAttester(req, cb) {
        let resp = new DeleteSecurityClientAttesterResponse();
        this.request("DeleteSecurityClientAttester", req, resp, cb);
    }

    /**
     * This API is used to query the KV namespace list of a specified site, supporting pagination, sorting and conditional filtering. It returns the basic info, capacity utilization and reference relationship of namespaces. If data not found, return an empty array.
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
     * This API is used to delete specified KV namespace. Once deleted, all keys in namespace will be cleared and cannot be recovered. If the namespace is being referred by edge function, you need to unbind relationship before it can only be deleted.
     * @param {DeleteEdgeKVNamespaceRequest} req
     * @param {function(string, DeleteEdgeKVNamespaceResponse):void} cb
     * @public
     */
    DeleteEdgeKVNamespace(req, cb) {
        let resp = new DeleteEdgeKVNamespaceResponse();
        this.request("DeleteEdgeKVNamespace", req, resp, cb);
    }

    /**
     * This API is used to modify the access key for the multi-channel security acceleration gateway.The access key is used by customers to sign requests for gateway access. The original key becomes invalid after modification.
     * @param {ModifyMultiPathGatewaySecretKeyRequest} req
     * @param {function(string, ModifyMultiPathGatewaySecretKeyResponse):void} cb
     * @public
     */
    ModifyMultiPathGatewaySecretKey(req, cb) {
        let resp = new ModifyMultiPathGatewaySecretKeyResponse();
        this.request("ModifyMultiPathGatewaySecretKey", req, resp, cb);
    }

    /**
     * This API is on an earlier version to query engine rules. EdgeOne has comprehensively upgraded relevant APIs of the rule engine on January 21, 2025. For details about the new version API to query layer-7 acceleration rules, see DescribeL7AccRules(https://intl.cloud.tencent.com/document/product/1552/115820?from_cn_redirect=1).
<p style="color: red;">Note: Starting from January 21, 2025, the old version of the interface will stop updating and iteration. Subsequent new features will only be provided in the new version of the interface, and the original capabilities supported by the old version of the interface will not be affected. To avoid data field conflicts when using the old version of the interface, it is recommended that you migrate to the new version of the rule engine interface as soon as possible. </p>
     * @param {DescribeRulesRequest} req
     * @param {function(string, DescribeRulesResponse):void} cb
     * @public
     */
    DescribeRules(req, cb) {
        let resp = new DescribeRulesResponse();
        this.request("DescribeRules", req, resp, cb);
    }

    /**
     * This API is used to create key-value indexes for relevant delivered log fields in the corresponding Tencent Cloud CLS log topic for a specified real-time log delivery task (task-id). If such indexes have been created in CLS, this API will append indexes through merging.
     * @param {CreateCLSIndexRequest} req
     * @param {function(string, CreateCLSIndexResponse):void} cb
     * @public
     */
    CreateCLSIndex(req, cb) {
        let resp = new CreateCLSIndexResponse();
        this.request("CreateCLSIndex", req, resp, cb);
    }

    /**
     * This API is used to query the release history of versions in the production or test environment in version management mode. The version management feature is currently undergoing beta testing and is accessible only to users on the whitelist.
     * @param {DescribeDeployHistoryRequest} req
     * @param {function(string, DescribeDeployHistoryResponse):void} cb
     * @public
     */
    DescribeDeployHistory(req, cb) {
        let resp = new DescribeDeployHistoryResponse();
        this.request("DescribeDeployHistory", req, resp, cb);
    }

    /**
     * This API is on an earlier version. If you want to call it, please switch to the latest version [CreateL4Proxy] (https://intl.cloud.tencent.com/document/product/1552/103417?from_cn_redirect=1).
     * @param {CreateApplicationProxyRequest} req
     * @param {function(string, CreateApplicationProxyResponse):void} cb
     * @public
     */
    CreateApplicationProxy(req, cb) {
        let resp = new CreateApplicationProxyResponse();
        this.request("CreateApplicationProxy", req, resp, cb);
    }

    /**
     * This API is used to obtain a list of origin groups.
     * @param {DescribeOriginGroupRequest} req
     * @param {function(string, DescribeOriginGroupResponse):void} cb
     * @public
     */
    DescribeOriginGroup(req, cb) {
        let resp = new DescribeOriginGroupResponse();
        this.request("DescribeOriginGroup", req, resp, cb);
    }

    /**
     * This API is used to enable origin protection for a site for the first time. Enabled, EdgeOne will use specific origin-pull IP ranges for L7 acceleration domains/L4 proxy instances. The maximum quantity of L7 acceleration domains supported in a single submission is 200, and the maximum quantity of L4 proxy instances is 100. It supports composite submission of L7 acceleration domains/L4 proxy instances, with a maximum total number of instances of 200. To enable exceeding 200 resources, you can first enable the maximum allowed number via specified resources, and enable the remaining resources via the ModifyOriginACL API. Subsequent addition of L7 acceleration domains/L4 proxy instances should be configured via the ModifyOriginACL API. When enabling simultaneously, allowlisted accounts support selecting other origin-pull IP range versions, such as simplified edition, to achieve origin-pull effect with fewer IP ranges.

Note:
- Calling this API is deemed as agreement to [the special agreement for origin protection enablement](https://www.tencentcloud.com/document/product/1552/120141?from_cn_redirect=1);
- The origin IP range may change irregularly. EdgeOne will trigger notifications via Message Center, SMS, or email 14 days, 7 days, 3 days, and 1 day before the change. To ensure you receive the origin IP range change notification, please ensure you have selected the edge security acceleration platform EO product services relevant message notification and configured the correct message recipients in the [Tencent Cloud Message Center Console](https://console.cloud.tencent.com/message). For the setting method, refer to [Message Subscription Management](https://www.tencentcloud.com/document/product/567/43476?from_cn_redirect=1).
     * @param {EnableOriginACLRequest} req
     * @param {function(string, EnableOriginACLResponse):void} cb
     * @public
     */
    EnableOriginACL(req, cb) {
        let resp = new EnableOriginACLResponse();
        this.request("EnableOriginACL", req, resp, cb);
    }

    /**
     * This API is used to query the top-ranked DDoS attack data.
     * @param {DescribeDDoSAttackTopDataRequest} req
     * @param {function(string, DescribeDDoSAttackTopDataResponse):void} cb
     * @public
     */
    DescribeDDoSAttackTopData(req, cb) {
        let resp = new DescribeDDoSAttackTopDataResponse();
        this.request("DescribeDDoSAttackTopData", req, resp, cb);
    }

    /**
     * This API is used to create a LoadBalancer. For details, see [Quickly Create Load Balancers](https://intl.cloud.tencent.com/document/product/1552/104223?from_cn_redirect=1). The load balancing feature is in beta test. If you need to use it, [contact us](https://www.tencentcloud.com/contact-us).
     * @param {CreateLoadBalancerRequest} req
     * @param {function(string, CreateLoadBalancerResponse):void} cb
     * @public
     */
    CreateLoadBalancer(req, cb) {
        let resp = new CreateLoadBalancerResponse();
        this.request("CreateLoadBalancer", req, resp, cb);
    }

    /**
     * This API is used to query the binding relationship between a multi-channel security acceleration gateway instance and the origin server IP range, as well as the IP range details. If the MultiPathGatewayNextOriginACL field has a return value, the latest origin server IP range must be synchronized to the origin server firewall configuration.
     * @param {DescribeMultiPathGatewayOriginACLRequest} req
     * @param {function(string, DescribeMultiPathGatewayOriginACLResponse):void} cb
     * @public
     */
    DescribeMultiPathGatewayOriginACL(req, cb) {
        let resp = new DescribeMultiPathGatewayOriginACLResponse();
        this.request("DescribeMultiPathGatewayOriginACL", req, resp, cb);
    }

    /**
     * This API is used to search the transcoding template detail list according to the name, template type, or unique identifier of the just-in-time transcoding template. The returned results include all eligible custom templates and preset templates.
     * @param {DescribeJustInTimeTranscodeTemplatesRequest} req
     * @param {function(string, DescribeJustInTimeTranscodeTemplatesResponse):void} cb
     * @public
     */
    DescribeJustInTimeTranscodeTemplates(req, cb) {
        let resp = new DescribeJustInTimeTranscodeTemplatesResponse();
        this.request("DescribeJustInTimeTranscodeTemplates", req, resp, cb);
    }

    /**
     * This API is on an earlier version. If you want to call it, please switch to the latest version. For details, see [ModifyL4ProxyRules] (https://intl.cloud.tencent.com/document/product/1552/103410?from_cn_redirect=1).
     * @param {ModifyApplicationProxyRuleRequest} req
     * @param {function(string, ModifyApplicationProxyRuleResponse):void} cb
     * @public
     */
    ModifyApplicationProxyRule(req, cb) {
        let resp = new ModifyApplicationProxyRuleResponse();
        this.request("ModifyApplicationProxyRule", req, resp, cb);
    }

    /**
     * This API is used to query the list of available custom configurations for rule engine operations on a site.
     * @param {DescribeAvailableCustomActionsForRuleEngineRequest} req
     * @param {function(string, DescribeAvailableCustomActionsForRuleEngineResponse):void} cb
     * @public
     */
    DescribeAvailableCustomActionsForRuleEngine(req, cb) {
        let resp = new DescribeAvailableCustomActionsForRuleEngineResponse();
        this.request("DescribeAvailableCustomActionsForRuleEngine", req, resp, cb);
    }

    /**
     * This API is used to query the global configuration of [Site Acceleration](https://intl.cloud.tencent.com/document/product/1552/96193?from_cn_redirect=1).
     * @param {DescribeL7AccSettingRequest} req
     * @param {function(string, DescribeL7AccSettingResponse):void} cb
     * @public
     */
    DescribeL7AccSetting(req, cb) {
        let resp = new DescribeL7AccSettingResponse();
        this.request("DescribeL7AccSetting", req, resp, cb);
    }

    /**
     * This API is used to create an origin group for easy management. The created origin server group can be used for **adding acceleration domain names** and **layer-4 proxy configuration**.
     * @param {CreateOriginGroupRequest} req
     * @param {function(string, CreateOriginGroupResponse):void} cb
     * @public
     */
    CreateOriginGroup(req, cb) {
        let resp = new CreateOriginGroupResponse();
        this.request("CreateOriginGroup", req, resp, cb);
    }

    /**
     * This API is used to query the list of reasoning API Tokens, return the ID, name, content, and creation time of the Tokens, and support paging query.
     * @param {DescribeInferenceAPITokensRequest} req
     * @param {function(string, DescribeInferenceAPITokensResponse):void} cb
     * @public
     */
    DescribeInferenceAPITokens(req, cb) {
        let resp = new DescribeInferenceAPITokensResponse();
        this.request("DescribeInferenceAPITokens", req, resp, cb);
    }

    /**
     * JIT transcoding already provides preset transcoding templates to meet most needs. If there are personalized transcoding requirements, you can create custom transcoding templates through this API, with up to 100 custom transcoding templates allowed.
This API is used to ensure the consistency of JIT transcoding effect, avoid video output exceptions caused by EO cache or M3U8 sharding template changes during the process, and templates cannot be modified after creation.
This API is used to learn about the detailed capacity of JIT transcoding. EdgeOne video instant processing function introduction (https://www.tencentcloud.com/document/product/1552/111927?from_cn_redirect=1).
     * @param {CreateJustInTimeTranscodeTemplateRequest} req
     * @param {function(string, CreateJustInTimeTranscodeTemplateResponse):void} cb
     * @public
     */
    CreateJustInTimeTranscodeTemplate(req, cb) {
        let resp = new CreateJustInTimeTranscodeTemplateResponse();
        this.request("CreateJustInTimeTranscodeTemplate", req, resp, cb);
    }

    /**
     * This API is used to confirm that the latest origin ACLs have been updated to the origin server firewall when the origin ACLs change. After confirming the update to the latest version, related change notifications will stop pushing.
     * @param {ConfirmOriginACLUpdateRequest} req
     * @param {function(string, ConfirmOriginACLUpdateResponse):void} cb
     * @public
     */
    ConfirmOriginACLUpdate(req, cb) {
        let resp = new ConfirmOriginACLUpdateResponse();
        this.request("ConfirmOriginACLUpdate", req, resp, cb);
    }

    /**
     * This API is used to release versions in version management mode. Users can deploy the version to either the testing environment or the production environment by specifying the EnvId parameter. The version management feature is currently undergoing beta testing and is accessible only to users on the whitelist.
     * @param {DeployConfigGroupVersionRequest} req
     * @param {function(string, DeployConfigGroupVersionResponse):void} cb
     * @public
     */
    DeployConfigGroupVersion(req, cb) {
        let resp = new DeployConfigGroupVersionResponse();
        this.request("DeployConfigGroupVersion", req, resp, cb);
    }

    /**
     * Query the shared CNAME list, support fuzzy search, paginate, and sort.
     * @param {DescribeSharedCNAMERequest} req
     * @param {function(string, DescribeSharedCNAMEResponse):void} cb
     * @public
     */
    DescribeSharedCNAME(req, cb) {
        let resp = new DescribeSharedCNAMEResponse();
        this.request("DescribeSharedCNAME", req, resp, cb);
    }

    /**
     * This API is an old version. EdgeOne has fully upgraded the APIs related to the rule engine. You can obtain detailed configurations of domain names through [DescribeL7AccSetting](https://intl.cloud.tencent.com/document/product/1552/115819?from_cn_redirect=1) and [DescribeL7AccRules](https://intl.cloud.tencent.com/document/product/1552/115820?from_cn_redirect=1).
     * @param {DescribeHostsSettingRequest} req
     * @param {function(string, DescribeHostsSettingResponse):void} cb
     * @public
     */
    DescribeHostsSetting(req, cb) {
        let resp = new DescribeHostsSettingResponse();
        this.request("DescribeHostsSetting", req, resp, cb);
    }

    /**
     * This API is used to query bindings of a policy template.
     * @param {DescribeSecurityTemplateBindingsRequest} req
     * @param {function(string, DescribeSecurityTemplateBindingsResponse):void} cb
     * @public
     */
    DescribeSecurityTemplateBindings(req, cb) {
        let resp = new DescribeSecurityTemplateBindingsResponse();
        this.request("DescribeSecurityTemplateBindings", req, resp, cb);
    }

    /**
     * This API is used to delete a Layer 4 proxy instance.
     * @param {DeleteL4ProxyRequest} req
     * @param {function(string, DeleteL4ProxyResponse):void} cb
     * @public
     */
    DeleteL4Proxy(req, cb) {
        let resp = new DeleteL4ProxyResponse();
        this.request("DeleteL4Proxy", req, resp, cb);
    }

    /**
     * This API is used to bind/unbind a domain name to/from a shared CNAME. It is now only available to beta users.
     * @param {BindSharedCNAMERequest} req
     * @param {function(string, BindSharedCNAMEResponse):void} cb
     * @public
     */
    BindSharedCNAME(req, cb) {
        let resp = new BindSharedCNAMEResponse();
        this.request("BindSharedCNAME", req, resp, cb);
    }

    /**
     * This API is used to modify the working mode of configuration modules under a site. Configuration modules can enable version management mode or immediate effect mode by configuration group dimension. For details, refer to [version management](https://www.tencentcloud.com/document/product/1145/67719).
     * @param {ModifyZoneWorkModeRequest} req
     * @param {function(string, ModifyZoneWorkModeResponse):void} cb
     * @public
     */
    ModifyZoneWorkMode(req, cb) {
        let resp = new ModifyZoneWorkModeResponse();
        this.request("ModifyZoneWorkMode", req, resp, cb);
    }

    /**
     * This API is used to modify the configuration of a real-time log delivery task. It has the following limits:
<ul>
<li>The destination type (`TaskType`) of a real-time log delivery task cannot be modified;</li>
<li>The data delivery type (`LogType`) cannot be modified;</li>
<li>The data delivery region (`Area`) cannot be modified;</li>
<li>When the destination of the original real-time log delivery task is Tencent Cloud CLS, the destination details such as the log set and log topic cannot be modified.</li>
</ul>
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
     * This API is used to query service monitoring data for reasoning, supporting indicators such as CPU, memory, GPU, video memory utilization, and instance count. You can specify the time range and aggregation granularity, and query data for up to the most recent 30 days.
     * @param {DescribeInferenceServiceMonitorDataRequest} req
     * @param {function(string, DescribeInferenceServiceMonitorDataResponse):void} cb
     * @public
     */
    DescribeInferenceServiceMonitorData(req, cb) {
        let resp = new DescribeInferenceServiceMonitorDataResponse();
        this.request("DescribeInferenceServiceMonitorData", req, resp, cb);
    }

    /**
     * This API is used to query origin protection on an earlier version. EdgeOne comprehensively upgraded relevant APIs for origin protection on June 27, 2025. For details on the new version, see [DescribeOriginACL](https://intl.cloud.tencent.com/document/product/1552/120408?from_cn_redirect=1).

Note: Starting from June 27, 2025, the legacy version APIs will stop updating. New features will only be provided in the latest version APIs. To avoid data field conflicts when using legacy version APIs, it is recommended to migrate to the new version origin protection APIs as soon as possible.
     * @param {DescribeOriginProtectionRequest} req
     * @param {function(string, DescribeOriginProtectionResponse):void} cb
     * @public
     */
    DescribeOriginProtection(req, cb) {
        let resp = new DescribeOriginProtectionResponse();
        this.request("DescribeOriginProtection", req, resp, cb);
    }

    /**
     * This API is used to start or stop Layer 4 proxy forwarding rules, supporting both individual and batch operation.
     * @param {ModifyL4ProxyRulesStatusRequest} req
     * @param {function(string, ModifyL4ProxyRulesStatusResponse):void} cb
     * @public
     */
    ModifyL4ProxyRulesStatus(req, cb) {
        let resp = new ModifyL4ProxyRulesStatusResponse();
        this.request("ModifyL4ProxyRulesStatus", req, resp, cb);
    }

    /**
     * This API is used to configure the certificate of a site. You can use your own certificate or [apply for a free certificate](https://intl.cloud.tencent.com/document/product/1552/90437?from_cn_redirect=1).
To use an external certificate, upload the certificate to [SSL Certificates Console](https://console.cloud.tencent.com/certoview) first, and then input the certificate ID in this API. For details, see [Deploying Own Certificates to EdgeOne Domains](https://intl.cloud.tencent.com/document/product/1552/88874?from_cn_redirect=1).
     * @param {ModifyHostsCertificateRequest} req
     * @param {function(string, ModifyHostsCertificateResponse):void} cb
     * @public
     */
    ModifyHostsCertificate(req, cb) {
        let resp = new ModifyHostsCertificateResponse();
        this.request("ModifyHostsCertificate", req, resp, cb);
    }

    /**
     * When your plan needs to be extended, you can use this interface to renew it. Plan renewal is only supported for the Personal, Basic, and Standard Editions.
> For cost details, refer to [Plan Fees](https://intl.cloud.tencent.com/document/product/1552/94158?from_cn_redirect=1).
     * @param {RenewPlanRequest} req
     * @param {function(string, RenewPlanResponse):void} cb
     * @public
     */
    RenewPlan(req, cb) {
        let resp = new RenewPlanResponse();
        this.request("RenewPlan", req, resp, cb);
    }

    /**
     * This API is an old version. EdgeOne has fully upgraded the APIs related to the rule engine. For details, please refer to [DescribeL7AccSetting](https://intl.cloud.tencent.com/document/product/1552/115819?from_cn_redirect=1).
     * @param {DescribeZoneSettingRequest} req
     * @param {function(string, DescribeZoneSettingResponse):void} cb
     * @public
     */
    DescribeZoneSetting(req, cb) {
        let resp = new DescribeZoneSettingResponse();
        this.request("DescribeZoneSetting", req, resp, cb);
    }

    /**
     * This API is used to query API resources under a site.
     * @param {DescribeSecurityAPIResourceRequest} req
     * @param {function(string, DescribeSecurityAPIResourceResponse):void} cb
     * @public
     */
    DescribeSecurityAPIResource(req, cb) {
        let resp = new DescribeSecurityAPIResourceResponse();
        this.request("DescribeSecurityAPIResource", req, resp, cb);
    }

    /**
     * This API is used to query the results of site configuration import via API (ImportZoneConfig). This feature only supports the sites in the plans of the Standard Edition and the Enterprise Edition.
     * @param {DescribeZoneConfigImportResultRequest} req
     * @param {function(string, DescribeZoneConfigImportResultResponse):void} cb
     * @public
     */
    DescribeZoneConfigImportResult(req, cb) {
        let resp = new DescribeZoneConfigImportResultResponse();
        this.request("DescribeZoneConfigImportResult", req, resp, cb);
    }

    /**
     * This API is used to create an API service.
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
     * This API is used to query the service list for reasoning, supporting filtering by service name, service ID, and status. It returns information such as service configuration, running state, number of instances, and reasoning access address.
     * @param {DescribeInferenceServicesRequest} req
     * @param {function(string, DescribeInferenceServicesResponse):void} cb
     * @public
     */
    DescribeInferenceServices(req, cb) {
        let resp = new DescribeInferenceServicesResponse();
        this.request("DescribeInferenceServices", req, resp, cb);
    }

    /**
     * This API is on an earlier version. If you want to call it, please switch to the latest version. For details, see [CreateL4ProxyRules] (https://intl.cloud.tencent.com/document/product/1552/103416?from_cn_redirect=1).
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
     * This API is used to modify a security IP group.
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
     * This API is used to delete a site.
     * @param {DeleteZoneRequest} req
     * @param {function(string, DeleteZoneResponse):void} cb
     * @public
     */
    DeleteZone(req, cb) {
        let resp = new DeleteZoneResponse();
        this.request("DeleteZone", req, resp, cb);
    }

    /**
     * This API is used to query time series data of the layer-7 domain name business.
You can choose to perform grouping queries by specifying the query dimension <code>DimensionName</code>, returning multiple groups of time series data. For detailed directions and usage limits, see [How to Implement Group Query in a Single Call Using API](https://www.tencentcloud.com/document/product/1552/127501?from_cn_redirect=1).
     * @param {DescribeTimingL7OriginPullDataRequest} req
     * @param {function(string, DescribeTimingL7OriginPullDataResponse):void} cb
     * @public
     */
    DescribeTimingL7OriginPullData(req, cb) {
        let resp = new DescribeTimingL7OriginPullDataResponse();
        this.request("DescribeTimingL7OriginPullData", req, resp, cb);
    }

    /**
     * This API is used to apply for a free certificate. If you need to proceed with DNS delegated verification or file verification, you can call this API to initiate the certificate application and obtain the corresponding verification content based on the application method. The order for API calls is as follows:.
Step 1: Call ApplyFreeCertificate, specify the verification method for free certificate application, and obtain the verification content.
Step 2: Configure the corresponding domain as verification content.
Step 3: Call CheckFreeCertificateVerification to verify. After verification passes, the free certificate application is completed.
Step 4: Call ModifyHostsCertificate to issue a domain certificate configured to use the EdgeOne free certificate.

The application method introduction in the document: [Free Certificate Application Description](https://www.tencentcloud.com/document/product/1552/90437?from_cn_redirect=1). 
description:
- Only CNAME access mode can call this API to specify the free certificate application method. NS/DNSPod hosting access modes use automatic validation to apply for free certificates with no need to call this API.
- If you need to switch the free certificate authentication method, you can call this API again by changing the VerificationMethod field to update it.
- A domain name can only apply for one free certificate. After calling this API, the backend will trigger the free certificate application task. You need to complete the domain name verification info configuration within 2 days, then finish certificate authentication.
     * @param {ApplyFreeCertificateRequest} req
     * @param {function(string, ApplyFreeCertificateResponse):void} cb
     * @public
     */
    ApplyFreeCertificate(req, cb) {
        let resp = new ApplyFreeCertificateResponse();
        this.request("ApplyFreeCertificate", req, resp, cb);
    }

    /**
     * This API is used to query environment information in version management mode. The response includes the environment ID, type, and current effective version. The version management feature is currently undergoing beta testing and is accessible only to users on the whitelist.
     * @param {DescribeEnvironmentsRequest} req
     * @param {function(string, DescribeEnvironmentsResponse):void} cb
     * @public
     */
    DescribeEnvironments(req, cb) {
        let resp = new DescribeEnvironmentsResponse();
        this.request("DescribeEnvironments", req, resp, cb);
    }

    /**
     * The API is deprecated and will be discontinued on June 30, 2024. Please use the API [DescribeSecurityIPGroup
](https://intl.cloud.tencent.com/document/product/1552/105866?from_cn_redirect=1).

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
     * If you need to use the EdgeOne product, you must create a billing plan through this interface.
> After creating a plan, you need to complete the process of creating a site and binding the plan through [CreateZone](https://intl.cloud.tencent.com/document/product/1552/80719?from_cn_redirect=1), so that the EdgeOne can provide services properly.
     * @param {CreatePlanRequest} req
     * @param {function(string, CreatePlanResponse):void} cb
     * @public
     */
    CreatePlan(req, cb) {
        let resp = new CreatePlanResponse();
        this.request("CreatePlan", req, resp, cb);
    }

    /**
     * This API is used to view DNS record information under a site, including DNS record name, record type, and record content. It supports querying specific DNS record information by specifying filter conditions.
     * @param {DescribeDnsRecordsRequest} req
     * @param {function(string, DescribeDnsRecordsResponse):void} cb
     * @public
     */
    DescribeDnsRecords(req, cb) {
        let resp = new DescribeDnsRecordsResponse();
        this.request("DescribeDnsRecords", req, resp, cb);
    }

    /**
     * This API is used to modify site exclusive Anti-DDoS protection.
     * @param {ModifyDDoSProtectionRequest} req
     * @param {function(string, ModifyDDoSProtectionResponse):void} cb
     * @public
     */
    ModifyDDoSProtection(req, cb) {
        let resp = new ModifyDDoSProtectionResponse();
        this.request("ModifyDDoSProtection", req, resp, cb);
    }

    /**
     * This API is used to create a log analysis download task. After creation, you can query the download task via the DescribeLogAnalysisDownloadTasks API.
Note:
1. Supports up to 50 million log entries per download.
2. Log files are reserved for 3 days.
3. When multiple tasks exist at the same time, they are processed sequentially based on task creation time.
     * @param {CreateLogAnalysisDownloadTaskRequest} req
     * @param {function(string, CreateLogAnalysisDownloadTaskResponse):void} cb
     * @public
     */
    CreateLogAnalysisDownloadTask(req, cb) {
        let resp = new CreateLogAnalysisDownloadTaskResponse();
        this.request("CreateLogAnalysisDownloadTask", req, resp, cb);
    }

    /**
     * This API is used to quickly import site configuration files. After the import is initiated, the API will return the corresponding task ID. Users need to use the site configuration import result query API to obtain the execution result of this import task.
     * @param {ImportZoneConfigRequest} req
     * @param {function(string, ImportZoneConfigResponse):void} cb
     * @public
     */
    ImportZoneConfig(req, cb) {
        let resp = new ImportZoneConfigResponse();
        this.request("ImportZoneConfig", req, resp, cb);
    }

    /**
     * This API creates an access key for the multi-channel security acceleration gateway. Customers use the access key to sign requests for accessing the gateway. Each site can have only one key, which is applicable to all gateways under that site. Query the key via the DescribeMultiPathGatewaySecretKey API.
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
     * This API is used to query the time-series data of DDoS attacks.
     * @param {DescribeDDoSAttackDataRequest} req
     * @param {function(string, DescribeDDoSAttackDataResponse):void} cb
     * @public
     */
    DescribeDDoSAttackData(req, cb) {
        let resp = new DescribeDDoSAttackDataResponse();
        this.request("DescribeDDoSAttackData", req, resp, cb);
    }

    /**
     * This API is used to delete a shared CNAME. It is now only available to beta users.
     * @param {DeleteSharedCNAMERequest} req
     * @param {function(string, DeleteSharedCNAMEResponse):void} cb
     * @public
     */
    DeleteSharedCNAME(req, cb) {
        let resp = new DeleteSharedCNAMEResponse();
        this.request("DeleteSharedCNAME", req, resp, cb);
    }

    /**
     * This API is used to modify the binding relationship between edge functions and components, supporting four operation modes: bind, bind-override, unbind, and rebind. By specifying the operation type and component list, you can manage the component binding of functions.
     * @param {ModifyFunctionComponentBindingsRequest} req
     * @param {function(string, ModifyFunctionComponentBindingsResponse):void} cb
     * @public
     */
    ModifyFunctionComponentBindings(req, cb) {
        let resp = new ModifyFunctionComponentBindingsResponse();
        this.request("ModifyFunctionComponentBindings", req, resp, cb);
    }

    /**
     * This API is used to delete an inference API Token. Once deleted, the Token will expire immediately, and requests for accessing the inference service using it will no longer be accessible.
     * @param {DeleteInferenceAPITokenRequest} req
     * @param {function(string, DeleteInferenceAPITokenResponse):void} cb
     * @public
     */
    DeleteInferenceAPIToken(req, cb) {
        let resp = new DeleteInferenceAPITokenResponse();
        this.request("DeleteInferenceAPIToken", req, resp, cb);
    }

    /**
     * This API is used to query the alias domain name information list.
The feature is only supported in the enterprise plan and is currently in closed beta testing. If you need to use it, [Contact Us](https://www.tencentcloud.com/contact-us).
     * @param {DescribeAliasDomainsRequest} req
     * @param {function(string, DescribeAliasDomainsResponse):void} cb
     * @public
     */
    DescribeAliasDomains(req, cb) {
        let resp = new DescribeAliasDomainsResponse();
        this.request("DescribeAliasDomains", req, resp, cb);
    }

    /**
     * This API is used to query the component binding list of a specified edge function. It supports pagination and conditional filtering, and returns detailed information such as bound component types, variable names, and configuration parameters. Currently supported bound component types include KV namespace (kv_namespace).
     * @param {DescribeFunctionComponentBindingsRequest} req
     * @param {function(string, DescribeFunctionComponentBindingsResponse):void} cb
     * @public
     */
    DescribeFunctionComponentBindings(req, cb) {
        let resp = new DescribeFunctionComponentBindingsResponse();
        this.request("DescribeFunctionComponentBindings", req, resp, cb);
    }

    /**
     * This API is used to query a Layer 4 proxy instance list.
     * @param {DescribeL4ProxyRequest} req
     * @param {function(string, DescribeL4ProxyResponse):void} cb
     * @public
     */
    DescribeL4Proxy(req, cb) {
        let resp = new DescribeL4ProxyResponse();
        this.request("DescribeL4Proxy", req, resp, cb);
    }

    /**
     * This API is used to delete specified edge function replicas.
     * @param {DeleteFunctionReplicaRequest} req
     * @param {function(string, DeleteFunctionReplicaResponse):void} cb
     * @public
     */
    DeleteFunctionReplica(req, cb) {
        let resp = new DeleteFunctionReplicaResponse();
        this.request("DeleteFunctionReplica", req, resp, cb);
    }

    /**
     * This API is used to delete lines integrated with the multi-channel security acceleration gateway. Only custom lines support deletion.
     * @param {DeleteMultiPathGatewayLineRequest} req
     * @param {function(string, DeleteMultiPathGatewayLineResponse):void} cb
     * @public
     */
    DeleteMultiPathGatewayLine(req, cb) {
        let resp = new DeleteMultiPathGatewayLineResponse();
        this.request("DeleteMultiPathGatewayLine", req, resp, cb);
    }

    /**
     * This API is used to query billing data.
     * @param {DescribeBillingDataRequest} req
     * @param {function(string, DescribeBillingDataResponse):void} cb
     * @public
     */
    DescribeBillingData(req, cb) {
        let resp = new DescribeBillingDataResponse();
        this.request("DescribeBillingData", req, resp, cb);
    }

    /**
     * This API is used to delete the appropriate just in time transcoding template based on the unique template identifier under the site ID.
     * @param {DeleteJustInTimeTranscodeTemplatesRequest} req
     * @param {function(string, DeleteJustInTimeTranscodeTemplatesResponse):void} cb
     * @public
     */
    DeleteJustInTimeTranscodeTemplates(req, cb) {
        let resp = new DeleteJustInTimeTranscodeTemplatesResponse();
        this.request("DeleteJustInTimeTranscodeTemplates", req, resp, cb);
    }

    /**
     * This API is used to write key-value pair data to a specified namespace and supports setting expiration time. If the key already exists, it overwrites the original value. If Not Exist, it creates a new key-value pair.
     * @param {EdgeKVPutRequest} req
     * @param {function(string, EdgeKVPutResponse):void} cb
     * @public
     */
    EdgeKVPut(req, cb) {
        let resp = new EdgeKVPutResponse();
        this.request("EdgeKVPut", req, resp, cb);
    }

    /**
     * This API is used to query the logs of a designated deployment of an inference service, return log content and generation time, and support time-based range search, pagination, and sorting.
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
     * This API is used to query the health status of origin server groups under a LoadBalancer. The load balancing feature is in beta test. If you need to use it, [contact us](https://www.tencentcloud.com/contact-us).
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
