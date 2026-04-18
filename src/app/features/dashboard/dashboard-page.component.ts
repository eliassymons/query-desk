import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { DatePipe, NgClass } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatMenuModule } from '@angular/material/menu';
import { MatSelectModule } from '@angular/material/select';
import { MatTableModule } from '@angular/material/table';
import { QueryStoreService } from '../../core/state/query-store.service';
import { QUERY_STATUS_OPTIONS, QuerySort, QueryStatus, getStatusLabel } from '../../core/models/query.models';

@Component({
  selector: 'app-dashboard-page',
  imports: [
    DatePipe,
    NgClass,
    RouterLink,
    MatButtonModule,
    MatCardModule,
    MatFormFieldModule,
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
  protected readonly displayedColumns = ['agentName', 'projectTitle', 'status', 'dateSent', 'updatedAt', 'actions'];
  protected readonly sortOptions: Array<{ value: QuerySort; label: string }> = [
    { value: 'updated-desc', label: 'Recently updated' },
    { value: 'agent-asc', label: 'Agent name' },
    { value: 'date-sent-desc', label: 'Date sent' },
    { value: 'status', label: 'Status' }
  ];
  protected readonly summaryCards = computed(() => [
    { label: 'Total Queries', value: this.stats().total, tone: 'warm' },
    { label: 'Active', value: this.stats().active, tone: 'cool' },
    { label: 'Requests', value: this.stats().requests, tone: 'success' },
    { label: 'Rejections', value: this.stats().rejections, tone: 'danger' },
    { label: 'Offers', value: this.stats().offers, tone: 'accent' }
  ]);
  protected readonly statusCounts = this.store.statusCounts;
  protected readonly recentActivity = this.store.recentActivity;
  protected readonly visibleEntries = this.store.visibleEntries;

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
}
