import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute } from '@angular/router';
import { AgentCatalogService } from '../../core/data/agent-catalog.service';
import { QueryStoreService } from '../../core/state/query-store.service';
import { QueryEntry } from '../../core/models/query.models';

@Component({
  selector: 'app-agent-detail-page',
  imports: [RouterLink, DatePipe, MatButtonModule, MatCardModule, MatChipsModule, MatIconModule],
  templateUrl: './agent-detail-page.component.html',
  styleUrl: './agent-detail-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AgentDetailPageComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly catalog = inject(AgentCatalogService);
  private readonly store = inject(QueryStoreService);
  private readonly snackBar = inject(MatSnackBar);

  protected readonly agentId = this.route.snapshot.paramMap.get('id') ?? '';
  protected readonly agent = this.catalog.getById(this.agentId);
  protected readonly existingQueries = computed(() =>
    this.store.getEntriesForAgent(this.agentId, this.agent?.name)
  );
  protected readonly agentState = computed<'none' | 'planned' | 'submitted'>(() => {
    const entries = this.existingQueries();
    if (!entries.length) {
      return 'none';
    }

    return entries.some((entry) => entry.status !== 'to-query') ? 'submitted' : 'planned';
  });
  protected readonly plannedEntry = computed<QueryEntry | undefined>(() =>
    this.existingQueries().find((entry) => entry.status === 'to-query')
  );
  protected readonly submittedEntry = computed<QueryEntry | undefined>(() =>
    this.existingQueries().find((entry) => entry.status !== 'to-query')
  );

  protected saveToQueryList(): void {
    if (!this.agent) {
      return;
    }

    this.store.createPlanned(this.agent);
    this.snackBar.open(`${this.agent.name} saved to your query list.`, 'Done', { duration: 2500 });
  }
}
