import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideLocationMocks } from '@angular/common/testing';
import { ActivatedRoute, convertToParamMap } from '@angular/router';
import { QueryEditorPageComponent } from './query-editor-page.component';
import { QueryStorageService } from '../../core/data/query-storage.service';
import { QueryStoreService } from '../../core/state/query-store.service';

describe('QueryEditorPageComponent', () => {
  beforeEach(async () => {
    localStorage.clear();

    await TestBed.configureTestingModule({
      imports: [QueryEditorPageComponent],
      providers: [
        provideRouter([]),
        provideLocationMocks(),
        QueryStorageService,
        QueryStoreService,
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              routeConfig: { path: 'queries/new' },
              paramMap: convertToParamMap({}),
              queryParamMap: convertToParamMap({ agentId: 'nina-hart' })
            }
          }
        }
      ]
    }).compileComponents();
  });

  it('renders create mode copy', () => {
    const fixture = TestBed.createComponent(QueryEditorPageComponent);
    fixture.detectChanges();

    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';
    expect(text).toContain('Start query');
    expect(text).toContain('Selected Agent');
  });
});
