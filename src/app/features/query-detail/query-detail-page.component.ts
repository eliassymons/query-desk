import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { DatePipe, NgClass, Location } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { AgentCatalogService } from '../../core/data/agent-catalog.service';
import { QueryEntry, getStatusLabel } from '../../core/models/query.models';
import { QueryStoreService } from '../../core/state/query-store.service';

@Component({
  selector: 'app-query-detail-page',
  imports: [DatePipe, NgClass, RouterLink, MatButtonModule, MatCardModule, MatIconModule],
  templateUrl: './query-detail-page.component.html',
  styleUrl: './query-detail-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class QueryDetailPageComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly location = inject(Location);
  private readonly store = inject(QueryStoreService);
  private readonly catalog = inject(AgentCatalogService);

  protected readonly queryId = this.route.snapshot.paramMap.get('id') ?? '';
  protected readonly entry = computed(() => this.store.getById(this.queryId));
  protected readonly agent = computed(() => {
    const entry = this.entry();
    if (!entry?.agentId) {
      return undefined;
    }

    return this.catalog.getById(entry.agentId);
  });

  protected statusLabel(status: QueryEntry['status']): string {
    return getStatusLabel(status);
  }

  protected goBack(): void {
    this.location.back();
  }
}
