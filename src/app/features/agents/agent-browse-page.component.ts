import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatListModule } from '@angular/material/list';
import { MatSelectModule } from '@angular/material/select';
import { AgentCatalogService } from '../../core/data/agent-catalog.service';
import { QueryStoreService } from '../../core/state/query-store.service';

@Component({
  selector: 'app-agent-browse-page',
  imports: [
    RouterLink,
    MatAutocompleteModule,
    MatButtonModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatListModule,
    MatSelectModule
  ],
  templateUrl: './agent-browse-page.component.html',
  styleUrl: './agent-browse-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AgentBrowsePageComponent {
  private readonly catalog = inject(AgentCatalogService);
  private readonly store = inject(QueryStoreService);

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
  protected readonly trackedAgentKeys = computed(
    () =>
      new Set(
        this.store
          .entries()
          .flatMap((entry) => [entry.agentId, entry.agentName.trim().toLowerCase()].filter((value): value is string => !!value))
      )
  );

  protected setSearch(term: string): void {
    this.search.set(term);
  }

  protected setGenre(genre: string): void {
    this.selectedGenre.set(genre);
  }

  protected setLocation(location: string): void {
    this.selectedLocation.set(location);
  }

  protected hasTrackedQuery(agentId: string, agentName: string): boolean {
    const tracked = this.trackedAgentKeys();
    return tracked.has(agentId) || tracked.has(agentName.trim().toLowerCase());
  }
}
