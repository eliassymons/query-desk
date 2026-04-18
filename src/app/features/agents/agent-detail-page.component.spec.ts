import { TestBed } from '@angular/core/testing';
import { provideRouter, ActivatedRoute, convertToParamMap } from '@angular/router';
import { AgentDetailPageComponent } from './agent-detail-page.component';
import { QueryStorageService } from '../../core/data/query-storage.service';
import { QueryStoreService } from '../../core/state/query-store.service';

describe('AgentDetailPageComponent', () => {
  beforeEach(async () => {
    localStorage.clear();

    await TestBed.configureTestingModule({
      imports: [AgentDetailPageComponent],
      providers: [
        provideRouter([]),
        QueryStorageService,
        QueryStoreService,
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              paramMap: convertToParamMap({ id: 'nina-hart' })
            }
          }
        }
      ]
    }).compileComponents();
  });

  it('renders the selected agent profile', () => {
    const fixture = TestBed.createComponent(AgentDetailPageComponent);
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Nina Hart');
  });
});
