export type QueryStatus = 'to-query' | 'queried' | 'partial' | 'full' | 'rejected' | 'cnr' | 'offer';

export type QuerySort = 'updated-desc' | 'agent-asc' | 'date-sent-desc' | 'status';

export interface QueryEntry {
  id: string;
  agentName: string;
  agency: string;
  projectTitle: string;
  genre: string;
  dateSent?: string;
  status: QueryStatus;
  materialsSent: string;
  notes: string;
  responseDate?: string;
  website?: string;
  updatedAt: string;
  createdAt: string;
}

export interface QueryFilters {
  status: QueryStatus | 'all';
  sort: QuerySort;
}

export interface DashboardStats {
  total: number;
  active: number;
  requests: number;
  rejections: number;
  offers: number;
}

export interface QueryFormValue {
  agentName: string;
  agency: string;
  projectTitle: string;
  genre: string;
  dateSent: string;
  status: QueryStatus;
  materialsSent: string;
  notes: string;
  responseDate: string;
  website: string;
}

export interface QueryStatusOption {
  value: QueryStatus;
  label: string;
  tone: 'warm' | 'cool' | 'success' | 'danger' | 'accent';
  group: 'planned' | 'active' | 'closed';
}

export const QUERY_STATUS_OPTIONS: QueryStatusOption[] = [
  { value: 'to-query', label: 'To Query', tone: 'warm', group: 'planned' },
  { value: 'queried', label: 'Queried', tone: 'cool', group: 'active' },
  { value: 'partial', label: 'Partial Request', tone: 'success', group: 'active' },
  { value: 'full', label: 'Full Request', tone: 'success', group: 'active' },
  { value: 'rejected', label: 'Rejected', tone: 'danger', group: 'closed' },
  { value: 'cnr', label: 'Closed / No Response', tone: 'danger', group: 'closed' },
  { value: 'offer', label: 'Offer', tone: 'accent', group: 'closed' }
];

export const DEFAULT_QUERY_FILTERS: QueryFilters = {
  status: 'all',
  sort: 'updated-desc'
};

export function createEmptyQueryFormValue(): QueryFormValue {
  return {
    agentName: '',
    agency: '',
    projectTitle: '',
    genre: '',
    dateSent: '',
    status: 'to-query',
    materialsSent: '',
    notes: '',
    responseDate: '',
    website: ''
  };
}

export function toQueryFormValue(entry: QueryEntry): QueryFormValue {
  return {
    agentName: entry.agentName,
    agency: entry.agency,
    projectTitle: entry.projectTitle,
    genre: entry.genre,
    dateSent: entry.dateSent ?? '',
    status: entry.status,
    materialsSent: entry.materialsSent,
    notes: entry.notes,
    responseDate: entry.responseDate ?? '',
    website: entry.website ?? ''
  };
}

export function fromQueryFormValue(value: QueryFormValue): Omit<QueryEntry, 'id' | 'createdAt' | 'updatedAt'> {
  return {
    agentName: value.agentName.trim(),
    agency: value.agency.trim(),
    projectTitle: value.projectTitle.trim(),
    genre: value.genre.trim(),
    dateSent: normalizeOptionalString(value.dateSent),
    status: value.status,
    materialsSent: value.materialsSent.trim(),
    notes: value.notes.trim(),
    responseDate: normalizeOptionalString(value.responseDate),
    website: normalizeOptionalString(value.website),
  };
}

export function getStatusLabel(status: QueryStatus): string {
  return QUERY_STATUS_OPTIONS.find((option) => option.value === status)?.label ?? status;
}

export function normalizeOptionalString(value: string | undefined): string | undefined {
  const normalized = value?.trim() ?? '';
  return normalized.length ? normalized : undefined;
}
