import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [App] }).compileComponents();
  });

  it('shows the robot as unplaced until a valid placement command is run', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('h1')?.textContent).toContain('Tabletop Robot');
    expect(compiled.textContent).toContain('Awaiting placement');
    expect(compiled.textContent).toContain('Robot is not on the table.');
  });
});
