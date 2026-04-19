import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AgentCatalogService } from '../data/agent-catalog.service';
import { QueryStoreService } from '../state/query-store.service';

export const queryCreationGuard: CanActivateFn = (route) => {
  const router = inject(Router);
  const catalog = inject(AgentCatalogService);
  const store = inject(QueryStoreService);

  const agentId = route.queryParamMap.get('agentId');
  if (!agentId) {
    return true;
  }

  const agent = catalog.getById(agentId);
  if (!agent) {
    return router.createUrlTree(['/agents']);
  }

  return store.hasQueryForAgent(agent.id, agent.name)
    ? router.createUrlTree(['/agents', agent.id])
    : true;
};
