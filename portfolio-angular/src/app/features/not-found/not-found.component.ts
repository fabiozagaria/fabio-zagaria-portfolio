import { afterNextRender, ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter } from 'rxjs';
import { NOT_FOUND_BUILD_PATH } from '../../core/portfolio-url-serializer';
import { TranslatePipe } from '../../core/translate.pipe';
import { SkyComponent } from '../../shared/sky/sky.component';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [TranslatePipe, RouterLink, SkyComponent],
  templateUrl: './not-found.component.html',
  styleUrl: './not-found.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotFoundComponent {
  private readonly router = inject(Router);
  protected readonly requestedPath = signal('');

  constructor() {
    // Il documento statico è condiviso tra tutte le 404. L'indirizzo arriva dal browser.
    afterNextRender(() => this.showPath(this.router.url));
    this.router.events
      .pipe(
        filter((event) => event instanceof NavigationEnd),
        takeUntilDestroyed(),
      )
      .subscribe((event) => this.showPath(event.urlAfterRedirects));
  }

  private showPath(url: string): void {
    const path = url.split(/[?#]/)[0];
    this.requestedPath.set(path === `/${NOT_FOUND_BUILD_PATH}` ? '' : path);
  }
}
