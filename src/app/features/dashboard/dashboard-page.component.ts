import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { DatePipe, NgClass } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatMenuModule } from '@angular/material/menu';
import { MatSelectModule } from '@angular/material/select';
import { MatTableModule } from '@angular/material/table';
import { QueryStoreService } from '../../core/state/query-store.service';
import {
  QUERY_STATUS_OPTIONS,
  QueryEntry,
  QuerySort,
  QueryStatus,
  getStatusLabel
} from '../../core/models/query.models';

@Component({
  selector: 'app-dashboard-page',
  imports: [
    DatePipe,
    NgClass,
    RouterLink,
    MatButtonModule,
    MatCardModule,
    MatChipsModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    MatMenuModule,
    MatSelectModule,
    MatTableModule
  ],
  templateUrl: './dashboard-page.component.html',
  styleUrl: './dashboard-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DashboardPageComponent {
  protected readonly store = inject(QueryStoreService);
  protected readonly stats = this.store.stats;
  protected readonly filters = this.store.filters;
  protected readonly statusOptions = QUERY_STATUS_OPTIONS;
  protected readonly displayedColumns = ['agentName', 'agency', 'genre', 'status', 'dateSent', 'actions'];
  protected readonly sortOptions: Array<{ value: QuerySort; label: string }> = [
    { value: 'updated-desc', label: 'Recently updated' },
    { value: 'agent-asc', label: 'Agent name' },
    { value: 'date-sent-desc', label: 'Date sent' },
    { value: 'status', label: 'Status' }
  ];
  protected readonly summaryCards = computed(() => {
    const stats = this.stats();
    return [
      {
        label: 'Total Queries',
        value: stats.total,
        tone: 'warm',
        icon: 'stacked_email',
        note: `${stats.active} still in motion`
      },
      {
        label: 'Active',
        value: stats.active,
        tone: 'cool',
        icon: 'radio_button_checked',
        note: stats.total ? `${Math.round((stats.active / stats.total) * 100)}% of list` : 'No activity yet'
      },
      {
        label: 'Requests',
        value: stats.requests,
        tone: 'success',
        icon: 'mark_email_read',
        note: stats.requests ? 'Material requested' : 'No requests yet'
      },
      {
        label: 'Rejections',
        value: stats.rejections,
        tone: 'danger',
        icon: 'cancel',
        note: stats.rejections ? 'Closed responses logged' : 'No passes recorded'
      },
      {
        label: 'Offers',
        value: stats.offers,
        tone: 'accent',
        icon: 'celebration',
        note: stats.offers ? 'Momentum worth celebrating' : 'Offer-ready pipeline'
      }
    ];
  });
  protected readonly statusCounts = this.store.statusCounts;
  protected readonly visibleEntries = this.store.visibleEntries;
  protected readonly dominantStatus = computed(() => {
    const counts = this.statusCounts();
    const ranked = QUERY_STATUS_OPTIONS
      .map((status) => ({ ...status, count: counts[status.value] }))
      .sort((left, right) => right.count - left.count);

    return ranked[0];
  });

  protected trackCard(_index: number, card: { label: string }): string {
    return card.label;
  }

  protected setStatusFilter(status: QueryStatus | 'all'): void {
    this.store.setStatusFilter(status);
  }

  protected setSort(sort: QuerySort): void {
    this.store.setSort(sort);
  }

  protected statusLabel(status: QueryStatus): string {
    return getStatusLabel(status);
  }

  protected actionLabel(entry: QueryEntry): string {
    switch (entry.status) {
      case 'to-query':
        return 'Query Agent';
      case 'partial':
      case 'full':
      case 'offer':
        return 'Respond';
      case 'queried':
      case 'rejected':
      case 'cnr':
      default:
        return 'View';
    }
  }

  protected actionLink(entry: QueryEntry): string[] {
    switch (entry.status) {
      case 'to-query':
        return ['/queries', entry.id];
      case 'partial':
      case 'full':
      case 'offer':
        return ['/queries', entry.id, 'response'];
      case 'queried':
      case 'rejected':
      case 'cnr':
      default:
        return ['/queries', entry.id, 'view'];
    }
  }

  protected statusShare(status: QueryStatus): number {
    const total = this.stats().total;
    if (!total) {
      return 0;
    }

    return Math.round((this.statusCounts()[status] / total) * 100);
  }
}
