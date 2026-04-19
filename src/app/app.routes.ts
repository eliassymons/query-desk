import { Routes } from '@angular/router';
import { AboutPageComponent } from './features/about/about-page.component';
import { AgentBrowsePageComponent } from './features/agents/agent-browse-page.component';
import { AgentDetailPageComponent } from './features/agents/agent-detail-page.component';
import { DashboardPageComponent } from './features/dashboard/dashboard-page.component';
import { QueryEditorPageComponent } from './features/query-editor/query-editor-page.component';
import { queryCreationGuard } from './core/guards/query-creation.guard';

export const routes: Routes = [
  {
    path: '',
    component: DashboardPageComponent,
    title: 'QueryDesk'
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
    path: 'about',
    component: AboutPageComponent,
    title: 'About QueryDesk'
  },
  {
    path: 'queries/new',
    component: QueryEditorPageComponent,
    canActivate: [queryCreationGuard],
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
