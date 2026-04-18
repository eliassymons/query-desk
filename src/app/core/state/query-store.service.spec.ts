import { TestBed } from '@angular/core/testing';
import { QueryStorageService } from '../data/query-storage.service';
import { QueryStoreService } from './query-store.service';

describe('QueryStoreService', () => {
  let service: QueryStoreService;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [QueryStorageService, QueryStoreService]
    });
    service = TestBed.inject(QueryStoreService);
  });

  it('creates a query and persists it', async () => {
    const created = service.create({
      agentName: 'Robin Vale',
      agency: 'Letterhouse',
      projectTitle: 'Glass Harbor',
      genre: 'Mystery',
      dateSent: '2026-04-10',
      status: 'queried',
      materialsSent: 'Query only',
      notes: 'Requested via conference pitch follow-up.',
      responseDate: '',
      website: ''
    });

    await Promise.resolve();

    expect(service.getById(created.id)?.agentName).toBe('Robin Vale');
    expect(service.stats().total).toBeGreaterThan(0);
    expect(localStorage.getItem('query-tracker.entries.v1')).toContain('Robin Vale');
  });

  it('filters and sorts without mutating raw entries', () => {
    service.setStatusFilter('partial');
    service.setSort('agent-asc');

    const visible = service.visibleEntries();

    expect(visible.every((entry) => entry.status === 'partial')).toBe(true);
    expect(service.entries().length).toBeGreaterThanOrEqual(visible.length);
  });
});
