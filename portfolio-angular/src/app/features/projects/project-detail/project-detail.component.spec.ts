import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { PortfolioProject, PROJECTS } from '../../../data/projects.data';
import { ProjectDetailComponent } from './project-detail.component';

describe('ProjectDetailComponent', () => {
  let harness: RouterTestingHarness | undefined;

  beforeEach(async () => {
    harness = undefined;
    await TestBed.configureTestingModule({
      imports: [ProjectDetailComponent],
      providers: [
        provideRouter(
          PROJECTS.map((project) => ({
            path: `projects/${project.id}`,
            component: ProjectDetailComponent,
            data: { projectId: project.id },
          })),
        ),
      ],
    }).compileComponents();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  /** Apre la pagina di un progetto; si finge soltanto la data, perché il router usa i timer. */
  async function render(id: string, isoNow = '2026-11-04T10:00:00+01:00'): Promise<HTMLElement> {
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date(isoNow));
    harness ??= await RouterTestingHarness.create();
    await harness.navigateByUrl(`/projects/${id}`, ProjectDetailComponent);
    return harness.routeNativeElement as HTMLElement;
  }

  it('shows the project name as the only h1 and links back to its section of the list', async () => {
    const element = await render('jobflow');
    const back = Array.from(element.querySelectorAll<HTMLAnchorElement>('a')).filter((link) =>
      link.textContent?.includes('progetti'),
    );

    expect(element.querySelectorAll('h1')).toHaveLength(1);
    expect(element.querySelector('h1')?.textContent).toContain('JobFlow');
    expect(back.map((link) => link.getAttribute('href'))).toEqual([
      '/projects#backend',
      '/projects#backend',
    ]);
  });

  it('keeps project detail headings in a logical order for assistive technology', async () => {
    const element = await render('gestionale-spese');
    const levels = Array.from(element.querySelectorAll('h1, h2, h3, h4, h5, h6')).map((heading) =>
      Number(heading.tagName.slice(1)),
    );

    expect(levels[0]).toBe(1);
    expect(levels).toContain(2);
    expect(levels).not.toContain(4);
    for (let index = 1; index < levels.length; index += 1) {
      expect(levels[index]).toBeLessThanOrEqual(levels[index - 1]! + 1);
    }
  });

  it('shows the history button only for the three main projects', async () => {
    const withHistory: string[] = [];
    for (const project of PROJECTS) {
      const element = await render(project.id);
      const history = element.querySelector('details.c-project-history');
      if (history) {
        withHistory.push(project.id);
        expect(history.querySelector('summary')?.textContent).toContain(
          'Implementazioni importanti',
        );
        expect(history.querySelectorAll('li').length).toBeGreaterThan(0);
      }
    }

    expect(withHistory.sort()).toEqual(['accessdesk', 'gestionale-spese', 'jobflow']);
  });

  it('shows the backend video on the Expense Tracker page, never autoplaying', async () => {
    const element = await render('gestionale-spese');
    const video = element.querySelector<HTMLVideoElement>('video');

    expect(element.querySelectorAll('video')).toHaveLength(1);
    expect(video?.hasAttribute('controls')).toBe(true);
    expect(video?.hasAttribute('autoplay')).toBe(false);
    expect(video?.getAttribute('preload')).toBe('none');
    expect(video?.getAttribute('poster')).toBe(
      '/assets/img/project-expense-tracker-backend-video.webp',
    );
    expect(video?.querySelector('source')?.getAttribute('src')).toBe(
      '/assets/video/expense-tracker-backend.mp4',
    );
    expect(video?.getAttribute('aria-label')).toContain('1 minuto e 15 secondi');
    // Alternativa testuale e dichiarazione dello strumento accanto al video.
    expect(element.querySelectorAll('.c-video__text li')).toHaveLength(4);
    expect(element.querySelector('.c-video__note')?.textContent).toContain('Gemini Notebook');
    expect((await render('jobflow')).querySelector('video')).toBeNull();
  });

  it('shows the API flow map on the Expense Tracker page, with a text alternative', async () => {
    const element = await render('gestionale-spese');
    const map = element.querySelector('.c-diagram');
    const link = map?.querySelector<HTMLAnchorElement>('a.c-diagram__frame');
    const image = map?.querySelector<HTMLImageElement>('img');

    expect(element.querySelectorAll('.c-diagram')).toHaveLength(1);
    expect(map?.querySelector('h2')?.textContent).toContain('Mappa del flusso API');
    expect(link?.getAttribute('href')).toBe('/assets/img/project-expense-tracker-flusso-api.webp');
    expect(link?.getAttribute('target')).toBe('_blank');
    expect(link?.getAttribute('rel')).toContain('noopener');
    expect(image?.getAttribute('alt')?.length).toBeGreaterThan(80);
    expect(image?.getAttribute('loading')).toBe('lazy');
    expect(image?.getAttribute('width')).toBe('1116');
    expect(image?.getAttribute('height')).toBe('2000');
    // Le cinque tappe sono anche testo, nell'ordine dell'immagine.
    const steps = Array.from(map?.querySelectorAll('.c-diagram__text li') ?? []).map(
      (item) => item.textContent ?? '',
    );
    expect(steps).toHaveLength(5);
    expect(steps[0]).toContain('/auth/login');
    expect(steps[4]).toContain('PostgreSQL');
    expect(map?.querySelector('.c-diagram__note')?.textContent).toContain('Gemini Notebook');
  });

  it('shows every supplied screenshot, each one opening the full image', async () => {
    const count = async (id: string): Promise<number> =>
      (await render(id)).querySelectorAll('.c-shot__frame').length;

    expect(await count('gestionale-spese')).toBe(4);
    expect(await count('labtv')).toBe(3);
    expect(await count('fakeflix')).toBe(2);
    expect(await count('portfolio')).toBe(1);
    const element = await render('gestionale-spese');
    for (const link of Array.from(element.querySelectorAll<HTMLAnchorElement>('.c-shot__frame'))) {
      expect(link.getAttribute('target')).toBe('_blank');
      expect(link.getAttribute('rel')).toContain('noopener');
      expect(link.querySelector('.u-visually-hidden')?.textContent).toContain('nuova scheda');
    }
  });

  it('frames each screenshot as a window that shows the demo domain and page', async () => {
    const urls = async (id: string): Promise<(string | undefined)[]> =>
      Array.from(
        (await render(id)).querySelectorAll('.c-shot:not(.c-shot--flow) .c-shot__url'),
      ).map((url) => url.textContent?.trim());

    expect(await urls('gestionale-spese')).toEqual(
      expect.arrayContaining([
        'gestionale-spese.vercel.app/',
        'gestionale-spese.vercel.app/dashboard',
        'gestionale-spese.vercel.app/login',
      ]),
    );
    expect(await urls('labtv')).toEqual(
      expect.arrayContaining(['lab-tv.vercel.app/catalogo', 'lab-tv.vercel.app/ricerca']),
    );
  });

  it('draws a flow diagram for the backend projects, marking only the planned steps', async () => {
    const steps = async (id: string) => {
      const element = await render(id);
      return {
        labels: Array.from(element.querySelectorAll('.c-flow__step')).map(
          (step) => step.textContent ?? '',
        ),
        pending: element.querySelectorAll('.c-flow__step[data-pending="true"]').length,
      };
    };
    const jobflow = await steps('jobflow');
    const accessdesk = await steps('accessdesk');
    const nocturna = await steps('nocturna-parfumes');

    expect(jobflow.labels).toHaveLength(6);
    expect(jobflow.labels[4]).toContain('PROCESSING');
    expect(jobflow.labels[5]).toContain('COMPLETED');
    expect(jobflow.pending).toBe(0);
    expect(accessdesk.labels).toHaveLength(5);
    expect(accessdesk.pending).toBe(0);
    expect(nocturna.pending).toBe(nocturna.labels.length);
  });

  /** Il titolo h2 con quel testo, se la pagina lo mostra. */
  const section = (element: HTMLElement, title: string) =>
    Array.from(element.querySelectorAll('h2')).find(
      (heading) => heading.textContent?.trim() === title,
    );

  it('explains the architecture of every project under its own heading', async () => {
    for (const project of PROJECTS as readonly PortfolioProject[]) {
      const list = section(await render(project.id), 'Architettura')?.nextElementSibling;
      const parts = Array.from(list?.querySelectorAll('li') ?? []);

      expect(parts.length, project.id).toBeGreaterThan(0);
      expect(parts, project.id).toHaveLength(project.architecture?.length ?? 0);
    }
  });

  it('names the technologies with a visible heading that labels their group', async () => {
    const element = await render('jobflow');
    const group = element.querySelector('.c-card__tags');
    const heading = section(element, 'Tecnologie');

    expect(heading?.id).toBeTruthy();
    expect(group?.getAttribute('aria-labelledby')).toBe(heading?.id);
    expect(group?.hasAttribute('aria-label')).toBe(false);
  });

  it('leaves out the responsibilities section when a project has none to list', async () => {
    const title = 'Responsabilità e scelte tecniche';

    expect(section(await render('jobflow'), title)).toBeDefined();
    expect(section(await render('nocturna-parfumes'), title)).toBeUndefined();
  });

  it('shows each latest update as chips: API before frontend and backends with their own kind', async () => {
    const kinds = async (id: string): Promise<(string | undefined)[]> =>
      Array.from((await render(id)).querySelectorAll<HTMLElement>('.c-update-item')).map(
        (item) => item.dataset['kind'],
      );

    expect(await kinds('gestionale-spese')).toEqual(['API', 'Frontend']);
    expect(await kinds('jobflow')).toEqual(['Backend']);
    expect(await kinds('accessdesk')).toEqual(['Backend']);
  });

  it('shows the technical decisions and the real status only on the detail page', async () => {
    const element = await render('gestionale-spese');

    expect(element.querySelector('.c-card__highlights')).not.toBeNull();
    expect(element.querySelector('.c-card__status-detail')?.textContent).toContain('Stato reale');
  });

  it('gives a role to every element that carries an aria-label', async () => {
    for (const project of PROJECTS) {
      const element = await render(project.id);
      expect(
        element.querySelectorAll(
          'div[aria-label]:not([role]), span[aria-label]:not([role]), p[aria-label]:not([role])',
        ),
      ).toHaveLength(0);
    }
  });
});
