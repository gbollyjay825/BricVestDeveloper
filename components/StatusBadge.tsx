import React from 'react';
import { Pill } from './Pill';

const map: Record<string, { tone: any; label: string }> = {
  live: { tone: 'success', label: 'Live · funding' },
  funded: { tone: 'brand', label: 'Closing soon' },
  kyc_pending: { tone: 'warn', label: 'In review' },
  draft: { tone: 'neutral', label: 'Draft' },
  completed: { tone: 'inkSolid', label: 'Yielding' },
  pending: { tone: 'warn', label: 'Pending' },
  verified: { tone: 'success', label: 'Verified' },
  rejected: { tone: 'error', label: 'Rejected' },
  action_required: { tone: 'warn', label: 'Action needed' },
  approved: { tone: 'success', label: 'Approved' },
  processing: { tone: 'brand', label: 'Processing' },
  docs_required: { tone: 'warn', label: 'Docs required' },
  in_progress: { tone: 'brand', label: 'In progress' },
  complete: { tone: 'success', label: 'Complete' },
  scheduled: { tone: 'neutral', label: 'Scheduled' },
  active: { tone: 'success', label: 'Active' },
  current: { tone: 'brand', label: 'Current' },
};

export function StatusBadge({ status }: { status: string }) {
  const x = map[status] || { tone: 'neutral', label: status };
  return <Pill tone={x.tone}>{x.label}</Pill>;
}
