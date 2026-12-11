use crate::{
    catalog::Catalog, contracts::*, git::GitEngine, launch::LaunchQueue, operations::Operations,
};
use std::path::Path;
use tauri::State;

pub struct AppState {
    pub engine: GitEngine,
    pub catalog: Catalog,
    pub operations: Operations,
    pub launches: LaunchQueue,
    pub updates: crate::updates::Updates,
    #[cfg(feature = "native-smoke")]
    pub smoke: Option<crate::native_smoke::Fixture>,
}
#[tauri::command]
pub async fn discover_repositories(
    state: State<'_, AppState>,
    root: String,
    depth: u8,
) -> AppResult<DiscoveryResult> {
    state
        .engine
        .discover_repositories(Path::new(&root), depth)
        .await
}
#[tauri::command]
pub async fn open_repository(
    state: State<'_, AppState>,
    path: String,
) -> AppResult<RepositoryOpen> {
    state.engine.open_repository(Path::new(&path)).await
}
#[tauri::command]
pub async fn open_project(
    state: State<'_, AppState>,
    path: String,
    progressive: Option<bool>,
) -> AppResult<Project> {
    if progressive.unwrap_or(false) {
        state
            .catalog
            .start_open(&state.engine, Path::new(&path))
            .await
    } else {
        state.catalog.open(&state.engine, Path::new(&path)).await
    }
}
#[tauri::command]
pub async fn refresh_project(
    state: State<'_, AppState>,
    project_id: String,
    progressive: Option<bool>,
) -> AppResult<Project> {
    if progressive.unwrap_or(false) {
        state
            .catalog
            .start_refresh(&state.engine, &project_id)
            .await
    } else {
        state.catalog.refresh(&state.engine, &project_id).await
    }
}
#[tauri::command]
pub async fn get_project_status(
    state: State<'_, AppState>,
    project_id: String,
) -> AppResult<Project> {
    state.catalog.get(&project_id).await
}
#[tauri::command]
pub async fn cancel_project_status(
    state: State<'_, AppState>,
    project_id: String,
    scan_id: String,
) -> AppResult<Project> {
    state.catalog.cancel_scan(&project_id, &scan_id).await
}
#[tauri::command]
pub async fn create_project(
    state: State<'_, AppState>,
    path: String,
    content: ProjectContent,
) -> AppResult<Project> {
    state
        .catalog
        .create(&state.engine, Path::new(&path), content)
        .await
}
#[tauri::command]
pub async fn save_project(
    state: State<'_, AppState>,
    project_id: String,
    expected_revision: String,
    content: ProjectContent,
) -> AppResult<Project> {
    state
        .catalog
        .save(&state.engine, &project_id, &expected_revision, content)
        .await
}
#[tauri::command]
pub async fn get_status(
    state: State<'_, AppState>,
    repository_id: String,
) -> AppResult<RepositoryStatus> {
    state.engine.get_status(&repository_id).await
}
#[tauri::command]
pub async fn get_changes(state: State<'_, AppState>, repository_id: String) -> AppResult<Changes> {
    state.engine.get_changes(&repository_id).await
}
#[tauri::command]
pub async fn get_working_tree(
    state: State<'_, AppState>,
    repository_id: String,
) -> AppResult<WorkingTree> {
    let (status, changes) = state.engine.get_working_tree(&repository_id).await?;
    Ok(WorkingTree { status, changes })
}
#[tauri::command]
pub async fn list_refs(
    state: State<'_, AppState>,
    repository_id: String,
) -> AppResult<Vec<GitRef>> {
    state.engine.list_refs(&repository_id).await
}
#[tauri::command]
pub async fn list_remote_branches(
    state: State<'_, AppState>,
    repository_id: String,
) -> AppResult<RemoteBranchListing> {
    state.engine.list_remote_branches(&repository_id).await
}
#[tauri::command]
pub async fn list_remotes(
    state: State<'_, AppState>,
    repository_id: String,
) -> AppResult<Vec<Remote>> {
    state.engine.list_remotes(&repository_id).await
}
#[tauri::command]
pub async fn list_stashes(
    state: State<'_, AppState>,
    repository_id: String,
) -> AppResult<StashList> {
    state.engine.list_stashes(&repository_id).await
}
#[tauri::command]
pub async fn get_stash_details(
    state: State<'_, AppState>,
    repository_id: String,
    list_snapshot_id: String,
    entry_id: String,
    section: StashSection,
) -> AppResult<CommitDetails> {
    state
        .engine
        .get_stash_details(&repository_id, &list_snapshot_id, &entry_id, section)
        .await
}
#[tauri::command]
pub async fn get_history(
    state: State<'_, AppState>,
    repository_id: String,
    scope: Option<String>,
    snapshot_id: Option<String>,
    cursor: Option<String>,
) -> AppResult<HistoryPage> {
    state
        .engine
        .get_history(&repository_id, scope, snapshot_id, cursor)
        .await
}
#[tauri::command]
pub async fn search_history(
    state: State<'_, AppState>,
    repository_id: String,
    query: HistorySearch,
    scope: Option<String>,
    snapshot_id: Option<String>,
    cursor: Option<String>,
) -> AppResult<HistoryPage> {
    state
        .engine
        .search_history(&repository_id, query, scope, snapshot_id, cursor)
        .await
}
#[tauri::command]
pub async fn get_file_history(
    state: State<'_, AppState>,
    request: FileHistoryRequest,
) -> AppResult<FileHistoryPage> {
    state.engine.get_file_history(request).await
}
#[tauri::command]
pub async fn get_blame(
    state: State<'_, AppState>,
    request: BlameRequest,
) -> AppResult<BlameResult> {
    state.engine.get_blame(request).await
}
#[tauri::command]
pub async fn get_blame_commit(
    state: State<'_, AppState>,
    repository_id: String,
    blame_snapshot_id: String,
    oid: String,
    parent_oid: Option<String>,
) -> AppResult<CommitDetails> {
    state
        .engine
        .get_blame_commit(&repository_id, &blame_snapshot_id, &oid, parent_oid)
        .await
}
#[tauri::command]
pub async fn get_file_history_commit(
    state: State<'_, AppState>,
    repository_id: String,
    history_snapshot_id: String,
    oid: String,
    parent_oid: Option<String>,
) -> AppResult<CommitDetails> {
    state
        .engine
        .get_file_history_commit(&repository_id, &history_snapshot_id, &oid, parent_oid)
        .await
}
#[tauri::command]
pub async fn get_commit(
    state: State<'_, AppState>,
    repository_id: String,
    oid: String,
    parent_oid: Option<String>,
) -> AppResult<CommitDetails> {
    state
        .engine
        .get_commit(&repository_id, &oid, parent_oid)
        .await
}
#[tauri::command]
pub async fn get_diff(state: State<'_, AppState>, request: DiffRequest) -> AppResult<DiffResult> {
    state.engine.get_diff(request).await
}
#[tauri::command]
pub async fn plan_repository_action(
    state: State<'_, AppState>,
    repository_id: String,
    action: RepositoryAction,
) -> AppResult<RepositoryActionPlan> {
    Ok(state.operations.plan_action(&repository_id, action).await)
}
#[tauri::command]
pub async fn run_repository_action(
    state: State<'_, AppState>,
    plan_id: String,
) -> AppResult<OperationResult> {
    state.operations.run_action(&plan_id).await
}
#[tauri::command]
pub async fn plan_batch(state: State<'_, AppState>, request: BatchRequest) -> AppResult<BatchPlan> {
    state.operations.plan_batch(request).await
}
#[tauri::command]
pub async fn run_batch(state: State<'_, AppState>, plan_id: String) -> AppResult<Batch> {
    state.operations.run_batch(&plan_id).await
}
#[tauri::command]
pub async fn cancel_batch(state: State<'_, AppState>, batch_id: String) -> AppResult<()> {
    state.operations.cancel(&batch_id).await
}
#[tauri::command]
pub async fn get_operations(
    state: State<'_, AppState>,
    batch_id: Option<String>,
) -> AppResult<Vec<OperationResult>> {
    Ok(state.operations.get(batch_id.as_deref()).await)
}
#[tauri::command]
pub fn get_launch_request(state: State<'_, AppState>) -> Option<LaunchRequest> {
    state.launches.next()
}
#[tauri::command]
pub fn ack_launch_request(state: State<'_, AppState>, request_id: String) {
    state.launches.ack(&request_id)
}

#[tauri::command]
pub async fn list_rewrites(
    state: State<'_, AppState>,
    repository_id: String,
) -> AppResult<Vec<RewriteRecord>> {
    state.engine.list_rewrites(&repository_id).await
}
#[tauri::command]
pub async fn check_for_update(
    state: State<'_, AppState>,
) -> AppResult<crate::updates::UpdateCheck> {
    let result = crate::updates::check(env!("CARGO_PKG_VERSION")).await?;
    state.updates.remember(&result);
    Ok(result)
}
#[tauri::command]
pub fn open_update_page(app: tauri::AppHandle, state: State<'_, AppState>) -> AppResult<()> {
    use tauri_plugin_opener::OpenerExt;
    let url = state.updates.release_url()?;
    app.opener()
        .open_url(url, None::<&str>)
        .map_err(|e| AppError::new("open_failed", format!("Could not open your browser: {e}")))
}

#[tauri::command]
pub async fn compare_revisions(
    state: State<'_, AppState>,
    repository_id: String,
    base: String,
    target: String,
    since_base: bool,
) -> AppResult<RevisionComparison> {
    state
        .engine
        .compare_revisions(&repository_id, &base, &target, since_base)
        .await
}
