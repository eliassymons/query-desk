import { Injectable } from '@angular/core';
import { QueryEntry, QueryStatus } from '../models/query.models';

const STORAGE_KEY = 'query-tracker.entries.v1';

@Injectable({ providedIn: 'root' })
export class QueryStorageService {
  load(): QueryEntry[] {
    if (!this.hasStorage()) {
      return [];
    }

    const raw = window.localStorage.getItem(STORAGE_KEY);

    if (!raw) {
      const seeded = createSeedEntries();
      this.save(seeded);
      return seeded;
    }

    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.filter(isQueryEntry) : [];
    } catch {
      return [];
    }
  }

  save(entries: QueryEntry[]): void {
    if (!this.hasStorage()) {
      return;
    }

    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  }

  clear(): void {
    if (!this.hasStorage()) {
      return;
    }

    window.localStorage.removeItem(STORAGE_KEY);
  }

  private hasStorage(): boolean {
    return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
  }
}

function isQueryEntry(value: unknown): value is QueryEntry {
  if (!value || typeof value !== 'object') {
    return false;
  }

  const entry = value as Record<string, unknown>;
    return (
      typeof entry['id'] === 'string' &&
      (entry['agentId'] === undefined || typeof entry['agentId'] === 'string') &&
      typeof entry['agentName'] === 'string' &&
      typeof entry['agency'] === 'string' &&
      typeof entry['projectTitle'] === 'string' &&
    typeof entry['genre'] === 'string' &&
    typeof entry['status'] === 'string' &&
    isQueryStatus(entry['status']) &&
    typeof entry['materialsSent'] === 'string' &&
    typeof entry['notes'] === 'string' &&
    typeof entry['createdAt'] === 'string' &&
    typeof entry['updatedAt'] === 'string' &&
    (entry['dateSent'] === undefined || typeof entry['dateSent'] === 'string') &&
    (entry['responseDate'] === undefined || typeof entry['responseDate'] === 'string') &&
    (entry['website'] === undefined || typeof entry['website'] === 'string')
  );
}

function isQueryStatus(value: string): value is QueryStatus {
  return ['to-query', 'queried', 'partial', 'full', 'rejected', 'cnr', 'offer'].includes(value);
}

function createSeedEntries(): QueryEntry[] {
  return [
    {
      id: 'seed-1',
      agentName: 'Nina Hart',
      agency: 'Riverside Literary',
      projectTitle: 'The Quiet Atlas',
      genre: 'Upmarket Fiction',
      dateSent: '2026-03-01',
      status: 'partial',
      materialsSent: 'Query + first 50 pages',
      notes: 'Warm personalization from agency wishlist. Mentioned dual timeline angle.',
      responseDate: '2026-03-18',
      website: 'https://example.com/riverside-literary',
      createdAt: '2026-03-01T14:10:00.000Z',
      updatedAt: '2026-03-18T16:35:00.000Z'
    },
    {
      id: 'seed-2',
      agentName: 'Carmen Bell',
      agency: 'Parlor House',
      projectTitle: 'The Quiet Atlas',
      genre: 'Upmarket Fiction',
      dateSent: '2026-03-12',
      status: 'queried',
      materialsSent: 'Query only',
      notes: 'Strong fit for book club fiction and atmospheric family stories.',
      website: 'https://example.com/parlor-house',
      createdAt: '2026-03-12T13:00:00.000Z',
      updatedAt: '2026-03-12T13:00:00.000Z'
    },
    {
      id: 'seed-3',
      agentName: 'Avery Sloan',
      agency: 'North Line Agency',
      projectTitle: 'Midnight Margin',
      genre: 'Speculative Thriller',
      dateSent: '2026-02-20',
      status: 'rejected',
      materialsSent: 'Query + synopsis',
      notes: 'Passed quickly, but response complimented premise clarity.',
      responseDate: '2026-02-24',
      createdAt: '2026-02-20T17:22:00.000Z',
      updatedAt: '2026-02-24T09:15:00.000Z'
    }
  ];
}
