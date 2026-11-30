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
 * CreateMigrationTask request structure.
 * @class
 */
class CreateMigrationTaskRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Migration task name.</p>
         * @type {string || null}
         */
        this.TaskName = null;

        /**
         * <p>Migration mode flag. Default value: 0. 0: Bucket migration; 1: Inventory migration.</p>
         * @type {number || null}
         */
        this.MigrationType = null;

        /**
         * <p>Migration mode. Default value: 0. 0: Full migration.</p>
         * @type {number || null}
         */
        this.MigrationMode = null;

        /**
         * <p>SecretId of the data source account.</p>
         * @type {string || null}
         */
        this.SrcSecretId = null;

        /**
         * <p>SecretKey of the data source account.</p>
         * @type {string || null}
         */
        this.SrcSecretKey = null;

        /**
         * <p>File system instance ID, which can be obtained through <a href="https://www.tencentcloud.com/document/product/582/38170?from_cn_redirect=1">DescribeCfsFileSystems</a>.</p>
         * @type {string || null}
         */
        this.FileSystemId = null;

        /**
         * <p>Directory path in the file system. It does not involve the actual mounted subdirectory or root directory, and does not need to be prefixed with /cfs/.</p>
         * @type {string || null}
         */
        this.FsPath = null;

        /**
         * <p>Overwrite policy for files with the same name during migration. Default value: 0. 0: The file with the latest modification time takes precedence; 1: Full overwrite; 2: No overwrite.</p>
         * @type {number || null}
         */
        this.CoverType = null;

        /**
         * <p>Data source service provider.</p><p>Valid values:</p><ul><li>COS: Tencent Cloud COS</li><li>OSS: Alibaba Cloud OSS</li><li>OBS: Huawei Cloud OBS</li><li>BOS: Baidu Cloud BOS</li><li>TOS: Volcano Engine TOS</li></ul>
         * @type {string || null}
         */
        this.SrcService = null;

        /**
         * <p>Name of the data source bucket. For bucket migration, either BucketName or BucketAddress is required. For inventory migration, this parameter is not required.</p>
         * @type {string || null}
         */
        this.BucketName = null;

        /**
         * <p>Region of the data source bucket.</p>
         * @type {string || null}
         */
        this.BucketRegion = null;

        /**
         * <p>Address of the data source bucket. For bucket migration, either BucketName or BucketAddress is required. For inventory migration, this parameter is not required.</p>
         * @type {string || null}
         */
        this.BucketAddress = null;

        /**
         * <p>Inventory address. Required when the migration mode is inventory migration.</p>
         * @type {string || null}
         */
        this.ListAddress = null;

        /**
         * <p>Name of the destination file system.</p>
         * @type {string || null}
         */
        this.FsName = null;

        /**
         * <p>Source bucket path. Default value: /.</p>
         * @type {string || null}
         */
        this.BucketPath = null;

        /**
         * <p>Migration direction. 0: Migrate from object storage to file system. 1: Migrate from file system to object storage. Default value: 0.</p>
         * @type {number || null}
         */
        this.Direction = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.TaskName = 'TaskName' in params ? params.TaskName : null;
        this.MigrationType = 'MigrationType' in params ? params.MigrationType : null;
        this.MigrationMode = 'MigrationMode' in params ? params.MigrationMode : null;
        this.SrcSecretId = 'SrcSecretId' in params ? params.SrcSecretId : null;
        this.SrcSecretKey = 'SrcSecretKey' in params ? params.SrcSecretKey : null;
        this.FileSystemId = 'FileSystemId' in params ? params.FileSystemId : null;
        this.FsPath = 'FsPath' in params ? params.FsPath : null;
        this.CoverType = 'CoverType' in params ? params.CoverType : null;
        this.SrcService = 'SrcService' in params ? params.SrcService : null;
        this.BucketName = 'BucketName' in params ? params.BucketName : null;
        this.BucketRegion = 'BucketRegion' in params ? params.BucketRegion : null;
        this.BucketAddress = 'BucketAddress' in params ? params.BucketAddress : null;
        this.ListAddress = 'ListAddress' in params ? params.ListAddress : null;
        this.FsName = 'FsName' in params ? params.FsName : null;
        this.BucketPath = 'BucketPath' in params ? params.BucketPath : null;
        this.Direction = 'Direction' in params ? params.Direction : null;

    }
}

/**
 * ScaleUpFileSystem response structure.
 * @class
 */
class ScaleUpFileSystemResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * File System Id
         * @type {string || null}
         */
        this.FileSystemId = null;

        /**
         * Target capacity for scale-out (in GiB)
         * @type {number || null}
         */
        this.TargetCapacity = null;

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
        this.FileSystemId = 'FileSystemId' in params ? params.FileSystemId : null;
        this.TargetCapacity = 'TargetCapacity' in params ? params.TargetCapacity : null;
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * File System Snapshot Statistics
 * @class
 */
class SnapshotStatistics extends  AbstractModel {
    constructor(){
        super();

        /**
         * Region.
         * @type {string || null}
         */
        this.Region = null;

        /**
         * Total Number of Snapshots
         * @type {number || null}
         */
        this.SnapshotNumber = null;

        /**
         * Total snapshot capacity, in MiB.
         * @type {number || null}
         */
        this.SnapshotSize = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Region = 'Region' in params ? params.Region : null;
        this.SnapshotNumber = 'SnapshotNumber' in params ? params.SnapshotNumber : null;
        this.SnapshotSize = 'SnapshotSize' in params ? params.SnapshotSize : null;

    }
}

/**
 * CreateLifecycleDataTask request structure.
 * @class
 */
class CreateLifecycleDataTaskRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Unique file system ID.</p>
         * @type {string || null}
         */
        this.FileSystemId = null;

        /**
         * <p>Lifecycle task type. archive: archiving; restore: preheating; release: data release; metaload: metadata loading.</p>
         * @type {string || null}
         */
        this.Type = null;

        /**
         * <p>Task name.</p>
         * @type {string || null}
         */
        this.TaskName = null;

        /**
         * <p>Path or file to be archived. Only one path is supported and it cannot be empty.</p>
         * @type {string || null}
         */
        this.TaskPath = null;

        /**
         * <p>Data flow ID. It can be queried through DescribeDataFlow.</p>
         * @type {string || null}
         */
        this.DataFlowId = null;

        /**
         * <p>Whether to overwrite a file in CFSTurbo if it has the same name as a file in the external storage. true: overwrite; false: do not overwrite (and hot storage data will not be released). If this parameter is left empty, the default value is false.</p>
         * @type {boolean || null}
         */
        this.IsOverwrite = null;

        /**
         * <p>Path of the data manifest file. Each line in the manifest file is the full path of a file to be processed. All paths (including the manifest file path and the paths of files to be processed in each line of the manifest file) must start with /cfs and point to existing files in the CFS file system. Specify either this parameter or TaskPath.<br>Example:</p><ul><li>If the CFS root directory / is mounted and the manifest file is located at lists/archive_list.txt under the mount path, set this parameter to /cfs/lists/archive_list.txt.</li><li>If the CFS subdirectory /subdir is mounted and the manifest file is located at lists/archive_list.txt under the mount path, set this parameter to /cfs/subdir/lists/archive_list.txt.</li></ul>
         * @type {string || null}
         */
        this.ListPath = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.FileSystemId = 'FileSystemId' in params ? params.FileSystemId : null;
        this.Type = 'Type' in params ? params.Type : null;
        this.TaskName = 'TaskName' in params ? params.TaskName : null;
        this.TaskPath = 'TaskPath' in params ? params.TaskPath : null;
        this.DataFlowId = 'DataFlowId' in params ? params.DataFlowId : null;
        this.IsOverwrite = 'IsOverwrite' in params ? params.IsOverwrite : null;
        this.ListPath = 'ListPath' in params ? params.ListPath : null;

    }
}

/**
 * DescribeCfsPGroups response structure.
 * @class
 */
class DescribeCfsPGroupsResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * Permission Group Information List
         * @type {Array.<PGroupInfo> || null}
         */
        this.PGroupList = null;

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

        if (params.PGroupList) {
            this.PGroupList = new Array();
            for (let z in params.PGroupList) {
                let obj = new PGroupInfo();
                obj.deserialize(params.PGroupList[z]);
                this.PGroupList.push(obj);
            }
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * ModifyDataFlow response structure.
 * @class
 */
class ModifyDataFlowResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * Data flow management ID
         * @type {string || null}
         */
        this.DataFlowId = null;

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
        this.DataFlowId = 'DataFlowId' in params ? params.DataFlowId : null;
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * DescribeMountTargets response structure.
 * @class
 */
class DescribeMountTargetsResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * Mount Point Details
         * @type {Array.<MountInfo> || null}
         */
        this.MountTargets = null;

        /**
         * Number of Mount Points
         * @type {number || null}
         */
        this.NumberOfMountTargets = null;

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

        if (params.MountTargets) {
            this.MountTargets = new Array();
            for (let z in params.MountTargets) {
                let obj = new MountInfo();
                obj.deserialize(params.MountTargets[z]);
                this.MountTargets.push(obj);
            }
        }
        this.NumberOfMountTargets = 'NumberOfMountTargets' in params ? params.NumberOfMountTargets : null;
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * DescribeSnapshotOperationLogs request structure.
 * @class
 */
class DescribeSnapshotOperationLogsRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * Snapshot ID, which can be obtained through [DescribeCfsSnapshots](https://www.tencentcloud.com/document/api/582/80206?from_cn_redirect=1).
         * @type {string || null}
         */
        this.SnapshotId = null;

        /**
         * Start time in the format of "YYYY-MM-DD hh:mm:ss".
         * @type {string || null}
         */
        this.StartTime = null;

        /**
         * End time in the format of "YYYY-MM-DD hh:mm:ss".
         * @type {string || null}
         */
        this.EndTime = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.SnapshotId = 'SnapshotId' in params ? params.SnapshotId : null;
        this.StartTime = 'StartTime' in params ? params.StartTime : null;
        this.EndTime = 'EndTime' in params ? params.EndTime : null;

    }
}

/**
 * CreateLifecyclePolicyDownloadTask request structure.
 * @class
 */
class CreateLifecyclePolicyDownloadTaskRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * Task ID
         * @type {string || null}
         */
        this.TaskId = null;

        /**
         * Type of the file to download. Valid values: FileSuccessList, FileTotalList, and FileFailedList.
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
        this.TaskId = 'TaskId' in params ? params.TaskId : null;
        this.Type = 'Type' in params ? params.Type : null;

    }
}

/**
 * CFS data migration task information
 * @class
 */
class MigrationTaskInfo extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Migration task name.</p>
         * @type {string || null}
         */
        this.TaskName = null;

        /**
         * <p>Migration task ID.</p>
         * @type {string || null}
         */
        this.TaskId = null;

        /**
         * <p>Migration mode flag. Default value: 0. 0: Bucket migration; 1: Inventory migration.</p>
         * @type {number || null}
         */
        this.MigrationType = null;

        /**
         * <p>Migration mode. Default value: 0. 0: Full migration.</p>
         * @type {number || null}
         */
        this.MigrationMode = null;

        /**
         * <p>Data source bucket name.</p>
         * @type {string || null}
         */
        this.BucketName = null;

        /**
         * <p>Region of the data source bucket.</p>
         * @type {string || null}
         */
        this.BucketRegion = null;

        /**
         * <p>Data source bucket address.</p>
         * @type {string || null}
         */
        this.BucketAddress = null;

        /**
         * <p>Inventory address.</p>
         * @type {string || null}
         */
        this.ListAddress = null;

        /**
         * <p>File system instance name</p>
         * @type {string || null}
         */
        this.FsName = null;

        /**
         * <p>File system instance Id</p>
         * @type {string || null}
         */
        this.FileSystemId = null;

        /**
         * <p>Directory path in the file system. It does not involve the actual mounted subdirectory or root directory, and does not need to be prefixed with /cfs/.</p>
         * @type {string || null}
         */
        this.FsPath = null;

        /**
         * <p>Overwrite policy for files with the same name during migration. Default value: 0. 0: The file with the latest modification time takes precedence; 1: Full overwrite; 2: No overwrite.</p>
         * @type {number || null}
         */
        this.CoverType = null;

        /**
         * <p>Creation time.</p>
         * @type {number || null}
         */
        this.CreateTime = null;

        /**
         * <p>Completion/termination time.</p>
         * @type {number || null}
         */
        this.EndTime = null;

        /**
         * <p>Migration status. 0: Completed; 1: Creating; 2: Running; 3: Terminating; 4: Terminated; 5: Failed to create; 6: Failed to run; 7: Ending; 8: Deleting; 9: Pending.</p>
         * @type {number || null}
         */
        this.Status = null;

        /**
         * <p>Number of files</p>
         * @type {number || null}
         */
        this.FileTotalCount = null;

        /**
         * <p>Number of migrated files</p>
         * @type {number || null}
         */
        this.FileMigratedCount = null;

        /**
         * <p>Number of files that failed to migrate</p>
         * @type {number || null}
         */
        this.FileFailedCount = null;

        /**
         * <p>File size, in bytes</p>
         * @type {number || null}
         */
        this.FileTotalSize = null;

        /**
         * <p>Capacity of migrated files, in bytes</p>
         * @type {number || null}
         */
        this.FileMigratedSize = null;

        /**
         * <p>Capacity of files that failed to migrate, in bytes</p>
         * @type {number || null}
         */
        this.FileFailedSize = null;

        /**
         * <p>Full inventory.</p>
         * @type {string || null}
         */
        this.FileTotalList = null;

        /**
         * <p>List of completed files.</p>
         * @type {string || null}
         */
        this.FileCompletedList = null;

        /**
         * <p>List of failed files.</p>
         * @type {string || null}
         */
        this.FileFailedList = null;

        /**
         * <p>Source bucket path</p>
         * @type {string || null}
         */
        this.BucketPath = null;

        /**
         * <p>Migration direction. 0: From COS to a file system; 1: From a file system to COS. Default value: 0.</p>
         * @type {number || null}
         */
        this.Direction = null;

        /**
         * <p>Data source service provider.</p><p>Valid values:</p><ul><li>COS: Tencent Cloud COS</li><li>OSS: Alibaba Cloud OSS</li><li>OBS: Huawei Cloud OBS</li><li>BOS: Baidu Cloud BOS</li><li>TOS: Volcano Engine TOS</li></ul>
         * @type {string || null}
         */
        this.SrcService = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.TaskName = 'TaskName' in params ? params.TaskName : null;
        this.TaskId = 'TaskId' in params ? params.TaskId : null;
        this.MigrationType = 'MigrationType' in params ? params.MigrationType : null;
        this.MigrationMode = 'MigrationMode' in params ? params.MigrationMode : null;
        this.BucketName = 'BucketName' in params ? params.BucketName : null;
        this.BucketRegion = 'BucketRegion' in params ? params.BucketRegion : null;
        this.BucketAddress = 'BucketAddress' in params ? params.BucketAddress : null;
        this.ListAddress = 'ListAddress' in params ? params.ListAddress : null;
        this.FsName = 'FsName' in params ? params.FsName : null;
        this.FileSystemId = 'FileSystemId' in params ? params.FileSystemId : null;
        this.FsPath = 'FsPath' in params ? params.FsPath : null;
        this.CoverType = 'CoverType' in params ? params.CoverType : null;
        this.CreateTime = 'CreateTime' in params ? params.CreateTime : null;
        this.EndTime = 'EndTime' in params ? params.EndTime : null;
        this.Status = 'Status' in params ? params.Status : null;
        this.FileTotalCount = 'FileTotalCount' in params ? params.FileTotalCount : null;
        this.FileMigratedCount = 'FileMigratedCount' in params ? params.FileMigratedCount : null;
        this.FileFailedCount = 'FileFailedCount' in params ? params.FileFailedCount : null;
        this.FileTotalSize = 'FileTotalSize' in params ? params.FileTotalSize : null;
        this.FileMigratedSize = 'FileMigratedSize' in params ? params.FileMigratedSize : null;
        this.FileFailedSize = 'FileFailedSize' in params ? params.FileFailedSize : null;
        this.FileTotalList = 'FileTotalList' in params ? params.FileTotalList : null;
        this.FileCompletedList = 'FileCompletedList' in params ? params.FileCompletedList : null;
        this.FileFailedList = 'FileFailedList' in params ? params.FileFailedList : null;
        this.BucketPath = 'BucketPath' in params ? params.BucketPath : null;
        this.Direction = 'Direction' in params ? params.Direction : null;
        this.SrcService = 'SrcService' in params ? params.SrcService : null;

    }
}

/**
 * StopLifecycleDataTask request structure.
 * @class
 */
class StopLifecycleDataTaskRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * Task ID.
         * @type {string || null}
         */
        this.TaskId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.TaskId = 'TaskId' in params ? params.TaskId : null;

    }
}

/**
 * File System Client Information
 * @class
 */
class FileSystemClient extends  AbstractModel {
    constructor(){
        super();

        /**
         * File System IP Address
         * @type {string || null}
         */
        this.CfsVip = null;

        /**
         * Client IP Address
         * @type {string || null}
         */
        this.ClientIp = null;

        /**
         * VPCID That File System Belongs to
         * @type {string || null}
         */
        this.VpcId = null;

        /**
         * AZ name, for example, ap-beijing-1. For more information, see [Overview](https://www.tencentcloud.com/document/api/582/38144?from_cn_redirect=1).
         * @type {string || null}
         */
        this.Zone = null;

        /**
         * AZ Chinese name.
         * @type {string || null}
         */
        this.ZoneName = null;

        /**
         * Path Information About File System Mounted to the Client
         * @type {string || null}
         */
        this.MountDirectory = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.CfsVip = 'CfsVip' in params ? params.CfsVip : null;
        this.ClientIp = 'ClientIp' in params ? params.ClientIp : null;
        this.VpcId = 'VpcId' in params ? params.VpcId : null;
        this.Zone = 'Zone' in params ? params.Zone : null;
        this.ZoneName = 'ZoneName' in params ? params.ZoneName : null;
        this.MountDirectory = 'MountDirectory' in params ? params.MountDirectory : null;

    }
}

/**
 * Automatic deletion policy configuration information.
 * @class
 */
class AutoDeletePolicy extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Policy ID.</p>
         * @type {string || null}
         */
        this.PolicyId = null;

        /**
         * <p>File system Id.</p>
         * @type {string || null}
         */
        this.FileSystemId = null;

        /**
         * <p>Automatic cleanup policy name.</p>
         * @type {string || null}
         */
        this.PolicyName = null;

        /**
         * <p>Path to be cleaned up.</p>
         * @type {Array.<string> || null}
         */
        this.Paths = null;

        /**
         * <p>Automatic cleanup policy status.</p><p>Enumeration values:</p><ul><li>enabling: Enabling</li><li>enabled: Enabled</li><li>disabling: Disabling</li><li>disabed: Disabled</li><li>deleting: Deleting</li><li>failed: Failed</li><li>creating: Creating</li><li>updating: Updating</li></ul>
         * @type {string || null}
         */
        this.Status = null;

        /**
         * <p>Cleanup policy creation time.</p><p>Parameter format: YYYY-MM-DD hh:mm:ss</p>
         * @type {string || null}
         */
        this.CreateTime = null;

        /**
         * <p>Policy update time.</p><p>Parameter format: YYYY-MM-DD hh:mm:ss</p>
         * @type {string || null}
         */
        this.UpdateTime = null;

        /**
         * <p>Region to which the policy belongs.</p>
         * @type {string || null}
         */
        this.Region = null;

        /**
         * <p>Error information.</p>
         * @type {string || null}
         */
        this.ErrMsg = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.PolicyId = 'PolicyId' in params ? params.PolicyId : null;
        this.FileSystemId = 'FileSystemId' in params ? params.FileSystemId : null;
        this.PolicyName = 'PolicyName' in params ? params.PolicyName : null;
        this.Paths = 'Paths' in params ? params.Paths : null;
        this.Status = 'Status' in params ? params.Status : null;
        this.CreateTime = 'CreateTime' in params ? params.CreateTime : null;
        this.UpdateTime = 'UpdateTime' in params ? params.UpdateTime : null;
        this.Region = 'Region' in params ? params.Region : null;
        this.ErrMsg = 'ErrMsg' in params ? params.ErrMsg : null;

    }
}

/**
 * CreateLifecycleDataTask response structure.
 * @class
 */
class CreateLifecycleDataTaskResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Task ID.</p>
         * @type {string || null}
         */
        this.TaskId = null;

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
        this.TaskId = 'TaskId' in params ? params.TaskId : null;
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * ApplyPathLifecyclePolicy request structure.
 * @class
 */
class ApplyPathLifecyclePolicyRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Lifecycle management policy ID.</p>
         * @type {string || null}
         */
        this.LifecyclePolicyID = null;

        /**
         * <p>List of directory paths associated with the lifecycle management policy. Each path must start with /cfs/, representing a logical path within the file storage instance, not a local mount point path.</p><p>Examples:</p><ul><li>If the CFS root directory / is mounted and you need to associate test1/test2 under the mount path, the input value is /cfs/test1/test2.</li><li>If the CFS subdirectory /subdir is mounted and you need to associate test1/test2 under the mount path, the input value is /cfs/subdir/test1/test2.</li></ul>
         * @type {Array.<PathInfo> || null}
         */
        this.Paths = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.LifecyclePolicyID = 'LifecyclePolicyID' in params ? params.LifecyclePolicyID : null;

        if (params.Paths) {
            this.Paths = new Array();
            for (let z in params.Paths) {
                let obj = new PathInfo();
                obj.deserialize(params.Paths[z]);
                this.Paths.push(obj);
            }
        }

    }
}

/**
 * CreateAutoDeletePolicy request structure.
 * @class
 */
class CreateAutoDeletePolicyRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>File system ID.</p>
         * @type {string || null}
         */
        this.FileSystemId = null;

        /**
         * <p>Auto deletion policy name.</p>
         * @type {string || null}
         */
        this.PolicyName = null;

        /**
         * <p>List of paths for the auto deletion policy.</p>
         * @type {Array.<string> || null}
         */
        this.Paths = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.FileSystemId = 'FileSystemId' in params ? params.FileSystemId : null;
        this.PolicyName = 'PolicyName' in params ? params.PolicyName : null;
        this.Paths = 'Paths' in params ? params.Paths : null;

    }
}

/**
 * ModifyFileSystemAutoScaleUpRule request structure.
 * @class
 */
class ModifyFileSystemAutoScaleUpRuleRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * File system ID, which can be obtained through [DescribeCfsFileSystems](https://www.tencentcloud.com/document/product/582/38170?from_cn_redirect=1).
         * @type {string || null}
         */
        this.FileSystemId = null;

        /**
         * Scale-up threshold. The valid range is 10–90.
         * @type {number || null}
         */
        this.ScaleUpThreshold = null;

        /**
         * Target threshold after scale-up. The valid range is 10–90, and this value must be smaller than `ScaleUpThreshold`.
         * @type {number || null}
         */
        this.TargetThreshold = null;

        /**
         * Rule status. 0: Disabled; 1: Enabled. If this parameter is not passed, the original status is retained.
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
        this.FileSystemId = 'FileSystemId' in params ? params.FileSystemId : null;
        this.ScaleUpThreshold = 'ScaleUpThreshold' in params ? params.ScaleUpThreshold : null;
        this.TargetThreshold = 'TargetThreshold' in params ? params.TargetThreshold : null;
        this.Status = 'Status' in params ? params.Status : null;

    }
}

/**
 * ScaleUpFileSystem request structure.
 * @class
 */
class ScaleUpFileSystemRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * File system ID, which can be obtained through [DescribeCfsFileSystems](https://www.tencentcloud.com/document/product/582/38170?from_cn_redirect=1).
         * @type {string || null}
         */
        this.FileSystemId = null;

        /**
         * Target capacity for scale-out (in GiB)
         * @type {number || null}
         */
        this.TargetCapacity = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.FileSystemId = 'FileSystemId' in params ? params.FileSystemId : null;
        this.TargetCapacity = 'TargetCapacity' in params ? params.TargetCapacity : null;

    }
}

/**
 * CreateCfsPGroup request structure.
 * @class
 */
class CreateCfsPGroupRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * Permission group name. It supports 1–64 characters and can only include Chinese characters, letters, digits, underscores, or hyphens.
         * @type {string || null}
         */
        this.Name = null;

        /**
         * Permission group description information. It supports 1–255 characters.
         * @type {string || null}
         */
        this.DescInfo = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Name = 'Name' in params ? params.Name : null;
        this.DescInfo = 'DescInfo' in params ? params.DescInfo : null;

    }
}

/**
 * DescribeMigrationTasks response structure.
 * @class
 */
class DescribeMigrationTasksResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * Total number of migration tasks.
         * @type {number || null}
         */
        this.TotalCount = null;

        /**
         * Migration task details.
         * @type {Array.<MigrationTaskInfo> || null}
         */
        this.MigrationTasks = null;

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
        this.TotalCount = 'TotalCount' in params ? params.TotalCount : null;

        if (params.MigrationTasks) {
            this.MigrationTasks = new Array();
            for (let z in params.MigrationTasks) {
                let obj = new MigrationTaskInfo();
                obj.deserialize(params.MigrationTasks[z]);
                this.MigrationTasks.push(obj);
            }
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * DescribeAutoSnapshotPolicies request structure.
 * @class
 */
class DescribeAutoSnapshotPoliciesRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * Snapshot policy ID
         * @type {string || null}
         */
        this.AutoSnapshotPolicyId = null;

        /**
         * Page number.
         * @type {number || null}
         */
        this.Offset = null;

        /**
         * Page length.
         * @type {number || null}
         */
        this.Limit = null;

        /**
         * Filter criteria.
         * @type {Array.<Filter> || null}
         */
        this.Filters = null;

        /**
         * Ascending or descending order.
         * @type {string || null}
         */
        this.Order = null;

        /**
         * Sorting field. Valid values:
         * @type {string || null}
         */
        this.OrderField = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.AutoSnapshotPolicyId = 'AutoSnapshotPolicyId' in params ? params.AutoSnapshotPolicyId : null;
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
        this.Order = 'Order' in params ? params.Order : null;
        this.OrderField = 'OrderField' in params ? params.OrderField : null;

    }
}

/**
 * DescribeAvailableZoneInfo request structure.
 * @class
 */
class DescribeAvailableZoneInfoRequest extends  AbstractModel {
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
 * DescribeMountTargets request structure.
 * @class
 */
class DescribeMountTargetsRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * File system ID, which can be obtained through [DescribeCfsFileSystems](https://www.tencentcloud.com/document/api/582/38170?from_cn_redirect=1).
         * @type {string || null}
         */
        this.FileSystemId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.FileSystemId = 'FileSystemId' in params ? params.FileSystemId : null;

    }
}

/**
 * CreateDataRetrieval response structure.
 * @class
 */
class CreateDataRetrievalResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Data retrieval ID. Example: dataretrieval-123456</p>
         * @type {string || null}
         */
        this.DataRetrievalId = null;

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
        this.DataRetrievalId = 'DataRetrievalId' in params ? params.DataRetrievalId : null;
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * CreateDataFlow response structure.
 * @class
 */
class CreateDataFlowResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Data flow management ID</p>
         * @type {string || null}
         */
        this.DataFlowId = null;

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
        this.DataFlowId = 'DataFlowId' in params ? params.DataFlowId : null;
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * SignUpCfsService request structure.
 * @class
 */
class SignUpCfsServiceRequest extends  AbstractModel {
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
 * DeleteDataRetrieval request structure.
 * @class
 */
class DeleteDataRetrievalRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Data retrieval ID, which can be obtained through the DescribeDataRetrieval API.</p>
         * @type {string || null}
         */
        this.DataRetrievalId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.DataRetrievalId = 'DataRetrievalId' in params ? params.DataRetrievalId : null;

    }
}

/**
 * SignUpCfsService response structure.
 * @class
 */
class SignUpCfsServiceResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * The current status of the user's CFS service. "creating" indicates Being Activated; "created" indicates Activated.
         * @type {string || null}
         */
        this.CfsServiceStatus = null;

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
        this.CfsServiceStatus = 'CfsServiceStatus' in params ? params.CfsServiceStatus : null;
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Snapshot policy information
 * @class
 */
class AutoSnapshotPolicyInfo extends  AbstractModel {
    constructor(){
        super();

        /**
         * Snapshot policy ID
         * @type {string || null}
         */
        this.AutoSnapshotPolicyId = null;

        /**
         * Snapshot policy name
         * @type {string || null}
         */
        this.PolicyName = null;

        /**
         * Snapshot policy creation time
         * @type {string || null}
         */
        this.CreationTime = null;

        /**
         * Number of Associated File Systems
         * @type {number || null}
         */
        this.FileSystemNums = null;

        /**
         * Day of the week for scheduled snapshot backups. This parameter is mutually exclusive with DayOfMonth and IntervalDays.
         * @type {string || null}
         */
        this.DayOfWeek = null;

        /**
         * Hour for scheduled snapshot backups
         * @type {string || null}
         */
        this.Hour = null;

        /**
         * Whether the scheduled snapshot feature is activated. 1 indicates activated; 0 indicates not activated.
         * @type {number || null}
         */
        this.IsActivated = null;

        /**
         * Next snapshot trigger time
         * @type {string || null}
         */
        this.NextActiveTime = null;

        /**
         * Snapshot policy status. available indicates that the snapshot policy is in a normal state. This is the only status.
         * @type {string || null}
         */
        this.Status = null;

        /**
         * Account ID.
         * @type {number || null}
         */
        this.AppId = null;

        /**
         * Retention period.
         * @type {number || null}
         */
        this.AliveDays = null;

        /**
         * Region.
         * @type {string || null}
         */
        this.RegionName = null;

        /**
         * File System Information
         * @type {Array.<FileSystemByPolicy> || null}
         */
        this.FileSystems = null;

        /**
         * Day of the month for scheduled snapshot backups. This parameter is mutually exclusive with DayOfWeek and IntervalDays.
         * @type {string || null}
         */
        this.DayOfMonth = null;

        /**
         * Interval in days for scheduled snapshots. The parameter range is 1-365 days. This parameter is mutually exclusive with DayOfMonth and DayOfWeek.
         * @type {number || null}
         */
        this.IntervalDays = null;

        /**
         * Retention period of cross-region snapshot replication, in days.
         * @type {number || null}
         */
        this.CrossRegionsAliveDays = null;

        /**
         * Snapshot policy tag
         * @type {Array.<TagInfo> || null}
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
        this.AutoSnapshotPolicyId = 'AutoSnapshotPolicyId' in params ? params.AutoSnapshotPolicyId : null;
        this.PolicyName = 'PolicyName' in params ? params.PolicyName : null;
        this.CreationTime = 'CreationTime' in params ? params.CreationTime : null;
        this.FileSystemNums = 'FileSystemNums' in params ? params.FileSystemNums : null;
        this.DayOfWeek = 'DayOfWeek' in params ? params.DayOfWeek : null;
        this.Hour = 'Hour' in params ? params.Hour : null;
        this.IsActivated = 'IsActivated' in params ? params.IsActivated : null;
        this.NextActiveTime = 'NextActiveTime' in params ? params.NextActiveTime : null;
        this.Status = 'Status' in params ? params.Status : null;
        this.AppId = 'AppId' in params ? params.AppId : null;
        this.AliveDays = 'AliveDays' in params ? params.AliveDays : null;
        this.RegionName = 'RegionName' in params ? params.RegionName : null;

        if (params.FileSystems) {
            this.FileSystems = new Array();
            for (let z in params.FileSystems) {
                let obj = new FileSystemByPolicy();
                obj.deserialize(params.FileSystems[z]);
                this.FileSystems.push(obj);
            }
        }
        this.DayOfMonth = 'DayOfMonth' in params ? params.DayOfMonth : null;
        this.IntervalDays = 'IntervalDays' in params ? params.IntervalDays : null;
        this.CrossRegionsAliveDays = 'CrossRegionsAliveDays' in params ? params.CrossRegionsAliveDays : null;

        if (params.Tags) {
            this.Tags = new Array();
            for (let z in params.Tags) {
                let obj = new TagInfo();
                obj.deserialize(params.Tags[z]);
                this.Tags.push(obj);
            }
        }

    }
}

/**
 * CreateLifecyclePolicyDownloadTask response structure.
 * @class
 */
class CreateLifecyclePolicyDownloadTaskResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * Download path
         * @type {string || null}
         */
        this.DownloadAddress = null;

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
        this.DownloadAddress = 'DownloadAddress' in params ? params.DownloadAddress : null;
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * DescribeCfsRules request structure.
 * @class
 */
class DescribeCfsRulesRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * Permission group ID, which can be obtained through the [DescribeCfsPGroups API](https://www.tencentcloud.com/document/api/582/38157?from_cn_redirect=1).
         * @type {string || null}
         */
        this.PGroupId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.PGroupId = 'PGroupId' in params ? params.PGroupId : null;

    }
}

/**
 * UpdateCfsFileSystemName request structure.
 * @class
 */
class UpdateCfsFileSystemNameRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * File system ID, which can be obtained through the [API for querying file systems](https://www.tencentcloud.com/document/api/582/38170?from_cn_redirect=1).
         * @type {string || null}
         */
        this.FileSystemId = null;

        /**
         * User-defined file system name, which consists of Chinese characters, letters, digits, underscores (_), or hyphens (-) within 64 bytes. At least one of this parameter and CreationToken must be specified.
         * @type {string || null}
         */
        this.FsName = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.FileSystemId = 'FileSystemId' in params ? params.FileSystemId : null;
        this.FsName = 'FsName' in params ? params.FsName : null;

    }
}

/**
 * DeleteCfsPGroup request structure.
 * @class
 */
class DeleteCfsPGroupRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * Permission group ID, which can be obtained through the [DescribeCfsPGroups API](https://www.tencentcloud.com/document/api/582/38157?from_cn_redirect=1).
         * @type {string || null}
         */
        this.PGroupId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.PGroupId = 'PGroupId' in params ? params.PGroupId : null;

    }
}

/**
 * DescribeLifecycleDataTask response structure.
 * @class
 */
class DescribeLifecycleDataTaskResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * Task Array
         * @type {Array.<LifecycleDataTaskInfo> || null}
         */
        this.LifecycleDataTask = null;

        /**
         * Total Number of Query Results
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

        if (params.LifecycleDataTask) {
            this.LifecycleDataTask = new Array();
            for (let z in params.LifecycleDataTask) {
                let obj = new LifecycleDataTaskInfo();
                obj.deserialize(params.LifecycleDataTask[z]);
                this.LifecycleDataTask.push(obj);
            }
        }
        this.TotalCount = 'TotalCount' in params ? params.TotalCount : null;
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * UpdateCfsPGroup response structure.
 * @class
 */
class UpdateCfsPGroupResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * Permission group ID
         * @type {string || null}
         */
        this.PGroupId = null;

        /**
         * Permission group name
         * @type {string || null}
         */
        this.Name = null;

        /**
         * Description information
         * @type {string || null}
         */
        this.DescInfo = null;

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
        this.PGroupId = 'PGroupId' in params ? params.PGroupId : null;
        this.Name = 'Name' in params ? params.Name : null;
        this.DescInfo = 'DescInfo' in params ? params.DescInfo : null;
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * DescribeLifecyclePolicies request structure.
 * @class
 */
class DescribeLifecyclePoliciesRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * Lifecycle management policy name.
         * @type {string || null}
         */
        this.LifecyclePolicyName = null;

        /**
         * Number of lifecycle management policies per page.
         * @type {number || null}
         */
        this.PageSize = null;

        /**
         * Page number of the list.
         * @type {number || null}
         */
        this.PageNumber = null;

        /**
         * File system ID.
         * @type {string || null}
         */
        this.FileSystemId = null;

        /**
         * Lifecycle management policy ID.
         * @type {string || null}
         */
        this.LifecyclePolicyID = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.LifecyclePolicyName = 'LifecyclePolicyName' in params ? params.LifecyclePolicyName : null;
        this.PageSize = 'PageSize' in params ? params.PageSize : null;
        this.PageNumber = 'PageNumber' in params ? params.PageNumber : null;
        this.FileSystemId = 'FileSystemId' in params ? params.FileSystemId : null;
        this.LifecyclePolicyID = 'LifecyclePolicyID' in params ? params.LifecyclePolicyID : null;

    }
}

/**
 * DeleteAutoSnapshotPolicy request structure.
 * @class
 */
class DeleteAutoSnapshotPolicyRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * Snapshot policy ID, which can be obtained through the [DescribeAutoSnapshotPolicies](https://www.tencentcloud.com/document/api/582/80208?from_cn_redirect=1) API.
         * @type {string || null}
         */
        this.AutoSnapshotPolicyId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.AutoSnapshotPolicyId = 'AutoSnapshotPolicyId' in params ? params.AutoSnapshotPolicyId : null;

    }
}

/**
 * CreateLifecyclePolicy response structure.
 * @class
 */
class CreateLifecyclePolicyResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * Lifecycle management policy ID.
         * @type {string || null}
         */
        this.LifecyclePolicyID = null;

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
        this.LifecyclePolicyID = 'LifecyclePolicyID' in params ? params.LifecyclePolicyID : null;
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * UpdateCfsRule request structure.
 * @class
 */
class UpdateCfsRuleRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * Permission group ID, which can be obtained through the [DescribeCfsPGroups API](https://www.tencentcloud.com/document/api/582/38157?from_cn_redirect=1).
         * @type {string || null}
         */
        this.PGroupId = null;

        /**
         * Rule ID, which can be obtained through the [DescribeCfsRules](https://www.tencentcloud.com/document/api/582/38156?from_cn_redirect=1) API.
         * @type {string || null}
         */
        this.RuleId = null;

        /**
         * Enter a single IP or IP range, such as 10.1.10.11 or 10.10.1.0/24. The default address is *, indicating that all IPs are allowed. Be sure to enter the CVM instance's private network IP.
         * @type {string || null}
         */
        this.AuthClientIp = null;

        /**
         * Read-write permissions. The value can be RO or RW. Wherein, "RO" indicates read-only and "RW" indicates read-write. It is read-only by default if not specified.
         * @type {string || null}
         */
        this.RWPermission = null;

        /**
         * User permissions. Valid values: all_squash, no_all_squash, root_squash, and no_root_squash. The default value is root_squash
all_squash: All access users (including root users) are mapped to anonymous users or groups.
no_all_squash: All access users (including root users) retain their original UID/GID information.
root_squash: Maps root users to anonymous users or groups, while non-root users retain their original UID/GID information.
no_root_squash: The effect is the same as that of no_all_squash. All access users (including root users) retain their original UID/GID information.

         * @type {string || null}
         */
        this.UserPermission = null;

        /**
         * Rule priority. The parameter range is 1-100. "1" indicates the highest and "100" indicates the lowest. The default value is 100.
         * @type {number || null}
         */
        this.Priority = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.PGroupId = 'PGroupId' in params ? params.PGroupId : null;
        this.RuleId = 'RuleId' in params ? params.RuleId : null;
        this.AuthClientIp = 'AuthClientIp' in params ? params.AuthClientIp : null;
        this.RWPermission = 'RWPermission' in params ? params.RWPermission : null;
        this.UserPermission = 'UserPermission' in params ? params.UserPermission : null;
        this.Priority = 'Priority' in params ? params.Priority : null;

    }
}

/**
 * StopLifecycleDataTask response structure.
 * @class
 */
class StopLifecycleDataTaskResponse extends  AbstractModel {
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
 * DescribeAvailableZoneInfo response structure.
 * @class
 */
class DescribeAvailableZoneInfoResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Resource availability, supported storage types, storage protocols, and other information of each AZ.</p>
         * @type {Array.<AvailableRegion> || null}
         */
        this.RegionZones = null;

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

        if (params.RegionZones) {
            this.RegionZones = new Array();
            for (let z in params.RegionZones) {
                let obj = new AvailableRegion();
                obj.deserialize(params.RegionZones[z]);
                this.RegionZones.push(obj);
            }
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * DeleteCfsSnapshot response structure.
 * @class
 */
class DeleteCfsSnapshotResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * File system ID.
         * @type {string || null}
         */
        this.SnapshotId = null;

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
        this.SnapshotId = 'SnapshotId' in params ? params.SnapshotId : null;
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * DescribeCfsFileSystemClients response structure.
 * @class
 */
class DescribeCfsFileSystemClientsResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * Client list
         * @type {Array.<FileSystemClient> || null}
         */
        this.ClientList = null;

        /**
         * Total number of file systems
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

        if (params.ClientList) {
            this.ClientList = new Array();
            for (let z in params.ClientList) {
                let obj = new FileSystemClient();
                obj.deserialize(params.ClientList[z]);
                this.ClientList.push(obj);
            }
        }
        this.TotalCount = 'TotalCount' in params ? params.TotalCount : null;
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * DoDirectoryOperation response structure.
 * @class
 */
class DoDirectoryOperationResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>1: success. 0: failure. For the operation of creating a directory, 1 indicates that the directory is created successfully, and 0 indicates a creation failure. For the operation of checking whether a directory exists, 1 indicates that the directory exists, and 0 indicates that the directory does not exist. In addition, if the directory already exists during the directory creation operation, the creation is also considered successful.</p>
         * @type {number || null}
         */
        this.Result = null;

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
        this.Result = 'Result' in params ? params.Result : null;
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * ModifyLifecyclePolicy response structure.
 * @class
 */
class ModifyLifecyclePolicyResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * Lifecycle management policy ID.
         * @type {string || null}
         */
        this.LifecyclePolicyID = null;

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
        this.LifecyclePolicyID = 'LifecyclePolicyID' in params ? params.LifecyclePolicyID : null;
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * CreateCfsSnapshot request structure.
 * @class
 */
class CreateCfsSnapshotRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * File system ID, which can be obtained through [DescribeCfsFileSystems](https://www.tencentcloud.com/document/product/582/38170?from_cn_redirect=1).
         * @type {string || null}
         */
        this.FileSystemId = null;

        /**
         * Snapshot name. It supports up to 64 characters and can include Chinese characters, digits, underscores (_), and hyphens (-).
         * @type {string || null}
         */
        this.SnapshotName = null;

        /**
         * Snapshot tag
         * @type {Array.<TagInfo> || null}
         */
        this.ResourceTags = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.FileSystemId = 'FileSystemId' in params ? params.FileSystemId : null;
        this.SnapshotName = 'SnapshotName' in params ? params.SnapshotName : null;

        if (params.ResourceTags) {
            this.ResourceTags = new Array();
            for (let z in params.ResourceTags) {
                let obj = new TagInfo();
                obj.deserialize(params.ResourceTags[z]);
                this.ResourceTags.push(obj);
            }
        }

    }
}

/**
 * DescribeBucketList request structure.
 * @class
 */
class DescribeBucketListRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * Data source service provider. COS: Tencent Cloud COS, OSS: Alibaba Cloud OSS, OBS: Huawei Cloud OBS.
         * @type {string || null}
         */
        this.SrcService = null;

        /**
         * SecretId of the data source account.
         * @type {string || null}
         */
        this.SrcSecretId = null;

        /**
         * SecretKey of the data source account.
         * @type {string || null}
         */
        this.SrcSecretKey = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.SrcService = 'SrcService' in params ? params.SrcService : null;
        this.SrcSecretId = 'SrcSecretId' in params ? params.SrcSecretId : null;
        this.SrcSecretKey = 'SrcSecretKey' in params ? params.SrcSecretKey : null;

    }
}

/**
 * DeleteCfsRule request structure.
 * @class
 */
class DeleteCfsRuleRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * Permission group ID, which can be obtained through the [DescribeCfsPGroups API](https://www.tencentcloud.com/document/api/582/38157?from_cn_redirect=1).
         * @type {string || null}
         */
        this.PGroupId = null;

        /**
         * Rule ID, which can be obtained through the [DescribeCfsRules](https://www.tencentcloud.com/document/api/582/38156?from_cn_redirect=1) API.
         * @type {string || null}
         */
        this.RuleId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.PGroupId = 'PGroupId' in params ? params.PGroupId : null;
        this.RuleId = 'RuleId' in params ? params.RuleId : null;

    }
}

/**
 * ModifyAutoDeletePolicy response structure.
 * @class
 */
class ModifyAutoDeletePolicyResponse extends  AbstractModel {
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
 * ApplyPathLifecyclePolicy response structure.
 * @class
 */
class ApplyPathLifecyclePolicyResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Information of existing conflicting rules returned when rule conflicts occur.</p>
         * @type {Array.<CheckResult> || null}
         */
        this.CheckResults = null;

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

        if (params.CheckResults) {
            this.CheckResults = new Array();
            for (let z in params.CheckResults) {
                let obj = new CheckResult();
                obj.deserialize(params.CheckResults[z]);
                this.CheckResults.push(obj);
            }
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * UpdateCfsRule response structure.
 * @class
 */
class UpdateCfsRuleResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * Permission Group ID
         * @type {string || null}
         */
        this.PGroupId = null;

        /**
         * Rule ID
         * @type {string || null}
         */
        this.RuleId = null;

        /**
         * Accessible Client IPs or IP Ranges
         * @type {string || null}
         */
        this.AuthClientIp = null;

        /**
         * Read-write permission
         * @type {string || null}
         */
        this.RWPermission = null;

        /**
         * User permission
         * @type {string || null}
         */
        this.UserPermission = null;

        /**
         * Priority
         * @type {number || null}
         */
        this.Priority = null;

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
        this.PGroupId = 'PGroupId' in params ? params.PGroupId : null;
        this.RuleId = 'RuleId' in params ? params.RuleId : null;
        this.AuthClientIp = 'AuthClientIp' in params ? params.AuthClientIp : null;
        this.RWPermission = 'RWPermission' in params ? params.RWPermission : null;
        this.UserPermission = 'UserPermission' in params ? params.UserPermission : null;
        this.Priority = 'Priority' in params ? params.Priority : null;
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * DeleteMigrationTask response structure.
 * @class
 */
class DeleteMigrationTaskResponse extends  AbstractModel {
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
 * DescribeLifecycleDataTask request structure.
 * @class
 */
class DescribeLifecycleDataTaskRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * Start time. must be earlier than EndTime. only supports querying task data within the most recent 3 months.
         * @type {string || null}
         */
        this.StartTime = null;

        /**
         * End time. must be later than StartTime. only supports querying task data within the most recent 3 months.
         * @type {string || null}
         */
        this.EndTime = null;

        /**
         * Task ID.
         * @type {string || null}
         */
        this.TaskId = null;

        /**
         * Offset paging number	
         * @type {number || null}
         */
        this.Offset = null;

        /**
         * Limit page size	
         * @type {number || null}
         */
        this.Limit = null;

        /**
         * Filter conditions, TaskName, FileSystemId, Type.
         * @type {Array.<Filter> || null}
         */
        this.Filters = null;

        /**
         * File system version; v3.1: pcfs/hifs v4.0: Turbo.
         * @type {string || null}
         */
        this.CfsVersion = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.StartTime = 'StartTime' in params ? params.StartTime : null;
        this.EndTime = 'EndTime' in params ? params.EndTime : null;
        this.TaskId = 'TaskId' in params ? params.TaskId : null;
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
        this.CfsVersion = 'CfsVersion' in params ? params.CfsVersion : null;

    }
}

/**
 * DescribeSnapshotOperationLogs response structure.
 * @class
 */
class DescribeSnapshotOperationLogsResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * Snapshot ID
         * @type {string || null}
         */
        this.SnapshotId = null;

        /**
         * Operation log
         * @type {Array.<SnapshotOperateLog> || null}
         */
        this.SnapshotOperates = null;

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
        this.SnapshotId = 'SnapshotId' in params ? params.SnapshotId : null;

        if (params.SnapshotOperates) {
            this.SnapshotOperates = new Array();
            for (let z in params.SnapshotOperates) {
                let obj = new SnapshotOperateLog();
                obj.deserialize(params.SnapshotOperates[z]);
                this.SnapshotOperates.push(obj);
            }
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * ModifyAutoDeletePolicy request structure.
 * @class
 */
class ModifyAutoDeletePolicyRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>File system ID.</p>
         * @type {string || null}
         */
        this.FileSystemId = null;

        /**
         * <p>Automatic cleanup policy ID.</p>
         * @type {string || null}
         */
        this.PolicyId = null;

        /**
         * <p>List of automatic cleanup paths.</p>
         * @type {Array.<string> || null}
         */
        this.Paths = null;

        /**
         * <p>Automatic cleanup policy name.</p>
         * @type {string || null}
         */
        this.PolicyName = null;

        /**
         * <p>Policy status.</p><p>Valid values:</p><ul><li>enabled: Enabled.</li><li>disabled: Disabled.</li></ul>
         * @type {string || null}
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
        this.FileSystemId = 'FileSystemId' in params ? params.FileSystemId : null;
        this.PolicyId = 'PolicyId' in params ? params.PolicyId : null;
        this.Paths = 'Paths' in params ? params.Paths : null;
        this.PolicyName = 'PolicyName' in params ? params.PolicyName : null;
        this.Status = 'Status' in params ? params.Status : null;

    }
}

/**
 * DeleteCfsFileSystem request structure.
 * @class
 */
class DeleteCfsFileSystemRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * File system ID, which can be obtained through the [API for querying file systems](https://www.tencentcloud.com/document/api/582/38170?from_cn_redirect=1). Note: Before deleting a file system, you need to call the DeleteMountTarget API to delete the mount target of the file system. Otherwise, the deletion will fail.
         * @type {string || null}
         */
        this.FileSystemId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.FileSystemId = 'FileSystemId' in params ? params.FileSystemId : null;

    }
}

/**
 * DeleteLifecyclePolicy response structure.
 * @class
 */
class DeleteLifecyclePolicyResponse extends  AbstractModel {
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
 * CreateCfsPGroup response structure.
 * @class
 */
class CreateCfsPGroupResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * Permission Group ID
         * @type {string || null}
         */
        this.PGroupId = null;

        /**
         * Permission Group Name
         * @type {string || null}
         */
        this.Name = null;

        /**
         * Permission Group Description Information
         * @type {string || null}
         */
        this.DescInfo = null;

        /**
         * Number of File Systems Bound to this Permission Group
         * @type {number || null}
         */
        this.BindCfsNum = null;

        /**
         * Permission Group Creation Time
         * @type {string || null}
         */
        this.CDate = null;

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
        this.PGroupId = 'PGroupId' in params ? params.PGroupId : null;
        this.Name = 'Name' in params ? params.Name : null;
        this.DescInfo = 'DescInfo' in params ? params.DescInfo : null;
        this.BindCfsNum = 'BindCfsNum' in params ? params.BindCfsNum : null;
        this.CDate = 'CDate' in params ? params.CDate : null;
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * DescribeCfsServiceStatus request structure.
 * @class
 */
class DescribeCfsServiceStatusRequest extends  AbstractModel {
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
 * Returns the rule information list if there is a rule conflict.
 * @class
 */
class CheckResult extends  AbstractModel {
    constructor(){
        super();

        /**
         * Lifecycle management policy ID.
         * @type {string || null}
         */
        this.LifecyclePolicyID = null;

        /**
         * File system ID.
         * @type {string || null}
         */
        this.FileSystemId = null;

        /**
         * Directory absolute path.
         * @type {string || null}
         */
        this.Path = null;

        /**
         * List of management rules associated with the lifecycle management policy.
         * @type {Array.<LifecycleRule> || null}
         */
        this.LifecycleRules = null;

        /**
         * Target path.
         * @type {string || null}
         */
        this.TargetPath = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.LifecyclePolicyID = 'LifecyclePolicyID' in params ? params.LifecyclePolicyID : null;
        this.FileSystemId = 'FileSystemId' in params ? params.FileSystemId : null;
        this.Path = 'Path' in params ? params.Path : null;

        if (params.LifecycleRules) {
            this.LifecycleRules = new Array();
            for (let z in params.LifecycleRules) {
                let obj = new LifecycleRule();
                obj.deserialize(params.LifecycleRules[z]);
                this.LifecycleRules.push(obj);
            }
        }
        this.TargetPath = 'TargetPath' in params ? params.TargetPath : null;

    }
}

/**
 * DescribeAutoDeletePolicies request structure.
 * @class
 */
class DescribeAutoDeletePoliciesRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>File system ID</p>
         * @type {string || null}
         */
        this.FileSystemId = null;

        /**
         * <p>Page offset.</p>
         * @type {number || null}
         */
        this.Offset = null;

        /**
         * <p>Page size.</p>
         * @type {number || null}
         */
        this.Limit = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.FileSystemId = 'FileSystemId' in params ? params.FileSystemId : null;
        this.Offset = 'Offset' in params ? params.Offset : null;
        this.Limit = 'Limit' in params ? params.Limit : null;

    }
}

/**
 * DeleteMigrationTask request structure.
 * @class
 */
class DeleteMigrationTaskRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * Migration Task ID
         * @type {string || null}
         */
        this.TaskId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.TaskId = 'TaskId' in params ? params.TaskId : null;

    }
}

/**
 * Information of permission groups bound to a file system
 * @class
 */
class PGroup extends  AbstractModel {
    constructor(){
        super();

        /**
         * Permission group ID
         * @type {string || null}
         */
        this.PGroupId = null;

        /**
         * Permission group name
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
        this.PGroupId = 'PGroupId' in params ? params.PGroupId : null;
        this.Name = 'Name' in params ? params.Name : null;

    }
}

/**
 * CreateAutoSnapshotPolicy response structure.
 * @class
 */
class CreateAutoSnapshotPolicyResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * Snapshot policy ID
         * @type {string || null}
         */
        this.AutoSnapshotPolicyId = null;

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
        this.AutoSnapshotPolicyId = 'AutoSnapshotPolicyId' in params ? params.AutoSnapshotPolicyId : null;
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * ModifyFileSystemAutoScaleUpRule response structure.
 * @class
 */
class ModifyFileSystemAutoScaleUpRuleResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * File System ID
         * @type {string || null}
         */
        this.FileSystemId = null;

        /**
         * Rule status. 0: Disabled; 1: Enabled.
         * @type {number || null}
         */
        this.Status = null;

        /**
         * Scale-up threshold. The valid range is 10–90.
         * @type {number || null}
         */
        this.ScaleUpThreshold = null;

        /**
         * Threshold reached after scale-up. The valid range is 10–90.
         * @type {number || null}
         */
        this.TargetThreshold = null;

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
        this.FileSystemId = 'FileSystemId' in params ? params.FileSystemId : null;
        this.Status = 'Status' in params ? params.Status : null;
        this.ScaleUpThreshold = 'ScaleUpThreshold' in params ? params.ScaleUpThreshold : null;
        this.TargetThreshold = 'TargetThreshold' in params ? params.TargetThreshold : null;
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Data flow information
 * @class
 */
class DataFlowInfo extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Data flow management ID</p>
         * @type {string || null}
         */
        this.DataFlowId = null;

        /**
         * <p>Data flow name</p>
         * @type {string || null}
         */
        this.DataFlowName = null;

        /**
         * <p>Source data type</p>
         * @type {string || null}
         */
        this.SourceStorageType = null;

        /**
         * <p>Source storage address</p>
         * @type {string || null}
         */
        this.SourceStorageAddress = null;

        /**
         * <p>Source path</p>
         * @type {string || null}
         */
        this.SourcePath = null;

        /**
         * <p>Target path in the file system specified when setting data flow. It must start with /cfs/ and represents a logical path inside the file storage instance, not a local mount point path.<br>Example:</p><ul><li>If the CFS root directory / is mounted, and you need to map the source directory on object storage to test1/test2 under the mount path, the value of this parameter is /cfs/test1/test2.</li><li>If the CFS subdirectory /subdir is mounted, and you need to map the source directory on object storage to test1/test2 under the mount path, the value of this parameter is /cfs/subdir/test1/test2.</li></ul>
         * @type {string || null}
         */
        this.TargetPath = null;

        /**
         * <p>available: effective<br>pending: configuring<br>unavailable: ineffective<br>deleting: deleting</p>
         * @type {string || null}
         */
        this.Status = null;

        /**
         * <p>Creation time.</p>
         * @type {string || null}
         */
        this.CreationTime = null;

        /**
         * <p>File system ID</p>
         * @type {string || null}
         */
        this.FileSystemId = null;

        /**
         * <p>0: Disable automatic update.</p><p>1: Enable automatic update.</p>
         * @type {number || null}
         */
        this.AutoRefresh = null;

        /**
         * <p>Topic parameter used by KafkaConsumer for consumption</p>
         * @type {string || null}
         */
        this.UserKafkaTopic = null;

        /**
         * <p>Service address</p>
         * @type {string || null}
         */
        this.ServerAddr = null;

        /**
         * <p>Kafka consumer username</p>
         * @type {string || null}
         */
        this.UserName = null;

        /**
         * <p>Status of automatic refresh. available: effective<br>pending: configuring<br>unavailable: ineffective</p>
         * @type {string || null}
         */
        this.AutoRefreshStatus = null;

        /**
         * <p>Time when automatic refresh is enabled</p>
         * @type {string || null}
         */
        this.AutoRefreshTime = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.DataFlowId = 'DataFlowId' in params ? params.DataFlowId : null;
        this.DataFlowName = 'DataFlowName' in params ? params.DataFlowName : null;
        this.SourceStorageType = 'SourceStorageType' in params ? params.SourceStorageType : null;
        this.SourceStorageAddress = 'SourceStorageAddress' in params ? params.SourceStorageAddress : null;
        this.SourcePath = 'SourcePath' in params ? params.SourcePath : null;
        this.TargetPath = 'TargetPath' in params ? params.TargetPath : null;
        this.Status = 'Status' in params ? params.Status : null;
        this.CreationTime = 'CreationTime' in params ? params.CreationTime : null;
        this.FileSystemId = 'FileSystemId' in params ? params.FileSystemId : null;
        this.AutoRefresh = 'AutoRefresh' in params ? params.AutoRefresh : null;
        this.UserKafkaTopic = 'UserKafkaTopic' in params ? params.UserKafkaTopic : null;
        this.ServerAddr = 'ServerAddr' in params ? params.ServerAddr : null;
        this.UserName = 'UserName' in params ? params.UserName : null;
        this.AutoRefreshStatus = 'AutoRefreshStatus' in params ? params.AutoRefreshStatus : null;
        this.AutoRefreshTime = 'AutoRefreshTime' in params ? params.AutoRefreshTime : null;

    }
}

/**
 * Version Control - Type Array
 * @class
 */
class AvailableType extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Protocol and sale details</p>
         * @type {Array.<AvailableProtoStatus> || null}
         */
        this.Protocols = null;

        /**
         * <p>Storage type. In the response, SD indicates Standard storage, HP indicates High-Performance storage, TB indicates Standard Turbo storage, and TP indicates High-Performance Turbo storage.</p>
         * @type {string || null}
         */
        this.Type = null;

        /**
         * <p>Whether prepaid is supported. In the response, true indicates supported, and false indicates not supported.</p>
         * @type {boolean || null}
         */
        this.Prepayment = null;

        /**
         * <p>File system version.</p><p>Valid values:</p><ul><li>v1.5: General series</li><li>v3.1: General series (enhanced)</li><li>v4.0: Turbo series</li></ul>
         * @type {string || null}
         */
        this.Version = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }

        if (params.Protocols) {
            this.Protocols = new Array();
            for (let z in params.Protocols) {
                let obj = new AvailableProtoStatus();
                obj.deserialize(params.Protocols[z]);
                this.Protocols.push(obj);
            }
        }
        this.Type = 'Type' in params ? params.Type : null;
        this.Prepayment = 'Prepayment' in params ? params.Prepayment : null;
        this.Version = 'Version' in params ? params.Version : null;

    }
}

/**
 * Lifecycle management policy information
 * @class
 */
class LifecyclePolicy extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Time when the lifecycle management policy was created.</p>
         * @type {string || null}
         */
        this.CreateTime = null;

        /**
         * <p>Lifecycle management policy ID.</p>
         * @type {string || null}
         */
        this.LifecyclePolicyID = null;

        /**
         * <p>Lifecycle management policy name.</p>
         * @type {string || null}
         */
        this.LifecyclePolicyName = null;

        /**
         * <p>List of management rules associated with the lifecycle management policy.</p>
         * @type {Array.<LifecycleRule> || null}
         */
        this.LifecycleRules = null;

        /**
         * <p>List of absolute paths of directories associated with the lifecycle management policy.</p>
         * @type {Array.<PathInfo> || null}
         */
        this.Paths = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.CreateTime = 'CreateTime' in params ? params.CreateTime : null;
        this.LifecyclePolicyID = 'LifecyclePolicyID' in params ? params.LifecyclePolicyID : null;
        this.LifecyclePolicyName = 'LifecyclePolicyName' in params ? params.LifecyclePolicyName : null;

        if (params.LifecycleRules) {
            this.LifecycleRules = new Array();
            for (let z in params.LifecycleRules) {
                let obj = new LifecycleRule();
                obj.deserialize(params.LifecycleRules[z]);
                this.LifecycleRules.push(obj);
            }
        }

        if (params.Paths) {
            this.Paths = new Array();
            for (let z in params.Paths) {
                let obj = new PathInfo();
                obj.deserialize(params.Paths[z]);
                this.Paths.push(obj);
            }
        }

    }
}

/**
 * CreateCfsSnapshot response structure.
 * @class
 */
class CreateCfsSnapshotResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * File system snapshot id.
         * @type {string || null}
         */
        this.SnapshotId = null;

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
        this.SnapshotId = 'SnapshotId' in params ? params.SnapshotId : null;
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Manage rule associated with the lifecycle management policy.
 * @class
 */
class LifecycleRule extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Storage type after data dumping. Valid values: InfrequentAccess: Infrequent Access storage. ColdStorage: Cold storage.</p>
         * @type {string || null}
         */
        this.StorageType = null;

        /**
         * <p>File type for data dumping. Valid values: BIG_FILE: Very large files. STD_FILE: Standard files. SMALL_FILE: Small files. ALL: All files.</p>
         * @type {string || null}
         */
        this.FileType = null;

        /**
         * <p>Data dumping behavior. Valid values: Archive: Archive. Noarchive: Do not archive.</p>
         * @type {string || null}
         */
        this.Action = null;

        /**
         * <p>Trigger time for data dumping. It consists of "DEFAULT_ATIME_" and a number, in the unit of days. Leave this parameter empty when Action is Noarchive.</p>
         * @type {string || null}
         */
        this.Interval = null;

        /**
         * <p>Maximum size of a file for data dumping. The value must be in the format of "number + unit". Supported units: K (KiB), M (MiB), and G (GiB).</p>
         * @type {string || null}
         */
        this.FileMaxSize = null;

        /**
         * <p>Minimum size of a file for data dumping. The value must be in the format of "number + unit". Supported units: K (KiB), M (MiB), and G (GiB).</p>
         * @type {string || null}
         */
        this.FileMinSize = null;

        /**
         * <p>Policy type</p>
         * @type {string || null}
         */
        this.PolicyType = null;

        /**
         * <p>Threshold range [10-90]</p>
         * @type {number || null}
         */
        this.ExpireThreshold = null;

        /**
         * <p>Threshold range [10-90]</p>
         * @type {number || null}
         */
        this.TargetThreshold = null;

        /**
         * <p>Whether to overwrite a file in CFSTurbo if it has the same name as a file in the external storage.</p><p>true: Overwrite.</p><p>false: Do not overwrite (and hot storage data will not be released).</p><p>If this parameter is left empty, the default value is false.</p>
         * @type {boolean || null}
         */
        this.IsOverwrite = null;

        /**
         * <p>Whether to sync new files to S3 in near real time. true: Near real-time sync (within 30 seconds). false: Sync based on the time configured in the policy. The default value is false. This parameter takes effect only when StorageType=ExternalStorage.</p>
         * @type {boolean || null}
         */
        this.IsCreateRealTimeSync = null;

        /**
         * <p>Whether to sync modified files to S3 in near real time. true: Near real-time sync (within 30 seconds) / false: Sync based on the time configured in the policy. The default value is false. This parameter takes effect only when StorageType=ExternalStorage. It is independent of IsOverwrite.</p>
         * @type {boolean || null}
         */
        this.IsModifyRealTimeSync = null;

        /**
         * <p>Whether to sync file deletion to S3. true: Sync deletion (within 30 seconds) / false: Do not sync deletion. The default value is false. If this parameter is set to true, versioning must be enabled for the destination COS Bucket. This parameter takes effect only when StorageType=ExternalStorage.</p>
         * @type {boolean || null}
         */
        this.IsSyncDelete = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.StorageType = 'StorageType' in params ? params.StorageType : null;
        this.FileType = 'FileType' in params ? params.FileType : null;
        this.Action = 'Action' in params ? params.Action : null;
        this.Interval = 'Interval' in params ? params.Interval : null;
        this.FileMaxSize = 'FileMaxSize' in params ? params.FileMaxSize : null;
        this.FileMinSize = 'FileMinSize' in params ? params.FileMinSize : null;
        this.PolicyType = 'PolicyType' in params ? params.PolicyType : null;
        this.ExpireThreshold = 'ExpireThreshold' in params ? params.ExpireThreshold : null;
        this.TargetThreshold = 'TargetThreshold' in params ? params.TargetThreshold : null;
        this.IsOverwrite = 'IsOverwrite' in params ? params.IsOverwrite : null;
        this.IsCreateRealTimeSync = 'IsCreateRealTimeSync' in params ? params.IsCreateRealTimeSync : null;
        this.IsModifyRealTimeSync = 'IsModifyRealTimeSync' in params ? params.IsModifyRealTimeSync : null;
        this.IsSyncDelete = 'IsSyncDelete' in params ? params.IsSyncDelete : null;

    }
}

/**
 * DescribeCfsFileSystems response structure.
 * @class
 */
class DescribeCfsFileSystemsResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>File system information</p>
         * @type {Array.<FileSystemInfo> || null}
         */
        this.FileSystems = null;

        /**
         * <p>Total number of file systems</p>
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

        if (params.FileSystems) {
            this.FileSystems = new Array();
            for (let z in params.FileSystems) {
                let obj = new FileSystemInfo();
                obj.deserialize(params.FileSystems[z]);
                this.FileSystems.push(obj);
            }
        }
        this.TotalCount = 'TotalCount' in params ? params.TotalCount : null;
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * CreateCfsRule request structure.
 * @class
 */
class CreateCfsRuleRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * Permission group ID, which can be obtained through the [DescribeCfsPGroups API](https://www.tencentcloud.com/document/api/582/38157?from_cn_redirect=1).
         * @type {string || null}
         */
        this.PGroupId = null;

        /**
         * Enter a single IP or IP range, such as 10.1.10.11 or 10.10.1.0/24. The default address is *, indicating that all IPs are allowed. Be sure to enter the CVM instance's private network IP.
         * @type {string || null}
         */
        this.AuthClientIp = null;

        /**
         * Rule priority. The parameter range is 1–100. "1" indicates the highest and "100" indicates the lowest.
         * @type {number || null}
         */
        this.Priority = null;

        /**
         * Read-write permissions. The value can be RO or RW. Wherein, "RO" indicates read-only and "RW" indicates read-write. It is read-only by default if not specified.
         * @type {string || null}
         */
        this.RWPermission = null;

        /**
         * User permissions. Valid values: all_squash, no_all_squash, root_squash, and no_root_squash. The default value is root_squash
all_squash: All access users (including root) are mapped to anonymous users or user groups.
no_all_squash: All access users (including root) retain their original UID/GID information.
root_squash: Maps the root user to an anonymous user or user group, while non-root users retain their original UID/GID information.
no_root_squash: The effect is the same as no_all_squash. All access users (including root) retain their original UID/GID information.

         * @type {string || null}
         */
        this.UserPermission = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.PGroupId = 'PGroupId' in params ? params.PGroupId : null;
        this.AuthClientIp = 'AuthClientIp' in params ? params.AuthClientIp : null;
        this.Priority = 'Priority' in params ? params.Priority : null;
        this.RWPermission = 'RWPermission' in params ? params.RWPermission : null;
        this.UserPermission = 'UserPermission' in params ? params.UserPermission : null;

    }
}

/**
 * DeleteCfsFileSystem response structure.
 * @class
 */
class DeleteCfsFileSystemResponse extends  AbstractModel {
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
 * CreateCfsFileSystem response structure.
 * @class
 */
class CreateCfsFileSystemResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>File system creation time.</p>
         * @type {string || null}
         */
        this.CreationTime = null;

        /**
         * <p>User-defined file system name.</p>
         * @type {string || null}
         */
        this.CreationToken = null;

        /**
         * <p>File system ID.</p>
         * @type {string || null}
         */
        this.FileSystemId = null;

        /**
         * <p>File system status. Possible statuses include: "creating": Creating, "create_failed": Creation failed, "available": Available, "unserviced": Unavailable, "upgrading": Upgrading, and "deleting": Deleting.</p>
         * @type {string || null}
         */
        this.LifeCycleState = null;

        /**
         * <p>Used capacity of the file system, in bytes.</p>
         * @type {number || null}
         */
        this.SizeByte = null;

        /**
         * <p>AZ ID.</p>
         * @type {number || null}
         */
        this.ZoneId = null;

        /**
         * <p>User-defined file system name.</p>
         * @type {string || null}
         */
        this.FsName = null;

        /**
         * <p>Whether the file system is encrypted.</p>
         * @type {boolean || null}
         */
        this.Encrypted = null;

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
        this.CreationTime = 'CreationTime' in params ? params.CreationTime : null;
        this.CreationToken = 'CreationToken' in params ? params.CreationToken : null;
        this.FileSystemId = 'FileSystemId' in params ? params.FileSystemId : null;
        this.LifeCycleState = 'LifeCycleState' in params ? params.LifeCycleState : null;
        this.SizeByte = 'SizeByte' in params ? params.SizeByte : null;
        this.ZoneId = 'ZoneId' in params ? params.ZoneId : null;
        this.FsName = 'FsName' in params ? params.FsName : null;
        this.Encrypted = 'Encrypted' in params ? params.Encrypted : null;
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * COS bucket
 * @class
 */
class BucketInfo extends  AbstractModel {
    constructor(){
        super();

        /**
         * Bucket name
         * @type {string || null}
         */
        this.Name = null;

        /**
         * Bucket region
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
        this.Name = 'Name' in params ? params.Name : null;
        this.Region = 'Region' in params ? params.Region : null;

    }
}

/**
 * DeleteDataFlow response structure.
 * @class
 */
class DeleteDataFlowResponse extends  AbstractModel {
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
 * Snapshot operation log
 * @class
 */
class SnapshotOperateLog extends  AbstractModel {
    constructor(){
        super();

        /**
         * Operation type
CreateCfsSnapshot: Creates a snapshot
DeleteCfsSnapshot: Deletes a snapshot
CreateCfsFileSystem: Creates a file system
UpdateCfsSnapshotAttribute: Updates a snapshot
         * @type {string || null}
         */
        this.Action = null;

        /**
         * Operation time.
         * @type {string || null}
         */
        this.ActionTime = null;

        /**
         * Operation name
CreateCfsSnapshot
DeleteCfsSnapshot
CreateCfsFileSystem
UpdateCfsSnapshotAttribute
         * @type {string || null}
         */
        this.ActionName = null;

        /**
         * Operator uin.
         * @type {string || null}
         */
        this.Operator = null;

        /**
         * 1-In progress; 2-Succeeded; 3-Failed.
         * @type {number || null}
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
        this.Action = 'Action' in params ? params.Action : null;
        this.ActionTime = 'ActionTime' in params ? params.ActionTime : null;
        this.ActionName = 'ActionName' in params ? params.ActionName : null;
        this.Operator = 'Operator' in params ? params.Operator : null;
        this.Result = 'Result' in params ? params.Result : null;

    }
}

/**
 * Lifecycle task.
 * @class
 */
class LifecycleDataTaskInfo extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Task ID.</p>
         * @type {string || null}
         */
        this.TaskId = null;

        /**
         * <p>Task status.</p><p>Valid values:</p><ul><li>init: queuing</li><li>running: running</li><li>finished: completed</li><li>failed: failed</li><li>stopping: stopping</li><li>stopped: stopped</li></ul>
         * @type {string || null}
         */
        this.TaskStatus = null;

        /**
         * <p>Task creation time</p>
         * @type {string || null}
         */
        this.CreationTime = null;

        /**
         * <p>Task end time</p>
         * @type {string || null}
         */
        this.FinishTime = null;

        /**
         * <p>Total number of files</p>
         * @type {number || null}
         */
        this.FileTotalCount = null;

        /**
         * <p>Number of files processed successfully</p>
         * @type {number || null}
         */
        this.FileSuccessedCount = null;

        /**
         * <p>Number of files that have failed</p>
         * @type {number || null}
         */
        this.FileFailedCount = null;

        /**
         * <p>File size, in bytes</p>
         * @type {number || null}
         */
        this.FileTotalSize = null;

        /**
         * <p>Size of processed files, in bytes</p>
         * @type {number || null}
         */
        this.FileSuccessedSize = null;

        /**
         * <p>Size of failed files, in bytes</p>
         * @type {number || null}
         */
        this.FileFailedSize = null;

        /**
         * <p>Total file list.</p>
         * @type {string || null}
         */
        this.FileTotalList = null;

        /**
         * <p>List of successful files.</p>
         * @type {string || null}
         */
        this.FileSuccessedList = null;

        /**
         * <p>List of failed files.</p>
         * @type {string || null}
         */
        this.FileFailedList = null;

        /**
         * <p>FileSystemId</p>
         * @type {string || null}
         */
        this.FileSystemId = null;

        /**
         * <p>Task name.</p>
         * @type {string || null}
         */
        this.TaskName = null;

        /**
         * <p>Task path.</p>
         * @type {string || null}
         */
        this.TaskPath = null;

        /**
         * <p>Task type. archive: an archiving task. restore: a retrieval task.</p>
         * @type {string || null}
         */
        this.Type = null;

        /**
         * <p>Data flow Id.</p>
         * @type {string || null}
         */
        this.DataFlowId = null;

        /**
         * <p>Whether to overwrite files with the same name in CFS Turbo and external storage.</p><p>true: Overwrite.</p><p>false: Do not overwrite (and hot storage data will not be released).<br>If this parameter is left empty, the default value is false.</p>
         * @type {boolean || null}
         */
        this.IsOverwrite = null;

        /**
         * <p>Path of the data manifest file. Each line in the manifest file is the full path of a file to be processed. All paths (including the manifest file path and the paths of files to be processed in each line of the manifest file) must start with /cfs and point to existing files in the CFS file system. This parameter and TaskPath are alternative. <br>Example:</p><ul><li>If the CFS root directory / is mounted and the manifest file is located at lists/archive_list.txt under the mount path, set this parameter to /cfs/lists/archive_list.txt.</li><li>If the CFS subdirectory /subdir is mounted and the manifest file is located at lists/archive_list.txt under the mount path, set this parameter to /cfs/subdir/lists/archive_list.txt.</li></ul>
         * @type {string || null}
         */
        this.ListPath = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.TaskId = 'TaskId' in params ? params.TaskId : null;
        this.TaskStatus = 'TaskStatus' in params ? params.TaskStatus : null;
        this.CreationTime = 'CreationTime' in params ? params.CreationTime : null;
        this.FinishTime = 'FinishTime' in params ? params.FinishTime : null;
        this.FileTotalCount = 'FileTotalCount' in params ? params.FileTotalCount : null;
        this.FileSuccessedCount = 'FileSuccessedCount' in params ? params.FileSuccessedCount : null;
        this.FileFailedCount = 'FileFailedCount' in params ? params.FileFailedCount : null;
        this.FileTotalSize = 'FileTotalSize' in params ? params.FileTotalSize : null;
        this.FileSuccessedSize = 'FileSuccessedSize' in params ? params.FileSuccessedSize : null;
        this.FileFailedSize = 'FileFailedSize' in params ? params.FileFailedSize : null;
        this.FileTotalList = 'FileTotalList' in params ? params.FileTotalList : null;
        this.FileSuccessedList = 'FileSuccessedList' in params ? params.FileSuccessedList : null;
        this.FileFailedList = 'FileFailedList' in params ? params.FileFailedList : null;
        this.FileSystemId = 'FileSystemId' in params ? params.FileSystemId : null;
        this.TaskName = 'TaskName' in params ? params.TaskName : null;
        this.TaskPath = 'TaskPath' in params ? params.TaskPath : null;
        this.Type = 'Type' in params ? params.Type : null;
        this.DataFlowId = 'DataFlowId' in params ? params.DataFlowId : null;
        this.IsOverwrite = 'IsOverwrite' in params ? params.IsOverwrite : null;
        this.ListPath = 'ListPath' in params ? params.ListPath : null;

    }
}

/**
 * DescribeLifecyclePolicies response structure.
 * @class
 */
class DescribeLifecyclePoliciesResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * Page number of the list.
         * @type {number || null}
         */
        this.PageNumber = null;

        /**
         * Number of lifecycle management policies per page.
         * @type {number || null}
         */
        this.PageSize = null;

        /**
         * Total number of lifecycle management policies.
         * @type {number || null}
         */
        this.TotalCount = null;

        /**
         * List of lifecycle management policies.
         * @type {Array.<LifecyclePolicy> || null}
         */
        this.LifecyclePolicies = null;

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
        this.PageNumber = 'PageNumber' in params ? params.PageNumber : null;
        this.PageSize = 'PageSize' in params ? params.PageSize : null;
        this.TotalCount = 'TotalCount' in params ? params.TotalCount : null;

        if (params.LifecyclePolicies) {
            this.LifecyclePolicies = new Array();
            for (let z in params.LifecyclePolicies) {
                let obj = new LifecyclePolicy();
                obj.deserialize(params.LifecyclePolicies[z]);
                this.LifecyclePolicies.push(obj);
            }
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Basic information of a file system
 * @class
 */
class FileSystemInfo extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Creation time.</p>
         * @type {string || null}
         */
        this.CreationTime = null;

        /**
         * <p>User-defined name.</p>
         * @type {string || null}
         */
        this.CreationToken = null;

        /**
         * <p>File system ID.</p>
         * @type {string || null}
         */
        this.FileSystemId = null;

        /**
         * <p>File system status. Valid values:</p><ul><li>creating: Creating</li><li>mounting: Mounting</li><li>create_failed: Failed to create</li><li>available: Available</li><li>unserviced: Service suspended</li><li>upgrading: Upgrading</li></ul>
         * @type {string || null}
         */
        this.LifeCycleState = null;

        /**
         * <p>Used capacity of the file system. Unit: Byte.</p>
         * @type {number || null}
         */
        this.SizeByte = null;

        /**
         * <p>File system space limit. Unit: GiB.</p>
         * @type {number || null}
         */
        this.SizeLimit = null;

        /**
         * <p>Region ID.</p>
         * @type {number || null}
         */
        this.ZoneId = null;

        /**
         * <p>Region name.</p>
         * @type {string || null}
         */
        this.Zone = null;

        /**
         * <p>File system protocol type. Valid values: NFS, CIFS, and TURBO.</p>
         * @type {string || null}
         */
        this.Protocol = null;

        /**
         * <p>Storage type. Valid values: HP: General performance; SD: General standard; TP: turbo performance; TB: turbo standard; THP: Throughput.</p>
         * @type {string || null}
         */
        this.StorageType = null;

        /**
         * <p>Prepaid storage pack bound to the file system.</p>
         * @type {string || null}
         */
        this.StorageResourcePkg = null;

        /**
         * <p>Prepaid bandwidth pack bound to the file system (not supported yet).</p>
         * @type {string || null}
         */
        this.BandwidthResourcePkg = null;

        /**
         * <p>Information of the permission group bound to the file system.</p>
         * @type {PGroup || null}
         */
        this.PGroup = null;

        /**
         * <p>User-defined name.</p>
         * @type {string || null}
         */
        this.FsName = null;

        /**
         * <p>Whether the file system is encrypted. true: encrypted; false: not encrypted.</p>
         * @type {boolean || null}
         */
        this.Encrypted = null;

        /**
         * <p>Key used for encryption, which can be the key ID or ARN.</p>
         * @type {string || null}
         */
        this.KmsKeyId = null;

        /**
         * <p>Application ID.</p>
         * @type {number || null}
         */
        this.AppId = null;

        /**
         * <p>Maximum file system throughput, which is determined by the current used storage capacity of the file system, the bound storage pack, and the throughput pack. Unit: MiB/s.</p>
         * @type {number || null}
         */
        this.BandwidthLimit = null;

        /**
         * <p>Snapshot policy associated with the file system.</p>
         * @type {string || null}
         */
        this.AutoSnapshotPolicyId = null;

        /**
         * <p>Snapshot processing status of the file system. snapping: snapshot in progress; normal: normal status.</p>
         * @type {string || null}
         */
        this.SnapStatus = null;

        /**
         * <p>Maximum capacity specification of the file system.<br>Unit: GiB.</p>
         * @type {number || null}
         */
        this.Capacity = null;

        /**
         * <p>List of file system tags.</p>
         * @type {Array.<TagInfo> || null}
         */
        this.Tags = null;

        /**
         * <p>Lifecycle management status of the file system.<br>NotAvailable: Unavailable.<br>Available: Available.</p>
         * @type {string || null}
         */
        this.TieringState = null;

        /**
         * <p>Tiered storage details.</p>
         * @type {TieringDetailInfo || null}
         */
        this.TieringDetail = null;

        /**
         * <p>Automatic scaling policy of the file system.</p>
         * @type {AutoScaleUpRule || null}
         */
        this.AutoScaleUpRule = null;

        /**
         * <p>File system version.</p>
         * @type {string || null}
         */
        this.Version = null;

        /**
         * <p>Additional performance information.</p>
         * @type {Array.<ExstraPerformanceInfo> || null}
         */
        this.ExstraPerformanceInfo = null;

        /**
         * <p>basic: standard metadata type.<br>enhanced: enhanced metadata type.</p>
         * @type {string || null}
         */
        this.MetaType = null;

        /**
         * <p>Business scenario.</p><p>Valid values:</p><ul><li>AgentSandbox: Create AgentCFS.</li></ul>
         * @type {string || null}
         */
        this.Scenario = null;

        /**
         * <p>Overfull deletion capacity ratio. 0.0 indicates disabled.</p><p>Value range: [0.0, 1.0].</p>
         * @type {number || null}
         */
        this.FullDeleteCapacityUsage = null;

        /**
         * <p>Minimum survival time before overfull deletion, in seconds.</p><p>Unit: seconds.</p>
         * @type {number || null}
         */
        this.FullDeleteMinTtl = null;

        /**
         * <p>Expiration deletion TTL, in seconds. 0 indicates disabled.</p><p>Unit: seconds.</p>
         * @type {number || null}
         */
        this.ExpireDeleteTtl = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.CreationTime = 'CreationTime' in params ? params.CreationTime : null;
        this.CreationToken = 'CreationToken' in params ? params.CreationToken : null;
        this.FileSystemId = 'FileSystemId' in params ? params.FileSystemId : null;
        this.LifeCycleState = 'LifeCycleState' in params ? params.LifeCycleState : null;
        this.SizeByte = 'SizeByte' in params ? params.SizeByte : null;
        this.SizeLimit = 'SizeLimit' in params ? params.SizeLimit : null;
        this.ZoneId = 'ZoneId' in params ? params.ZoneId : null;
        this.Zone = 'Zone' in params ? params.Zone : null;
        this.Protocol = 'Protocol' in params ? params.Protocol : null;
        this.StorageType = 'StorageType' in params ? params.StorageType : null;
        this.StorageResourcePkg = 'StorageResourcePkg' in params ? params.StorageResourcePkg : null;
        this.BandwidthResourcePkg = 'BandwidthResourcePkg' in params ? params.BandwidthResourcePkg : null;

        if (params.PGroup) {
            let obj = new PGroup();
            obj.deserialize(params.PGroup)
            this.PGroup = obj;
        }
        this.FsName = 'FsName' in params ? params.FsName : null;
        this.Encrypted = 'Encrypted' in params ? params.Encrypted : null;
        this.KmsKeyId = 'KmsKeyId' in params ? params.KmsKeyId : null;
        this.AppId = 'AppId' in params ? params.AppId : null;
        this.BandwidthLimit = 'BandwidthLimit' in params ? params.BandwidthLimit : null;
        this.AutoSnapshotPolicyId = 'AutoSnapshotPolicyId' in params ? params.AutoSnapshotPolicyId : null;
        this.SnapStatus = 'SnapStatus' in params ? params.SnapStatus : null;
        this.Capacity = 'Capacity' in params ? params.Capacity : null;

        if (params.Tags) {
            this.Tags = new Array();
            for (let z in params.Tags) {
                let obj = new TagInfo();
                obj.deserialize(params.Tags[z]);
                this.Tags.push(obj);
            }
        }
        this.TieringState = 'TieringState' in params ? params.TieringState : null;

        if (params.TieringDetail) {
            let obj = new TieringDetailInfo();
            obj.deserialize(params.TieringDetail)
            this.TieringDetail = obj;
        }

        if (params.AutoScaleUpRule) {
            let obj = new AutoScaleUpRule();
            obj.deserialize(params.AutoScaleUpRule)
            this.AutoScaleUpRule = obj;
        }
        this.Version = 'Version' in params ? params.Version : null;

        if (params.ExstraPerformanceInfo) {
            this.ExstraPerformanceInfo = new Array();
            for (let z in params.ExstraPerformanceInfo) {
                let obj = new ExstraPerformanceInfo();
                obj.deserialize(params.ExstraPerformanceInfo[z]);
                this.ExstraPerformanceInfo.push(obj);
            }
        }
        this.MetaType = 'MetaType' in params ? params.MetaType : null;
        this.Scenario = 'Scenario' in params ? params.Scenario : null;
        this.FullDeleteCapacityUsage = 'FullDeleteCapacityUsage' in params ? params.FullDeleteCapacityUsage : null;
        this.FullDeleteMinTtl = 'FullDeleteMinTtl' in params ? params.FullDeleteMinTtl : null;
        this.ExpireDeleteTtl = 'ExpireDeleteTtl' in params ? params.ExpireDeleteTtl : null;

    }
}

/**
 * DescribeDataFlow request structure.
 * @class
 */
class DescribeDataFlowRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * File system ID, which can be obtained through [DescribeCfsFileSystems](https://www.tencentcloud.com/document/product/582/38170?from_cn_redirect=1).
         * @type {string || null}
         */
        this.FileSystemId = null;

        /**
         * Data flow ID, which is returned by the data flow creation.
         * @type {string || null}
         */
        this.DataFlowId = null;

        /**
         * Number of returned entries per query. Default value: 20. Maximum value: 100.
         * @type {number || null}
         */
        this.Limit = null;

        /**
         * Offset. Default value: 0.
         * @type {number || null}
         */
        this.Offset = null;

        /**
         * File system version. Version numbers: v1.5, v3.0, v3.1, and v4.0.
         * @type {string || null}
         */
        this.CfsVersion = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.FileSystemId = 'FileSystemId' in params ? params.FileSystemId : null;
        this.DataFlowId = 'DataFlowId' in params ? params.DataFlowId : null;
        this.Limit = 'Limit' in params ? params.Limit : null;
        this.Offset = 'Offset' in params ? params.Offset : null;
        this.CfsVersion = 'CfsVersion' in params ? params.CfsVersion : null;

    }
}

/**
 * BindAutoSnapshotPolicy request structure.
 * @class
 */
class BindAutoSnapshotPolicyRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * List of file system IDs to unbind, separated by comma (,). You can obtain the file system IDs through [DescribeCfsFileSystems](https://www.tencentcloud.com/document/product/582/38170?from_cn_redirect=1).
         * @type {string || null}
         */
        this.AutoSnapshotPolicyId = null;

        /**
         * ID of the snapshot policy to unbind, which can be obtained through [DescribeAutoSnapshotPolicies](https://www.tencentcloud.com/document/api/582/80208?from_cn_redirect=1).
         * @type {string || null}
         */
        this.FileSystemIds = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.AutoSnapshotPolicyId = 'AutoSnapshotPolicyId' in params ? params.AutoSnapshotPolicyId : null;
        this.FileSystemIds = 'FileSystemIds' in params ? params.FileSystemIds : null;

    }
}

/**
 * DescribeBucketList response structure.
 * @class
 */
class DescribeBucketListResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * Number of buckets
         * @type {number || null}
         */
        this.TotalCount = null;

        /**
         * Bucket list
         * @type {Array.<BucketInfo> || null}
         */
        this.BucketList = null;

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
        this.TotalCount = 'TotalCount' in params ? params.TotalCount : null;

        if (params.BucketList) {
            this.BucketList = new Array();
            for (let z in params.BucketList) {
                let obj = new BucketInfo();
                obj.deserialize(params.BucketList[z]);
                this.BucketList.push(obj);
            }
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * UpdateCfsFileSystemName response structure.
 * @class
 */
class UpdateCfsFileSystemNameResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * User-Defined File System Name
         * @type {string || null}
         */
        this.CreationToken = null;

        /**
         * File system ID.
         * @type {string || null}
         */
        this.FileSystemId = null;

        /**
         * User-Defined File System Name
         * @type {string || null}
         */
        this.FsName = null;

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
        this.CreationToken = 'CreationToken' in params ? params.CreationToken : null;
        this.FileSystemId = 'FileSystemId' in params ? params.FileSystemId : null;
        this.FsName = 'FsName' in params ? params.FsName : null;
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * DescribeCfsSnapshotOverview response structure.
 * @class
 */
class DescribeCfsSnapshotOverviewResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * Statistics
         * @type {Array.<SnapshotStatistics> || null}
         */
        this.StatisticsList = null;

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

        if (params.StatisticsList) {
            this.StatisticsList = new Array();
            for (let z in params.StatisticsList) {
                let obj = new SnapshotStatistics();
                obj.deserialize(params.StatisticsList[z]);
                this.StatisticsList.push(obj);
            }
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Auto scale-out rule.
 * @class
 */
class AutoScaleUpRule extends  AbstractModel {
    constructor(){
        super();

        /**
         * Enable auto scale-out policy, disable.
         * @type {string || null}
         */
        this.Status = null;

        /**
         * Cluster usage percentage. start expansion when reaching this value. value range: [10-90].
         * @type {number || null}
         */
        this.ScaleThreshold = null;

        /**
         * Used capacity to total clusters ratio after expansion. value range: [10-90].
         * @type {number || null}
         */
        this.TargetThreshold = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Status = 'Status' in params ? params.Status : null;
        this.ScaleThreshold = 'ScaleThreshold' in params ? params.ScaleThreshold : null;
        this.TargetThreshold = 'TargetThreshold' in params ? params.TargetThreshold : null;

    }
}

/**
 * DeleteCfsSnapshot request structure.
 * @class
 */
class DeleteCfsSnapshotRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * Snapshot ID, which can be obtained through [DescribeCfsSnapshots](https://www.tencentcloud.com/document/api/582/80206?from_cn_redirect=1).
         * @type {string || null}
         */
        this.SnapshotId = null;

        /**
         * List of file system snapshot IDs to delete. Fill in at least one of the snapshot ID and ID list.
Snapshot ID, which can be obtained through [DescribeCfsSnapshots](https://www.tencentcloud.com/document/api/582/80206?from_cn_redirect=1).
         * @type {Array.<string> || null}
         */
        this.SnapshotIds = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.SnapshotId = 'SnapshotId' in params ? params.SnapshotId : null;
        this.SnapshotIds = 'SnapshotIds' in params ? params.SnapshotIds : null;

    }
}

/**
 * DescribeCfsFileSystemClients request structure.
 * @class
 */
class DescribeCfsFileSystemClientsRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * File system ID, which can be obtained through the [API for querying file systems](https://www.tencentcloud.com/document/api/582/38170?from_cn_redirect=1).
         * @type {string || null}
         */
        this.FileSystemId = null;

        /**
         * Page Offset. Default value: 0.
         * @type {number || null}
         */
        this.Offset = null;

        /**
         * Page size. Default value: 10. Maximum value: 100.
         * @type {number || null}
         */
        this.Limit = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.FileSystemId = 'FileSystemId' in params ? params.FileSystemId : null;
        this.Offset = 'Offset' in params ? params.Offset : null;
        this.Limit = 'Limit' in params ? params.Limit : null;

    }
}

/**
 * CreateDataRetrieval request structure.
 * @class
 */
class CreateDataRetrievalRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>File system instance ID, which can be obtained through the DescribeCfsFileSystems API. Example value: cfs-xxxxxx</p>
         * @type {string || null}
         */
        this.FileSystemId = null;

        /**
         * <p>Data retrieval name. Example value: DataDive</p>
         * @type {string || null}
         */
        this.DataRetrievalName = null;

        /**
         * <p>Aggregated retrieval condition. Example value: from entries|where size &gt;4096</p>
         * @type {string || null}
         */
        this.CompoundCondition = null;

        /**
         * <p>List retrieval condition.</p>
         * @type {string || null}
         */
        this.QueryCondition = null;

        /**
         * <p>Monthly data retrieval. Valid values: 1–31. The retrieval will be automatically created on the specified day of each month. For example, 1 indicates the 1st day of a month. You must specify either this parameter or DayOfWeek. Example value: 1</p>
         * @type {string || null}
         */
        this.DayOfMonth = null;

        /**
         * <p>Day of the week for data retrieval repetition. Valid values: 1–7. 1 indicates Monday and 7 indicates Sunday. You must specify either this parameter or DayOfMonth. Example value: 2,3</p>
         * @type {string || null}
         */
        this.DayOfWeek = null;

        /**
         * <p>Hour of the day for repetition. Valid values: 0–23. Example value: 1,3,5</p>
         * @type {string || null}
         */
        this.Hour = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.FileSystemId = 'FileSystemId' in params ? params.FileSystemId : null;
        this.DataRetrievalName = 'DataRetrievalName' in params ? params.DataRetrievalName : null;
        this.CompoundCondition = 'CompoundCondition' in params ? params.CompoundCondition : null;
        this.QueryCondition = 'QueryCondition' in params ? params.QueryCondition : null;
        this.DayOfMonth = 'DayOfMonth' in params ? params.DayOfMonth : null;
        this.DayOfWeek = 'DayOfWeek' in params ? params.DayOfWeek : null;
        this.Hour = 'Hour' in params ? params.Hour : null;

    }
}

/**
 * Version Control - Protocol Details
 * @class
 */
class AvailableProtoStatus extends  AbstractModel {
    constructor(){
        super();

        /**
         * Sales status. The value can be sale_out, selling, or no_selling. Wherein, "sale_out" indicates Sold Out; "selling" indicates Available for Sale; "no_selling" indicates Not Available for Sale.
         * @type {string || null}
         */
        this.SaleStatus = null;

        /**
         * Protocol type. Valid values: NFS, CIFS, and TURBO.
         * @type {string || null}
         */
        this.Protocol = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.SaleStatus = 'SaleStatus' in params ? params.SaleStatus : null;
        this.Protocol = 'Protocol' in params ? params.Protocol : null;

    }
}

/**
 * DescribeCfsFileSystems request structure.
 * @class
 */
class DescribeCfsFileSystemsRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>File system ID.</p>
         * @type {string || null}
         */
        this.FileSystemId = null;

        /**
         * <p>Virtual Private Cloud (VPC) ID.</p>
         * @type {string || null}
         */
        this.VpcId = null;

        /**
         * <p>Subnet ID.</p>
         * @type {string || null}
         */
        this.SubnetId = null;

        /**
         * <p>Offset for pagination. Default value: 0.</p>
         * @type {number || null}
         */
        this.Offset = null;

        /**
         * <p>Limit for page size. Default value: 10.</p>
         * @type {number || null}
         */
        this.Limit = null;

        /**
         * <p>User-defined name.</p>
         * @type {string || null}
         */
        this.CreationToken = null;

        /**
         * <p>Filter conditions.<br><br><li>Protocol - Array of String - optional - (Filter condition) Filters by protocol. (NFS | CIFS | TURBO) </li><br><br><li>StorageType - Array of String - optional - (Filter condition) Filters by storage type. (SD | HP | TB | TP | THP) </li><br><br><li>LifeCycleState - Array of String - optional - (Filter condition) Filters by lifecycle state. (creating | create_failed | available | deleting | delete_failed | upgrading | unserviced | expanding) </li><br><br><li>Zone - Array of String - optional - (Filter condition) Filters by AZ. (For example: ap-guangzhou-3) </li><br><br><li>IpAddress - Array of String - optional - (Filter condition) Filters by export point IP address. (For example: 10.0.0.3) </li><br><br><li>PGroupId - Array of String - optional - (Filter condition) Filters by permission group ID. (For example: pgroup-xxxxxrxt) </li><br><br><li>PGroupName - Array of String - optional - (Filter condition) Filters by permission group name. (For example: default permission group) </li><br><br><li>Scenario- Array of String - optional - (Filter condition) Filters by permission group name. (For example: AgentSandbox) </li></p>
         * @type {Array.<Filter> || null}
         */
        this.Filters = null;

        /**
         * <p>Tag.</p>
         * @type {Array.<TagInfo> || null}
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
        this.FileSystemId = 'FileSystemId' in params ? params.FileSystemId : null;
        this.VpcId = 'VpcId' in params ? params.VpcId : null;
        this.SubnetId = 'SubnetId' in params ? params.SubnetId : null;
        this.Offset = 'Offset' in params ? params.Offset : null;
        this.Limit = 'Limit' in params ? params.Limit : null;
        this.CreationToken = 'CreationToken' in params ? params.CreationToken : null;

        if (params.Filters) {
            this.Filters = new Array();
            for (let z in params.Filters) {
                let obj = new Filter();
                obj.deserialize(params.Filters[z]);
                this.Filters.push(obj);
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

    }
}

/**
 * Version Control - Zone Array
 * @class
 */
class AvailableRegion extends  AbstractModel {
    constructor(){
        super();

        /**
         * Zone name, for example, ap-beijing
         * @type {string || null}
         */
        this.Region = null;

        /**
         * Zone name, for example, bj
         * @type {string || null}
         */
        this.RegionName = null;

        /**
         * Zone availability. When at least one availability zone in the zone is available for sale, the value is Available. Otherwise, it is Unavailable.
         * @type {string || null}
         */
        this.RegionStatus = null;

        /**
         * Availability Zone Array
         * @type {Array.<AvailableZone> || null}
         */
        this.Zones = null;

        /**
         * Zone name (Chinese), for example, Guangzhou
         * @type {string || null}
         */
        this.RegionCnName = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Region = 'Region' in params ? params.Region : null;
        this.RegionName = 'RegionName' in params ? params.RegionName : null;
        this.RegionStatus = 'RegionStatus' in params ? params.RegionStatus : null;

        if (params.Zones) {
            this.Zones = new Array();
            for (let z in params.Zones) {
                let obj = new AvailableZone();
                obj.deserialize(params.Zones[z]);
                this.Zones.push(obj);
            }
        }
        this.RegionCnName = 'RegionCnName' in params ? params.RegionCnName : null;

    }
}

/**
 * CreateCfsFileSystem request structure.
 * @class
 */
class CreateCfsFileSystemRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>AZ name</p><p>For valid values, see <a href="https://www.tencentcloud.com/document/product/213/15707??from_cn_redirect=1">Querying the List of AZs</a></p>
         * @type {string || null}
         */
        this.Zone = null;

        /**
         * <p>Network type</p><p>Valid values:</p><ul><li><p>VPC: Virtual Private Cloud</p></li><li><p>CCN: Cloud Connect Network</p></li><li><p>For General-purpose Standard/Performance (including enhanced) and Throughput types, select VPC.</p></li><li><p>For Turbo Standard/Performance types, VPC or CCN can be selected.</p></li><li><p>When Scenario=AgentSandbox, this parameter is not required for creating AgentCFS and will be ignored if passed in.</p></li></ul>
         * @type {string || null}
         */
        this.NetInterface = null;

        /**
         * <p>Permission group ID. A permission group defines a set of allowlisted visitors and operation permissions.</p><p>For valid values, see <a href="https://www.tencentcloud.com/document/api/582/38157?from_cn_redirect=1">DescribeCfsPGroups</a></p><ul><li>pgroupbasic is the default permission group, which allows access and read/write permissions for all IP addresses. </li><li>Note: When Scenario=AgentSandbox, that is, when creating AgentCFS, pgroupbasic (the default permission group) must be passed in. Passing in other values will cause an error.</li></ul>
         * @type {string || null}
         */
        this.PGroupId = null;

        /**
         * <p>File system protocol type</p><p>Valid values:</p><ul><li>NFS: Instances of General-purpose Standard (including enhanced) and General-purpose Performance (including enhanced) types can be created with this protocol.</li><li>CIFS: The SMB protocol. Only General-purpose Standard and Throughput types in certain AZs support this protocol.</li><li>TURBO: Instances of Turbo Standard/Turbo Performance/AgentCFS types can be created with this protocol.</li></ul><p>Default value: NFS</p>
         * @type {string || null}
         */
        this.Protocol = null;

        /**
         * <p>File system storage type. SD indicates General-purpose Standard storage, HP indicates General-purpose Performance storage, TB indicates Turbo Standard, and TP indicates Turbo Performance.</p><p>Valid values:</p><ul><li>SD: General-purpose Standard (including enhanced). For General-purpose Standard, version = v1.5; for General-purpose Standard (enhanced), version = v3.1.</li><li>HP: General-purpose Performance (including enhanced). For General-purpose Performance, version = v1.5; for General-purpose Performance (enhanced), version = v3.1.</li><li>TB: Turbo Standard</li><li>TP: Turbo Performance</li><li>THP: Throughput</li></ul><p>Default value: SD</p>
         * @type {string || null}
         */
        this.StorageType = null;

        /**
         * <p>VPC ID. This field is required if VPC is selected as the network type.</p><p>For valid values, see <a href="https://www.tencentcloud.com/document/product/215/15778?from_cn_redirect=1">Querying the List of VPCs</a></p><p>When Scenario=AgentSandbox, that is, when creating AgentCFS, this parameter is not required and will be ignored if passed in.</p>
         * @type {string || null}
         */
        this.VpcId = null;

        /**
         * <p>Subnet ID. This field is required if VPC is selected as the network type.</p><p>For valid values, see <a href="https://www.tencentcloud.com/document/product/215/15784?from_cn_redirect=1">Querying the List of Subnets</a></p><p>When Scenario=AgentSandbox, that is, when creating AgentCFS, this parameter is not required and will be ignored if passed in.</p>
         * @type {string || null}
         */
        this.SubnetId = null;

        /**
         * <p>Specifies the IP address. Only VPC networks support this. If this parameter is not specified, an IP address will be randomly assigned from the subnet. Turbo series currently does not support specifying an IP address.</p>
         * @type {string || null}
         */
        this.MountIP = null;

        /**
         * <p>User-defined file system name</p>
         * @type {string || null}
         */
        this.FsName = null;

        /**
         * <p>Indicates whether the file system is encrypted. If this parameter is left empty, the file system is not encrypted by default.</p>
         * @type {boolean || null}
         */
        this.Encrypted = null;

        /**
         * <p>Encryption key ID</p><p>Required only when encrypting General series file systems. Encryption for General series file systems is an allowlist feature and is not supported in all regions. To use it, submit a ticket.</p>
         * @type {string || null}
         */
        this.KmsKeyId = null;

        /**
         * <p>File system tag</p>
         * @type {Array.<TagInfo> || null}
         */
        this.ResourceTags = null;

        /**
         * <p>String used to ensure the idempotency of the request. This string is generated by the customer and must be unique across different requests, with a maximum length of 64 ASCII characters. If this parameter is not specified, the idempotency of the request cannot be guaranteed. The string used to ensure idempotency expires after 2 hours.</p>
         * @type {string || null}
         */
        this.ClientToken = null;

        /**
         * <p>CCN ID. This field is required if CCN is selected as the network type.</p><p>For valid values, see <a href="https://www.tencentcloud.com/document/product/215/19199?from_cn_redirect=1">Querying the List of CCNs</a></p><p>When Scenario=AgentSandbox, that is, when creating AgentCFS, this parameter is not required and will be ignored if passed in.</p>
         * @type {string || null}
         */
        this.CcnId = null;

        /**
         * <p>CIDR block used by CFS in the CCN. This field is required if CCN is selected as the network type, and it cannot conflict with CIDR blocks already bound in the CCN.</p><p>When Scenario=AgentSandbox, that is, when creating AgentCFS, this parameter is not required and will be ignored if passed in.</p>
         * @type {string || null}
         */
        this.CidrBlock = null;

        /**
         * <p>File system capacity. This parameter is required for Turbo series.</p><p>Unit: GiB</p><p>Turbo Standard starts at 20 TiB, that is, 20,480 GiB, with a scale-out step of 10 TiB, that is, 10,240 GiB. Turbo Performance starts at 10 TiB, that is, 10,240 GiB, with a scale-out step of 10 TiB, that is, 10,240 GiB.</p>
         * @type {number || null}
         */
        this.Capacity = null;

        /**
         * <p>File system snapshot ID</p><p>For valid values, see <a href="https://www.tencentcloud.com/document/api/582/80206?from_cn_redirect=1">DescribeCfsSnapshots</a></p>
         * @type {string || null}
         */
        this.SnapshotId = null;

        /**
         * <p>Scheduled snapshot policy ID</p><p>For valid values, see <a href="https://www.tencentcloud.com/document/api/582/80208?from_cn_redirect=1">DescribeAutoSnapshotPolicies</a></p>
         * @type {string || null}
         */
        this.AutoSnapshotPolicyId = null;

        /**
         * <p>Indicates whether to enable the automatic scale-out policy. Only turbo file storage supports this feature.</p>
         * @type {boolean || null}
         */
        this.EnableAutoScaleUp = null;

        /**
         * <p>File system version.</p><p>Valid values:</p><ul><li>v1.5: Creates a General Purpose Standard or General Purpose Performance file system.</li><li>v3.1: Creates a General Purpose Standard (Enhanced) or General Purpose Performance (Enhanced) file system. This parameter is required if you want to create an enhanced file system.</li><li>v4.0: Creates a Turbo Standard, Turbo Performance, or Throughput file system. This parameter is optional.</li></ul><p>To create a General Purpose Standard (Enhanced) or General Purpose Performance (Enhanced) file system, the root account must be added to the allowlist. Contact us if needed.</p>
         * @type {string || null}
         */
        this.CfsVersion = null;

        /**
         * <p>Metadata type of the Turbo file system.</p><p>Valid values:</p><ul><li>basic: Creates standard metadata.</li><li>enhanced: Creates enhanced metadata.</li></ul><p>For details, see <a href="https://www.tencentcloud.com/document/product/582/116836?from_cn_redirect=1">Turbo File System Metadata Types</a></p>
         * @type {string || null}
         */
        this.MetaType = null;

        /**
         * <p>Business scenario.</p><p>Valid values:</p><ul><li>AgentSandbox: Required when creating AgentCFS.</li></ul>
         * @type {string || null}
         */
        this.Scenario = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Zone = 'Zone' in params ? params.Zone : null;
        this.NetInterface = 'NetInterface' in params ? params.NetInterface : null;
        this.PGroupId = 'PGroupId' in params ? params.PGroupId : null;
        this.Protocol = 'Protocol' in params ? params.Protocol : null;
        this.StorageType = 'StorageType' in params ? params.StorageType : null;
        this.VpcId = 'VpcId' in params ? params.VpcId : null;
        this.SubnetId = 'SubnetId' in params ? params.SubnetId : null;
        this.MountIP = 'MountIP' in params ? params.MountIP : null;
        this.FsName = 'FsName' in params ? params.FsName : null;
        this.Encrypted = 'Encrypted' in params ? params.Encrypted : null;
        this.KmsKeyId = 'KmsKeyId' in params ? params.KmsKeyId : null;

        if (params.ResourceTags) {
            this.ResourceTags = new Array();
            for (let z in params.ResourceTags) {
                let obj = new TagInfo();
                obj.deserialize(params.ResourceTags[z]);
                this.ResourceTags.push(obj);
            }
        }
        this.ClientToken = 'ClientToken' in params ? params.ClientToken : null;
        this.CcnId = 'CcnId' in params ? params.CcnId : null;
        this.CidrBlock = 'CidrBlock' in params ? params.CidrBlock : null;
        this.Capacity = 'Capacity' in params ? params.Capacity : null;
        this.SnapshotId = 'SnapshotId' in params ? params.SnapshotId : null;
        this.AutoSnapshotPolicyId = 'AutoSnapshotPolicyId' in params ? params.AutoSnapshotPolicyId : null;
        this.EnableAutoScaleUp = 'EnableAutoScaleUp' in params ? params.EnableAutoScaleUp : null;
        this.CfsVersion = 'CfsVersion' in params ? params.CfsVersion : null;
        this.MetaType = 'MetaType' in params ? params.MetaType : null;
        this.Scenario = 'Scenario' in params ? params.Scenario : null;

    }
}

/**
 * Version Control - Availability Zone Array
 * @class
 */
class AvailableZone extends  AbstractModel {
    constructor(){
        super();

        /**
         * AZ name.
         * @type {string || null}
         */
        this.Zone = null;

        /**
         * AZ ID.
         * @type {number || null}
         */
        this.ZoneId = null;

        /**
         * AZ Chinese name.
         * @type {string || null}
         */
        this.ZoneCnName = null;

        /**
         * Type Array
         * @type {Array.<AvailableType> || null}
         */
        this.Types = null;

        /**
         * AZ name in Chinese and English.
         * @type {string || null}
         */
        this.ZoneName = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Zone = 'Zone' in params ? params.Zone : null;
        this.ZoneId = 'ZoneId' in params ? params.ZoneId : null;
        this.ZoneCnName = 'ZoneCnName' in params ? params.ZoneCnName : null;

        if (params.Types) {
            this.Types = new Array();
            for (let z in params.Types) {
                let obj = new AvailableType();
                obj.deserialize(params.Types[z]);
                this.Types.push(obj);
            }
        }
        this.ZoneName = 'ZoneName' in params ? params.ZoneName : null;

    }
}

/**
 * DescribeMigrationTasks request structure.
 * @class
 */
class DescribeMigrationTasksRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * Page offset. Default value: 0
         * @type {number || null}
         */
        this.Offset = null;

        /**
         * Maximum number of entries per page. Default value: 20. Maximum value: 100.
         * @type {number || null}
         */
        this.Limit = null;

        /**
         * <br><li> taskId: Filters by migration task id. Type: String. Optional: No<br></li><br><li> taskName: Filters by migration task name with fuzzy search. Type: String. Optional: No. The maximum number of Filters per request is 10, and the maximum number of Filter.Values is 100.</li>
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

/**
 * Permission Group Rule List
 * @class
 */
class PGroupRuleInfo extends  AbstractModel {
    constructor(){
        super();

        /**
         * Rule ID
         * @type {string || null}
         */
        this.RuleId = null;

        /**
         * Accessible Client IP
         * @type {string || null}
         */
        this.AuthClientIp = null;

        /**
         * Read-write permissions. Wherein, "RO" indicates read-only and "RW" indicates read-write.
         * @type {string || null}
         */
        this.RWPermission = null;

        /**
         * all_squash: All access users (including root users) are mapped to anonymous users or groups.
no_all_squash: All access users (including root users) retain their original UID/GID information.
root_squash: Maps root users to anonymous users or groups, while non-root users retain their original UID/GID information.
no_root_squash: The effect is the same as that of no_all_squash. All access users (including root users) retain their original UID/GID information.

         * @type {string || null}
         */
        this.UserPermission = null;

        /**
         * Rule priority. The parameter range is 1–100. "1" indicates the highest and "100" indicates the lowest.
         * @type {number || null}
         */
        this.Priority = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.RuleId = 'RuleId' in params ? params.RuleId : null;
        this.AuthClientIp = 'AuthClientIp' in params ? params.AuthClientIp : null;
        this.RWPermission = 'RWPermission' in params ? params.RWPermission : null;
        this.UserPermission = 'UserPermission' in params ? params.UserPermission : null;
        this.Priority = 'Priority' in params ? params.Priority : null;

    }
}

/**
 * Conditional filter
 * @class
 */
class Filter extends  AbstractModel {
    constructor(){
        super();

        /**
         * Value
         * @type {Array.<string> || null}
         */
        this.Values = null;

        /**
         * Name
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
        this.Values = 'Values' in params ? params.Values : null;
        this.Name = 'Name' in params ? params.Name : null;

    }
}

/**
 * UnbindAutoSnapshotPolicy request structure.
 * @class
 */
class UnbindAutoSnapshotPolicyRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * List of file system IDs to unbind, separated by comma (,). You can obtain the file system IDs through [DescribeCfsFileSystems](https://www.tencentcloud.com/document/product/582/38170?from_cn_redirect=1).
         * @type {string || null}
         */
        this.FileSystemIds = null;

        /**
         * ID of the snapshot policy to unbind, which can be obtained through [DescribeAutoSnapshotPolicies](https://www.tencentcloud.com/document/api/582/80208?from_cn_redirect=1).
         * @type {string || null}
         */
        this.AutoSnapshotPolicyId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.FileSystemIds = 'FileSystemIds' in params ? params.FileSystemIds : null;
        this.AutoSnapshotPolicyId = 'AutoSnapshotPolicyId' in params ? params.AutoSnapshotPolicyId : null;

    }
}

/**
 * UnbindAutoSnapshotPolicy response structure.
 * @class
 */
class UnbindAutoSnapshotPolicyResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * Snapshot policy ID
         * @type {string || null}
         */
        this.AutoSnapshotPolicyId = null;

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
        this.AutoSnapshotPolicyId = 'AutoSnapshotPolicyId' in params ? params.AutoSnapshotPolicyId : null;
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * DescribeCfsServiceStatus response structure.
 * @class
 */
class DescribeCfsServiceStatusResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * The current status of the user's CFS service. "none" indicates Not Activated; "creating" indicates Being Activated; "created" indicates Activated.
         * @type {string || null}
         */
        this.CfsServiceStatus = null;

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
        this.CfsServiceStatus = 'CfsServiceStatus' in params ? params.CfsServiceStatus : null;
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Value after purchasing additional performance.
 * @class
 */
class ExstraPerformanceInfo extends  AbstractModel {
    constructor(){
        super();

        /**
         * Fixed: final value is fixed.
         * @type {string || null}
         */
        this.Type = null;

        /**
         * Additional purchase CFS performance value in MB/s.
         * @type {number || null}
         */
        this.Performance = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Type = 'Type' in params ? params.Type : null;
        this.Performance = 'Performance' in params ? params.Performance : null;

    }
}

/**
 * CreateAutoDeletePolicy response structure.
 * @class
 */
class CreateAutoDeletePolicyResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Auto deletion policy ID.</p>
         * @type {string || null}
         */
        this.PolicyId = null;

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
        this.PolicyId = 'PolicyId' in params ? params.PolicyId : null;
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * DescribeCfsSnapshots request structure.
 * @class
 */
class DescribeCfsSnapshotsRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * File system ID, which can be obtained through [DescribeCfsFileSystems](https://www.tencentcloud.com/document/product/582/38170?from_cn_redirect=1).
         * @type {string || null}
         */
        this.FileSystemId = null;

        /**
         * Snapshot ID
         * @type {string || null}
         */
        this.SnapshotId = null;

        /**
         * Pagination offset. Default value: 0.
         * @type {number || null}
         */
        this.Offset = null;

        /**
         * Page size. Default value: 20.
         * @type {number || null}
         */
        this.Limit = null;

        /**
         * Filter criteria.
<br>SnapshotId - Array of String - optional - (Filter criteria) Filters by snapshot ID.
<br>SnapshotName - Array of String - optional - (Filter criteria) Filters by snapshot name.
<br>FileSystemId - Array of String - optional - (Filter criteria) Filters by file system ID.
<br>FsName - Array of String - optional - (Filter criteria) Filters by file system name.
<br>Status - Array of String - optional - (Filter criteria) Filters by snapshot status. Status categories: creating: Creating | available: Running | deleting: Deleting | rollbacking_new: Creating a new file system from the snapshot | create-failed: Failed to create.
<br>tag-key - Array of String - optional - (Filter criteria) Filters by tag key.
<br>tag:tag-key - Array of String - optional - (Filter criteria) Filters by tag key-value pair. Replace tag-key with the actual tag key.
         * @type {Array.<Filter> || null}
         */
        this.Filters = null;

        /**
         * Sort by creation time.
         * @type {string || null}
         */
        this.OrderField = null;

        /**
         * Sort order: ascending or descending.
         * @type {string || null}
         */
        this.Order = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.FileSystemId = 'FileSystemId' in params ? params.FileSystemId : null;
        this.SnapshotId = 'SnapshotId' in params ? params.SnapshotId : null;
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
        this.OrderField = 'OrderField' in params ? params.OrderField : null;
        this.Order = 'Order' in params ? params.Order : null;

    }
}

/**
 * UpdateCfsFileSystemSizeLimit response structure.
 * @class
 */
class UpdateCfsFileSystemSizeLimitResponse extends  AbstractModel {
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
 * DescribeAutoDeletePolicies response structure.
 * @class
 */
class DescribeAutoDeletePoliciesResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>List of auto deletion policies</p>
         * @type {Array.<AutoDeletePolicy> || null}
         */
        this.Policies = null;

        /**
         * <p>Total.</p>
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

        if (params.Policies) {
            this.Policies = new Array();
            for (let z in params.Policies) {
                let obj = new AutoDeletePolicy();
                obj.deserialize(params.Policies[z]);
                this.Policies.push(obj);
            }
        }
        this.TotalCount = 'TotalCount' in params ? params.TotalCount : null;
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * UpdateAutoSnapshotPolicy request structure.
 * @class
 */
class UpdateAutoSnapshotPolicyRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * ID of the snapshot policy to unbind, which can be obtained through [DescribeAutoSnapshotPolicies](https://www.tencentcloud.com/document/api/582/80208?from_cn_redirect=1).
         * @type {string || null}
         */
        this.AutoSnapshotPolicyId = null;

        /**
         * Snapshot policy name, up to 64 characters.
         * @type {string || null}
         */
        this.PolicyName = null;

        /**
         * Scheduled snapshot backup by day of the week. 1 indicates Monday and 7 indicates Sunday. Choose one among this parameter, DayOfMonth, and IntervalDays.
         * @type {string || null}
         */
        this.DayOfWeek = null;

        /**
         * Hour for scheduled snapshot backups
         * @type {string || null}
         */
        this.Hour = null;

        /**
         * Snapshot retention period in days.
         * @type {number || null}
         */
        this.AliveDays = null;

        /**
         * Whether the scheduled snapshot feature is activated. 1 indicates activated; 0 indicates not activated.
         * @type {number || null}
         */
        this.IsActivated = null;

        /**
         * Day of the month for scheduled snapshot creation. Choose one among this parameter, DayOfWeek, and IntervalDays.
         * @type {string || null}
         */
        this.DayOfMonth = null;

        /**
         * Interval in days for scheduled snapshots. Choose one among this parameter, DayOfWeek, and DayOfMonth.
         * @type {number || null}
         */
        this.IntervalDays = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.AutoSnapshotPolicyId = 'AutoSnapshotPolicyId' in params ? params.AutoSnapshotPolicyId : null;
        this.PolicyName = 'PolicyName' in params ? params.PolicyName : null;
        this.DayOfWeek = 'DayOfWeek' in params ? params.DayOfWeek : null;
        this.Hour = 'Hour' in params ? params.Hour : null;
        this.AliveDays = 'AliveDays' in params ? params.AliveDays : null;
        this.IsActivated = 'IsActivated' in params ? params.IsActivated : null;
        this.DayOfMonth = 'DayOfMonth' in params ? params.DayOfMonth : null;
        this.IntervalDays = 'IntervalDays' in params ? params.IntervalDays : null;

    }
}

/**
 * UpdateCfsFileSystemSizeLimit request structure.
 * @class
 */
class UpdateCfsFileSystemSizeLimitRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * File system capacity limit, in GB. Value range: 0-1073741824, where 0 indicates no limit on file system capacity.
         * @type {number || null}
         */
        this.FsLimit = null;

        /**
         * File system ID. This feature is not generally available. To use it, please [submit a ticket](https://console.cloud.tencent.com/workorder/category?from=ticket-tab) to apply. Currently, only Standard file systems support setting a storage capacity limit. This parameter can be obtained through [DescribeCfsFileSystems](https://www.tencentcloud.com/document/product/582/38170?from_cn_redirect=1).
         * @type {string || null}
         */
        this.FileSystemId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.FsLimit = 'FsLimit' in params ? params.FsLimit : null;
        this.FileSystemId = 'FileSystemId' in params ? params.FileSystemId : null;

    }
}

/**
 * DeleteDataRetrieval response structure.
 * @class
 */
class DeleteDataRetrievalResponse extends  AbstractModel {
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
 * DescribeCfsRules response structure.
 * @class
 */
class DescribeCfsRulesResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * Permission Group Rule List
         * @type {Array.<PGroupRuleInfo> || null}
         */
        this.RuleList = null;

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

        if (params.RuleList) {
            this.RuleList = new Array();
            for (let z in params.RuleList) {
                let obj = new PGroupRuleInfo();
                obj.deserialize(params.RuleList[z]);
                this.RuleList.push(obj);
            }
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * UpdateCfsFileSystemPGroup response structure.
 * @class
 */
class UpdateCfsFileSystemPGroupResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * Permission Group ID
         * @type {string || null}
         */
        this.PGroupId = null;

        /**
         * File System ID
         * @type {string || null}
         */
        this.FileSystemId = null;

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
        this.PGroupId = 'PGroupId' in params ? params.PGroupId : null;
        this.FileSystemId = 'FileSystemId' in params ? params.FileSystemId : null;
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * UpdateAutoSnapshotPolicy response structure.
 * @class
 */
class UpdateAutoSnapshotPolicyResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * Snapshot policy ID
         * @type {string || null}
         */
        this.AutoSnapshotPolicyId = null;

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
        this.AutoSnapshotPolicyId = 'AutoSnapshotPolicyId' in params ? params.AutoSnapshotPolicyId : null;
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * Information About File System Bound with Snapshot Policy
 * @class
 */
class FileSystemByPolicy extends  AbstractModel {
    constructor(){
        super();

        /**
         * File System Name
         * @type {string || null}
         */
        this.CreationToken = null;

        /**
         * File system ID.
         * @type {string || null}
         */
        this.FileSystemId = null;

        /**
         * File system size, in bytes.
         * @type {number || null}
         */
        this.SizeByte = null;

        /**
         * Storage type. HP: high-performance; SD: standard; TP: high-performance Turbo; TB: standard Turbo; THP: throughput.
         * @type {string || null}
         */
        this.StorageType = null;

        /**
         * Total snapshot size, in GiB.
         * @type {number || null}
         */
        this.TotalSnapshotSize = null;

        /**
         * File System Creation Time
         * @type {string || null}
         */
        this.CreationTime = null;

        /**
         * ID of the Zone Where the File System Resides
         * @type {number || null}
         */
        this.ZoneId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.CreationToken = 'CreationToken' in params ? params.CreationToken : null;
        this.FileSystemId = 'FileSystemId' in params ? params.FileSystemId : null;
        this.SizeByte = 'SizeByte' in params ? params.SizeByte : null;
        this.StorageType = 'StorageType' in params ? params.StorageType : null;
        this.TotalSnapshotSize = 'TotalSnapshotSize' in params ? params.TotalSnapshotSize : null;
        this.CreationTime = 'CreationTime' in params ? params.CreationTime : null;
        this.ZoneId = 'ZoneId' in params ? params.ZoneId : null;

    }
}

/**
 * Snapshot information
 * @class
 */
class SnapshotInfo extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Snapshot creation time.</p>
         * @type {string || null}
         */
        this.CreationTime = null;

        /**
         * <p>Snapshot name.</p>
         * @type {string || null}
         */
        this.SnapshotName = null;

        /**
         * <p>Snapshot ID.</p>
         * @type {string || null}
         */
        this.SnapshotId = null;

        /**
         * <p>Snapshot status. creating: Creating; available: Running; deleting: Deleting; rollbacking-new: Creating a new file system; create-failed: Failed to create.</p>
         * @type {string || null}
         */
        this.Status = null;

        /**
         * <p>Region name.</p>
         * @type {string || null}
         */
        this.RegionName = null;

        /**
         * <p>File system ID</p>
         * @type {string || null}
         */
        this.FileSystemId = null;

        /**
         * <p>Snapshot size</p><p>Unit: MiB</p>
         * @type {number || null}
         */
        this.Size = null;

        /**
         * <p>Retention period in days</p>
         * @type {number || null}
         */
        this.AliveDay = null;

        /**
         * <p>Snapshot progress in percentage. 1 indicates 1%. Value range: 1-100.</p>
         * @type {number || null}
         */
        this.Percent = null;

        /**
         * <p>Account ID</p>
         * @type {number || null}
         */
        this.AppId = null;

        /**
         * <p>Snapshot deletion time.</p>
         * @type {string || null}
         */
        this.DeleteTime = null;

        /**
         * <p>File system name</p>
         * @type {string || null}
         */
        this.FsName = null;

        /**
         * <p>Snapshot tag</p>
         * @type {Array.<TagInfo> || null}
         */
        this.Tags = null;

        /**
         * <p>Snapshot type. General: General series snapshot; Turbo: Turbo series snapshot.</p>
         * @type {string || null}
         */
        this.SnapshotType = null;

        /**
         * <p>Actual snapshot time, which reflects the data of the file system at a specific point in time.</p>
         * @type {string || null}
         */
        this.SnapshotTime = null;

        /**
         * <p>Snapshot completion time.</p>
         * @type {string || null}
         */
        this.FinishTime = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.CreationTime = 'CreationTime' in params ? params.CreationTime : null;
        this.SnapshotName = 'SnapshotName' in params ? params.SnapshotName : null;
        this.SnapshotId = 'SnapshotId' in params ? params.SnapshotId : null;
        this.Status = 'Status' in params ? params.Status : null;
        this.RegionName = 'RegionName' in params ? params.RegionName : null;
        this.FileSystemId = 'FileSystemId' in params ? params.FileSystemId : null;
        this.Size = 'Size' in params ? params.Size : null;
        this.AliveDay = 'AliveDay' in params ? params.AliveDay : null;
        this.Percent = 'Percent' in params ? params.Percent : null;
        this.AppId = 'AppId' in params ? params.AppId : null;
        this.DeleteTime = 'DeleteTime' in params ? params.DeleteTime : null;
        this.FsName = 'FsName' in params ? params.FsName : null;

        if (params.Tags) {
            this.Tags = new Array();
            for (let z in params.Tags) {
                let obj = new TagInfo();
                obj.deserialize(params.Tags[z]);
                this.Tags.push(obj);
            }
        }
        this.SnapshotType = 'SnapshotType' in params ? params.SnapshotType : null;
        this.SnapshotTime = 'SnapshotTime' in params ? params.SnapshotTime : null;
        this.FinishTime = 'FinishTime' in params ? params.FinishTime : null;

    }
}

/**
 * Mount target information
 * @class
 */
class MountInfo extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>File system ID</p>
         * @type {string || null}
         */
        this.FileSystemId = null;

        /**
         * <p>Mount target ID</p>
         * @type {string || null}
         */
        this.MountTargetId = null;

        /**
         * <p>Mount target IP</p>
         * @type {string || null}
         */
        this.IpAddress = null;

        /**
         * <p>Mount root directory</p>
         * @type {string || null}
         */
        this.FSID = null;

        /**
         * <p>Mount target status. Creating: Creating; available: Running; <br>Deleting: Deleting; <br>create_failed: Failed to create.</p>
         * @type {string || null}
         */
        this.LifeCycleState = null;

        /**
         * <p>Network type. Valid values: VPC and CCN.</p>
         * @type {string || null}
         */
        this.NetworkInterface = null;

        /**
         * <p>VPC ID</p>
         * @type {string || null}
         */
        this.VpcId = null;

        /**
         * <p>VPC name</p>
         * @type {string || null}
         */
        this.VpcName = null;

        /**
         * <p>Subnet Id</p>
         * @type {string || null}
         */
        this.SubnetId = null;

        /**
         * <p>Subnet name.</p>
         * @type {string || null}
         */
        this.SubnetName = null;

        /**
         * <p>CCN ID used by CFS Turbo</p>
         * @type {string || null}
         */
        this.CcnID = null;

        /**
         * <p>Subnet used by CFS Turbo in CCN</p>
         * @type {string || null}
         */
        this.CidrBlock = null;

        /**
         * <p>List of occupied user IPs</p>
         * @type {Array.<string> || null}
         */
        this.ServerList = null;

        /**
         * <p>Whether more than 200 IPs are occupied</p>
         * @type {boolean || null}
         */
        this.ServerListTruncated = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.FileSystemId = 'FileSystemId' in params ? params.FileSystemId : null;
        this.MountTargetId = 'MountTargetId' in params ? params.MountTargetId : null;
        this.IpAddress = 'IpAddress' in params ? params.IpAddress : null;
        this.FSID = 'FSID' in params ? params.FSID : null;
        this.LifeCycleState = 'LifeCycleState' in params ? params.LifeCycleState : null;
        this.NetworkInterface = 'NetworkInterface' in params ? params.NetworkInterface : null;
        this.VpcId = 'VpcId' in params ? params.VpcId : null;
        this.VpcName = 'VpcName' in params ? params.VpcName : null;
        this.SubnetId = 'SubnetId' in params ? params.SubnetId : null;
        this.SubnetName = 'SubnetName' in params ? params.SubnetName : null;
        this.CcnID = 'CcnID' in params ? params.CcnID : null;
        this.CidrBlock = 'CidrBlock' in params ? params.CidrBlock : null;
        this.ServerList = 'ServerList' in params ? params.ServerList : null;
        this.ServerListTruncated = 'ServerListTruncated' in params ? params.ServerListTruncated : null;

    }
}

/**
 * BindAutoSnapshotPolicy response structure.
 * @class
 */
class BindAutoSnapshotPolicyResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * Snapshot policy ID
         * @type {string || null}
         */
        this.AutoSnapshotPolicyId = null;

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
        this.AutoSnapshotPolicyId = 'AutoSnapshotPolicyId' in params ? params.AutoSnapshotPolicyId : null;
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * UpdateCfsFileSystemPGroup request structure.
 * @class
 */
class UpdateCfsFileSystemPGroupRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * Permission group ID, which can be obtained through the [DescribeCfsPGroups API](https://www.tencentcloud.com/document/api/582/38157?from_cn_redirect=1).
         * @type {string || null}
         */
        this.PGroupId = null;

        /**
         * File system ID, which can be obtained through the [API for querying file systems](https://www.tencentcloud.com/document/api/582/38170?from_cn_redirect=1).
         * @type {string || null}
         */
        this.FileSystemId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.PGroupId = 'PGroupId' in params ? params.PGroupId : null;
        this.FileSystemId = 'FileSystemId' in params ? params.FileSystemId : null;

    }
}

/**
 * CreateMigrationTask response structure.
 * @class
 */
class CreateMigrationTaskResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Migration task ID.</p>
         * @type {string || null}
         */
        this.TaskId = null;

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
        this.TaskId = 'TaskId' in params ? params.TaskId : null;
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * DeleteAutoSnapshotPolicy response structure.
 * @class
 */
class DeleteAutoSnapshotPolicyResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * Snapshot policy ID
         * @type {string || null}
         */
        this.AutoSnapshotPolicyId = null;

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
        this.AutoSnapshotPolicyId = 'AutoSnapshotPolicyId' in params ? params.AutoSnapshotPolicyId : null;
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * DeleteCfsRule response structure.
 * @class
 */
class DeleteCfsRuleResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * Rule ID
         * @type {string || null}
         */
        this.RuleId = null;

        /**
         * Permission Group ID
         * @type {string || null}
         */
        this.PGroupId = null;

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
        this.RuleId = 'RuleId' in params ? params.RuleId : null;
        this.PGroupId = 'PGroupId' in params ? params.PGroupId : null;
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * UpdateCfsSnapshotAttribute response structure.
 * @class
 */
class UpdateCfsSnapshotAttributeResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * File system snapshot ID
         * @type {string || null}
         */
        this.SnapshotId = null;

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
        this.SnapshotId = 'SnapshotId' in params ? params.SnapshotId : null;
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * UpdateCfsPGroup request structure.
 * @class
 */
class UpdateCfsPGroupRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * Permission group ID, which can be obtained through the [DescribeCfsPGroups API](https://www.tencentcloud.com/document/api/582/38157?from_cn_redirect=1).
         * @type {string || null}
         */
        this.PGroupId = null;

        /**
         * Permission group name. It supports 1–64 characters and can only include Chinese characters, letters, digits, underscores, or hyphens.
         * @type {string || null}
         */
        this.Name = null;

        /**
         * Permission group description information. It supports 1–255 characters. Name and Descinfo cannot be empty at the same time.
         * @type {string || null}
         */
        this.DescInfo = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.PGroupId = 'PGroupId' in params ? params.PGroupId : null;
        this.Name = 'Name' in params ? params.Name : null;
        this.DescInfo = 'DescInfo' in params ? params.DescInfo : null;

    }
}

/**
 * DeleteDataFlow request structure.
 * @class
 */
class DeleteDataFlowRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * Data flow management ID
         * @type {string || null}
         */
        this.DataFlowId = null;

        /**
         * File system ID, which can be obtained through [DescribeCfsFileSystems](https://www.tencentcloud.com/document/product/582/38170?from_cn_redirect=1).
         * @type {string || null}
         */
        this.FileSystemId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.DataFlowId = 'DataFlowId' in params ? params.DataFlowId : null;
        this.FileSystemId = 'FileSystemId' in params ? params.FileSystemId : null;

    }
}

/**
 * Absolute path of the directory associated with the lifecycle management policy.
 * @class
 */
class PathInfo extends  AbstractModel {
    constructor(){
        super();

        /**
         * File system ID.
         * @type {string || null}
         */
        this.FileSystemId = null;

        /**
         * Directory absolute path.
         * @type {string || null}
         */
        this.Path = null;

        /**
         * Data flow Id.
         * @type {string || null}
         */
        this.DataFlowId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.FileSystemId = 'FileSystemId' in params ? params.FileSystemId : null;
        this.Path = 'Path' in params ? params.Path : null;
        this.DataFlowId = 'DataFlowId' in params ? params.DataFlowId : null;

    }
}

/**
 * Tag information unit
 * @class
 */
class TagInfo extends  AbstractModel {
    constructor(){
        super();

        /**
         * Tag key
         * @type {string || null}
         */
        this.TagKey = null;

        /**
         * Tag value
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
        this.TagKey = 'TagKey' in params ? params.TagKey : null;
        this.TagValue = 'TagValue' in params ? params.TagValue : null;

    }
}

/**
 * DescribeCfsPGroups request structure.
 * @class
 */
class DescribeCfsPGroupsRequest extends  AbstractModel {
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
 * DeleteCfsPGroup response structure.
 * @class
 */
class DeleteCfsPGroupResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * Permission Group ID
         * @type {string || null}
         */
        this.PGroupId = null;

        /**
         * User ID.
         * @type {number || null}
         */
        this.AppId = null;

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
        this.PGroupId = 'PGroupId' in params ? params.PGroupId : null;
        this.AppId = 'AppId' in params ? params.AppId : null;
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * UpdateCfsSnapshotAttribute request structure.
 * @class
 */
class UpdateCfsSnapshotAttributeRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * Snapshot ID, which can be obtained through [DescribeCfsSnapshots](https://www.tencentcloud.com/document/api/582/80206?from_cn_redirect=1).
         * @type {string || null}
         */
        this.SnapshotId = null;

        /**
         * File system snapshot name. Either this parameter or AliveDays must be specified. The snapshot name supports up to 64 characters and can include Chinese characters, digits, underscores (_), and hyphens (-).
         * @type {string || null}
         */
        this.SnapshotName = null;

        /**
         * File system snapshot retention period in days. Either this parameter or SnapshotName must be specified. If the snapshot was originally set to permanent retention, changing it to a short-term retention period is not allowed.
         * @type {number || null}
         */
        this.AliveDays = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.SnapshotId = 'SnapshotId' in params ? params.SnapshotId : null;
        this.SnapshotName = 'SnapshotName' in params ? params.SnapshotName : null;
        this.AliveDays = 'AliveDays' in params ? params.AliveDays : null;

    }
}

/**
 * ModifyLifecyclePolicy request structure.
 * @class
 */
class ModifyLifecyclePolicyRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * Lifecycle management policy name, consisting of Chinese characters/English letters/digits/underscores (_)/hyphens (-), up to 64 characters.
         * @type {string || null}
         */
        this.LifecyclePolicyName = null;

        /**
         * List of management rules associated with the lifecycle management policy.
         * @type {Array.<LifecycleRule> || null}
         */
        this.LifecycleRules = null;

        /**
         * Lifecycle management policy ID.
         * @type {string || null}
         */
        this.LifecyclePolicyID = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.LifecyclePolicyName = 'LifecyclePolicyName' in params ? params.LifecyclePolicyName : null;

        if (params.LifecycleRules) {
            this.LifecycleRules = new Array();
            for (let z in params.LifecycleRules) {
                let obj = new LifecycleRule();
                obj.deserialize(params.LifecycleRules[z]);
                this.LifecycleRules.push(obj);
            }
        }
        this.LifecyclePolicyID = 'LifecyclePolicyID' in params ? params.LifecyclePolicyID : null;

    }
}

/**
 * DeleteLifecyclePolicy request structure.
 * @class
 */
class DeleteLifecyclePolicyRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * Lifecycle management policy ID.
         * @type {string || null}
         */
        this.LifecyclePolicyID = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.LifecyclePolicyID = 'LifecyclePolicyID' in params ? params.LifecyclePolicyID : null;

    }
}

/**
 * The details about tiered storage.
 * @class
 */
class TieringDetailInfo extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>Infrequent access storage capacity</p><p>measurement unit: Byte, B, Byte</p>.
         * @type {number || null}
         */
        this.TieringSizeInBytes = null;

        /**
         * <p>Cold storage capacity</p><p>measurement unit: Byte, B, Byte</p>.
         * @type {number || null}
         */
        this.SecondaryTieringSizeInBytes = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.TieringSizeInBytes = 'TieringSizeInBytes' in params ? params.TieringSizeInBytes : null;
        this.SecondaryTieringSizeInBytes = 'SecondaryTieringSizeInBytes' in params ? params.SecondaryTieringSizeInBytes : null;

    }
}

/**
 * CreateLifecyclePolicy request structure.
 * @class
 */
class CreateLifecyclePolicyRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * Lifecycle management policy name, consisting of Chinese characters/English letters/digits/underscores (_)/hyphens (-), up to 64 characters.
         * @type {string || null}
         */
        this.LifecyclePolicyName = null;

        /**
         * List of management rules associated with the lifecycle management policy.
         * @type {Array.<LifecycleRule> || null}
         */
        this.LifecycleRules = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.LifecyclePolicyName = 'LifecyclePolicyName' in params ? params.LifecyclePolicyName : null;

        if (params.LifecycleRules) {
            this.LifecycleRules = new Array();
            for (let z in params.LifecycleRules) {
                let obj = new LifecycleRule();
                obj.deserialize(params.LifecycleRules[z]);
                this.LifecycleRules.push(obj);
            }
        }

    }
}

/**
 * Permission Group Array
 * @class
 */
class PGroupInfo extends  AbstractModel {
    constructor(){
        super();

        /**
         * Permission group ID
         * @type {string || null}
         */
        this.PGroupId = null;

        /**
         * Permission group name
         * @type {string || null}
         */
        this.Name = null;

        /**
         * Description information
         * @type {string || null}
         */
        this.DescInfo = null;

        /**
         * Creation time.
         * @type {string || null}
         */
        this.CDate = null;

        /**
         * Number of Associated File Systems
         * @type {number || null}
         */
        this.BindCfsNum = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.PGroupId = 'PGroupId' in params ? params.PGroupId : null;
        this.Name = 'Name' in params ? params.Name : null;
        this.DescInfo = 'DescInfo' in params ? params.DescInfo : null;
        this.CDate = 'CDate' in params ? params.CDate : null;
        this.BindCfsNum = 'BindCfsNum' in params ? params.BindCfsNum : null;

    }
}

/**
 * CreateCfsRule response structure.
 * @class
 */
class CreateCfsRuleResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * Rule ID
         * @type {string || null}
         */
        this.RuleId = null;

        /**
         * Permission Group ID
         * @type {string || null}
         */
        this.PGroupId = null;

        /**
         * Client IP
         * @type {string || null}
         */
        this.AuthClientIp = null;

        /**
         * Read-write permission
         * @type {string || null}
         */
        this.RWPermission = null;

        /**
         * User permission
         * @type {string || null}
         */
        this.UserPermission = null;

        /**
         * Priority
         * @type {number || null}
         */
        this.Priority = null;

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
        this.RuleId = 'RuleId' in params ? params.RuleId : null;
        this.PGroupId = 'PGroupId' in params ? params.PGroupId : null;
        this.AuthClientIp = 'AuthClientIp' in params ? params.AuthClientIp : null;
        this.RWPermission = 'RWPermission' in params ? params.RWPermission : null;
        this.UserPermission = 'UserPermission' in params ? params.UserPermission : null;
        this.Priority = 'Priority' in params ? params.Priority : null;
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * StopMigrationTask response structure.
 * @class
 */
class StopMigrationTaskResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * Migration Task Id
         * @type {string || null}
         */
        this.TaskId = null;

        /**
         * Migration status. 0: Completed; 1: Creating; 2: Running; 3: Terminating; 4: Terminated; 5: Failed to create; 6: Failed to run; 7: Ending; 8: Deleting; 9: Pending.
         * @type {number || null}
         */
        this.Status = null;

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
        this.TaskId = 'TaskId' in params ? params.TaskId : null;
        this.Status = 'Status' in params ? params.Status : null;
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * DescribeCfsSnapshots response structure.
 * @class
 */
class DescribeCfsSnapshotsResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * Total number
         * @type {number || null}
         */
        this.TotalCount = null;

        /**
         * Snapshot information description
         * @type {Array.<SnapshotInfo> || null}
         */
        this.Snapshots = null;

        /**
         * Snapshot list and summary
         * @type {number || null}
         */
        this.TotalSize = null;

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
        this.TotalCount = 'TotalCount' in params ? params.TotalCount : null;

        if (params.Snapshots) {
            this.Snapshots = new Array();
            for (let z in params.Snapshots) {
                let obj = new SnapshotInfo();
                obj.deserialize(params.Snapshots[z]);
                this.Snapshots.push(obj);
            }
        }
        this.TotalSize = 'TotalSize' in params ? params.TotalSize : null;
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * StopMigrationTask request structure.
 * @class
 */
class StopMigrationTaskRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * Migration Task Id
         * @type {string || null}
         */
        this.TaskId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.TaskId = 'TaskId' in params ? params.TaskId : null;

    }
}

/**
 * DeleteAutoDeletePolicy request structure.
 * @class
 */
class DeleteAutoDeletePolicyRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>File system ID.</p>
         * @type {string || null}
         */
        this.FileSystemId = null;

        /**
         * <p>Auto deletion policy ID.</p>
         * @type {string || null}
         */
        this.PolicyId = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.FileSystemId = 'FileSystemId' in params ? params.FileSystemId : null;
        this.PolicyId = 'PolicyId' in params ? params.PolicyId : null;

    }
}

/**
 * DescribeAutoSnapshotPolicies response structure.
 * @class
 */
class DescribeAutoSnapshotPoliciesResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * Total number of snapshot policies
         * @type {number || null}
         */
        this.TotalCount = null;

        /**
         * Snapshot policy information
         * @type {Array.<AutoSnapshotPolicyInfo> || null}
         */
        this.AutoSnapshotPolicies = null;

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
        this.TotalCount = 'TotalCount' in params ? params.TotalCount : null;

        if (params.AutoSnapshotPolicies) {
            this.AutoSnapshotPolicies = new Array();
            for (let z in params.AutoSnapshotPolicies) {
                let obj = new AutoSnapshotPolicyInfo();
                obj.deserialize(params.AutoSnapshotPolicies[z]);
                this.AutoSnapshotPolicies.push(obj);
            }
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * ModifyDataFlow request structure.
 * @class
 */
class ModifyDataFlowRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * Data flow management ID, obtained through the data flow query API.
         * @type {string || null}
         */
        this.DataFlowId = null;

        /**
         * File system ID, which can be obtained through [DescribeCfsFileSystems](https://www.tencentcloud.com/document/product/582/38170?from_cn_redirect=1).
         * @type {string || null}
         */
        this.FileSystemId = null;

        /**
         * Data flow name. It supports up to 64 characters and can include Chinese characters, digits, underscores (_), and hyphens (-).
         * @type {string || null}
         */
        this.DataFlowName = null;

        /**
         * Secret ID.
         * @type {string || null}
         */
        this.SecretId = null;

        /**
         * Secret key.
         * @type {string || null}
         */
        this.SecretKey = null;

        /**
         * Topic Parameter used by KafkaConsumer during consumption
         * @type {string || null}
         */
        this.UserKafkaTopic = null;

        /**
         * Service address
         * @type {string || null}
         */
        this.ServerAddr = null;

        /**
         * name
         * @type {string || null}
         */
        this.UserName = null;

        /**
         * Kafka consumer password
         * @type {string || null}
         */
        this.Password = null;

        /**
         * Metadata incremental update switch. 1: Enable; 0: Disable.
         * @type {number || null}
         */
        this.AutoRefresh = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.DataFlowId = 'DataFlowId' in params ? params.DataFlowId : null;
        this.FileSystemId = 'FileSystemId' in params ? params.FileSystemId : null;
        this.DataFlowName = 'DataFlowName' in params ? params.DataFlowName : null;
        this.SecretId = 'SecretId' in params ? params.SecretId : null;
        this.SecretKey = 'SecretKey' in params ? params.SecretKey : null;
        this.UserKafkaTopic = 'UserKafkaTopic' in params ? params.UserKafkaTopic : null;
        this.ServerAddr = 'ServerAddr' in params ? params.ServerAddr : null;
        this.UserName = 'UserName' in params ? params.UserName : null;
        this.Password = 'Password' in params ? params.Password : null;
        this.AutoRefresh = 'AutoRefresh' in params ? params.AutoRefresh : null;

    }
}

/**
 * DescribeCfsSnapshotOverview request structure.
 * @class
 */
class DescribeCfsSnapshotOverviewRequest extends  AbstractModel {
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
 * CreateAutoSnapshotPolicy request structure.
 * @class
 */
class CreateAutoSnapshotPolicyRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * Snapshot repeat time point, 0-23, in hours.
         * @type {string || null}
         */
        this.Hour = null;

        /**
         * Policy name. It supports up to 64 characters and can only include Chinese characters, letters, digits, underscores (_), or hyphens (-).
         * @type {string || null}
         */
        this.PolicyName = null;

        /**
         * Snapshot repeat day, from Monday to Sunday. 1 indicates Monday and 7 indicates Sunday. Choose one among this parameter, DayOfMonth, and IntervalDays.
         * @type {string || null}
         */
        this.DayOfWeek = null;

        /**
         * Snapshot retention period in days. Default value: 0, which indicates permanent retention.
         * @type {number || null}
         */
        this.AliveDays = null;

        /**
         * Snapshot repeats monthly. Select a day from 1 to 31, and a snapshot will be automatically created on that day each month. For example, 1 indicates the 1st day. Choose one among this parameter, DayOfWeek, and IntervalDays.
         * @type {string || null}
         */
        this.DayOfMonth = null;

        /**
         * Interval in days. Choose one among this parameter, DayOfWeek, and DayOfMonth.
         * @type {number || null}
         */
        this.IntervalDays = null;

        /**
         * Snapshot policy tag
         * @type {Array.<TagInfo> || null}
         */
        this.ResourceTags = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.Hour = 'Hour' in params ? params.Hour : null;
        this.PolicyName = 'PolicyName' in params ? params.PolicyName : null;
        this.DayOfWeek = 'DayOfWeek' in params ? params.DayOfWeek : null;
        this.AliveDays = 'AliveDays' in params ? params.AliveDays : null;
        this.DayOfMonth = 'DayOfMonth' in params ? params.DayOfMonth : null;
        this.IntervalDays = 'IntervalDays' in params ? params.IntervalDays : null;

        if (params.ResourceTags) {
            this.ResourceTags = new Array();
            for (let z in params.ResourceTags) {
                let obj = new TagInfo();
                obj.deserialize(params.ResourceTags[z]);
                this.ResourceTags.push(obj);
            }
        }

    }
}

/**
 * CreateDataFlow request structure.
 * @class
 */
class CreateDataFlowRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>File system ID, which can be obtained through the API for querying file systems <a href="https://www.tencentcloud.com/document/product/582/38170?from_cn_redirect=1">DescribeCfsFileSystems</a>.</p>
         * @type {string || null}
         */
        this.FileSystemId = null;

        /**
         * <p>Source data type. Valid values: S3_COS and S3_L5.</p>
         * @type {string || null}
         */
        this.SourceStorageType = null;

        /**
         * <p>Source storage address</p>
         * @type {string || null}
         */
        this.SourceStorageAddress = null;

        /**
         * <p>Source path</p>
         * @type {string || null}
         */
        this.SourcePath = null;

        /**
         * <p>Target path in the file system specified when setting data flow. It must start with /cfs/ and represents a logical path inside the file storage instance, not a local mount point path.<br>Example:</p><ul><li>If the CFS root directory / is mounted, and you need to map the source directory on object storage to test1/test2 under the mount path, the value of this parameter is /cfs/test1/test2.</li><li>If the CFS subdirectory /subdir is mounted, and you need to map the source directory on object storage to test1/test2 under the mount path, the value of this parameter is /cfs/subdir/test1/test2.</li></ul>
         * @type {string || null}
         */
        this.TargetPath = null;

        /**
         * <p>Secret ID</p>
         * @type {string || null}
         */
        this.SecretId = null;

        /**
         * <p>Secret key</p>
         * @type {string || null}
         */
        this.SecretKey = null;

        /**
         * <p>Data flow name. It supports up to 64 characters, including Chinese characters, digits, underscores (_), and hyphens (-).</p>
         * @type {string || null}
         */
        this.DataFlowName = null;

        /**
         * <p>0: Automatic update disabled. 1: Automatic update enabled.</p>
         * @type {number || null}
         */
        this.AutoRefresh = null;

        /**
         * <p>Topic parameter used by KafkaConsumer for consumption</p>
         * @type {string || null}
         */
        this.UserKafkaTopic = null;

        /**
         * <p>Service address. Example: kafkaconsumer-ap-beijing.cls.tencentyun.com:9095</p>
         * @type {string || null}
         */
        this.ServerAddr = null;

        /**
         * <p>Kafka consumer username. Example: name</p>
         * @type {string || null}
         */
        this.UserName = null;

        /**
         * <p>Kafka consumer password. Default value: ${SecretId}#${SecretKey}.</p>
         * @type {string || null}
         */
        this.Password = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.FileSystemId = 'FileSystemId' in params ? params.FileSystemId : null;
        this.SourceStorageType = 'SourceStorageType' in params ? params.SourceStorageType : null;
        this.SourceStorageAddress = 'SourceStorageAddress' in params ? params.SourceStorageAddress : null;
        this.SourcePath = 'SourcePath' in params ? params.SourcePath : null;
        this.TargetPath = 'TargetPath' in params ? params.TargetPath : null;
        this.SecretId = 'SecretId' in params ? params.SecretId : null;
        this.SecretKey = 'SecretKey' in params ? params.SecretKey : null;
        this.DataFlowName = 'DataFlowName' in params ? params.DataFlowName : null;
        this.AutoRefresh = 'AutoRefresh' in params ? params.AutoRefresh : null;
        this.UserKafkaTopic = 'UserKafkaTopic' in params ? params.UserKafkaTopic : null;
        this.ServerAddr = 'ServerAddr' in params ? params.ServerAddr : null;
        this.UserName = 'UserName' in params ? params.UserName : null;
        this.Password = 'Password' in params ? params.Password : null;

    }
}

/**
 * DeleteAutoDeletePolicy response structure.
 * @class
 */
class DeleteAutoDeletePolicyResponse extends  AbstractModel {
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
 * DescribeDataFlow response structure.
 * @class
 */
class DescribeDataFlowResponse extends  AbstractModel {
    constructor(){
        super();

        /**
         * Total number of queries
         * @type {number || null}
         */
        this.TotalCount = null;

        /**
         * None.
         * @type {Array.<DataFlowInfo> || null}
         */
        this.DataFlows = null;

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
        this.TotalCount = 'TotalCount' in params ? params.TotalCount : null;

        if (params.DataFlows) {
            this.DataFlows = new Array();
            for (let z in params.DataFlows) {
                let obj = new DataFlowInfo();
                obj.deserialize(params.DataFlows[z]);
                this.DataFlows.push(obj);
            }
        }
        this.RequestId = 'RequestId' in params ? params.RequestId : null;

    }
}

/**
 * DoDirectoryOperation request structure.
 * @class
 */
class DoDirectoryOperationRequest extends  AbstractModel {
    constructor(){
        super();

        /**
         * <p>File system ID. Currently, only Turbo file systems support this API. General-purpose file systems (including enhanced ones) do not support this API.</p>
         * @type {string || null}
         */
        this.FileSystemId = null;

        /**
         * <p>create: creates a directory, equivalent to mkdir.<br>check: checks whether a directory exists, equivalent to stat.<br>move: renames a file or directory, equivalent to mv.</p>
         * @type {string || null}
         */
        this.OpetationType = null;

        /**
         * <p>The system recursively creates all parent directories in the path by default. The path must start with /cfs/, which represents the logical path inside the file storage instance, not the local mount point path.<br>Example:</p><ul><li><p>If the operation is create/check</p><ul><li>If the CFS root directory / is mounted, and you need to create/check whether test1/test2 exists under the mount path, the input value is /cfs/test1/test2</li><li>If the CFS subdirectory /subdir is mounted, and you need to create/check whether test1/test2 exists under the mount path, the input value is /cfs/subdir/test1/test2</li></ul></li><li><p>If the operation is move</p><ul><li>If the CFS root directory / is mounted, and you need to move files under test1/test2 to DestPath, the input value is /cfs/test1/test2</li><li>If the CFS subdirectory /subdir is mounted, and you need to move files under test1/test2 to DestPath, the input value is /cfs/subdir/test1/test2</li></ul></li></ul>
         * @type {string || null}
         */
        this.DirectoryPath = null;

        /**
         * <p>Permission for creating the directory. If not specified, the default value is 0755. If OperationType is check, this value is meaningless.</p>
         * @type {string || null}
         */
        this.Mode = null;

        /**
         * <p>Target directory path for the mv operation. It must start with /cfs/, which represents the logical path inside the file storage instance, not the local mount point path.<br>Example:</p><ul><li>If the CFS root directory / is mounted, and you need to move files under DirectoryPath to test3/test4 under the mount path, the input value is /cfs/test3/test4</li><li>If the CFS subdirectory /subdir is mounted, and you need to move files under DirectoryPath to test3/test4 under the mount path, the input value is /cfs/subdir/test3/test4</li></ul>
         * @type {string || null}
         */
        this.DestPath = null;

    }

    /**
     * @private
     */
    deserialize(params) {
        if (!params) {
            return;
        }
        this.FileSystemId = 'FileSystemId' in params ? params.FileSystemId : null;
        this.OpetationType = 'OpetationType' in params ? params.OpetationType : null;
        this.DirectoryPath = 'DirectoryPath' in params ? params.DirectoryPath : null;
        this.Mode = 'Mode' in params ? params.Mode : null;
        this.DestPath = 'DestPath' in params ? params.DestPath : null;

    }
}

module.exports = {
    CreateMigrationTaskRequest: CreateMigrationTaskRequest,
    ScaleUpFileSystemResponse: ScaleUpFileSystemResponse,
    SnapshotStatistics: SnapshotStatistics,
    CreateLifecycleDataTaskRequest: CreateLifecycleDataTaskRequest,
    DescribeCfsPGroupsResponse: DescribeCfsPGroupsResponse,
    ModifyDataFlowResponse: ModifyDataFlowResponse,
    DescribeMountTargetsResponse: DescribeMountTargetsResponse,
    DescribeSnapshotOperationLogsRequest: DescribeSnapshotOperationLogsRequest,
    CreateLifecyclePolicyDownloadTaskRequest: CreateLifecyclePolicyDownloadTaskRequest,
    MigrationTaskInfo: MigrationTaskInfo,
    StopLifecycleDataTaskRequest: StopLifecycleDataTaskRequest,
    FileSystemClient: FileSystemClient,
    AutoDeletePolicy: AutoDeletePolicy,
    CreateLifecycleDataTaskResponse: CreateLifecycleDataTaskResponse,
    ApplyPathLifecyclePolicyRequest: ApplyPathLifecyclePolicyRequest,
    CreateAutoDeletePolicyRequest: CreateAutoDeletePolicyRequest,
    ModifyFileSystemAutoScaleUpRuleRequest: ModifyFileSystemAutoScaleUpRuleRequest,
    ScaleUpFileSystemRequest: ScaleUpFileSystemRequest,
    CreateCfsPGroupRequest: CreateCfsPGroupRequest,
    DescribeMigrationTasksResponse: DescribeMigrationTasksResponse,
    DescribeAutoSnapshotPoliciesRequest: DescribeAutoSnapshotPoliciesRequest,
    DescribeAvailableZoneInfoRequest: DescribeAvailableZoneInfoRequest,
    DescribeMountTargetsRequest: DescribeMountTargetsRequest,
    CreateDataRetrievalResponse: CreateDataRetrievalResponse,
    CreateDataFlowResponse: CreateDataFlowResponse,
    SignUpCfsServiceRequest: SignUpCfsServiceRequest,
    DeleteDataRetrievalRequest: DeleteDataRetrievalRequest,
    SignUpCfsServiceResponse: SignUpCfsServiceResponse,
    AutoSnapshotPolicyInfo: AutoSnapshotPolicyInfo,
    CreateLifecyclePolicyDownloadTaskResponse: CreateLifecyclePolicyDownloadTaskResponse,
    DescribeCfsRulesRequest: DescribeCfsRulesRequest,
    UpdateCfsFileSystemNameRequest: UpdateCfsFileSystemNameRequest,
    DeleteCfsPGroupRequest: DeleteCfsPGroupRequest,
    DescribeLifecycleDataTaskResponse: DescribeLifecycleDataTaskResponse,
    UpdateCfsPGroupResponse: UpdateCfsPGroupResponse,
    DescribeLifecyclePoliciesRequest: DescribeLifecyclePoliciesRequest,
    DeleteAutoSnapshotPolicyRequest: DeleteAutoSnapshotPolicyRequest,
    CreateLifecyclePolicyResponse: CreateLifecyclePolicyResponse,
    UpdateCfsRuleRequest: UpdateCfsRuleRequest,
    StopLifecycleDataTaskResponse: StopLifecycleDataTaskResponse,
    DescribeAvailableZoneInfoResponse: DescribeAvailableZoneInfoResponse,
    DeleteCfsSnapshotResponse: DeleteCfsSnapshotResponse,
    DescribeCfsFileSystemClientsResponse: DescribeCfsFileSystemClientsResponse,
    DoDirectoryOperationResponse: DoDirectoryOperationResponse,
    ModifyLifecyclePolicyResponse: ModifyLifecyclePolicyResponse,
    CreateCfsSnapshotRequest: CreateCfsSnapshotRequest,
    DescribeBucketListRequest: DescribeBucketListRequest,
    DeleteCfsRuleRequest: DeleteCfsRuleRequest,
    ModifyAutoDeletePolicyResponse: ModifyAutoDeletePolicyResponse,
    ApplyPathLifecyclePolicyResponse: ApplyPathLifecyclePolicyResponse,
    UpdateCfsRuleResponse: UpdateCfsRuleResponse,
    DeleteMigrationTaskResponse: DeleteMigrationTaskResponse,
    DescribeLifecycleDataTaskRequest: DescribeLifecycleDataTaskRequest,
    DescribeSnapshotOperationLogsResponse: DescribeSnapshotOperationLogsResponse,
    ModifyAutoDeletePolicyRequest: ModifyAutoDeletePolicyRequest,
    DeleteCfsFileSystemRequest: DeleteCfsFileSystemRequest,
    DeleteLifecyclePolicyResponse: DeleteLifecyclePolicyResponse,
    CreateCfsPGroupResponse: CreateCfsPGroupResponse,
    DescribeCfsServiceStatusRequest: DescribeCfsServiceStatusRequest,
    CheckResult: CheckResult,
    DescribeAutoDeletePoliciesRequest: DescribeAutoDeletePoliciesRequest,
    DeleteMigrationTaskRequest: DeleteMigrationTaskRequest,
    PGroup: PGroup,
    CreateAutoSnapshotPolicyResponse: CreateAutoSnapshotPolicyResponse,
    ModifyFileSystemAutoScaleUpRuleResponse: ModifyFileSystemAutoScaleUpRuleResponse,
    DataFlowInfo: DataFlowInfo,
    AvailableType: AvailableType,
    LifecyclePolicy: LifecyclePolicy,
    CreateCfsSnapshotResponse: CreateCfsSnapshotResponse,
    LifecycleRule: LifecycleRule,
    DescribeCfsFileSystemsResponse: DescribeCfsFileSystemsResponse,
    CreateCfsRuleRequest: CreateCfsRuleRequest,
    DeleteCfsFileSystemResponse: DeleteCfsFileSystemResponse,
    CreateCfsFileSystemResponse: CreateCfsFileSystemResponse,
    BucketInfo: BucketInfo,
    DeleteDataFlowResponse: DeleteDataFlowResponse,
    SnapshotOperateLog: SnapshotOperateLog,
    LifecycleDataTaskInfo: LifecycleDataTaskInfo,
    DescribeLifecyclePoliciesResponse: DescribeLifecyclePoliciesResponse,
    FileSystemInfo: FileSystemInfo,
    DescribeDataFlowRequest: DescribeDataFlowRequest,
    BindAutoSnapshotPolicyRequest: BindAutoSnapshotPolicyRequest,
    DescribeBucketListResponse: DescribeBucketListResponse,
    UpdateCfsFileSystemNameResponse: UpdateCfsFileSystemNameResponse,
    DescribeCfsSnapshotOverviewResponse: DescribeCfsSnapshotOverviewResponse,
    AutoScaleUpRule: AutoScaleUpRule,
    DeleteCfsSnapshotRequest: DeleteCfsSnapshotRequest,
    DescribeCfsFileSystemClientsRequest: DescribeCfsFileSystemClientsRequest,
    CreateDataRetrievalRequest: CreateDataRetrievalRequest,
    AvailableProtoStatus: AvailableProtoStatus,
    DescribeCfsFileSystemsRequest: DescribeCfsFileSystemsRequest,
    AvailableRegion: AvailableRegion,
    CreateCfsFileSystemRequest: CreateCfsFileSystemRequest,
    AvailableZone: AvailableZone,
    DescribeMigrationTasksRequest: DescribeMigrationTasksRequest,
    PGroupRuleInfo: PGroupRuleInfo,
    Filter: Filter,
    UnbindAutoSnapshotPolicyRequest: UnbindAutoSnapshotPolicyRequest,
    UnbindAutoSnapshotPolicyResponse: UnbindAutoSnapshotPolicyResponse,
    DescribeCfsServiceStatusResponse: DescribeCfsServiceStatusResponse,
    ExstraPerformanceInfo: ExstraPerformanceInfo,
    CreateAutoDeletePolicyResponse: CreateAutoDeletePolicyResponse,
    DescribeCfsSnapshotsRequest: DescribeCfsSnapshotsRequest,
    UpdateCfsFileSystemSizeLimitResponse: UpdateCfsFileSystemSizeLimitResponse,
    DescribeAutoDeletePoliciesResponse: DescribeAutoDeletePoliciesResponse,
    UpdateAutoSnapshotPolicyRequest: UpdateAutoSnapshotPolicyRequest,
    UpdateCfsFileSystemSizeLimitRequest: UpdateCfsFileSystemSizeLimitRequest,
    DeleteDataRetrievalResponse: DeleteDataRetrievalResponse,
    DescribeCfsRulesResponse: DescribeCfsRulesResponse,
    UpdateCfsFileSystemPGroupResponse: UpdateCfsFileSystemPGroupResponse,
    UpdateAutoSnapshotPolicyResponse: UpdateAutoSnapshotPolicyResponse,
    FileSystemByPolicy: FileSystemByPolicy,
    SnapshotInfo: SnapshotInfo,
    MountInfo: MountInfo,
    BindAutoSnapshotPolicyResponse: BindAutoSnapshotPolicyResponse,
    UpdateCfsFileSystemPGroupRequest: UpdateCfsFileSystemPGroupRequest,
    CreateMigrationTaskResponse: CreateMigrationTaskResponse,
    DeleteAutoSnapshotPolicyResponse: DeleteAutoSnapshotPolicyResponse,
    DeleteCfsRuleResponse: DeleteCfsRuleResponse,
    UpdateCfsSnapshotAttributeResponse: UpdateCfsSnapshotAttributeResponse,
    UpdateCfsPGroupRequest: UpdateCfsPGroupRequest,
    DeleteDataFlowRequest: DeleteDataFlowRequest,
    PathInfo: PathInfo,
    TagInfo: TagInfo,
    DescribeCfsPGroupsRequest: DescribeCfsPGroupsRequest,
    DeleteCfsPGroupResponse: DeleteCfsPGroupResponse,
    UpdateCfsSnapshotAttributeRequest: UpdateCfsSnapshotAttributeRequest,
    ModifyLifecyclePolicyRequest: ModifyLifecyclePolicyRequest,
    DeleteLifecyclePolicyRequest: DeleteLifecyclePolicyRequest,
    TieringDetailInfo: TieringDetailInfo,
    CreateLifecyclePolicyRequest: CreateLifecyclePolicyRequest,
    PGroupInfo: PGroupInfo,
    CreateCfsRuleResponse: CreateCfsRuleResponse,
    StopMigrationTaskResponse: StopMigrationTaskResponse,
    DescribeCfsSnapshotsResponse: DescribeCfsSnapshotsResponse,
    StopMigrationTaskRequest: StopMigrationTaskRequest,
    DeleteAutoDeletePolicyRequest: DeleteAutoDeletePolicyRequest,
    DescribeAutoSnapshotPoliciesResponse: DescribeAutoSnapshotPoliciesResponse,
    ModifyDataFlowRequest: ModifyDataFlowRequest,
    DescribeCfsSnapshotOverviewRequest: DescribeCfsSnapshotOverviewRequest,
    CreateAutoSnapshotPolicyRequest: CreateAutoSnapshotPolicyRequest,
    CreateDataFlowRequest: CreateDataFlowRequest,
    DeleteAutoDeletePolicyResponse: DeleteAutoDeletePolicyResponse,
    DescribeDataFlowResponse: DescribeDataFlowResponse,
    DoDirectoryOperationRequest: DoDirectoryOperationRequest,

}
