import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatListModule } from '@angular/material/list';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { AgentCatalogService } from '../../core/data/agent-catalog.service';
import { QueryStoreService } from '../../core/state/query-store.service';
import { AgentProfile, QueryEntry } from '../../core/models/query.models';

@Component({
  selector: 'app-agent-browse-page',
  imports: [
    RouterLink,
    MatAutocompleteModule,
    MatButtonModule,
    MatCardModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    MatListModule,
    MatSelectModule,
    MatTooltipModule
  ],
  templateUrl: './agent-browse-page.component.html',
  styleUrl: './agent-browse-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AgentBrowsePageComponent {
  private readonly catalog = inject(AgentCatalogService);
  private readonly store = inject(QueryStoreService);
  private readonly snackBar = inject(MatSnackBar);

  protected readonly search = signal('');
  protected readonly selectedGenre = signal('all');
  protected readonly selectedLocation = signal('all');

  protected readonly allAgents = this.catalog.getAll();
  protected readonly genreOptions = computed(() =>
    ['all', ...new Set(this.allAgents.flatMap((agent) => agent.genres).sort((left, right) => left.localeCompare(right)))]
  );
  protected readonly locationOptions = computed(() =>
    ['all', ...new Set(this.allAgents.map((agent) => agent.location).sort((left, right) => left.localeCompare(right)))]
  );
  protected readonly autocompleteOptions = computed(() => {
    const term = this.search().trim().toLowerCase();
    return this.allAgents
      .filter((agent) => {
        if (!term) {
          return true;
        }

        return [agent.name, agent.agency, agent.location, agent.genres.join(' ')]
          .join(' ')
          .toLowerCase()
          .includes(term);
      })
      .slice(0, 8);
  });
  protected readonly agents = computed(() => {
    const term = this.search().trim().toLowerCase();
    const genre = this.selectedGenre();
    const location = this.selectedLocation();

    return this.allAgents.filter((agent) => {
      const matchesSearch =
        !term ||
        [agent.name, agent.agency, agent.location, agent.genres.join(' '), agent.wishlist.join(' ')]
          .join(' ')
          .toLowerCase()
          .includes(term);

      const matchesGenre = genre === 'all' || agent.genres.includes(genre);
      const matchesLocation = location === 'all' || agent.location === location;

      return matchesSearch && matchesGenre && matchesLocation;
    });
  });
  protected setSearch(term: string): void {
    this.search.set(term);
  }

  protected setGenre(genre: string): void {
    this.selectedGenre.set(genre);
  }

  protected setLocation(location: string): void {
    this.selectedLocation.set(location);
  }

  protected saveToQueryList(agent: AgentProfile): void {
    this.store.createPlanned(agent);
    this.snackBar.open(`${agent.name} saved to your query list.`, 'Done', { duration: 2500 });
  }

  protected agentState(agent: AgentProfile): 'none' | 'planned' | 'submitted' {
    const entries = this.store.getEntriesForAgent(agent.id, agent.name);
    if (!entries.length) {
      return 'none';
    }

    return entries.some((entry) => entry.status !== 'to-query') ? 'submitted' : 'planned';
  }

  protected plannedEntry(agent: AgentProfile): QueryEntry | undefined {
    return this.store.getEntriesForAgent(agent.id, agent.name).find((entry) => entry.status === 'to-query');
  }

  protected submittedEntry(agent: AgentProfile): QueryEntry | undefined {
    return this.store.getEntriesForAgent(agent.id, agent.name).find((entry) => entry.status !== 'to-query');
  }
}
