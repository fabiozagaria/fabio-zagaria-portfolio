import { Routes } from '@angular/router';
import { PROJECTS } from '../data/projects.data';
import { repositoryVersionTags } from '../data/repository-updates.data';
import { NOT_FOUND_BUILD_PATH } from './portfolio-url-serializer';

const notFoundRoute = {
  title: 'Pagina non trovata | Fabio Zagaria',
  data: { noindex: true },
  loadComponent: () =>
    import('../features/not-found/not-found.component').then((m) => m.NotFoundComponent),
};

const projectVersionSummary = PROJECTS.filter((project) =>
  ['gestionale-spese', 'jobflow', 'accessdesk'].includes(project.id),
)
  .map((project) =>
    [
      project.title,
      repositoryVersionTags(project.repositories, undefined)
        .map(({ tag }) => tag)
        .join(' / '),
    ]
      .filter(Boolean)
      .join(' '),
  )
  .join(' · ');

/** Una pagina di dettaglio per ogni progetto curato, con titolo e descrizione propri. */
const projectDetailRoutes: Routes = PROJECTS.map((project) => ({
  path: `projects/${project.id}`,
  title: `${project.title} | Fabio Zagaria`,
  data: {
    projectId: project.id,
    seo: { path: `/projects/${project.id}`, description: project.description },
  },
  loadComponent: () =>
    import('../features/projects/project-detail/project-detail.component').then(
      (m) => m.ProjectDetailComponent,
    ),
}));

export const routes: Routes = [
  {
    path: '',
    title: 'Fabio Zagaria | Junior Backend Developer',
    data: {
      seo: {
        path: '/',
        description:
          'Portfolio di Fabio Zagaria, Junior Backend Developer: progetti con Java, Spring Boot, PostgreSQL, Angular e TypeScript.',
        englishDescription:
          "Fabio Zagaria's portfolio: backend projects with Java, Spring Boot and PostgreSQL, plus full-stack work with Angular and TypeScript.",
      },
    },
    loadComponent: () => import('../features/home/home.component').then((m) => m.HomeComponent),
  },
  { path: 'home', redirectTo: '', pathMatch: 'full' },
  {
    path: 'about',
    title: 'Chi sono | Fabio Zagaria',
    data: {
      seo: {
        path: '/about',
        description:
          'Percorso, competenze e obiettivi professionali di Fabio Zagaria, Junior Backend Developer con visione full stack.',
        englishDescription:
          'Professional profile, skills and goals of Fabio Zagaria, a Junior Backend Developer with a full-stack perspective.',
      },
    },
    loadComponent: () => import('../features/about/about.component').then((m) => m.AboutComponent),
  },
  {
    path: 'experience',
    title: 'Esperienza e formazione | Fabio Zagaria',
    data: {
      seo: {
        path: '/experience',
        description:
          'Esperienza professionale e formazione Full Stack Web di Fabio Zagaria, con focus su Java, Spring Boot e sviluppo backend.',
        englishDescription:
          'Professional experience and Full Stack Web training of Fabio Zagaria, focused on Java, Spring Boot and backend development.',
      },
    },
    loadComponent: () =>
      import('../features/experience/experience.component').then((m) => m.ExperienceComponent),
  },
  {
    path: 'projects',
    title: 'Progetti | Fabio Zagaria',
    data: {
      seo: {
        path: '/projects',
        description: `Expense Tracker, JobFlow e AccessDesk (${projectVersionSummary}): progetti full stack e backend di Fabio Zagaria con Angular, Spring Boot, JWT e database SQL.`,
        englishDescription: `Expense Tracker, JobFlow, and AccessDesk (${projectVersionSummary}): full-stack and backend projects by Fabio Zagaria using Angular, Spring Boot, JWT, and SQL databases.`,
      },
    },
    loadComponent: () =>
      import('../features/projects/projects.component').then((m) => m.ProjectsComponent),
  },
  ...projectDetailRoutes,
  {
    path: 'intelligenza-umana',
    title: 'Intelligenza Umana | Fabio Zagaria',
    data: {
      seo: {
        path: '/intelligenza-umana',
        description:
          'Intelligenza Umana: laboratorio tecnologico indipendente di Fabio Zagaria, orientato a software affidabile, ricerca applicata e collaborazione open source.',
        englishDescription:
          'Intelligenza Umana is Fabio Zagaria’s independent technology lab, focused on reliable software, applied research and open-source collaboration.',
      },
    },
    loadComponent: () =>
      import('../features/intelligenza-umana/intelligenza-umana.component').then(
        (m) => m.IntelligenzaUmanaComponent,
      ),
  },
  {
    path: 'gioco',
    title: 'Idle Project Blackhole (nome provvisorio) | Fabio Zagaria',
    data: {
      seo: {
        path: '/gioco',
        description:
          'Idle Project Blackhole (nome provvisorio): il gioco idle per Android che Fabio Zagaria sta costruendo con Godot, sul ciclo di vita di una stella. In sviluppo, non ancora in alfa.',
        englishDescription:
          'Idle Project Blackhole (provisional name): the idle game for Android that Fabio Zagaria is building with Godot, about the life cycle of a star. In development, not yet in alpha.',
      },
    },
    loadComponent: () => import('../features/gioco/gioco.component').then((m) => m.GiocoComponent),
  },
  {
    path: 'contact',
    title: 'Contatti | Fabio Zagaria',
    data: {
      seo: {
        path: '/contact',
        description:
          'Contatta Fabio Zagaria per opportunità Junior Backend o Full Stack a Roma, ibride o da remoto in Italia.',
        englishDescription:
          'Contact Fabio Zagaria about Junior Backend or Full Stack opportunities in Rome, hybrid or remote across Italy.',
      },
    },
    loadComponent: () =>
      import('../features/contact/contact.component').then((m) => m.ContactComponent),
  },
  { path: NOT_FOUND_BUILD_PATH, ...notFoundRoute },
  { path: '**', ...notFoundRoute },
];
