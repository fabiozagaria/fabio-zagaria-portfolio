import { TestBed } from '@angular/core/testing';
import { PROJECT_HISTORY } from '../data/project-history.data';
import { PortfolioProject, PROJECTS } from '../data/projects.data';
import { LanguageService } from './language.service';

/** I testi discorsivi di una scheda: i nomi tecnici del flusso restano uguali in inglese. */
function proseOf(project: PortfolioProject): string[] {
  return [
    project.focus,
    project.description,
    ...project.highlights,
    ...(project.architecture ?? []),
    project.statusDetail.summary,
    ...(project.statusDetail.pending ?? []),
    ...(project.flow ? [project.flow.title, project.flow.note] : []),
    ...Object.values(project.decision ?? {}),
    ...(project.video ? [project.video.title, project.video.summary, ...project.video.topics] : []),
    ...(project.diagram
      ? [project.diagram.title, project.diagram.summary, ...project.diagram.steps]
      : []),
    ...(project.screenshots?.map((screenshot) => screenshot.alt) ?? []),
  ];
}

/** Titoli dello storico scritti con soli termini tecnici: identici nelle due lingue. */
const SAME_IN_BOTH = ['API 1.2.0: GET /api/me', 'Refresh token'];

describe('LanguageService', () => {
  afterEach(() => {
    TestBed.inject(LanguageService).select('it');
    localStorage.removeItem('portfolio-language');
  });

  /**
   * La chiave del catalogo è il testo italiano: se una scheda cambia e il catalogo no,
   * la versione inglese mostrerebbe l'italiano senza alcun errore.
   */
  it('has an English text for every sentence of the project pages', () => {
    const language = TestBed.inject(LanguageService);
    language.select('en');
    const sentences = [
      ...PROJECTS.flatMap(proseOf),
      ...Object.values(PROJECT_HISTORY).flatMap((entries) =>
        entries.flatMap((entry) => [entry.title, entry.summary]),
      ),
    ];

    expect(sentences.filter((sentence) => language.translate(sentence) === sentence)).toEqual(
      SAME_IN_BOTH,
    );
  });
});
