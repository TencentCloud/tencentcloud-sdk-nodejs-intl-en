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
const RevertDeploymentResponse = models.RevertDeploymentResponse;
const CreateEnvironmentRequest = models.CreateEnvironmentRequest;
const CreateTenantTokenResponse = models.CreateTenantTokenResponse;
const DescribeDatabaseDetailRequest = models.DescribeDatabaseDetailRequest;
const DescribeCloudFunctionMetricsResponse = models.DescribeCloudFunctionMetricsResponse;
const DescribePlatformMiddlewareTokenResponse = models.DescribePlatformMiddlewareTokenResponse;
const CloudFunctionRequestCountPoint = models.CloudFunctionRequestCountPoint;
const ModifyPlatformMiddlewareResponse = models.ModifyPlatformMiddlewareResponse;
const DescribeDeploymentsRequest = models.DescribeDeploymentsRequest;
const Environment = models.Environment;
const AgentZoneProjectMetric = models.AgentZoneProjectMetric;
const ModifyEnvironmentRequest = models.ModifyEnvironmentRequest;
const DeleteEnvironmentResponse = models.DeleteEnvironmentResponse;
const DescribeDatabaseObjectsResponse = models.DescribeDatabaseObjectsResponse;
const CloudFunctionMaxAvgPoint = models.CloudFunctionMaxAvgPoint;
const BlockProjectRequest = models.BlockProjectRequest;
const DescribeKVBindingsRequest = models.DescribeKVBindingsRequest;
const DatabaseBinding = models.DatabaseBinding;
const CancelDeploymentRequest = models.CancelDeploymentRequest;
const CloudFunctionPathTopItem = models.CloudFunctionPathTopItem;
const ModifyProjectEnvsRequest = models.ModifyProjectEnvsRequest;
const DeleteKVRecordRequest = models.DeleteKVRecordRequest;
const DescribeEnvironmentsResponse = models.DescribeEnvironmentsResponse;
const NsVerification = models.NsVerification;
const DescribeBlobStatsResponse = models.DescribeBlobStatsResponse;
const ModifyDatabaseBindingResponse = models.ModifyDatabaseBindingResponse;
const DeleteProjectCustomDomainsResponse = models.DeleteProjectCustomDomainsResponse;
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
const ModifyZoneCustomDomainEnvResponse = models.ModifyZoneCustomDomainEnvResponse;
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
     * Bind a custom domain name to a specified environment of a project.
     * @param {CreateZoneCustomDomainRequest} req
     * @param {function(string, CreateZoneCustomDomainResponse):void} cb
     * @public
     */
    CreateZoneCustomDomain(req, cb) {
        let resp = new CreateZoneCustomDomainResponse();
        this.request("CreateZoneCustomDomain", req, resp, cb);
    }

    /**
     * This API is used to delete a new KV namespace that is not bound to any project in the specified site. If the namespace is still bound to any project, `ResourceInUse.KVNamespaceBound` is returned, and all bindings must be removed first. The `Force` parameter is not supported, and cascading unbinding is not performed. If the namespace does not exist, an error is returned instead of treating the deletion as successful. No business fields are returned upon success.
     * @param {DeleteKVNamespaceRequest} req
     * @param {function(string, DeleteKVNamespaceResponse):void} cb
     * @public
     */
    DeleteKVNamespace(req, cb) {
        let resp = new DeleteKVNamespaceResponse();
        this.request("DeleteKVNamespace", req, resp, cb);
    }

    /**
     * This API is used to list tables and views under the public schema. The database must be in the READY state.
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
     * Query deployment records of a project.
     * @param {DescribeDeploymentsRequest} req
     * @param {function(string, DescribeDeploymentsResponse):void} cb
     * @public
     */
    DescribeDeployments(req, cb) {
        let resp = new DescribeDeploymentsResponse();
        this.request("DescribeDeployments", req, resp, cb);
    }

    /**
     * This API is used to query event subscriptions under a site with pagination. It supports filtering by project, event type, notification method, and enablement status, and returns results in ascending order by subscription ID.
     * @param {DescribeEventSubscriptionsRequest} req
     * @param {function(string, DescribeEventSubscriptionsResponse):void} cb
     * @public
     */
    DescribeEventSubscriptions(req, cb) {
        let resp = new DescribeEventSubscriptionsResponse();
        this.request("DescribeEventSubscriptions", req, resp, cb);
    }

    /**
     * This API is used to query the new KV project bindings of the current account in the specified site. If all filter conditions are omitted, all new KV bindings in the site are listed. If both `NamespaceId` and `ProjectId` are specified, the intersection is returned. When querying by `ProjectId`, project validation may return `ResourceNotFound`.
     * @param {DescribeKVBindingsRequest} req
     * @param {function(string, DescribeKVBindingsResponse):void} cb
     * @public
     */
    DescribeKVBindings(req, cb) {
        let resp = new DescribeKVBindingsResponse();
        this.request("DescribeKVBindings", req, resp, cb);
    }

    /**
     * This API is used to list key names by page in a specified namespace, with optional prefix filtering. Values are not returned. Stop paging when `NextCursor` is an empty string.
     * @param {DescribeKVKeysRequest} req
     * @param {function(string, DescribeKVKeysResponse):void} cb
     * @public
     */
    DescribeKVKeys(req, cb) {
        let resp = new DescribeKVKeysResponse();
        this.request("DescribeKVKeys", req, resp, cb);
    }

    /**
     * This API is used to query the upload Token of the platform middleware.
     * @param {DescribePlatformMiddlewareTokenRequest} req
     * @param {function(string, DescribePlatformMiddlewareTokenResponse):void} cb
     * @public
     */
    DescribePlatformMiddlewareToken(req, cb) {
        let resp = new DescribePlatformMiddlewareTokenResponse();
        this.request("DescribePlatformMiddlewareToken", req, resp, cb);
    }

    /**
     * This API is used to query site-level Agent invocations, model invocations, error rate, average latency, Token consumption KPI overview, time series charts, and paginated details by project.
     * @param {DescribeAgentMetricsByZoneRequest} req
     * @param {function(string, DescribeAgentMetricsByZoneResponse):void} cb
     * @public
     */
    DescribeAgentMetricsByZone(req, cb) {
        let resp = new DescribeAgentMetricsByZoneResponse();
        this.request("DescribeAgentMetricsByZone", req, resp, cb);
    }

    /**
     * This API is used to create a deployment. When uploading an artifact, pass Upload for ViaMeta and Provider, and pass the path of the uploaded object for TempBucketPath.
     * @param {CreateDeploymentRequest} req
     * @param {function(string, CreateDeploymentResponse):void} cb
     * @public
     */
    CreateDeployment(req, cb) {
        let resp = new CreateDeploymentResponse();
        this.request("CreateDeployment", req, resp, cb);
    }

    /**
     * Unbind a custom domain name from a project by domain name.
     * @param {DeleteProjectCustomDomainsRequest} req
     * @param {function(string, DeleteProjectCustomDomainsResponse):void} cb
     * @public
     */
    DeleteProjectCustomDomains(req, cb) {
        let resp = new DeleteProjectCustomDomainsResponse();
        this.request("DeleteProjectCustomDomains", req, resp, cb);
    }

    /**
     * This API is used to update the key information PUBLISHABLE_KEY and SECRET_KEY. The old keys become invalid immediately after the update. The project needs to be redeployed to use the new keys, and access will be interrupted during the process.
     * @param {RotateDatabaseCredentialRequest} req
     * @param {function(string, RotateDatabaseCredentialResponse):void} cb
     * @public
     */
    RotateDatabaseCredential(req, cb) {
        let resp = new RotateDatabaseCredentialResponse();
        this.request("RotateDatabaseCredential", req, resp, cb);
    }

    /**
     * Write environment variables based on the passed-in EnvVars.
     * @param {ModifyProjectEnvsRequest} req
     * @param {function(string, ModifyProjectEnvsResponse):void} cb
     * @public
     */
    ModifyProjectEnvs(req, cb) {
        let resp = new ModifyProjectEnvsResponse();
        this.request("ModifyProjectEnvs", req, resp, cb);
    }

    /**
     * This API is used to modify the alias of an existing binding. If the alias remains unchanged, the operation succeeds directly. If the binding does not exist, ResourceNotFound is returned.
     * @param {ModifyDatabaseBindingRequest} req
     * @param {function(string, ModifyDatabaseBindingResponse):void} cb
     * @public
     */
    ModifyDatabaseBinding(req, cb) {
        let resp = new ModifyDatabaseBindingResponse();
        this.request("ModifyDatabaseBinding", req, resp, cb);
    }

    /**
     * This API is used to delete a single record by its full key name. No business fields are returned upon success. If the key is confirmed to not exist, the deletion is also considered successful. If the namespace does not exist, you do not have the required permissions, or a service error occurs, the deletion is not considered successful.
     * @param {DeleteKVRecordRequest} req
     * @param {function(string, DeleteKVRecordResponse):void} cb
     * @public
     */
    DeleteKVRecord(req, cb) {
        let resp = new DeleteKVRecordResponse();
        this.request("DeleteKVRecord", req, resp, cb);
    }

    /**
     * Query project environment variables. If Env is not specified, return all application scopes.
     * @param {DescribeProjectEnvsRequest} req
     * @param {function(string, DescribeProjectEnvsResponse):void} cb
     * @public
     */
    DescribeProjectEnvs(req, cb) {
        let resp = new DescribeProjectEnvsResponse();
        this.request("DescribeProjectEnvs", req, resp, cb);
    }

    /**
     * This API is used to query the read/write request count, upstream/downstream traffic time series, and storage capacity snapshot curves of Blobs under a site or a specified project.
     * @param {DescribeBlobStatsRequest} req
     * @param {function(string, DescribeBlobStatsResponse):void} cb
     * @public
     */
    DescribeBlobStats(req, cb) {
        let resp = new DescribeBlobStatsResponse();
        this.request("DescribeBlobStats", req, resp, cb);
    }

    /**
     * This API is used to modify the name, associated branch, auto-deployment switch, or environment-specific environment variables of a project environment. The environment is located by `ProjectId` + `Slug`, and `Slug` cannot be modified. The name of built-in environments (`Production` and `Preview`) cannot be modified. `Production` is always auto-deployed, and `AutoDeploy` does not take effect for it. When `EnvVars` is passed in, all environment variables visible under the environment are replaced.
     * @param {ModifyEnvironmentRequest} req
     * @param {function(string, ModifyEnvironmentResponse):void} cb
     * @public
     */
    ModifyEnvironment(req, cb) {
        let resp = new ModifyEnvironmentResponse();
        this.request("ModifyEnvironment", req, resp, cb);
    }

    /**
     * This API is used to cancel a deployment in the Pending or Process state.
     * @param {CancelDeploymentRequest} req
     * @param {function(string, CancelDeploymentResponse):void} cb
     * @public
     */
    CancelDeployment(req, cb) {
        let resp = new CancelDeploymentResponse();
        this.request("CancelDeployment", req, resp, cb);
    }

    /**
     * This API is used to create a new KV namespace in an explicitly specified site and return its NamespaceId. NamespaceId cannot be passed in during creation.
     * @param {CreateKVNamespaceRequest} req
     * @param {function(string, CreateKVNamespaceResponse):void} cb
     * @public
     */
    CreateKVNamespace(req, cb) {
        let resp = new CreateKVNamespaceResponse();
        this.request("CreateKVNamespace", req, resp, cb);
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
     * This API is used to query the invocation count, execution duration, memory usage, resource usage, status code distribution, error rate, and Top path time series data of cloud functions or agents.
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
     * This API is used to write a single text record. If the key already exists, its value is overwritten. Setting an expiration time is not supported. Storage capacity limits only prevent writes. If the write operation quota is also reached, LimitExceeded.CreateKvStorageQuotaExceeded is returned first. No business fields are returned upon success.
     * @param {PutKVRecordRequest} req
     * @param {function(string, PutKVRecordResponse):void} cb
     * @public
     */
    PutKVRecord(req, cb) {
        let resp = new PutKVRecordResponse();
        this.request("PutKVRecord", req, resp, cb);
    }

    /**
     * This API is used to issue a sub-API token for a tenant (Type is tenant). A sub-token can only access projects with the same TenantId. A tenant can have only one sub-token. Issuing it again renews the same token with the new Expired value and returns the same token. You can delete it by TenantId using the DeleteTokens API.
     * @param {CreateTenantTokenRequest} req
     * @param {function(string, CreateTenantTokenResponse):void} cb
     * @public
     */
    CreateTenantToken(req, cb) {
        let resp = new CreateTenantTokenResponse();
        this.request("CreateTenantToken", req, resp, cb);
    }

    /**
     * This API is used to bind the new KV namespaces under the current account and site to live projects in the same site by variable name. Old KV namespaces are not accepted. No business fields are returned upon success.
     * @param {BindKVNamespaceToProjectRequest} req
     * @param {function(string, BindKVNamespaceToProjectResponse):void} cb
     * @public
     */
    BindKVNamespaceToProject(req, cb) {
        let resp = new BindKVNamespaceToProjectResponse();
        this.request("BindKVNamespaceToProject", req, resp, cb);
    }

    /**
     * This API is used to create a platform-managed PostgreSQL database. It is synchronous, and Status is READY when successful. Use DatabaseRegion for the database region instead of the common Region parameter. You can optionally bind it to a project after it is ready.
     * @param {CreateDatabaseRequest} req
     * @param {function(string, CreateDatabaseResponse):void} cb
     * @public
     */
    CreateDatabase(req, cb) {
        let resp = new CreateDatabaseResponse();
        this.request("CreateDatabase", req, resp, cb);
    }

    /**
     * This API is used to create an event subscription under a site. Notifications are pushed through the specified notification method when events such as project deployment, project changes, and domain changes occur. Only one subscription can be created for each notification method per site. For the Webhook method, a push URL is required. During push, the WebhookToken is used by the receiver to verify the source, and it is automatically generated if not specified.
     * @param {CreateEventSubscriptionsRequest} req
     * @param {function(string, CreateEventSubscriptionsResponse):void} cb
     * @public
     */
    CreateEventSubscriptions(req, cb) {
        let resp = new CreateEventSubscriptionsResponse();
        this.request("CreateEventSubscriptions", req, resp, cb);
    }

    /**
     * Get the COS bucket, region, target path, and temporary key for uploading artifacts.
     * @param {DescribeCosTempTokenRequest} req
     * @param {function(string, DescribeCosTempTokenResponse):void} cb
     * @public
     */
    DescribeCosTempToken(req, cb) {
        let resp = new DescribeCosTempTokenResponse();
        this.request("DescribeCosTempToken", req, resp, cb);
    }

    /**
     * This API is used to query the account database quota. Used counts the undeleted databases by AppId. Limit is determined by the input parameter Plan, and defaults to plan-free.
     * @param {DescribeDatabaseQuotaRequest} req
     * @param {function(string, DescribeDatabaseQuotaResponse):void} cb
     * @public
     */
    DescribeDatabaseQuota(req, cb) {
        let resp = new DescribeDatabaseQuotaResponse();
        this.request("DescribeDatabaseQuota", req, resp, cb);
    }

    /**
     * Return the access address of the build log.
     * @param {DescribeDeploymentLogRequest} req
     * @param {function(string, DescribeDeploymentLogResponse):void} cb
     * @public
     */
    DescribeDeploymentLog(req, cb) {
        let resp = new DescribeDeploymentLogResponse();
        this.request("DescribeDeploymentLog", req, resp, cb);
    }

    /**
     * This API is used to deliver the pk_, sk_, and address of the Data API. The database must be READY. Scope only accepts authenticator. The database password is not returned.
     * @param {RevealDatabaseCredentialRequest} req
     * @param {function(string, RevealDatabaseCredentialResponse):void} cb
     * @public
     */
    RevealDatabaseCredential(req, cb) {
        let resp = new RevealDatabaseCredentialResponse();
        this.request("RevealDatabaseCredential", req, resp, cb);
    }

    /**
     * Delete environment variables by EnvVars. Match by Id or Key. Value is required but not used for matching. You can pass any value.
     * @param {DeleteProjectEnvsRequest} req
     * @param {function(string, DeleteProjectEnvsResponse):void} cb
     * @public
     */
    DeleteProjectEnvs(req, cb) {
        let resp = new DeleteProjectEnvsResponse();
        this.request("DeleteProjectEnvs", req, resp, cb);
    }

    /**
     * This API is used to query site-level L7 access time series data (traffic, number of requests, and bandwidth) for Makers. Usage of wildcard domains and non-wildcard domains is automatically merged in the backend.
     * @param {DescribeZoneL7AnalysisDataRequest} req
     * @param {function(string, DescribeZoneL7AnalysisDataResponse):void} cb
     * @public
     */
    DescribeZoneL7AnalysisData(req, cb) {
        let resp = new DescribeZoneL7AnalysisDataResponse();
        this.request("DescribeZoneL7AnalysisData", req, resp, cb);
    }

    /**
     * This API is used to query the platform request middleware.
     * @param {DescribePlatformMiddlewareRequest} req
     * @param {function(string, DescribePlatformMiddlewareResponse):void} cb
     * @public
     */
    DescribePlatformMiddleware(req, cb) {
        let resp = new DescribePlatformMiddlewareResponse();
        this.request("DescribePlatformMiddleware", req, resp, cb);
    }

    /**
     * Query environments in a project, including built-in Production, Preview, and custom environments.
     * @param {DescribeEnvironmentsRequest} req
     * @param {function(string, DescribeEnvironmentsResponse):void} cb
     * @public
     */
    DescribeEnvironments(req, cb) {
        let resp = new DescribeEnvironmentsResponse();
        this.request("DescribeEnvironments", req, resp, cb);
    }

    /**
     * This API is used to bind a READY database to a project in the same site. In the next deployment, {Alias}_URL, {Alias}_PUBLISHABLE_KEY, and {Alias}_SECRET_KEY are injected by alias. The default alias is MY_PG.
     * @param {BindDatabaseRequest} req
     * @param {function(string, BindDatabaseResponse):void} cb
     * @public
     */
    BindDatabase(req, cb) {
        let resp = new BindDatabaseResponse();
        this.request("BindDatabase", req, resp, cb);
    }

    /**
     * This API is used to modify the platform request middleware.
This API cannot be used to directly upload files or code content. The correct steps are as follows:

1. First, use DescribePlatformMiddlewareToken to query the Tencent Cloud COS temporary secret key.
2. Use the temporary secret key obtained in step 1 to upload the middleware content to the platform COS bucket.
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
     * Queries the custom and preset domain names of a project under a site.
     * @param {DescribeZoneCustomDomainsRequest} req
     * @param {function(string, DescribeZoneCustomDomainsResponse):void} cb
     * @public
     */
    DescribeZoneCustomDomains(req, cb) {
        let resp = new DescribeZoneCustomDomainsResponse();
        this.request("DescribeZoneCustomDomains", req, resp, cb);
    }

    /**
     * This API is used to create a custom environment (`Custom` type) for a project. You can specify the environment identifier `Slug`, the associated Git branch, the auto-deployment switch, and environment-specific environment variables. The number of custom environments is limited by the site plan, and the free plan does not support them. Branch rules cannot overlap with those of other environments in the project.
     * @param {CreateEnvironmentRequest} req
     * @param {function(string, CreateEnvironmentResponse):void} cb
     * @public
     */
    CreateEnvironment(req, cb) {
        let resp = new CreateEnvironmentResponse();
        this.request("CreateEnvironment", req, resp, cb);
    }

    /**
     * This API is used to read a single record by its full key name. Found=false and Value=null are returned only when the key is confirmed to not exist. Lack of permissions, a nonexistent namespace, or a service error are not considered as a missing key.
     * @param {DescribeKVRecordRequest} req
     * @param {function(string, DescribeKVRecordResponse):void} cb
     * @public
     */
    DescribeKVRecord(req, cb) {
        let resp = new DescribeKVRecordResponse();
        this.request("DescribeKVRecord", req, resp, cb);
    }

    /**
     * This API is used to query the new KV namespaces of the current account in the specified site. If all filter conditions are omitted, all new KV namespaces in the site are listed. If both NamespaceId and Name are specified, the intersection is returned. Name is matched exactly, and fuzzy matching with LIKE is not supported.
     * @param {DescribeKVNamespacesRequest} req
     * @param {function(string, DescribeKVNamespacesResponse):void} cb
     * @public
     */
    DescribeKVNamespaces(req, cb) {
        let resp = new DescribeKVNamespacesResponse();
        this.request("DescribeKVNamespaces", req, resp, cb);
    }

    /**
     * This API is used to modify the project scope, event types, push URL, authentication Token, or enablement status of an existing event subscription under a site. The subscription is located by `SubscriptionId`, and the notification method cannot be modified. Fields that are not passed in remain unchanged. If `ProjectIds` or `EventTypes` is passed in, it is replaced as a whole. At least one modifiable field must be passed in.
     * @param {ModifyEventSubscriptionsRequest} req
     * @param {function(string, ModifyEventSubscriptionsResponse):void} cb
     * @public
     */
    ModifyEventSubscriptions(req, cb) {
        let resp = new ModifyEventSubscriptionsResponse();
        this.request("ModifyEventSubscriptions", req, resp, cb);
    }

    /**
     * This API is used to unbind a new KV namespace from a project in the specified site. If both the namespace and the project are still valid, repeated unbinding succeeds even if the binding no longer exists. Project validation may return `ResourceNotFound`. Unbinding only modifies the management plane configuration and does not revoke access rights of deployed versions in real time. The change takes effect only after the original deployment is redeployed or the related configuration is refreshed. No business fields are returned upon success.
     * @param {UnbindKVNamespaceFromProjectRequest} req
     * @param {function(string, UnbindKVNamespaceFromProjectResponse):void} cb
     * @public
     */
    UnbindKVNamespaceFromProject(req, cb) {
        let resp = new UnbindKVNamespaceFromProjectResponse();
        this.request("UnbindKVNamespaceFromProject", req, resp, cb);
    }

    /**
     * This API is used to delete the platform request middleware.
     * @param {DeletePlatformMiddlewareRequest} req
     * @param {function(string, DeletePlatformMiddlewareResponse):void} cb
     * @public
     */
    DeletePlatformMiddleware(req, cb) {
        let resp = new DeletePlatformMiddlewareResponse();
        this.request("DeletePlatformMiddleware", req, resp, cb);
    }

    /**
     * This API is used to delete a custom environment of a project. Built-in environments (`Production` and `Preview`) cannot be deleted. After deletion, the deployment records under the environment are moved to the `Preview` environment. Environment variables that apply only to the environment are deleted, and for variables shared by multiple environments, only the scope of the environment is removed.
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
     * This API is used to delete event subscriptions under a site in batches, with a maximum of 100 per request. Duplicate IDs are automatically deduplicated. If any subscription does not exist or does not belong to the site, the entire batch is not deleted and an error is returned.
     * @param {DeleteEventSubscriptionsRequest} req
     * @param {function(string, DeleteEventSubscriptionsResponse):void} cb
     * @public
     */
    DeleteEventSubscriptions(req, cb) {
        let resp = new DeleteEventSubscriptionsResponse();
        this.request("DeleteEventSubscriptions", req, resp, cb);
    }

    /**
     * This API is used to delete a platform-managed PostgreSQL database. If the database is already in the DELETED state, the API returns success directly. If the database is in the MIGRATING state, the API rejects the request.
     * @param {DeleteDatabaseRequest} req
     * @param {function(string, DeleteDatabaseResponse):void} cb
     * @public
     */
    DeleteDatabase(req, cb) {
        let resp = new DeleteDatabaseResponse();
        this.request("DeleteDatabase", req, resp, cb);
    }

    /**
     * This API is used to list the undeleted databases under the specified AppId in descending order by creation time. If PageSize is not specified, all databases are returned.
     * @param {DescribeDatabasesRequest} req
     * @param {function(string, DescribeDatabasesResponse):void} cb
     * @public
     */
    DescribeDatabases(req, cb) {
        let resp = new DescribeDatabasesResponse();
        this.request("DescribeDatabases", req, resp, cb);
    }

    /**
     * This API is used to query projects under a site by page. Offset is the page number offset, and the backend skips Offset * Limit items.
     * @param {DescribeProjectsRequest} req
     * @param {function(string, DescribeProjectsResponse):void} cb
     * @public
     */
    DescribeProjects(req, cb) {
        let resp = new DescribeProjectsResponse();
        this.request("DescribeProjects", req, resp, cb);
    }

    /**
     * This API is used to switch the production environment to a specified historical deployment. The default domain and the Production custom domain point to it, and it is set as the current production version. You can only switch to a deployment whose Env is Production and Status is Success. Otherwise, ResourceNotFound is returned.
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
     * Switch a bound custom domain name to another environment.
     * @param {ModifyZoneCustomDomainEnvRequest} req
     * @param {function(string, ModifyZoneCustomDomainEnvResponse):void} cb
     * @public
     */
    ModifyZoneCustomDomainEnv(req, cb) {
        let resp = new ModifyZoneCustomDomainEnvResponse();
        this.request("ModifyZoneCustomDomainEnv", req, resp, cb);
    }

    /**
     * This API is used to list the databases bound to a project in descending order by binding time. Deleted databases are not displayed.
     * @param {DescribeProjectDatabasesRequest} req
     * @param {function(string, DescribeProjectDatabasesResponse):void} cb
     * @public
     */
    DescribeProjectDatabases(req, cb) {
        let resp = new DescribeProjectDatabasesResponse();
        this.request("DescribeProjectDatabases", req, resp, cb);
    }

    /**
     * Delete a project. In-progress builds prevent deletion.
     * @param {DeleteProjectRequest} req
     * @param {function(string, DeleteProjectResponse):void} cb
     * @public
     */
    DeleteProject(req, cb) {
        let resp = new DeleteProjectResponse();
        this.request("DeleteProject", req, resp, cb);
    }

    /**
     * This API is used to list the projects bound to a database in descending order by binding time.
     * @param {DescribeDatabaseBindingsRequest} req
     * @param {function(string, DescribeDatabaseBindingsResponse):void} cb
     * @public
     */
    DescribeDatabaseBindings(req, cb) {
        let resp = new DescribeDatabaseBindingsResponse();
        this.request("DescribeDatabaseBindings", req, resp, cb);
    }

    /**
     * This API is used to delete an API token by TokenId, or invalidate all sub-tokens under a tenant by TenantId. At least one of TokenIds and TenantId must be passed. If no matching token is found, FailedOperation is returned.
     * @param {DeleteTokensRequest} req
     * @param {function(string, DeleteTokensResponse):void} cb
     * @public
     */
    DeleteTokens(req, cb) {
        let resp = new DeleteTokensResponse();
        this.request("DeleteTokens", req, resp, cb);
    }

    /**
     * This API is used to query the execution count, CPU time, wall-clock time, and quantile time series data of edge functions under a site or project.
     * @param {DescribeTimingFunctionAnalysisDataRequest} req
     * @param {function(string, DescribeTimingFunctionAnalysisDataResponse):void} cb
     * @public
     */
    DescribeTimingFunctionAnalysisData(req, cb) {
        let resp = new DescribeTimingFunctionAnalysisDataResponse();
        this.request("DescribeTimingFunctionAnalysisData", req, resp, cb);
    }


}
module.exports = MakersClient;
