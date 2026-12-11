import { invoke } from '@tauri-apps/api/core';
import type * as T from './types';

export function errorMessage(error: unknown): string {
  if (typeof error === 'object' && error !== null && 'message' in error) return String(error.message);
  return String(error);
}
export const api = {
  discoverRepositories: (root: string, depth = 3) => invoke<T.DiscoveryResult>('discover_repositories', { root, depth }),
  openRepository: (path: string) => invoke<T.RepositoryOpen>('open_repository', { path }),
  openProject: (path: string, progressive = false) => invoke<T.Project>('open_project', { path, progressive }),
  refreshProject: (projectId: string) => invoke<T.Project>('refresh_project', { projectId, progressive: true }),
  getProjectStatus: (projectId: string) => invoke<T.Project>('get_project_status', { projectId }),
  cancelProjectStatus: (projectId: string, scanId: string) => invoke<T.Project>('cancel_project_status', { projectId, scanId }),
  saveProject: (projectId: string, expectedRevision: string, content: T.ProjectContent) => invoke<T.Project>('save_project', { projectId, expectedRevision, content }),
  createProject: (path: string, content: T.ProjectContent) => invoke<T.Project>('create_project', { path, content }),
  getStatus: (repositoryId: string) => invoke<T.RepositoryStatus>('get_status', { repositoryId }),
  getChanges: (repositoryId: string) => invoke<T.Changes>('get_changes', { repositoryId }),
  getWorkingTree: (repositoryId: string) => invoke<T.WorkingTree>('get_working_tree', { repositoryId }),
  listRefs: (repositoryId: string) => invoke<T.GitRef[]>('list_refs', { repositoryId }),
  listRemotes: (repositoryId: string) => invoke<T.Remote[]>('list_remotes', { repositoryId }),
  listRemoteBranches: (repositoryId: string) => invoke<T.RemoteBranchListing>('list_remote_branches', { repositoryId }),
  listStashes: (repositoryId: string) => invoke<T.StashList>('list_stashes', { repositoryId }),
  getStashDetails: (repositoryId: string, listSnapshotId: string, entryId: string, section: T.StashSection) => invoke<T.CommitDetails>('get_stash_details', { repositoryId, listSnapshotId, entryId, section }),
  getHistory: (repositoryId: string, scope: string | null = null, snapshotId: string | null = null, cursor: string | null = null) => invoke<T.HistoryPage>('get_history', { repositoryId, scope, snapshotId, cursor }),
  searchHistory: (repositoryId: string, query: T.HistorySearch, scope: string | null = null, snapshotId: string | null = null, cursor: string | null = null) => invoke<T.HistoryPage>('search_history', { repositoryId, query, scope, snapshotId, cursor }),
  compareRevisions: (repositoryId: string, base: string, target: string, sinceBase: boolean) => invoke<T.RevisionComparison>('compare_revisions', { repositoryId, base, target, sinceBase }),
  getCommit: (repositoryId: string, oid: string, parentOid: string | null = null) => invoke<T.CommitDetails>('get_commit', { repositoryId, oid, parentOid }),
  getDiff: (request: T.DiffRequest) => invoke<T.DiffResult>('get_diff', { request }),
  getFileHistory: (request: T.FileHistoryRequest) => invoke<T.FileHistoryPage>('get_file_history', { request }),
  getBlame: (request: T.BlameRequest) => invoke<T.BlameResult>('get_blame', { request }),
  getBlameCommit: (repositoryId: string, blameSnapshotId: string, oid: string, parentOid: string | null = null) => invoke<T.CommitDetails>('get_blame_commit', { repositoryId, blameSnapshotId, oid, parentOid }),
  getFileHistoryCommit: (repositoryId: string, historySnapshotId: string, oid: string, parentOid: string | null = null) => invoke<T.CommitDetails>('get_file_history_commit', { repositoryId, historySnapshotId, oid, parentOid }),
  planAction: (repositoryId: string, action: T.RepositoryAction) => invoke<T.RepositoryActionPlan>('plan_repository_action', { repositoryId, action }),
  runAction: (planId: string) => invoke<T.OperationResult>('run_repository_action', { planId }),
  planBatch: (request: T.BatchRequest) => invoke<T.BatchPlan>('plan_batch', { request }),
  runBatch: (planId: string) => invoke<T.Batch>('run_batch', { planId }),
  cancelBatch: (batchId: string) => invoke<void>('cancel_batch', { batchId }),
  getOperations: (batchId: string | null = null) => invoke<T.OperationResult[]>('get_operations', { batchId }),
  getLaunchRequest: () => invoke<T.LaunchRequest | null>('get_launch_request'),
  ackLaunchRequest: (requestId: string) => invoke<void>('ack_launch_request', { requestId }),
  listRewrites: (repositoryId: string) => invoke<T.RewriteRecord[]>('list_rewrites', { repositoryId }),
  checkForUpdate: () => invoke<T.UpdateCheck>('check_for_update'),
  openUpdatePage: () => invoke<void>('open_update_page'),
};
