import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { ActivatedRoute } from '@angular/router';
import { AgentCatalogService } from '../../core/data/agent-catalog.service';
import { QueryStoreService } from '../../core/state/query-store.service';

@Component({
  selector: 'app-agent-detail-page',
  imports: [RouterLink, DatePipe, MatButtonModule, MatCardModule, MatChipsModule],
  templateUrl: './agent-detail-page.component.html',
  styleUrl: './agent-detail-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AgentDetailPageComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly catalog = inject(AgentCatalogService);
  private readonly store = inject(QueryStoreService);

  protected readonly agentId = this.route.snapshot.paramMap.get('id') ?? '';
  protected readonly agent = this.catalog.getById(this.agentId);
  protected readonly existingQueries = computed(() =>
    this.store.entries().filter((entry) => entry.agentId === this.agentId || entry.agentName === this.agent?.name)
  );
  protected readonly hasTrackedQuery = computed(() => this.existingQueries().length > 0);
}
