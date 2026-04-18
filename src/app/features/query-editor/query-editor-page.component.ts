import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { DatePipe, Location, NgClass } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDialog } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar } from '@angular/material/snack-bar';
import { firstValueFrom } from 'rxjs';
import { Field, FormField, form, pattern, required, ValidationError } from '@angular/forms/signals';
import {
  QUERY_STATUS_OPTIONS,
  QueryEntry,
  QueryFormValue,
  createEmptyQueryFormValue,
  getStatusLabel,
  toQueryFormValue
} from '../../core/models/query.models';
import { QueryStoreService } from '../../core/state/query-store.service';
import { ConfirmDialogComponent } from '../../shared/components/confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-query-editor-page',
  imports: [
    DatePipe,
    NgClass,
    FormField,
    MatButtonModule,
    MatCardModule,
    MatFormFieldModule,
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
  private readonly store = inject(QueryStoreService);
  private readonly snackBar = inject(MatSnackBar);
  private readonly dialog = inject(MatDialog);

  protected readonly statusOptions = QUERY_STATUS_OPTIONS;
  protected readonly submitAttempted = signal(false);
  protected readonly isNew = this.route.snapshot.routeConfig?.path === 'queries/new';
  protected readonly queryId = this.route.snapshot.paramMap.get('id');
  protected readonly existingEntry = computed(() => (this.queryId ? this.store.getById(this.queryId) : undefined));
  protected readonly model = signal<QueryFormValue>(
    this.existingEntry() ? toQueryFormValue(this.existingEntry() as QueryEntry) : createEmptyQueryFormValue()
  );
  protected readonly queryForm = form(this.model, (path) => {
    required(path.agentName, { message: 'Agent name is required.' });
    required(path.projectTitle, { message: 'Project title is required.' });
    required(path.status, { message: 'Status is required.' });
    pattern(path.website, /^$|^https?:\/\/.+/i, { message: 'Use a full URL starting with http:// or https://.' });
  });
  protected readonly metadata = computed(() => this.existingEntry());
  protected readonly pageTitle = computed(() =>
    this.isNew ? 'New query' : `Edit ${this.existingEntry()?.agentName ?? 'query'}`
  );

  protected async save(): Promise<void> {
    this.submitAttempted.set(true);

    if (this.queryForm().invalid()) {
      this.snackBar.open('Add the required details before saving.', 'Dismiss', {
        duration: 3000
      });
      return;
    }

    if (this.isNew) {
      const created = this.store.create(this.model());
      this.snackBar.open('Query added to your tracker.', 'Nice', { duration: 2500 });
      await this.router.navigate(['/queries', created.id]);
      return;
    }

    if (!this.queryId) {
      return;
    }

    this.store.update(this.queryId, this.model());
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
