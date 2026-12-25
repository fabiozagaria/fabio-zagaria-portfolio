import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { SkyEngineFactory } from '../../shared/sky/sky-engine';
import { IntelligenzaUmanaComponent } from './intelligenza-umana.component';

describe('IntelligenzaUmanaComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IntelligenzaUmanaComponent],
      providers: [
        provideRouter([]),
        {
          provide: SkyEngineFactory,
          useValue: {
            create: () => {
              throw new Error('no canvas in tests');
            },
          },
        },
      ],
    }).compileComponents();
  });

  it('presents the foundation and its early project directions', () => {
    const fixture = TestBed.createComponent(IntelligenzaUmanaComponent);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;
    const logo = element.querySelector<HTMLImageElement>('.c-iu__logo img');

    expect(element.querySelector('h1')?.textContent).toContain('Intelligenza Umana');
    expect(logo?.getAttribute('alt')).toContain('Intelligenza Umana');
    expect(element.textContent).toContain('laboratorio indipendente');
    expect(element.textContent).toContain('in esplorazione iniziale');
    expect(element.textContent).toContain('senza prodotti distribuiti');
    expect(element.querySelectorAll('.c-iu__list li')).toHaveLength(3);
    expect(element.textContent).not.toContain('sono state trasferite dall’account personale');
    expect(
      Array.from(element.querySelectorAll('h2'), (title) => title.textContent?.trim()),
    ).toEqual([
      'Che cos’è',
      'Perché esiste',
      'Come lavoriamo',
      'Cosa ci interessa',
      'A che punto siamo',
      'Community Discord',
      'Perché ha una pagina sua',
    ]);
    const externalLinks = Array.from(
      element.querySelectorAll<HTMLAnchorElement>('a[href^="https://"]'),
    );
    expect(externalLinks.map((link) => link.getAttribute('href'))).toEqual([
      'https://github.com/Intelligenza-Umana/iu-aegis',
      'https://github.com/Intelligenza-Umana/iu-agent-assurance',
      'https://github.com/Intelligenza-Umana/iu-signal',
      'https://github.com/Intelligenza-Umana',
      'https://github.com/Intelligenza-Umana/.github/blob/main/profile/README.md',
      'https://github.com/Intelligenza-Umana/intelligenza-umana',
      'https://github.com/Intelligenza-Umana/intelligenza-umana/blob/main/docs/PROJECT_REGISTRY.md',
      'https://discord.gg/Zt85ZYEXAA',
      'https://intelligenza-umana-web.vercel.app/',
    ]);
    const officialSite = element.querySelector<HTMLAnchorElement>(
      'a[href="https://intelligenza-umana-web.vercel.app/"]',
    );
    expect(officialSite?.classList.contains('c-btn--primary')).toBe(true);
    expect(officialSite?.closest('.c-iu__site')).toBeNull();
    const discordLink = element.querySelector<HTMLAnchorElement>(
      'a[href="https://discord.gg/Zt85ZYEXAA"]',
    );
    expect(discordLink?.textContent).toContain('Entra nel server Discord');
    expect(discordLink?.querySelector('img')?.getAttribute('src')).toBe(
      'assets/img/discord-symbol.svg',
    );
    for (const link of externalLinks) {
      expect(link.getAttribute('target')).toBe('_blank');
      expect(link.getAttribute('rel')).toContain('noopener');
    }
  });

  it('does not load an embedded frame', () => {
    const fixture = TestBed.createComponent(IntelligenzaUmanaComponent);
    fixture.detectChanges();
    expect((fixture.nativeElement as HTMLElement).querySelector('iframe')).toBeNull();
  });
});
