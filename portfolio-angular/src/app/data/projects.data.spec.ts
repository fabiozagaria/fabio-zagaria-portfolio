import { PortfolioProject, PROJECTS } from './projects.data';
import { EXPERIMENTAL_PROJECTS } from './project-collections.data';
import { PROJECT_HISTORY } from './project-history.data';

/** Ultimi commit noti che non entrano nello storico (documentazione o testi). */
const MINOR_LATEST_COMMITS = [
  'f645156',
  '91c0c79',
  'dde6338',
  '10c795b',
  '3696dcb',
  '66fbc7f',
  '6f2ad3f',
];

describe('project history', () => {
  const projects: readonly PortfolioProject[] = PROJECTS;
  const mainProjects = ['gestionale-spese', 'jobflow', 'accessdesk'];

  it('covers the three main projects only', () => {
    expect(Object.keys(PROJECT_HISTORY).sort()).toEqual([...mainProjects].sort());
  });

  it('lists entries newest first with real commit links', () => {
    for (const id of mainProjects) {
      const entries = PROJECT_HISTORY[id];
      const times = entries.map((entry) => Date.parse(entry.datetime));

      expect(entries.length).toBeGreaterThan(0);
      expect(times.every((time) => !Number.isNaN(time))).toBe(true);
      expect(times).toEqual([...times].sort((a, b) => b - a));
      for (const entry of entries) {
        expect(entry.sources.length).toBeGreaterThan(0);
        for (const source of entry.sources) {
          expect(source.url).toMatch(
            /^https:\/\/github\.com\/fabiozagaria\/[\w.-]+\/commit\/[0-9a-f]{40}$/,
          );
        }
      }
    }
  });

  it('keeps the history at least as recent as each latest update', () => {
    for (const id of mainProjects) {
      const project = projects.find((item) => item.id === id);
      const newest = PROJECT_HISTORY[id][0];

      expect(project?.latestUpdate?.datetime).toBeDefined();
      // Un ultimo commit di sola licenza non è un'implementazione importante: non entra nello storico.
      const licenseOnly = project?.latestUpdate?.items?.every((item) =>
        item.message.startsWith('Add MIT license'),
      );
      // Anche i commit di sola documentazione o testo dell'avviso (14 novembre, Expense Tracker)
      // non sono implementazioni importanti: elencati per hash, così ogni eccezione resta esplicita.
      const minorOnly = project?.latestUpdate?.items?.every((item) =>
        MINOR_LATEST_COMMITS.includes(item.hash),
      );
      // latestUpdate.datetime è una data (fuso Europe/Rome), la storia ha data e ora con offset.
      expect(
        licenseOnly ||
          minorOnly ||
          newest.datetime.slice(0, 10) >= (project?.latestUpdate?.datetime ?? ''),
      ).toBe(true);
    }
  });

  it('records the move of the production database to Neon as the latest JobFlow update', () => {
    const jobFlow = projects.find((project) => project.id === 'jobflow');

    expect(jobFlow?.latestUpdate?.datetime).toBe('2026-11-19');
    expect(jobFlow?.latestUpdate?.items?.[0].hash).toBe('7d4e50e');
    expect(PROJECT_HISTORY['jobflow'][0].datetime.slice(0, 10)).toBe('2026-11-19');
    expect(PROJECT_HISTORY['jobflow'][0].sources[0].url).toContain('7d4e50e');
    expect(PROJECT_HISTORY['jobflow'][1].sources[0].url).toContain('bd51a42');
    expect(PROJECT_HISTORY['jobflow'][2].sources[0].url).toContain('2c1c42d');
  });
});

describe('portfolio projects', () => {
  it('includes the active JobFlow project', () => {
    const jobFlow = PROJECTS.find((project) => project.id === 'jobflow');
    expect(jobFlow?.status).toBe('In sviluppo');
  });

  it('lists Nocturna Parfumes as private full-stack work, with only technical details', () => {
    const nocturna = PROJECTS.find((project) => project.id === 'nocturna-parfumes');

    expect(nocturna?.category).toBe('Full stack');
    expect(nocturna?.status).toBe('In sviluppo');
    expect(nocturna?.repositories).toEqual([]);
    expect((nocturna as PortfolioProject | undefined)?.liveLink).toBeUndefined();
    expect(nocturna?.flow?.steps.every((step) => step.pending)).toBe(true);
    expect(JSON.stringify(nocturna)).not.toMatch(/€|euro|VIP|Martina|vercel\.app/i);
  });

  it('lists MedTransit as a backend project still in design, without code claims', () => {
    const medTransit = PROJECTS.find((project) => project.id === 'medtransit');

    expect(medTransit?.category).toBe('Backend');
    expect(medTransit?.status).toBe('In progettazione');
    expect(medTransit?.flow?.steps.every((step) => step.pending)).toBe(true);
    expect(medTransit?.technologies.every((tech) => tech.includes('(previsto)'))).toBe(true);
    expect(medTransit?.repositories?.[0].url).toBe(
      'https://github.com/fabiozagaria/med-transit-msa',
    );
  });

  it('no longer lists Transport Tickets', () => {
    const ids: readonly string[] = EXPERIMENTAL_PROJECTS.map((project) => project.id);

    expect(ids).not.toContain('transport-tickets');
  });

  it('includes Spring Scaffold CLI among the experimental Java tools', () => {
    const springScaffold = EXPERIMENTAL_PROJECTS.find(
      (project) => project.id === 'spring-scaffold-cli',
    );

    expect(springScaffold?.note).toContain('MVP disponibile');
    expect(springScaffold?.technologies).toContain('Picocli');
    expect(springScaffold?.repositories?.[0].url).toContain('spring-scaffold-cli');
  });

  it('links both repositories for the expense tracker', () => {
    const expenseTracker = PROJECTS.find((project) => project.id === 'gestionale-spese');

    expect(expenseTracker?.repositories.map((repository) => repository.label)).toEqual([
      'Frontend',
      'Backend',
    ]);
    expect(expenseTracker?.liveLabel).toBe('Demo full stack');
    expect(expenseTracker?.apiDocsLink).toBe(
      'https://expense-tracker-api-demo-plb9.onrender.com/swagger-ui.html',
    );
    expect(expenseTracker?.status).toBe('Concluso');
  });

  it('links the AccessDesk Swagger UI demo', () => {
    const accessDesk = PROJECTS.find((project) => project.id === 'accessdesk');

    expect(accessDesk?.apiDocsLink).toBe('https://access-desk-api.onrender.com/swagger-ui.html');
  });

  it('links the JobFlow Swagger UI demo', () => {
    const jobFlow = PROJECTS.find((project) => project.id === 'jobflow');

    expect(jobFlow?.apiDocsLink).toBe('https://jobflow-dbnm.onrender.com/swagger-ui.html');
    expect(jobFlow?.technologies).toContain('PostgreSQL');
    expect(jobFlow?.technologies).not.toContain('MySQL');
  });

  it('presents LabTV as a working API integration demo', () => {
    const labTv = PROJECTS.find((project) => project.id === 'labtv');

    expect(labTv?.status).toBe('Concluso');
    expect(labTv?.liveLink).toBe('https://lab-tv.vercel.app/');
    expect(labTv?.repositories[0].url).toContain('labtv-angular');
  });

  it('keeps the project order intentional', () => {
    expect(PROJECTS.map((project) => project.id)).toEqual([
      'nocturna-parfumes',
      'gestionale-spese',
      'jobflow',
      'medtransit',
      'accessdesk',
      'labtv',
      'fakeflix',
      'portfolio',
    ]);
  });
});

describe('portfolio card', () => {
  const portfolio = (PROJECTS as readonly PortfolioProject[]).find(
    (item) => item.id === 'portfolio',
  );

  it('declares the portfolio concluded since 21 November 2026, as a choice of the owner', () => {
    expect(portfolio?.status).toBe('Concluso');
    expect(portfolio?.statusDetail.summary).toContain('21 novembre 2026');
    expect(portfolio?.statusDetail.summary).toContain('cambiamenti importanti');
  });

  it('has no commit history and no latest update, unlike the three main projects', () => {
    expect(portfolio?.latestUpdate).toBeUndefined();
    expect(Object.keys(PROJECT_HISTORY)).not.toContain('portfolio');
  });
});
