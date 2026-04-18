import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { DashboardPageComponent } from './dashboard-page.component';
import { QueryStorageService } from '../../core/data/query-storage.service';
import { QueryStoreService } from '../../core/state/query-store.service';

describe('DashboardPageComponent', () => {
  beforeEach(async () => {
    localStorage.clear();

    await TestBed.configureTestingModule({
      imports: [DashboardPageComponent],
      providers: [provideRouter([]), QueryStorageService, QueryStoreService]
    }).compileComponents();
  });

  it('renders seeded dashboard stats', () => {
    const fixture = TestBed.createComponent(DashboardPageComponent);
    fixture.detectChanges();

    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';
    expect(text).toContain('Query pipeline');
    expect(text).toContain('Total Queries');
    expect(text).toContain('Browse agents');
  });
});
