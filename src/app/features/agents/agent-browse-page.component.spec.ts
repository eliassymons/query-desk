import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AgentBrowsePageComponent } from './agent-browse-page.component';

describe('AgentBrowsePageComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AgentBrowsePageComponent],
      providers: [provideRouter([])]
    }).compileComponents();
  });

  it('renders the browse agents heading', () => {
    const fixture = TestBed.createComponent(AgentBrowsePageComponent);
    fixture.detectChanges();

    const text = fixture.nativeElement.textContent ?? '';
    expect(text).toContain('Browse agents');
    expect(text).toContain('Query this agent');
  });
});
