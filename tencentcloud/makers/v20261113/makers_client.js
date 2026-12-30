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
const RevealDatabaseCredentialRequest = models.RevealDatabaseCredentialRequest;
const DeleteProjectCustomDomainsRequest = models.DeleteProjectCustomDomainsRequest;
const DeleteProjectRequest = models.DeleteProjectRequest;
const RotateDatabaseCredentialResponse = models.RotateDatabaseCredentialResponse;
const DescribeDatabasesRequest = models.DescribeDatabasesRequest;
const ModifyEventSubscriptionsRequest = models.ModifyEventSubscriptionsRequest;
const CloudFunctionProjectRequestCountItem = models.CloudFunctionProjectRequestCountItem;
const DescribeProjectDatabasesRequest = models.DescribeProjectDatabasesRequest;
const BindDatabaseResponse = models.BindDatabaseResponse;
const ProjectDatabase = models.ProjectDatabase;
const CustomDomainInput = models.CustomDomainInput;
const DescribePlatformMiddlewareResponse = models.DescribePlatformMiddlewareResponse;
const DescribeZoneL7AnalysisDataResponse = models.DescribeZoneL7AnalysisDataResponse;
const BindKVNamespaceToProjectRequest = models.BindKVNamespaceToProjectRequest;
const DescribeTimingFunctionAnalysisDataResponse = models.DescribeTimingFunctionAnalysisDataResponse;
const DescribePlatformMiddlewareKvBindsRequest = models.DescribePlatformMiddlewareKvBindsRequest;
const DescribeAgentMetricsByZoneRequest = models.DescribeAgentMetricsByZoneRequest;
const DescribeProjectDatabasesResponse = models.DescribeProjectDatabasesResponse;
const DescribeTimingFunctionAnalysisDataRequest = models.DescribeTimingFunctionAnalysisDataRequest;
const RevertDeploymentRequest = models.RevertDeploymentRequest;
const AgentMetricChart = models.AgentMetricChart;
const UnbindDatabaseRequest = models.UnbindDatabaseRequest;
const DescribeCosTempTokenResponse = models.DescribeCosTempTokenResponse;
const DescribeKVRecordResponse = models.DescribeKVRecordResponse;
const CreateEventSubscriptionsResponse = models.CreateEventSubscriptionsResponse;
const Project = models.Project;
const DescribeEventSubscriptionsRequest = models.DescribeEventSubscriptionsRequest;
const DescribeKVNamespacesResponse = models.DescribeKVNamespacesResponse;
const DescribeTimingFunctionRequestCountDataResponse = models.DescribeTimingFunctionRequestCountDataResponse;
const DnsVerification = models.DnsVerification;
const PutKVRecordRequest = models.PutKVRecordRequest;
const EventSubscription = models.EventSubscription;
const DeleteTokensRequest = models.DeleteTokensRequest;
const PlatformMiddlewareKvBindItem = models.PlatformMiddlewareKvBindItem;
const CreateEnvironmentResponse = models.CreateEnvironmentResponse;
const CreateZoneCustomDomainRequest = models.CreateZoneCustomDomainRequest;
const DeleteKVNamespaceResponse = models.DeleteKVNamespaceResponse;
const DescribeEnvironmentsRequest = models.DescribeEnvironmentsRequest;
const AgentOverviewItem = models.AgentOverviewItem;
const DeletePlatformMiddlewareRequest = models.DeletePlatformMiddlewareRequest;
const DeletePlatformMiddlewareResponse = models.DeletePlatformMiddlewareResponse;
const DescribeKVKeysRequest = models.DescribeKVKeysRequest;
const DescribeCosTempTokenRequest = models.DescribeCosTempTokenRequest;
const CreateProjectRequest = models.CreateProjectRequest;
const TenantTokenData = models.TenantTokenData;
const DescribeDeploymentLogResponse = models.DescribeDeploymentLogResponse;
const ModifyDomainHttpConfigRequest = models.ModifyDomainHttpConfigRequest;
const ProjectDeployment = models.ProjectDeployment;
const CosCredentials = models.CosCredentials;
const CloudFunctionMetricsSeries = models.CloudFunctionMetricsSeries;
const CustomDomainItem = models.CustomDomainItem;
const DescribeDatabaseBindingsRequest = models.DescribeDatabaseBindingsRequest;
const CloudFunctionProjectRequestCountScope = models.CloudFunctionProjectRequestCountScope;
const DescribeKVBindingsResponse = models.DescribeKVBindingsResponse;
const L7AnalysisDataItem = models.L7AnalysisDataItem;
const AgentMetricPoint = models.AgentMetricPoint;
const DeleteEventSubscriptionsResponse = models.DeleteEventSubscriptionsResponse;
const ModifyPlatformMiddlewareRequest = models.ModifyPlatformMiddlewareRequest;
const ModifyZoneCustomDomainEnvResponse = models.ModifyZoneCustomDomainEnvResponse;
const ModifyPlatformMiddlewareEnvsResponse = models.ModifyPlatformMiddlewareEnvsResponse;
const CreateKVNamespaceResponse = models.CreateKVNamespaceResponse;
const DescribeDatabaseQuotaRequest = models.DescribeDatabaseQuotaRequest;
const CloudFunctionStatusCodePoint = models.CloudFunctionStatusCodePoint;
const DeleteProjectEnvsRequest = models.DeleteProjectEnvsRequest;
const DeleteProjectEnvsResponse = models.DeleteProjectEnvsResponse;
const DescribeDatabaseQuotaResponse = models.DescribeDatabaseQuotaResponse;
const UnbindKVNamespaceFromProjectRequest = models.UnbindKVNamespaceFromProjectRequest;
const CreateTenantTokenRequest = models.CreateTenantTokenRequest;
const DescribeProjectEnvsResponse = models.DescribeProjectEnvsResponse;
const DeleteDatabaseResponse = models.DeleteDatabaseResponse;
const KVBindingItem = models.KVBindingItem;
const DescribeCloudFunctionProjectRequestCountRequest = models.DescribeCloudFunctionProjectRequestCountRequest;
const SwitchConfig = models.SwitchConfig;
const ModifyDatabaseBindingRequest = models.ModifyDatabaseBindingRequest;
const DescribeDatabaseObjectsRequest = models.DescribeDatabaseObjectsRequest;
const MetricTypeValue = models.MetricTypeValue;
const BlockProjectResponse = models.BlockProjectResponse;
const ModifyPlatformMiddlewareKvBindsRequest = models.ModifyPlatformMiddlewareKvBindsRequest;
const BlobTimeSeriesItem = models.BlobTimeSeriesItem;
const CloudFunctionMetricsScope = models.CloudFunctionMetricsScope;
const FileVerification = models.FileVerification;
const DescribePlatformMiddlewareTokenRequest = models.DescribePlatformMiddlewareTokenRequest;
const CreateProjectResponse = models.CreateProjectResponse;
const TimingDetail = models.TimingDetail;
const CreateKVNamespaceRequest = models.CreateKVNamespaceRequest;
const DeleteProjectResponse = models.DeleteProjectResponse;
const DescribeCloudFunctionMetricsRequest = models.DescribeCloudFunctionMetricsRequest;
const DatabaseTable = models.DatabaseTable;
const CloudFunctionMemDurationPoint = models.CloudFunctionMemDurationPoint;
const ModifyEventSubscriptionsResponse = models.ModifyEventSubscriptionsResponse;
const DescribePlatformMiddlewareRequest = models.DescribePlatformMiddlewareRequest;
const ModifyPlatformMiddlewareKvBindsResponse = models.ModifyPlatformMiddlewareKvBindsResponse;
const CreateEnvironmentRequest = models.CreateEnvironmentRequest;
const CreateTenantTokenResponse = models.CreateTenantTokenResponse;
const DescribeDatabaseDetailRequest = models.DescribeDatabaseDetailRequest;
const DescribeCloudFunctionMetricsResponse = models.DescribeCloudFunctionMetricsResponse;
const PlatformMiddlewareEnvItem = models.PlatformMiddlewareEnvItem;
const DescribePlatformMiddlewareTokenResponse = models.DescribePlatformMiddlewareTokenResponse;
const CloudFunctionRequestCountPoint = models.CloudFunctionRequestCountPoint;
const ModifyPlatformMiddlewareResponse = models.ModifyPlatformMiddlewareResponse;
const DescribeDeploymentsRequest = models.DescribeDeploymentsRequest;
const DescribePlatformMiddlewareEnvsResponse = models.DescribePlatformMiddlewareEnvsResponse;
const Environment = models.Environment;
const AgentZoneProjectMetric = models.AgentZoneProjectMetric;
const DescribePlatformMiddlewareEnvsRequest = models.DescribePlatformMiddlewareEnvsRequest;
const DeleteEnvironmentResponse = models.DeleteEnvironmentResponse;
const DescribeDatabaseObjectsResponse = models.DescribeDatabaseObjectsResponse;
const CloudFunctionMaxAvgPoint = models.CloudFunctionMaxAvgPoint;
const BlockProjectRequest = models.BlockProjectRequest;
const DescribeKVBindingsRequest = models.DescribeKVBindingsRequest;
const DatabaseBinding = models.DatabaseBinding;
const PlatformMiddlewareKvBind = models.PlatformMiddlewareKvBind;
const CancelDeploymentRequest = models.CancelDeploymentRequest;
const CloudFunctionPathTopItem = models.CloudFunctionPathTopItem;
const ModifyProjectEnvsRequest = models.ModifyProjectEnvsRequest;
const DeleteKVRecordRequest = models.DeleteKVRecordRequest;
const DescribeEnvironmentsResponse = models.DescribeEnvironmentsResponse;
const NsVerification = models.NsVerification;
const DescribeBlobStatsResponse = models.DescribeBlobStatsResponse;
const ModifyDatabaseBindingResponse = models.ModifyDatabaseBindingResponse;
const DeleteProjectCustomDomainsResponse = models.DeleteProjectCustomDomainsResponse;
const ModifyPlatformMiddlewareEnvsRequest = models.ModifyPlatformMiddlewareEnvsRequest;
const CreateDeploymentResponse = models.CreateDeploymentResponse;
const CreateDeploymentRequest = models.CreateDeploymentRequest;
const DeleteDatabaseRequest = models.DeleteDatabaseRequest;
const DeleteEnvironmentRequest = models.DeleteEnvironmentRequest;
const EnvironmentEnvVar = models.EnvironmentEnvVar;
const UnbindKVNamespaceFromProjectResponse = models.UnbindKVNamespaceFromProjectResponse;
const DescribeCloudFunctionProjectRequestCountResponse = models.DescribeCloudFunctionProjectRequestCountResponse;
const ModifyZoneCustomDomainEnvRequest = models.ModifyZoneCustomDomainEnvRequest;
const DescribeTimingL7StatusCategoryDataResponse = models.DescribeTimingL7StatusCategoryDataResponse;
const ZoneDomain = models.ZoneDomain;
const ModifyDomainHttpConfigResponse = models.ModifyDomainHttpConfigResponse;
const ExecuteDatabaseStatementResponse = models.ExecuteDatabaseStatementResponse;
const CloudFunctionErrorRatePoint = models.CloudFunctionErrorRatePoint;
const CancelDeploymentResponse = models.CancelDeploymentResponse;
const DeleteEventSubscriptionsRequest = models.DeleteEventSubscriptionsRequest;
const PutKVRecordResponse = models.PutKVRecordResponse;
const DescribeKVRecordRequest = models.DescribeKVRecordRequest;
const DescribeDatabasesResponse = models.DescribeDatabasesResponse;
const RotateDatabaseCredentialRequest = models.RotateDatabaseCredentialRequest;
const ForceRedirectConfig = models.ForceRedirectConfig;
const ModifyProjectEnvsResponse = models.ModifyProjectEnvsResponse;
const ProjectEnvVar = models.ProjectEnvVar;
const DescribeDatabaseBindingsResponse = models.DescribeDatabaseBindingsResponse;
const ProjectFilter = models.ProjectFilter;
const DeleteKVNamespaceRequest = models.DeleteKVNamespaceRequest;
const BindDatabaseRequest = models.BindDatabaseRequest;
const OwnershipVerification = models.OwnershipVerification;
const CloudFunctionMetricsData = models.CloudFunctionMetricsData;
const ExecuteDatabaseStatementRequest = models.ExecuteDatabaseStatementRequest;
const DescribeZoneL7AnalysisDataRequest = models.DescribeZoneL7AnalysisDataRequest;
const Regions = models.Regions;
const DescribeProjectsRequest = models.DescribeProjectsRequest;
const DescribeKVNamespacesRequest = models.DescribeKVNamespacesRequest;
const CreateDatabaseRequest = models.CreateDatabaseRequest;
const GroupedTypeValueItem = models.GroupedTypeValueItem;
const BindKVNamespaceToProjectResponse = models.BindKVNamespaceToProjectResponse;
const DescribeProjectsResponse = models.DescribeProjectsResponse;
const DeleteTokensResponse = models.DeleteTokensResponse;
const Database = models.Database;
const RevertDeploymentResponse = models.RevertDeploymentResponse;
const ModifyProjectResponse = models.ModifyProjectResponse;
const Deployment = models.Deployment;
const AnalysisFilter = models.AnalysisFilter;
const HstsConfig = models.HstsConfig;
const KVNamespaceItem = models.KVNamespaceItem;
const DescribeDeploymentLogRequest = models.DescribeDeploymentLogRequest;
const CreateDatabaseResponse = models.CreateDatabaseResponse;
const BlobStoragePoint = models.BlobStoragePoint;
const DescribeZoneCustomDomainsResponse = models.DescribeZoneCustomDomainsResponse;
const ModifyProjectRequest = models.ModifyProjectRequest;
const ModifyEnvironmentRequest = models.ModifyEnvironmentRequest;
const DescribeKVKeysResponse = models.DescribeKVKeysResponse;
const DatabaseFilter = models.DatabaseFilter;
const DescribeBlobStatsRequest = models.DescribeBlobStatsRequest;
const MiddlewareScript = models.MiddlewareScript;
const CloudFunctionProjectRequestCountData = models.CloudFunctionProjectRequestCountData;
const RevealDatabaseCredentialResponse = models.RevealDatabaseCredentialResponse;
const DescribeTimingFunctionRequestCountDataRequest = models.DescribeTimingFunctionRequestCountDataRequest;
const DescribeDeploymentsResponse = models.DescribeDeploymentsResponse;
const EnvironmentVariableInput = models.EnvironmentVariableInput;
const DescribeZoneCustomDomainsRequest = models.DescribeZoneCustomDomainsRequest;
const DescribeProjectEnvsRequest = models.DescribeProjectEnvsRequest;
const DescribeAgentMetricsByZoneResponse = models.DescribeAgentMetricsByZoneResponse;
const DescribeDatabaseDetailResponse = models.DescribeDatabaseDetailResponse;
const DescribeEventSubscriptionsResponse = models.DescribeEventSubscriptionsResponse;
const DescribeTimingL7StatusCategoryDataRequest = models.DescribeTimingL7StatusCategoryDataRequest;
const DescribePlatformMiddlewareKvBindsResponse = models.DescribePlatformMiddlewareKvBindsResponse;
const ModifyEnvironmentResponse = models.ModifyEnvironmentResponse;
const UnbindDatabaseResponse = models.UnbindDatabaseResponse;
const CreateZoneCustomDomainResponse = models.CreateZoneCustomDomainResponse;
const EnvVar = models.EnvVar;
const DeploymentFilter = models.DeploymentFilter;
const CreateEventSubscriptionsRequest = models.CreateEventSubscriptionsRequest;
const DeleteKVRecordResponse = models.DeleteKVRecordResponse;


/**
 * makers client
 * @class
 */
class MakersClient extends AbstractClient {

    constructor(credential, region, profile) {
        super("makers.intl.tencentcloudapi.com", "2026-11-13", credential, region, profile);
    }
    
    /**
     * This API is used to bind a custom domain to a specified environment of a project.
     * @param {CreateZoneCustomDomainRequest} req
     * @param {function(string, CreateZoneCustomDomainResponse):void} cb
     * @public
     */
    CreateZoneCustomDomain(req, cb) {
        let resp = new CreateZoneCustomDomainResponse();
        this.request("CreateZoneCustomDomain", req, resp, cb);
    }

    /**
     * This API is used to delete a new KV namespace that is no longer bound to any project in a specified site. If the namespace is still bound to any project, `ResourceInUse.KVNamespaceBound` is returned, and all bindings must be removed first. The `Force` parameter is not supported, and cascading unbinding is not performed. If the namespace does not exist, an error is returned instead of treating the deletion as successful. No business fields are returned upon success.
     * @param {DeleteKVNamespaceRequest} req
     * @param {function(string, DeleteKVNamespaceResponse):void} cb
     * @public
     */
    DeleteKVNamespace(req, cb) {
        let resp = new DeleteKVNamespaceResponse();
        this.request("DeleteKVNamespace", req, resp, cb);
    }

    /**
     * This API is used to list tables and views under `public`. The database must be `READY`.
     * @param {DescribeDatabaseObjectsRequest} req
     * @param {function(string, DescribeDatabaseObjectsResponse):void} cb
     * @public
     */
    DescribeDatabaseObjects(req, cb) {
        let resp = new DescribeDatabaseObjectsResponse();
        this.request("DescribeDatabaseObjects", req, resp, cb);
    }

    /**
     * This API is used to query the time series curves of L7 status code request counts for the five categories 1XX, 2XX, 3XX, 4XX, and 5XX under a site or a specified project.
     * @param {DescribeTimingL7StatusCategoryDataRequest} req
     * @param {function(string, DescribeTimingL7StatusCategoryDataResponse):void} cb
     * @public
     */
    DescribeTimingL7StatusCategoryData(req, cb) {
        let resp = new DescribeTimingL7StatusCategoryDataResponse();
        this.request("DescribeTimingL7StatusCategoryData", req, resp, cb);
    }

    /**
     * This API is used to query the three time series curves of total requests, successful executions, and abnormal executions of edge functions under a site or project.
     * @param {DescribeTimingFunctionRequestCountDataRequest} req
     * @param {function(string, DescribeTimingFunctionRequestCountDataResponse):void} cb
     * @public
     */
    DescribeTimingFunctionRequestCountData(req, cb) {
        let resp = new DescribeTimingFunctionRequestCountDataResponse();
        this.request("DescribeTimingFunctionRequestCountData", req, resp, cb);
    }

    /**
     * This API is used to query the deployment records of a project.
     * @param {DescribeDeploymentsRequest} req
     * @param {function(string, DescribeDeploymentsResponse):void} cb
     * @public
     */
    DescribeDeployments(req, cb) {
        let resp = new DescribeDeploymentsResponse();
        this.request("DescribeDeployments", req, resp, cb);
    }

    /**
     * This API is used to paginate event subscriptions under a site. It supports filtering by project, event type, notification method, and enablement status, and returns results in ascending order by subscription ID.
     * @param {DescribeEventSubscriptionsRequest} req
     * @param {function(string, DescribeEventSubscriptionsResponse):void} cb
     * @public
     */
    DescribeEventSubscriptions(req, cb) {
        let resp = new DescribeEventSubscriptionsResponse();
        this.request("DescribeEventSubscriptions", req, resp, cb);
    }

    /**
     * This API is used to query the new KV project bindings of the current account in a specified site. If all filter conditions are omitted, all new KV bindings of the site are listed. If both NamespaceId and ProjectId are passed in, the intersection is returned. When querying by ProjectId, project validation may return ResourceNotFound.
     * @param {DescribeKVBindingsRequest} req
     * @param {function(string, DescribeKVBindingsResponse):void} cb
     * @public
     */
    DescribeKVBindings(req, cb) {
        let resp = new DescribeKVBindingsResponse();
        this.request("DescribeKVBindings", req, resp, cb);
    }

    /**
     * This API is used to list key names by page in a specified namespace, with optional prefix filtering. It does not return values. Stop paging when NextCursor is an empty string.
     * @param {DescribeKVKeysRequest} req
     * @param {function(string, DescribeKVKeysResponse):void} cb
     * @public
     */
    DescribeKVKeys(req, cb) {
        let resp = new DescribeKVKeysResponse();
        this.request("DescribeKVKeys", req, resp, cb);
    }

    /**
     * This API is used to query the list of environment variables of the platform request middleware in a specified workspace (site), in reverse chronological order by creation time. For encrypted variables, the Value is always returned as an empty string. Environment variables are injected into the env of fetch(request, env, ctx), with a maximum of 64 variables.
     * @param {DescribePlatformMiddlewareEnvsRequest} req
     * @param {function(string, DescribePlatformMiddlewareEnvsResponse):void} cb
     * @public
     */
    DescribePlatformMiddlewareEnvs(req, cb) {
        let resp = new DescribePlatformMiddlewareEnvsResponse();
        this.request("DescribePlatformMiddlewareEnvs", req, resp, cb);
    }

    /**
     * This API is used to query the upload Token for platform middleware.
     * @param {DescribePlatformMiddlewareTokenRequest} req
     * @param {function(string, DescribePlatformMiddlewareTokenResponse):void} cb
     * @public
     */
    DescribePlatformMiddlewareToken(req, cb) {
        let resp = new DescribePlatformMiddlewareTokenResponse();
        this.request("DescribePlatformMiddlewareToken", req, resp, cb);
    }

    /**
     * This API is used to query site-level KPI overviews, time series charts, and project-based paginated details for Agent calls, model calls, error rates, average latency, and Token consumption.
     * @param {DescribeAgentMetricsByZoneRequest} req
     * @param {function(string, DescribeAgentMetricsByZoneResponse):void} cb
     * @public
     */
    DescribeAgentMetricsByZone(req, cb) {
        let resp = new DescribeAgentMetricsByZoneResponse();
        this.request("DescribeAgentMetricsByZone", req, resp, cb);
    }

    /**
     * This API is used to create a deployment. When uploading artifacts, pass `Upload` for `ViaMeta` and `Provider`, and pass the path of the uploaded object for `TempBucketPath`.
     * @param {CreateDeploymentRequest} req
     * @param {function(string, CreateDeploymentResponse):void} cb
     * @public
     */
    CreateDeployment(req, cb) {
        let resp = new CreateDeploymentResponse();
        this.request("CreateDeployment", req, resp, cb);
    }

    /**
     * This API is used to modify the HTTP configuration of a domain name, including IPv6, HTTP/2, OCSP stapling, forced HTTPS redirect, and HSTS. Configuration items that are not passed in remain unchanged.
     * @param {ModifyDomainHttpConfigRequest} req
     * @param {function(string, ModifyDomainHttpConfigResponse):void} cb
     * @public
     */
    ModifyDomainHttpConfig(req, cb) {
        let resp = new ModifyDomainHttpConfigResponse();
        this.request("ModifyDomainHttpConfig", req, resp, cb);
    }

    /**
     * This API is used to unbind a custom domain from a project by domain.
     * @param {DeleteProjectCustomDomainsRequest} req
     * @param {function(string, DeleteProjectCustomDomainsResponse):void} cb
     * @public
     */
    DeleteProjectCustomDomains(req, cb) {
        let resp = new DeleteProjectCustomDomainsResponse();
        this.request("DeleteProjectCustomDomains", req, resp, cb);
    }

    /**
     * This API is used to update the key information `PUBLISHABLE_KEY` and `SECRET_KEY`. The old keys become invalid immediately after the update. The project needs to be redeployed to use the new keys, and access will be interrupted during the process.
     * @param {RotateDatabaseCredentialRequest} req
     * @param {function(string, RotateDatabaseCredentialResponse):void} cb
     * @public
     */
    RotateDatabaseCredential(req, cb) {
        let resp = new RotateDatabaseCredentialResponse();
        this.request("RotateDatabaseCredential", req, resp, cb);
    }

    /**
     * This API is used to write environment variables based on the passed-in `EnvVars`.
     * @param {ModifyProjectEnvsRequest} req
     * @param {function(string, ModifyProjectEnvsResponse):void} cb
     * @public
     */
    ModifyProjectEnvs(req, cb) {
        let resp = new ModifyProjectEnvsResponse();
        this.request("ModifyProjectEnvs", req, resp, cb);
    }

    /**
     * This API is used to modify the alias of an existing binding. If the alias remains unchanged, the operation succeeds directly. If the binding does not exist, `ResourceNotFound` is returned.
     * @param {ModifyDatabaseBindingRequest} req
     * @param {function(string, ModifyDatabaseBindingResponse):void} cb
     * @public
     */
    ModifyDatabaseBinding(req, cb) {
        let resp = new ModifyDatabaseBindingResponse();
        this.request("ModifyDatabaseBinding", req, resp, cb);
    }

    /**
     * This API is used to delete a single record by its full key name. No business fields are returned upon success. If the key is confirmed not to exist, the operation is also considered successful. However, if the namespace does not exist, you do not have the required permissions, or a service error occurs, the operation is not considered successful.
     * @param {DeleteKVRecordRequest} req
     * @param {function(string, DeleteKVRecordResponse):void} cb
     * @public
     */
    DeleteKVRecord(req, cb) {
        let resp = new DeleteKVRecordResponse();
        this.request("DeleteKVRecord", req, resp, cb);
    }

    /**
     * This API is used to query project environment variables. If `Env` is not passed in, variables in all scopes are returned.
     * @param {DescribeProjectEnvsRequest} req
     * @param {function(string, DescribeProjectEnvsResponse):void} cb
     * @public
     */
    DescribeProjectEnvs(req, cb) {
        let resp = new DescribeProjectEnvsResponse();
        this.request("DescribeProjectEnvs", req, resp, cb);
    }

    /**
     * This API is used to query the read/write request counts, upstream/downstream traffic time series, and storage capacity snapshot curves of blobs under a site or a specified project.
     * @param {DescribeBlobStatsRequest} req
     * @param {function(string, DescribeBlobStatsResponse):void} cb
     * @public
     */
    DescribeBlobStats(req, cb) {
        let resp = new DescribeBlobStatsResponse();
        this.request("DescribeBlobStats", req, resp, cb);
    }

    /**
     * This API is used to modify the name, associated branch, auto-deployment switch, or environment-specific environment variables of a project environment. The environment is located by `ProjectId` + `Slug`, and `Slug` cannot be modified. The names of built-in environments (`Production` and `Preview`) cannot be modified. `Production` is always automatically deployed, and `AutoDeploy` does not take effect for it. When `EnvVars` is passed in, all environment variables visible in this environment are replaced.
     * @param {ModifyEnvironmentRequest} req
     * @param {function(string, ModifyEnvironmentResponse):void} cb
     * @public
     */
    ModifyEnvironment(req, cb) {
        let resp = new ModifyEnvironmentResponse();
        this.request("ModifyEnvironment", req, resp, cb);
    }

    /**
     * This API is used to cancel a deployment in the `Pending` or `Process` state.
     * @param {CancelDeploymentRequest} req
     * @param {function(string, CancelDeploymentResponse):void} cb
     * @public
     */
    CancelDeployment(req, cb) {
        let resp = new CancelDeploymentResponse();
        this.request("CancelDeployment", req, resp, cb);
    }

    /**
     * This API is used to create a new KV namespace in an explicitly specified site and return its `NamespaceId`. `NamespaceId` cannot be passed in during creation.
     * @param {CreateKVNamespaceRequest} req
     * @param {function(string, CreateKVNamespaceResponse):void} cb
     * @public
     */
    CreateKVNamespace(req, cb) {
        let resp = new CreateKVNamespaceResponse();
        this.request("CreateKVNamespace", req, resp, cb);
    }

    /**
     * This API is used to query the KV namespace binding list of the platform request middleware in a specified workspace (site). The bound variable names are injected into the runtime as global variables with the js_binding prefix for middleware scripts to call KV methods. The NamespaceId is the OeKvNsId used in other KV APIs.
     * @param {DescribePlatformMiddlewareKvBindsRequest} req
     * @param {function(string, DescribePlatformMiddlewareKvBindsResponse):void} cb
     * @public
     */
    DescribePlatformMiddlewareKvBinds(req, cb) {
        let resp = new DescribePlatformMiddlewareKvBindsResponse();
        this.request("DescribePlatformMiddlewareKvBinds", req, resp, cb);
    }

    /**
     * This API is used to query the total number of cloud function or Agent requests for each project under a site within a specified time range, and return up to 1,000 projects in descending order by request count.
     * @param {DescribeCloudFunctionProjectRequestCountRequest} req
     * @param {function(string, DescribeCloudFunctionProjectRequestCountResponse):void} cb
     * @public
     */
    DescribeCloudFunctionProjectRequestCount(req, cb) {
        let resp = new DescribeCloudFunctionProjectRequestCountResponse();
        this.request("DescribeCloudFunctionProjectRequestCount", req, resp, cb);
    }

    /**
     * This API is used to query the time series data of cloud function or Agent invocations, execution duration, memory usage, resource usage, status code distribution, error rate, and Top paths.
     * @param {DescribeCloudFunctionMetricsRequest} req
     * @param {function(string, DescribeCloudFunctionMetricsResponse):void} cb
     * @public
     */
    DescribeCloudFunctionMetrics(req, cb) {
        let resp = new DescribeCloudFunctionMetricsResponse();
        this.request("DescribeCloudFunctionMetrics", req, resp, cb);
    }

    /**
     * This API is used to perform PostgreSQL database management operations through the customer's own admin account.
     * @param {ExecuteDatabaseStatementRequest} req
     * @param {function(string, ExecuteDatabaseStatementResponse):void} cb
     * @public
     */
    ExecuteDatabaseStatement(req, cb) {
        let resp = new ExecuteDatabaseStatementResponse();
        this.request("ExecuteDatabaseStatement", req, resp, cb);
    }

    /**
     * This API is used to modify the project name and build configuration. Fields that are not passed retain their original values.
     * @param {ModifyProjectRequest} req
     * @param {function(string, ModifyProjectResponse):void} cb
     * @public
     */
    ModifyProject(req, cb) {
        let resp = new ModifyProjectResponse();
        this.request("ModifyProject", req, resp, cb);
    }

    /**
     * This API is used to write a single text record. If the key already exists, its value is overwritten. Setting an expiration time is not supported. Storage capacity limits only block writes. If the write operation quota is also reached, LimitExceeded.CreateKvStorageQuotaExceeded is returned first. No business fields are returned on success.
     * @param {PutKVRecordRequest} req
     * @param {function(string, PutKVRecordResponse):void} cb
     * @public
     */
    PutKVRecord(req, cb) {
        let resp = new PutKVRecordResponse();
        this.request("PutKVRecord", req, resp, cb);
    }

    /**
     * This API is used to issue a sub API Token for a tenant (Type is tenant). A sub Token can only access projects with the same TenantId. A tenant can have only one sub Token. Issuing it again renews it based on the new Expired value and returns the same Token. You can delete it by TenantId using the DeleteTokens API.
     * @param {CreateTenantTokenRequest} req
     * @param {function(string, CreateTenantTokenResponse):void} cb
     * @public
     */
    CreateTenantToken(req, cb) {
        let resp = new CreateTenantTokenResponse();
        this.request("CreateTenantToken", req, resp, cb);
    }

    /**
     * This API is used to bind a new KV namespace under the current account and site to a live project at the same site by variable name. Old KV namespaces are not accepted. No business fields are returned on success.
     * @param {BindKVNamespaceToProjectRequest} req
     * @param {function(string, BindKVNamespaceToProjectResponse):void} cb
     * @public
     */
    BindKVNamespaceToProject(req, cb) {
        let resp = new BindKVNamespaceToProjectResponse();
        this.request("BindKVNamespaceToProject", req, resp, cb);
    }

    /**
     * This API is used to create a platform-managed PostgreSQL instance. It is completed synchronously, and Status is READY on success. Use DatabaseRegion instead of the common parameter Region for the database region. You can optionally bind it to a project after it is ready.
     * @param {CreateDatabaseRequest} req
     * @param {function(string, CreateDatabaseResponse):void} cb
     * @public
     */
    CreateDatabase(req, cb) {
        let resp = new CreateDatabaseResponse();
        this.request("CreateDatabase", req, resp, cb);
    }

    /**
     * This API is used to create an event subscription at a site. When events such as project deployment, project changes, and domain changes occur, notifications are pushed according to the notification method. Only one subscription can be created for each notification method at each site. For the Webhook method, you need to provide a push URL. When pushing, the WebhookToken is used by the receiver to verify the source. If it is not specified, it is automatically generated.
     * @param {CreateEventSubscriptionsRequest} req
     * @param {function(string, CreateEventSubscriptionsResponse):void} cb
     * @public
     */
    CreateEventSubscriptions(req, cb) {
        let resp = new CreateEventSubscriptionsResponse();
        this.request("CreateEventSubscriptions", req, resp, cb);
    }

    /**
     * This API is used to obtain the COS bucket, region, target path, and temporary credentials for uploading artifacts.
     * @param {DescribeCosTempTokenRequest} req
     * @param {function(string, DescribeCosTempTokenResponse):void} cb
     * @public
     */
    DescribeCosTempToken(req, cb) {
        let resp = new DescribeCosTempTokenResponse();
        this.request("DescribeCosTempToken", req, resp, cb);
    }

    /**
     * This API is used to query the account database quota. Used counts undeleted databases by AppId. Limit is determined by the input parameter Plan, and defaults to plan-free.
     * @param {DescribeDatabaseQuotaRequest} req
     * @param {function(string, DescribeDatabaseQuotaResponse):void} cb
     * @public
     */
    DescribeDatabaseQuota(req, cb) {
        let resp = new DescribeDatabaseQuotaResponse();
        this.request("DescribeDatabaseQuota", req, resp, cb);
    }

    /**
     * This API is used to return the access URL of build logs.
     * @param {DescribeDeploymentLogRequest} req
     * @param {function(string, DescribeDeploymentLogResponse):void} cb
     * @public
     */
    DescribeDeploymentLog(req, cb) {
        let resp = new DescribeDeploymentLogResponse();
        this.request("DescribeDeploymentLog", req, resp, cb);
    }

    /**
     * This API is used to deliver the pk_, sk_, and URL of the Data API. The database must be READY. Scope only accepts authenticator. The database password is not returned.
     * @param {RevealDatabaseCredentialRequest} req
     * @param {function(string, RevealDatabaseCredentialResponse):void} cb
     * @public
     */
    RevealDatabaseCredential(req, cb) {
        let resp = new RevealDatabaseCredentialResponse();
        this.request("RevealDatabaseCredential", req, resp, cb);
    }

    /**
     * This API is used to delete environment variables by EnvVars. Matching is performed by Id or Key. Value is required but not used for matching, and any value can be passed.
     * @param {DeleteProjectEnvsRequest} req
     * @param {function(string, DeleteProjectEnvsResponse):void} cb
     * @public
     */
    DeleteProjectEnvs(req, cb) {
        let resp = new DeleteProjectEnvsResponse();
        this.request("DeleteProjectEnvs", req, resp, cb);
    }

    /**
     * This API is used to query Makers site-level L7 access time series data (traffic, requests, and bandwidth). The usage of wildcard domains and non-wildcard domains is automatically merged in the backend.
     * @param {DescribeZoneL7AnalysisDataRequest} req
     * @param {function(string, DescribeZoneL7AnalysisDataResponse):void} cb
     * @public
     */
    DescribeZoneL7AnalysisData(req, cb) {
        let resp = new DescribeZoneL7AnalysisDataResponse();
        this.request("DescribeZoneL7AnalysisData", req, resp, cb);
    }

    /**
     * This API is used to query platform request middleware.
     * @param {DescribePlatformMiddlewareRequest} req
     * @param {function(string, DescribePlatformMiddlewareResponse):void} cb
     * @public
     */
    DescribePlatformMiddleware(req, cb) {
        let resp = new DescribePlatformMiddlewareResponse();
        this.request("DescribePlatformMiddleware", req, resp, cb);
    }

    /**
     * This API is used to query environments in a project, including the built-in Production and Preview environments and custom environments.
     * @param {DescribeEnvironmentsRequest} req
     * @param {function(string, DescribeEnvironmentsResponse):void} cb
     * @public
     */
    DescribeEnvironments(req, cb) {
        let resp = new DescribeEnvironmentsResponse();
        this.request("DescribeEnvironments", req, resp, cb);
    }

    /**
     * This API is used to bind a READY database to a project in the same site. On the next deployment, {Alias}_URL, {Alias}_PUBLISHABLE_KEY, and {Alias}_SECRET_KEY are injected by alias. The default alias is MY_PG.
     * @param {BindDatabaseRequest} req
     * @param {function(string, BindDatabaseResponse):void} cb
     * @public
     */
    BindDatabase(req, cb) {
        let resp = new BindDatabaseResponse();
        this.request("BindDatabase", req, resp, cb);
    }

    /**
     * This API is used to modify platform request middleware.
This API cannot be used to directly upload files or code content. The correct steps are as follows:

1. Use DescribePlatformMiddlewareToken to query the Tencent Cloud COS temporary key.
2. Use the temporary key obtained in step 1 to upload the middleware content to the platform COS bucket.
3. Call this API and pass in the SourceKey and FileName returned by DescribePlatformMiddlewareToken.

Otherwise, this API reports an error.
     * @param {ModifyPlatformMiddlewareRequest} req
     * @param {function(string, ModifyPlatformMiddlewareResponse):void} cb
     * @public
     */
    ModifyPlatformMiddleware(req, cb) {
        let resp = new ModifyPlatformMiddlewareResponse();
        this.request("ModifyPlatformMiddleware", req, resp, cb);
    }

    /**
     * This API is used to query a single platform-managed PostgreSQL. If it does not exist or does not belong to the current account, InvalidParameter is returned.
     * @param {DescribeDatabaseDetailRequest} req
     * @param {function(string, DescribeDatabaseDetailResponse):void} cb
     * @public
     */
    DescribeDatabaseDetail(req, cb) {
        let resp = new DescribeDatabaseDetailResponse();
        this.request("DescribeDatabaseDetail", req, resp, cb);
    }

    /**
     * This API is used to query the custom domain names and preset domain names of a project under a site.
     * @param {DescribeZoneCustomDomainsRequest} req
     * @param {function(string, DescribeZoneCustomDomainsResponse):void} cb
     * @public
     */
    DescribeZoneCustomDomains(req, cb) {
        let resp = new DescribeZoneCustomDomainsResponse();
        this.request("DescribeZoneCustomDomains", req, resp, cb);
    }

    /**
     * This API is used to create a custom environment (Custom type) for a project. You can specify the environment Slug, associated Git branch, auto-deployment switch, and environment-specific environment variables. The number of custom environments is limited by the site plan, and the free plan does not support them. Branch rules cannot overlap with those of other environments in the project.
     * @param {CreateEnvironmentRequest} req
     * @param {function(string, CreateEnvironmentResponse):void} cb
     * @public
     */
    CreateEnvironment(req, cb) {
        let resp = new CreateEnvironmentResponse();
        this.request("CreateEnvironment", req, resp, cb);
    }

    /**
     * This API is used to read a single record by its full key name. Found=false and Value=null are returned only when the key is confirmed not to exist. A lack of permissions, a nonexistent namespace, or a service error is not considered a missing key.
     * @param {DescribeKVRecordRequest} req
     * @param {function(string, DescribeKVRecordResponse):void} cb
     * @public
     */
    DescribeKVRecord(req, cb) {
        let resp = new DescribeKVRecordResponse();
        this.request("DescribeKVRecord", req, resp, cb);
    }

    /**
     * This API is used to query the new KV namespaces of the current account under a specified site. If all filters are omitted, all new KV namespaces under the site are listed. If both NamespaceId and Name are specified, the intersection is returned. Name must be an exact match, and LIKE fuzzy matching is not supported.
     * @param {DescribeKVNamespacesRequest} req
     * @param {function(string, DescribeKVNamespacesResponse):void} cb
     * @public
     */
    DescribeKVNamespaces(req, cb) {
        let resp = new DescribeKVNamespacesResponse();
        this.request("DescribeKVNamespaces", req, resp, cb);
    }

    /**
     * This API is used to modify the project scope, event types, push URL, authentication Token, or enablement status of an existing event subscription under a site. The subscription is located by SubscriptionId, and the notification method cannot be modified. Fields that are not passed in remain unchanged. If ProjectIds or EventTypes are passed in, they are replaced as a whole. At least one modifiable field must be passed in.
     * @param {ModifyEventSubscriptionsRequest} req
     * @param {function(string, ModifyEventSubscriptionsResponse):void} cb
     * @public
     */
    ModifyEventSubscriptions(req, cb) {
        let resp = new ModifyEventSubscriptionsResponse();
        this.request("ModifyEventSubscriptions", req, resp, cb);
    }

    /**
     * This API is used to unbind a new KV namespace from a project under a specified site. If both are still valid, repeated unbinding succeeds even if the binding no longer exists. Project validation may return ResourceNotFound. Unbinding only modifies the management plane configuration and does not revoke access rights of deployed versions in real time. The change takes effect only after the original deployment is redeployed or the related configuration is refreshed. No business fields are returned on success.
     * @param {UnbindKVNamespaceFromProjectRequest} req
     * @param {function(string, UnbindKVNamespaceFromProjectResponse):void} cb
     * @public
     */
    UnbindKVNamespaceFromProject(req, cb) {
        let resp = new UnbindKVNamespaceFromProjectResponse();
        this.request("UnbindKVNamespaceFromProject", req, resp, cb);
    }

    /**
     * This API is used to delete platform request middleware.
     * @param {DeletePlatformMiddlewareRequest} req
     * @param {function(string, DeletePlatformMiddlewareResponse):void} cb
     * @public
     */
    DeletePlatformMiddleware(req, cb) {
        let resp = new DeletePlatformMiddlewareResponse();
        this.request("DeletePlatformMiddleware", req, resp, cb);
    }

    /**
     * This API is used to delete a custom environment of a project. Built-in environments (Production and Preview) cannot be deleted. After deletion, the deployment records under this environment are moved to the Preview environment. Environment variables that apply only to this environment are deleted, and for variables shared by multiple environments, only the scope of this environment is removed.
     * @param {DeleteEnvironmentRequest} req
     * @param {function(string, DeleteEnvironmentResponse):void} cb
     * @public
     */
    DeleteEnvironment(req, cb) {
        let resp = new DeleteEnvironmentResponse();
        this.request("DeleteEnvironment", req, resp, cb);
    }

    /**
     * This API is used to delete a binding between a database and a project. It does not delete the database or the project. If the binding does not exist, ResourceNotFound is returned.
     * @param {UnbindDatabaseRequest} req
     * @param {function(string, UnbindDatabaseResponse):void} cb
     * @public
     */
    UnbindDatabase(req, cb) {
        let resp = new UnbindDatabaseResponse();
        this.request("UnbindDatabase", req, resp, cb);
    }

    /**
     * This API is used to ban or unban projects and domains under the specified site of the current account. Status supports Ban or Normal.
     * @param {BlockProjectRequest} req
     * @param {function(string, BlockProjectResponse):void} cb
     * @public
     */
    BlockProject(req, cb) {
        let resp = new BlockProjectResponse();
        this.request("BlockProject", req, resp, cb);
    }

    /**
     * This API is used to delete event subscriptions under a site in batches. A maximum of 100 subscriptions can be deleted at a time, and duplicate IDs are automatically deduplicated. If any subscription does not exist or does not belong to the site, the entire batch is not deleted and an error is returned.
     * @param {DeleteEventSubscriptionsRequest} req
     * @param {function(string, DeleteEventSubscriptionsResponse):void} cb
     * @public
     */
    DeleteEventSubscriptions(req, cb) {
        let resp = new DeleteEventSubscriptionsResponse();
        this.request("DeleteEventSubscriptions", req, resp, cb);
    }

    /**
     * This API is used to delete a platform-managed PostgreSQL database. If the database is already in the DELETED state, the deletion succeeds directly. If it is in the MIGRATING state, the deletion is rejected.
     * @param {DeleteDatabaseRequest} req
     * @param {function(string, DeleteDatabaseResponse):void} cb
     * @public
     */
    DeleteDatabase(req, cb) {
        let resp = new DeleteDatabaseResponse();
        this.request("DeleteDatabase", req, resp, cb);
    }

    /**
     * This API is used to list the databases that are not deleted under the specified AppId, in descending order by creation time. If PageSize is not specified, all databases are returned.
     * @param {DescribeDatabasesRequest} req
     * @param {function(string, DescribeDatabasesResponse):void} cb
     * @public
     */
    DescribeDatabases(req, cb) {
        let resp = new DescribeDatabasesResponse();
        this.request("DescribeDatabases", req, resp, cb);
    }

    /**
     * This API is used to query projects under a site by page. Offset is the page offset, and the backend skips Offset * Limit items.
     * @param {DescribeProjectsRequest} req
     * @param {function(string, DescribeProjectsResponse):void} cb
     * @public
     */
    DescribeProjects(req, cb) {
        let resp = new DescribeProjectsResponse();
        this.request("DescribeProjects", req, resp, cb);
    }

    /**
     * This API is used to switch the production environment to a specified historical deployment. The preset domain and the Production custom domain point to it, and it is set as the current production version. You can only switch to a deployment whose Env is Production and Status is Success. Otherwise, ResourceNotFound is returned.
     * @param {RevertDeploymentRequest} req
     * @param {function(string, RevertDeploymentResponse):void} cb
     * @public
     */
    RevertDeployment(req, cb) {
        let resp = new RevertDeploymentResponse();
        this.request("RevertDeployment", req, resp, cb);
    }

    /**
     * This API is used to create a project. When uploading artifacts, pass `Upload` for `Provider` and `Custom` for `Channel`.
     * @param {CreateProjectRequest} req
     * @param {function(string, CreateProjectResponse):void} cb
     * @public
     */
    CreateProject(req, cb) {
        let resp = new CreateProjectResponse();
        this.request("CreateProject", req, resp, cb);
    }

    /**
     * This API is used to switch a bound custom domain to another environment.
     * @param {ModifyZoneCustomDomainEnvRequest} req
     * @param {function(string, ModifyZoneCustomDomainEnvResponse):void} cb
     * @public
     */
    ModifyZoneCustomDomainEnv(req, cb) {
        let resp = new ModifyZoneCustomDomainEnvResponse();
        this.request("ModifyZoneCustomDomainEnv", req, resp, cb);
    }

    /**
     * This API is used to fully overwrite the environment variables of the platform request middleware for the site based on the complete target list, with a maximum of 64 items. Variables that are not passed in will be deleted. After a successful save, if the middleware has been published, the original text will be re-read from COS and the js_mod will be recompiled and delivered, without refreshing the wildcard domain. On success, the same Envs structure as the query API is returned.
     * @param {ModifyPlatformMiddlewareEnvsRequest} req
     * @param {function(string, ModifyPlatformMiddlewareEnvsResponse):void} cb
     * @public
     */
    ModifyPlatformMiddlewareEnvs(req, cb) {
        let resp = new ModifyPlatformMiddlewareEnvsResponse();
        this.request("ModifyPlatformMiddlewareEnvs", req, resp, cb);
    }

    /**
     * This API is used to list the libraries bound to a project in descending order by binding time. Deleted libraries are not displayed.
     * @param {DescribeProjectDatabasesRequest} req
     * @param {function(string, DescribeProjectDatabasesResponse):void} cb
     * @public
     */
    DescribeProjectDatabases(req, cb) {
        let resp = new DescribeProjectDatabasesResponse();
        this.request("DescribeProjectDatabases", req, resp, cb);
    }

    /**
     * This API is used to delete a project. In-progress builds prevent the deletion.
     * @param {DeleteProjectRequest} req
     * @param {function(string, DeleteProjectResponse):void} cb
     * @public
     */
    DeleteProject(req, cb) {
        let resp = new DeleteProjectResponse();
        this.request("DeleteProject", req, resp, cb);
    }

    /**
     * This API is used to list the projects bound to a library in descending order by binding time.
     * @param {DescribeDatabaseBindingsRequest} req
     * @param {function(string, DescribeDatabaseBindingsResponse):void} cb
     * @public
     */
    DescribeDatabaseBindings(req, cb) {
        let resp = new DescribeDatabaseBindingsResponse();
        this.request("DescribeDatabaseBindings", req, resp, cb);
    }

    /**
     * This API is used to delete an API token by TokenId, or revoke all sub-tokens under a tenant by TenantId. At least one of TokenIds and TenantId must be passed. If no matching token is found, FailedOperation is returned.
     * @param {DeleteTokensRequest} req
     * @param {function(string, DeleteTokensResponse):void} cb
     * @public
     */
    DeleteTokens(req, cb) {
        let resp = new DeleteTokensResponse();
        this.request("DeleteTokens", req, resp, cb);
    }

    /**
     * This API is used to query the execution count, CPU time, wall-clock time, and percentile time series data of edge functions under a site or project.
     * @param {DescribeTimingFunctionAnalysisDataRequest} req
     * @param {function(string, DescribeTimingFunctionAnalysisDataResponse):void} cb
     * @public
     */
    DescribeTimingFunctionAnalysisData(req, cb) {
        let resp = new DescribeTimingFunctionAnalysisDataResponse();
        this.request("DescribeTimingFunctionAnalysisData", req, resp, cb);
    }

    /**
     * This API is used to fully overwrite the KV bindings of the platform request middleware for the site based on the complete target list, and refresh all platform wildcard domains of the site. Pass an empty array to clear all bindings. A namespace can be bound only once in the same site, and variable names cannot be duplicated.
     * @param {ModifyPlatformMiddlewareKvBindsRequest} req
     * @param {function(string, ModifyPlatformMiddlewareKvBindsResponse):void} cb
     * @public
     */
    ModifyPlatformMiddlewareKvBinds(req, cb) {
        let resp = new ModifyPlatformMiddlewareKvBindsResponse();
        this.request("ModifyPlatformMiddlewareKvBinds", req, resp, cb);
    }


}
module.exports = MakersClient;
