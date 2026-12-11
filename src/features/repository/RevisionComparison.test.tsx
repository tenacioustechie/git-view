import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { api } from '../../api/client';
import type { RevisionComparison as Comparison } from '../../api/types';
import { RevisionComparison } from './RevisionComparison';

vi.mock('../../api/client', () => ({
  api: { compareRevisions: vi.fn(), getDiff: vi.fn() },
  errorMessage: String,
}));
afterEach(() => { cleanup(); vi.restoreAllMocks(); });

it('keeps the latest comparison, labels the mode, and filters its files', async () => {
  HTMLDialogElement.prototype.showModal = function () { this.open = true; };
  HTMLDialogElement.prototype.close = function () { this.open = false; };
  const comparison: Comparison = {
    snapshotId: 'snapshot', baseOid: 'base', targetOid: 'new target', mergeBase: 'ancestor',
    baseOnly: { entries: [], truncated: false }, targetOnly: { entries: [], truncated: false },
    files: [{ fileId: 'token', displayPath: 'file.txt', oldDisplayPath: null, changeKind: 'modified',
      indexStatus: null, worktreeStatus: null, untracked: false, conflicted: false, submodule: false }],
  };
  let finishOld!: (value: Comparison) => void;
  vi.mocked(api.compareRevisions).mockImplementationOnce(() => new Promise(resolve => { finishOld = resolve; }))
    .mockResolvedValueOnce(comparison);
  vi.mocked(api.getDiff).mockResolvedValue({ kind: 'binary', description: 'Binary file' });
  render(<RevisionComparison repositoryId="repo" refs={[]} base="base" target="target" onClose={() => {}} />);
  fireEvent.click(screen.getByRole('button', { name: 'Compare' }));
  fireEvent.change(screen.getByLabelText('Comparison mode'), { target: { value: 'true' } });
  fireEvent.click(screen.getByRole('button', { name: 'Compare' }));
  await screen.findByText('new target');
  await act(async () => finishOld({ ...comparison, targetOid: 'old target' }));
  expect(screen.queryByText('old target')).toBeNull();
  expect(api.compareRevisions).toHaveBeenLastCalledWith('repo', 'base', 'target', true);
  fireEvent.click(screen.getByRole('button', { name: 'file.txt' }));
  await screen.findByText('Binary file');
  fireEvent.change(screen.getByLabelText('Filter changed files'), { target: { value: 'absent' } });
  expect(screen.getByText('No files match the filter.')).toBeTruthy();
});
