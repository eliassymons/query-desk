import { Routes } from '@angular/router';
import { AgentBrowsePageComponent } from './features/agents/agent-browse-page.component';
import { AgentDetailPageComponent } from './features/agents/agent-detail-page.component';
import { DashboardPageComponent } from './features/dashboard/dashboard-page.component';
import { QueryEditorPageComponent } from './features/query-editor/query-editor-page.component';

export const routes: Routes = [
  {
    path: '',
    component: DashboardPageComponent,
    title: 'Query Tracker'
  },
  {
    path: 'agents',
    component: AgentBrowsePageComponent,
    title: 'Browse Agents'
  },
  {
    path: 'agents/:id',
    component: AgentDetailPageComponent,
    title: 'Agent Detail'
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
