import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { DatePipe, Location, NgClass } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDialog } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar } from '@angular/material/snack-bar';
import { firstValueFrom } from 'rxjs';
import { Field, FormField, form, pattern, required, ValidationError } from '@angular/forms/signals';
import {
  AgentProfile,
  QUERY_STATUS_OPTIONS,
  QueryEntry,
  QueryFormValue,
  createEmptyQueryFormValue,
  getStatusLabel,
  toQueryFormValue
} from '../../core/models/query.models';
import { AgentCatalogService } from '../../core/data/agent-catalog.service';
import { QueryStoreService } from '../../core/state/query-store.service';
import { ConfirmDialogComponent } from '../../shared/components/confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-query-editor-page',
  imports: [
    DatePipe,
    NgClass,
    RouterLink,
    FormField,
    MatButtonModule,
    MatCardModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    MatSelectModule
  ],
  templateUrl: './query-editor-page.component.html',
  styleUrl: './query-editor-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class QueryEditorPageComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly location = inject(Location);
  private readonly catalog = inject(AgentCatalogService);
  private readonly store = inject(QueryStoreService);
  private readonly snackBar = inject(MatSnackBar);
  private readonly dialog = inject(MatDialog);

  protected readonly statusOptions = QUERY_STATUS_OPTIONS;
  protected readonly submitAttempted = signal(false);
  protected readonly isNew = this.route.snapshot.routeConfig?.path === 'queries/new';
  protected readonly queryId = this.route.snapshot.paramMap.get('id');
  protected readonly selectedAgentId = this.route.snapshot.queryParamMap.get('agentId');
  protected readonly existingEntry = computed(() => (this.queryId ? this.store.getById(this.queryId) : undefined));
  protected readonly genreOptions = computed(() => {
    const catalogGenres = this.catalog
      .getAll()
      .flatMap((agent) => agent.genres);
    const currentGenre = this.model().genre.trim();

    return [...new Set([...catalogGenres, currentGenre].filter(Boolean))].sort((left, right) => left.localeCompare(right));
  });
  protected readonly selectedAgent = computed(() => {
    if (this.isNew && this.selectedAgentId) {
      return this.catalog.getById(this.selectedAgentId);
    }

    const existing = this.existingEntry();
    if (existing?.agentId) {
      return this.catalog.getById(existing.agentId);
    }

    if (!existing) {
      return undefined;
    }

    return {
      id: existing.agentId ?? `entry-${existing.id}`,
      name: existing.agentName,
      agency: existing.agency,
      location: 'Catalog unavailable',
      genres: existing.genre ? [existing.genre] : [],
      wishlist: [],
      responseWindow: 'Already logged in your tracker',
      submissionNotes: 'This query was created before agent browsing was enforced.',
      bio: 'Stored from your tracker entry.',
      website: existing.website ?? '',
      priority: 'watch'
    } satisfies AgentProfile;
  });
  protected readonly model = signal<QueryFormValue>(
    this.existingEntry()
      ? toQueryFormValue(this.existingEntry() as QueryEntry)
      : {
          ...createEmptyQueryFormValue(),
          status: 'queried',
          dateSent: todayAsIsoDate()
        }
  );
  protected readonly queryForm = form(this.model, (path) => {
    required(path.projectTitle, { message: 'Project title is required.' });
    required(path.genre, { message: 'Genre is required.' });
    required(path.notes, { message: 'Query letter is required.' });
    required(path.status, { message: 'Status is required.' });
    pattern(path.dateSent, /^$|^\d{4}-\d{2}-\d{2}$/, { message: 'Use a valid date.' });
    pattern(path.responseDate, /^$|^\d{4}-\d{2}-\d{2}$/, { message: 'Use a valid date.' });
  });
  protected readonly metadata = computed(() => this.existingEntry());
  protected readonly pageTitle = computed(() =>
    this.isNew ? 'Start query' : `Edit ${this.existingEntry()?.agentName ?? 'query'}`
  );
  protected readonly attachmentName = computed(() => this.model().attachmentName);
  protected readonly primaryActionLabel = computed(() => (this.isNew ? 'Submit Query' : 'Save Query'));
  protected readonly canSubmit = computed(() => {
    if (!this.selectedAgent()) {
      return false;
    }

    if (!this.isNew) {
      return true;
    }

    const value = this.model();
    return (
      !this.queryForm().invalid() &&
      !!value.projectTitle.trim() &&
      !!value.genre.trim() &&
      !!value.notes.trim() &&
      !!value.attachmentName.trim() &&
      !!value.attachmentDataUrl.trim()
    );
  });

  protected async save(): Promise<void> {
    this.submitAttempted.set(true);

    if (this.queryForm().invalid() || (this.isNew && !this.canSubmit())) {
      this.snackBar.open('Add the required details before saving.', 'Dismiss', {
        duration: 3000
      });
      return;
    }

    const agent = this.selectedAgent();
    if (!agent) {
      this.snackBar.open('Choose an agent from Browse Agents before starting a query.', 'Dismiss', {
        duration: 3500
      });
      return;
    }

    if (this.isNew) {
      const created = this.store.create(this.model(), agent);
      this.snackBar.open('Query added to your tracker.', 'Nice', { duration: 2500 });
      await this.router.navigate(['/queries', created.id]);
      return;
    }

    if (!this.queryId) {
      return;
    }

    this.store.update(this.queryId, this.model(), agent);
    this.snackBar.open('Query updated.', 'Done', { duration: 2500 });
  }

  protected async delete(): Promise<void> {
    const entry = this.existingEntry();
    if (!entry) {
      return;
    }

    const confirmed = await firstValueFrom(
      this.dialog.open(ConfirmDialogComponent, {
        data: {
          title: 'Delete this query?',
          body: `This removes ${entry.agentName} from the tracker. This action cannot be undone.`,
          confirmLabel: 'Delete query'
        }
      }).afterClosed()
    );

    if (!confirmed) {
      return;
    }

    this.store.delete(entry.id);
    this.snackBar.open('Query deleted.', 'Done', { duration: 2500 });
    await this.router.navigate(['/']);
  }

  protected goBack(): void {
    this.location.back();
  }

  protected browseAgents(): Promise<boolean> {
    return this.router.navigate(['/agents']);
  }

  protected async handleAttachmentSelected(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement | null;
    const file = input?.files?.[0];

    if (!file) {
      return;
    }

    const dataUrl = await readFileAsDataUrl(file);
    this.model.update((value) => ({
      ...value,
      attachmentName: file.name,
      attachmentDataUrl: dataUrl
    }));

    if (input) {
      input.value = '';
    }
  }

  protected clearAttachment(): void {
    this.model.update((value) => ({
      ...value,
      attachmentName: '',
      attachmentDataUrl: ''
    }));
  }

  protected openAttachment(): void {
    const attachment = this.model().attachmentDataUrl;
    if (!attachment || typeof window === 'undefined') {
      return;
    }

    window.open(attachment, '_blank', 'noopener');
  }

  protected statusLabel(status: QueryEntry['status']): string {
    return getStatusLabel(status);
  }

  protected showError(field: Field<unknown>): boolean {
    return field().invalid() && (field().touched() || this.submitAttempted());
  }

  protected fieldMessages(field: Field<unknown>): string[] {
    return field()
      .errors()
      .map((error: ValidationError) => error.message ?? this.fallbackErrorMessage(error.kind));
  }

  private fallbackErrorMessage(kind: string): string {
    switch (kind) {
      case 'required':
        return 'This field is required.';
      case 'pattern':
        return 'Please check the format for this field.';
      default:
        return 'Please review this field.';
    }
  }
}

function todayAsIsoDate(): string {
  return new Date().toISOString().slice(0, 10);
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(typeof reader.result === 'string' ? reader.result : '');
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}
