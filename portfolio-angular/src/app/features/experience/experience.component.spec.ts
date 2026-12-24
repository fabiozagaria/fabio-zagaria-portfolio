import { TestBed } from '@angular/core/testing';
import { LanguageService } from '../../core/language.service';
import { ExperienceComponent } from './experience.component';

describe('ExperienceComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [ExperienceComponent] }).compileComponents();
  });

  afterEach(() => {
    TestBed.inject(LanguageService).select('it');
    localStorage.removeItem('portfolio-language');
  });

  it('describes the current self-directed study without C++, in both languages', () => {
    const language = TestBed.inject(LanguageService);
    for (const [locale, expected] of [
      ['it', "l'architettura software"],
      ['en', 'software architecture'],
    ] as const) {
      language.select(locale);
      const fixture = TestBed.createComponent(ExperienceComponent);
      fixture.detectChanges();
      const content = (fixture.nativeElement as HTMLElement).textContent;

      expect(content).toContain(expected);
      expect(content).not.toContain('C++');
    }
  });
});
