import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { App } from './app';
import { ControlDeck } from './components/control-deck';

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

  it('exposes the tabletop as a labeled table with rows and coordinate cells', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const table = compiled.querySelector('[role="table"]');

    expect(table?.getAttribute('aria-label')).toContain('5 by 5 robot tabletop');
    expect(table?.querySelectorAll('[role="row"]')).toHaveLength(5);
    expect(table?.querySelectorAll('[role="cell"]')).toHaveLength(25);
    expect(table?.querySelector('[role="cell"][aria-label="Coordinate 0, 0"]')).toBeTruthy();
  });

  it('announces the robot direction in the occupied cell after placement', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await placeRobot(fixture, 2, 3, 'WEST');
    fixture.detectChanges();

    const robot = (fixture.nativeElement as HTMLElement).querySelector('[role="img"]');
    expect(robot?.getAttribute('aria-label')).toBe('Robot facing WEST');
  });

  it('places, moves, blocks a fall, then allows a valid move', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const page = fixture.nativeElement as HTMLElement;

    await placeRobot(fixture, 4, 4, 'NORTH');
    fixture.detectChanges();
    click(page.querySelector('.command-button-accent'));
    fixture.detectChanges();
    expect(page.textContent).toContain('4,4,NORTH');
    expect(page.textContent).toContain('MOVE ignored at the table edge');

    click(page.querySelector('.command-button'));
    fixture.detectChanges();
    click(page.querySelector('.command-button-accent'));
    fixture.detectChanges();
    expect(page.textContent).toContain('3,4,WEST');
  });

  it('runs a command sequence and resets the simulator from the UI', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const page = fixture.nativeElement as HTMLElement;
    const textarea = page.querySelector('textarea');
    expect(textarea).toBeTruthy();

    textarea!.value = 'PLACE 0,0,NORTH\nMOVE\nRIGHT\nMOVE\nREPORT';
    textarea!.dispatchEvent(new Event('input', { bubbles: true }));
    fixture.detectChanges();
    click(Array.from(page.querySelectorAll('button')).find((button) => button.textContent?.includes('Run sequence')) ?? null);
    fixture.detectChanges();

    expect(page.textContent).toContain('REPORT: 1,1,EAST');
    expect(page.textContent).toContain('1,1,EAST');

    click(Array.from(page.querySelectorAll('button')).find((button) => button.textContent?.trim() === 'Reset') ?? null);
    fixture.detectChanges();
    expect(page.textContent).toContain('Robot is not on the table.');
    expect(page.textContent).toContain('Awaiting placement');
  });
});

async function placeRobot(fixture: ComponentFixture<App>, x: number, y: number, facing: string): Promise<void> {
  const page = fixture.nativeElement as HTMLElement;
  const deck = fixture.debugElement.query(By.directive(ControlDeck)).componentInstance as ControlDeck;
  deck.x = x;
  deck.y = y;
  deck.facing = facing as ControlDeck['facing'];
  fixture.detectChanges();
  click(page.querySelector('form button[type="submit"]'));
  await fixture.whenStable();
  fixture.detectChanges();
}

function click(element: Element | null): void {
  if (!element) throw new Error('Expected interactive element was not found.');
  (element as HTMLElement).click();
}
