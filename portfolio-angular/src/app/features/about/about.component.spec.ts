import { TestBed } from '@angular/core/testing';
import { LanguageService } from '../../core/language.service';
import { AboutComponent } from './about.component';

describe('AboutComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [AboutComponent] }).compileComponents();
  });

  afterEach(() => {
    TestBed.inject(LanguageService).select('it');
    localStorage.removeItem('portfolio-language');
  });

  function render(): HTMLElement {
    const fixture = TestBed.createComponent(AboutComponent);
    fixture.detectChanges();
    return fixture.nativeElement as HTMLElement;
  }

  const text = (node: Element | null | undefined) =>
    node?.textContent?.replace(/\s+/g, ' ').trim() ?? '';

  /** Righe dello stack nell'ordine della pagina: etichetta e contenuto. */
  function stack(element: HTMLElement): Map<string, string> {
    return new Map(
      Array.from(element.querySelectorAll('.c-about__stack > div')).map((row) => [
        text(row.querySelector('dt')),
        text(row.querySelector('dd')),
      ]),
    );
  }

  /** Testo del blocco che ha quel titolo. */
  function block(element: HTMLElement, title: string): string {
    const heading = Array.from(element.querySelectorAll('.c-about__text-block h2')).find(
      (item) => text(item) === title,
    );
    return text(heading?.parentElement);
  }

  it('keeps languages, frameworks, architecture and database in separate rows', () => {
    expect([...stack(render()).keys()]).toEqual([
      'Linguaggi',
      'Framework backend',
      'Framework frontend',
      'Architettura',
      'Database',
      'Test',
      'Strumenti e DevOps',
      'Sviluppo assistito da AI',
      'Altri studi autonomi',
    ]);
  });

  it('describes the architecture with terms found in the published backends', () => {
    const architecture = stack(render()).get('Architettura');

    for (const term of ['controller', 'service', 'repository', 'DTO', 'OpenAPI', 'JWT']) {
      expect(architecture).toContain(term);
    }
    expect(architecture).not.toMatch(/microserv|kafka/i);
  });

  it('states the languages he speaks, with English at B1', () => {
    expect(block(render(), 'Lingue')).toContain('Italiano madrelingua, inglese B1');
  });

  it('names both roles he is looking for', () => {
    expect(block(render(), 'Junior Backend Developer, con visione full stack')).toContain(
      'ruolo junior, Java backend o full stack',
    );
  });

  it('does not present C++ as part of the stack', () => {
    const element = render();

    expect(element.textContent).not.toContain('C++');
    expect(element.querySelector('img[src$="/cpp.svg"]')).toBeNull();
  });

  it('translates the stack and the languages into English', () => {
    TestBed.inject(LanguageService).select('en');
    const element = render();

    expect([...stack(element).keys()]).toEqual([
      'Programming languages',
      'Backend frameworks',
      'Frontend frameworks',
      'Architecture',
      'Databases',
      'Testing',
      'Tools and DevOps',
      'AI-assisted development',
      'Other self-directed study',
    ]);
    expect(stack(element).get('Architecture')).toContain('controller, service, and repository');
    expect(block(element, 'Languages')).toContain('Italian (native), English (B1)');
    expect(block(element, 'Junior Backend Developer with a full-stack perspective')).toContain(
      'junior Java backend or full-stack role',
    );
  });
});
