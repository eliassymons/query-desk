import { Routes } from '@angular/router';
import { DashboardPageComponent } from './features/dashboard/dashboard-page.component';
import { QueryEditorPageComponent } from './features/query-editor/query-editor-page.component';

export const routes: Routes = [
  {
    path: '',
    component: DashboardPageComponent,
    title: 'Query Tracker'
  },
  {
    path: 'queries/new',
    component: QueryEditorPageComponent,
    title: 'New Query'
  },
  {
    path: 'queries/:id',
    component: QueryEditorPageComponent,
    title: 'Edit Query'
  },
  {
    path: '**',
    redirectTo: ''
  }
];
