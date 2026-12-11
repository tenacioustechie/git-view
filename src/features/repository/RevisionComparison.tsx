import { useEffect, useId, useRef, useState } from 'react';
import { api, errorMessage } from '../../api/client';
import type { DiffResult, GitRef, RevisionComparison as Comparison } from '../../api/types';
import { DiffLayoutControl, Patch, type DiffLayout } from './Patch';

export function RevisionComparison({ repositoryId, refs, base, target, onClose }: {
  repositoryId: string; refs: GitRef[]; base: string; target: string; onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const title = useId();
  const options = useId();
  const [left, setLeft] = useState(base);
  const [right, setRight] = useState(target);
  const [sinceBase, setSinceBase] = useState(false);
  const [result, setResult] = useState<{ comparison: Comparison; mode: string } | null>(null);
  const [fileId, setFileId] = useState('');
  const [filter, setFilter] = useState('');
  const [layout, setLayout] = useState<DiffLayout>('unified');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [diff, setDiff] = useState<DiffResult | null>(null);
  const epoch = useRef(0);
  const comparison = result?.comparison;
  useEffect(() => {
    const element = dialog.current;
    const opener = document.activeElement;
    element?.showModal();
    return () => {
      epoch.current++;
      element?.close();
      if (opener instanceof HTMLElement) opener.focus();
    };
  }, []);
  useEffect(() => {
    if (!comparison || !fileId) return;
    let current = true;
    api.getDiff({ repositoryId, snapshotId: comparison.snapshotId, fileId, context: 'comparison' })
      .then(value => { if (current) setDiff(value); }, cause => {
        if (current) setDiff({ kind: 'unavailable', reason: errorMessage(cause) });
      });
    return () => { current = false; };
  }, [comparison, fileId, repositoryId]);
  const compare = async () => {
    const generation = ++epoch.current;
    setLoading(true); setError(''); setResult(null); setFileId(''); setDiff(null);
    try {
      const next = await api.compareRevisions(repositoryId, left.trim(), right.trim(), sinceBase);
      if (epoch.current === generation) setResult({ comparison: next, mode: sinceBase ? 'Changes since common ancestor' : 'Tip to tip' });
    } catch (cause) {
      if (epoch.current === generation) setError(errorMessage(cause));
    } finally {
      if (epoch.current === generation) setLoading(false);
    }
  };
  const files = comparison?.files.filter(file => [file.displayPath, file.oldDisplayPath].some(path =>
    path?.toLowerCase().includes(filter.trim().toLowerCase()))) ?? [];
  return <dialog ref={dialog} className="revision-comparison" aria-labelledby={title} onCancel={event => { event.preventDefault(); onClose(); }}>
    <button type="button" onClick={onClose}>Close comparison</button>
    <h2 id={title}>Compare revisions</h2>
    <form onSubmit={event => { event.preventDefault(); void compare(); }}>
      <datalist id={options}>{refs.filter(ref => ref.kind !== 'head').map(ref =>
        <option key={ref.fullName} value={ref.fullName}>{ref.label}</option>)}</datalist>
      <label>Base<input required list={options} value={left} onChange={event => setLeft(event.target.value)} /></label>
      <label>Target<input required list={options} value={right} onChange={event => setRight(event.target.value)} /></label>
      <label>Comparison mode<select value={String(sinceBase)} onChange={event => setSinceBase(event.target.value === 'true')}>
        <option value="false">Tip to tip</option><option value="true">Changes since common ancestor</option>
      </select></label>
      <button type="submit">Compare</button>
    </form>
    {loading && <p role="status">Comparing revisions…</p>}
    {error && <p role="alert">{error} Check your selections and choose Compare to retry.</p>}
    {comparison && result && <>
      <p>{result.mode} · Base <code>{comparison.baseOid}</code> · Target <code>{comparison.targetOid}</code></p>
      <p>Common ancestor · {comparison.mergeBase ?? 'Unavailable or ambiguous'}</p>
      {([['Base only', comparison.baseOnly], ['Target only', comparison.targetOnly]] as const).map(([label, group]) =>
        <details key={label}><summary>{label} · {group.truncated ? 'First 100' : group.entries.length} commits</summary>
          {group.entries.length ? <ul>{group.entries.map(commit => <li key={commit.oid}><code title={commit.oid}>{commit.oid.slice(0, 12)}</code> {commit.subject}</li>)}</ul> : <p>No unique commits.</p>}
        </details>)}
      <label>Filter changed files<input type="search" value={filter} onChange={event => setFilter(event.target.value)} /></label>
      {files.length ? <ul>{files.map(file => <li key={file.fileId}>
        <button type="button" aria-pressed={fileId === file.fileId} onClick={() => {
          if (file.fileId !== fileId) { setDiff(null); setFileId(file.fileId); }
        }}>{file.oldDisplayPath && `${file.oldDisplayPath} → `}{file.displayPath}</button>
      </li>)}</ul> : <p>{comparison.files.length ? 'No files match the filter.' : 'No changed files.'}</p>}
      {fileId && <section aria-label="Comparison diff">
        <h3>{comparison.files.find(file => file.fileId === fileId)?.displayPath}</h3>
        {diff?.kind === 'text' ? <>
          <DiffLayoutControl value={layout} onChange={setLayout} />
          {diff.truncated && <p>Diff is truncated.</p>}
          <Patch text={diff.text} layout={layout} />
        </> : <p role="status">{diff?.kind === 'binary' ? diff.description : diff?.kind === 'unavailable' ? diff.reason : 'Loading file diff…'}</p>}
      </section>}
    </>}
  </dialog>;
}
