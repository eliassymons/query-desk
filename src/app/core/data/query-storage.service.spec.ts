import { TestBed } from '@angular/core/testing';
import { QueryStorageService } from './query-storage.service';

describe('QueryStorageService', () => {
  let service: QueryStorageService;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
    service = TestBed.inject(QueryStorageService);
  });

  it('seeds local storage on first load', () => {
    const entries = service.load();

    expect(entries.length).toBeGreaterThan(0);
    expect(localStorage.getItem('query-tracker.entries.v1')).toContain('seed-1');
  });

  it('falls back to an empty list when stored data is malformed', () => {
    localStorage.setItem('query-tracker.entries.v1', '{"bad": true');

    expect(service.load()).toEqual([]);
  });
});
