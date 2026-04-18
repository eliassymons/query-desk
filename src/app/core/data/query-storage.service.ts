import { Injectable } from '@angular/core';
import { QueryEntry, QueryStatus } from '../models/query.models';

const STORAGE_KEY = 'querydesk.entries.v1';

@Injectable({ providedIn: 'root' })
export class QueryStorageService {
  load(): QueryEntry[] {
    if (!this.hasStorage()) {
      return [];
    }

    const raw = window.localStorage.getItem(STORAGE_KEY);

    if (!raw) {
      return this.seed();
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

  seed(): QueryEntry[] {
    const seeded = createSeedEntries();
    this.save(seeded);
    return seeded;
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
    (entry['website'] === undefined || typeof entry['website'] === 'string') &&
    (entry['attachmentName'] === undefined || typeof entry['attachmentName'] === 'string') &&
    (entry['attachmentDataUrl'] === undefined || typeof entry['attachmentDataUrl'] === 'string')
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
    },
    {
      id: 'seed-4',
      agentName: 'Leah Moreno',
      agency: 'Blue Cedar Creative',
      projectTitle: 'Paper Moons',
      genre: 'Romantic Comedy',
      dateSent: '2026-03-22',
      status: 'to-query',
      materialsSent: 'Query drafted',
      notes: 'High-priority agent for voicey romance. Need to personalize with wishlist mention.',
      website: 'https://example.com/blue-cedar-creative',
      createdAt: '2026-03-20T18:05:00.000Z',
      updatedAt: '2026-03-22T08:40:00.000Z'
    },
    {
      id: 'seed-5',
      agentName: 'Dev Patel',
      agency: 'Lantern Lane Literary',
      projectTitle: 'Midnight Margin',
      genre: 'Speculative Thriller',
      dateSent: '2026-03-03',
      status: 'full',
      materialsSent: 'Query + full manuscript',
      notes: 'Requested full after a conference pitch. Follow up if no response by May.',
      responseDate: '2026-03-10',
      website: 'https://example.com/lantern-lane-literary',
      createdAt: '2026-03-03T15:12:00.000Z',
      updatedAt: '2026-03-10T11:28:00.000Z'
    },
    {
      id: 'seed-6',
      agentName: 'Mara Okafor',
      agency: 'Juniper House',
      projectTitle: 'The Quiet Atlas',
      genre: 'Upmarket Fiction',
      dateSent: '2026-01-15',
      status: 'cnr',
      materialsSent: 'Query only',
      notes: 'Closed as no response after agency stated 8-week window.',
      responseDate: '2026-03-20',
      website: 'https://example.com/juniper-house',
      createdAt: '2026-01-15T10:48:00.000Z',
      updatedAt: '2026-03-20T09:00:00.000Z'
    },
    {
      id: 'seed-7',
      agentName: 'Priya Shah',
      agency: 'Holloway & Finch',
      projectTitle: 'Saltwater Choir',
      genre: 'Literary Fiction',
      dateSent: '2026-02-28',
      status: 'queried',
      materialsSent: 'Query + first 10 pages',
      notes: 'Strong fit for multigenerational and diaspora-centered fiction.',
      website: 'https://example.com/holloway-finch',
      createdAt: '2026-02-28T12:30:00.000Z',
      updatedAt: '2026-02-28T12:30:00.000Z'
    },
    {
      id: 'seed-8',
      agentName: 'Theo Bennett',
      agency: 'Signal Fire Literary',
      projectTitle: 'City of Ash Birds',
      genre: 'Adult Fantasy',
      dateSent: '2026-03-07',
      status: 'rejected',
      materialsSent: 'Query + synopsis + first chapter',
      notes: 'Kind pass. Mentioned loving the atmosphere but not connecting to pacing.',
      responseDate: '2026-03-15',
      website: 'https://example.com/signal-fire-literary',
      createdAt: '2026-03-07T09:20:00.000Z',
      updatedAt: '2026-03-15T14:05:00.000Z'
    },
    {
      id: 'seed-9',
      agentName: 'Jordan Kim',
      agency: 'West Harbor Agency',
      projectTitle: 'Paper Moons',
      genre: 'Romantic Comedy',
      dateSent: '2026-03-19',
      status: 'queried',
      materialsSent: 'Query only',
      notes: 'Sent after seeing manuscript wish list match for second-chance romance.',
      website: 'https://example.com/west-harbor-agency',
      createdAt: '2026-03-19T16:14:00.000Z',
      updatedAt: '2026-03-19T16:14:00.000Z'
    },
    {
      id: 'seed-10',
      agentName: 'Elise Turner',
      agency: 'Meridian Lit',
      projectTitle: 'Saltwater Choir',
      genre: 'Literary Fiction',
      dateSent: '2026-03-25',
      status: 'offer',
      materialsSent: 'Query + full manuscript',
      notes: 'Offer call scheduled after enthusiastic read. Prep questions before meeting.',
      responseDate: '2026-04-02',
      website: 'https://example.com/meridian-lit',
      createdAt: '2026-03-25T11:42:00.000Z',
      updatedAt: '2026-04-02T18:10:00.000Z'
    }
  ];
}
