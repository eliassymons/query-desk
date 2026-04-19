import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { DatePipe, NgClass, Location } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { AgentCatalogService } from '../../core/data/agent-catalog.service';
import { QueryEntry, getStatusLabel } from '../../core/models/query.models';
import { QueryStoreService } from '../../core/state/query-store.service';

const FAKE_AGENT_RESPONSE = `Thank you so much for querying me with your project. I enjoyed the premise and would love to take a closer look.

When you have a moment, please send the requested materials as a reply to this message. I appreciate your patience, and I am looking forward to reading more.

Warmly,
Assistant to the Agent`;

@Component({
  selector: 'app-query-response-page',
  imports: [DatePipe, NgClass, RouterLink, MatButtonModule, MatCardModule, MatIconModule],
  templateUrl: './query-response-page.component.html',
  styleUrl: './query-response-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class QueryResponsePageComponent {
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
  protected readonly responseBody = FAKE_AGENT_RESPONSE;
  protected readonly replyHref = computed(() => {
    const entry = this.entry();
    if (!entry) {
      return 'mailto:submissions@example.com';
    }

    const subject = encodeURIComponent(`Re: ${entry.projectTitle}`);
    const body = encodeURIComponent(`Hi,\n\nThank you for your note. Please find the requested material attached.\n\nBest,\n`);
    return `mailto:submissions@example.com?subject=${subject}&body=${body}`;
  });

  protected statusLabel(status: QueryEntry['status']): string {
    return getStatusLabel(status);
  }

  protected goBack(): void {
    this.location.back();
  }
}
