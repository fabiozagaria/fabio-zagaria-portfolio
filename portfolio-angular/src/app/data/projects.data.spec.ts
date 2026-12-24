import { PortfolioProject, PROJECTS } from './projects.data';
import { EXPERIMENTAL_PROJECTS } from './project-collections.data';
import repositories from './portfolio-repositories.json';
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

  /** Primi commit dello storico di un progetto, con l'hash abbreviato. */
  const commits = (id: string, count: number) =>
    PROJECT_HISTORY[id]
      .slice(0, count)
      .map((entry) => entry.sources[0].url.split('/').at(-1)?.slice(0, 7));

  it('records JobFlow v0.1.0 as its latest update, above the earlier implementations', () => {
    const jobFlow = projects.find((project) => project.id === 'jobflow');

    expect(jobFlow?.latestUpdate?.datetime).toBe('2026-12-24');
    expect(jobFlow?.latestUpdate?.items?.[0].hash).toBe('1cd0065');
    expect(commits('jobflow', 4)).toEqual(['1cd0065', '567b383', '7d4e50e', 'bd51a42']);
  });

  it('records the v0.1.0 delivery of AccessDesk on 3 December 2026', () => {
    const accessDesk = projects.find((project) => project.id === 'accessdesk');

    expect(accessDesk?.latestUpdate?.datetime).toBe('2026-12-03');
    expect(commits('accessdesk', 2)).toEqual(['d0a6d55', 'c88fe30']);
    expect(PROJECT_HISTORY['accessdesk'][0].version).toBe('v0.1.0');
  });
});

describe('portfolio projects', () => {
  it('explains the architecture of every project', () => {
    for (const project of PROJECTS as readonly PortfolioProject[]) {
      expect(project.architecture?.length, project.id).toBeGreaterThan(0);
    }
  });

  it('presents the JobFlow cycle as complete and its processing as simulated', () => {
    const jobFlow = (PROJECTS as readonly PortfolioProject[]).find(
      (project) => project.id === 'jobflow',
    );

    expect(jobFlow?.status).toBe('In sviluppo');
    expect(jobFlow?.flow?.steps.at(-1)?.label).toBe('COMPLETED · FAILED');
    expect(jobFlow?.flow?.steps.some((step) => step.pending)).toBe(false);
    // Chi legge soltanto la descrizione breve deve sapere che i file non vengono elaborati davvero.
    expect(jobFlow?.description).toMatch(/simulat/);
  });

  it('presents AccessDesk as a concluded study project and keeps its limits visible', () => {
    const accessDesk = (PROJECTS as readonly PortfolioProject[]).find(
      (project) => project.id === 'accessdesk',
    );

    expect(accessDesk?.status).toBe('Concluso');
    expect(accessDesk?.statusDetail.summary).toContain('3 dicembre 2026');
    expect(accessDesk?.statusDetail.pending?.join(' ')).toMatch(/PostgreSQL.*concorrenti/);
    expect(JSON.stringify(accessDesk)).not.toMatch(/ancora da completare|restano da completare/);
  });

  it('lists Nocturna Parfumes as private full-stack work, with only technical details', () => {
    const nocturna = PROJECTS.find((project) => project.id === 'nocturna-parfumes');

    expect(nocturna?.category).toBe('Full stack');
    expect(nocturna?.status).toBe('In sviluppo');
    expect(nocturna?.repositories).toEqual([]);
    expect((nocturna as PortfolioProject | undefined)?.liveLink).toBeUndefined();
    expect(nocturna?.flow?.steps.every((step) => step.pending)).toBe(true);
    // Niente di rilasciato: l'architettura va dichiarata come prevista, non come fatta.
    expect((nocturna as PortfolioProject | undefined)?.architecture?.[0]).toContain('prevista');
    expect(JSON.stringify(nocturna)).not.toMatch(/€|euro|VIP|Martina|vercel\.app/i);
  });

  it('no longer lists deleted projects, nor queries their repositories', () => {
    const ids: readonly string[] = [...PROJECTS, ...EXPERIMENTAL_PROJECTS].map(
      (project) => project.id,
    );

    expect(ids).not.toContain('transport-tickets');
    expect(ids).not.toContain('medtransit');
    // Lo script giornaliero si ferma se un repository dell'elenco risponde 404.
    expect(repositories.map(({ repository }) => repository)).not.toContain('med-transit-msa');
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
