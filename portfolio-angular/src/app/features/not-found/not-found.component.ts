import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { TranslatePipe } from '../../core/translate.pipe';
import { SkyComponent } from '../../shared/sky/sky.component';

/**
 * Pagina mostrata per gli indirizzi che non esistono. Vercel risponde 404 con la shell
 * dell'app (vedi `vercel.json`), il router arriva qui e la strategia SEO marca la pagina `noindex`.
 */
@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [TranslatePipe, RouterLink, SkyComponent],
  templateUrl: './not-found.component.html',
  styleUrl: './not-found.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotFoundComponent {
  /** Percorso richiesto, senza query e frammento: l'interpolazione Angular lo mostra come testo. */
  protected readonly requestedPath = inject(Router).url.split(/[?#]/)[0];
}
