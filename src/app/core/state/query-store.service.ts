import { Injectable, computed, effect, inject, signal } from '@angular/core';
import {
  AgentProfile,
  createEmptyQueryFormValue,
  DashboardStats,
  DEFAULT_QUERY_FILTERS,
  QueryEntry,
  QueryFilters,
  QueryFormValue,
  QuerySort,
  QueryStatus,
  fromQueryFormValue
} from '../models/query.models';
import { QueryStorageService } from '../data/query-storage.service';

@Injectable({ providedIn: 'root' })
export class QueryStoreService {
  private readonly storage = inject(QueryStorageService);
  readonly entries = signal<QueryEntry[]>(this.storage.load());
  readonly filters = signal<QueryFilters>(DEFAULT_QUERY_FILTERS);

  readonly visibleEntries = computed(() => {
    const filters = this.filters();
    return [...this.entries()]
      .filter((entry) => filters.status === 'all' || entry.status === filters.status)
      .sort((left, right) => compareEntries(left, right, filters.sort));
  });

  readonly stats = computed<DashboardStats>(() => {
    const entries = this.entries();
    return {
      total: entries.length,
      active: entries.filter((entry) => ['to-query', 'queried', 'partial', 'full'].includes(entry.status)).length,
      requests: entries.filter((entry) => ['partial', 'full'].includes(entry.status)).length,
      rejections: entries.filter((entry) => ['rejected', 'cnr'].includes(entry.status)).length,
      offers: entries.filter((entry) => entry.status === 'offer').length
    };
  });

  readonly statusCounts = computed(() => {
    return this.entries().reduce<Record<QueryStatus, number>>(
      (counts, entry) => {
        counts[entry.status] += 1;
        return counts;
      },
      {
        'to-query': 0,
        queried: 0,
        partial: 0,
        full: 0,
        rejected: 0,
        cnr: 0,
        offer: 0
      }
    );
  });

  readonly recentActivity = computed(() => {
    return [...this.entries()]
      .sort((left, right) => right.updatedAt.localeCompare(left.updatedAt))
      .slice(0, 4);
  });

  readonly hasEntries = computed(() => this.entries().length > 0);
  readonly hasVisibleEntries = computed(() => this.visibleEntries().length > 0);

  constructor() {
    effect(() => {
      this.storage.save(this.entries());
    });
  }

  getById(id: string): QueryEntry | undefined {
    return this.entries().find((entry) => entry.id === id);
  }

  getEntriesForAgent(agentId?: string | null, agentName?: string | null): QueryEntry[] {
    const normalizedName = agentName?.trim().toLowerCase();

    return this.entries().filter(
      (entry) =>
        (!!agentId && entry.agentId === agentId) ||
        (!!normalizedName && entry.agentName.trim().toLowerCase() === normalizedName)
    );
  }

  hasQueryForAgent(agentId?: string | null, agentName?: string | null): boolean {
    return this.getEntriesForAgent(agentId, agentName).length > 0;
  }

  setStatusFilter(status: QueryFilters['status']): void {
    this.filters.update((filters) => ({ ...filters, status }));
  }

  setSort(sort: QuerySort): void {
    this.filters.update((filters) => ({ ...filters, sort }));
  }

  create(value: QueryFormValue, agent: AgentProfile): QueryEntry {
    const now = new Date().toISOString();
    const created: QueryEntry = {
      id: generateId(),
      createdAt: now,
      updatedAt: now,
      ...fromQueryFormValue(
        {
          ...value,
          status: 'queried',
          dateSent: now.slice(0, 10)
        },
        agent
      )
    };

    this.entries.update((entries) => [created, ...entries]);
    return created;
  }

  createPlanned(agent: AgentProfile): QueryEntry {
    const existing = this.getEntriesForAgent(agent.id, agent.name)[0];
    if (existing) {
      return existing;
    }

    const now = new Date().toISOString();
    const created: QueryEntry = {
      id: generateId(),
      createdAt: now,
      updatedAt: now,
      ...fromQueryFormValue(
        {
          ...createEmptyQueryFormValue(),
          genre: agent.genres[0] ?? '',
          status: 'to-query'
        },
        agent
      )
    };

    this.entries.update((entries) => [created, ...entries]);
    return created;
  }

  update(id: string, value: QueryFormValue, agent: AgentProfile): QueryEntry | undefined {
    let updatedEntry: QueryEntry | undefined;

    this.entries.update((entries) =>
      entries.map((entry) => {
        if (entry.id !== id) {
          return entry;
        }

        updatedEntry = {
          ...entry,
          ...fromQueryFormValue(value, agent),
          updatedAt: new Date().toISOString()
        };

        return updatedEntry;
      })
    );

    return updatedEntry;
  }

  delete(id: string): void {
    this.entries.update((entries) => entries.filter((entry) => entry.id !== id));
  }

  resetDemoEntries(): void {
    this.entries.set(this.storage.seed());
  }
}

function compareEntries(left: QueryEntry, right: QueryEntry, sort: QuerySort): number {
  switch (sort) {
    case 'agent-asc':
      return left.agentName.localeCompare(right.agentName);
    case 'date-sent-desc':
      return (right.dateSent ?? '').localeCompare(left.dateSent ?? '');
    case 'status':
      return left.status.localeCompare(right.status) || left.agentName.localeCompare(right.agentName);
    case 'updated-desc':
    default:
      return right.updatedAt.localeCompare(left.updatedAt);
  }
}

function generateId(): string {
  return typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `query-${Math.random().toString(36).slice(2, 10)}`;
}
