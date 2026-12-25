import { TranslatePipe, PortfolioDatePipe } from '../../core/translate.pipe';
import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import type { PortfolioLatestUpdate } from '../../data/projects.data';

/**
 * «Ultimo aggiornamento» di una card: una riga per repository, con chip colorato
 * (Frontend, API, Backend, Plugin o Repository), tag, messaggio e hash del commit reale.
 * Le card senza `items` mostrano ancora il riepilogo testuale.
 */
@Component({
  imports: [TranslatePipe, PortfolioDatePipe],
  selector: 'app-project-update',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="c-project-update"
      role="group"
      [attr.aria-label]="'Ultimo aggiornamento' | translate"
    >
      <p class="c-project-update__meta">
        <strong>{{ 'Ultimo aggiornamento' | translate }}</strong>
        <time [attr.datetime]="update().datetime">{{
          update().datetime | portfolioDate: update().dateLabel
        }}</time>
        @if (update().version; as version) {
          <span>v{{ version }}</span>
        }
      </p>
      @if (update().items; as items) {
        <ol class="c-update-items">
          @for (item of items; track item.url; let i = $index) {
            <li class="c-update-item" [attr.data-kind]="item.kind" [style.--i]="i">
              <div class="c-update-item__head">
                <span class="c-update-item__chip">{{ item.kind }}</span>
                @if (item.version; as version) {
                  <code class="c-update-item__version">{{ version }}</code>
                }
                <span class="c-update-item__date">{{ null | portfolioDate: item.dateLabel }}</span>
              </div>
              <p class="c-update-item__message">{{ item.message }}</p>
              @if (item.note; as note) {
                <p class="c-update-item__note">{{ note | translate }}</p>
              }
              <a
                class="c-update-item__commit"
                [href]="item.url"
                target="_blank"
                rel="noopener noreferrer"
                [attr.aria-label]="
                  'Commit {0} di {1} su GitHub (apre una nuova scheda)'
                    | translate: item.hash : item.kind
                "
              >
                Commit <code>{{ item.hash }}</code>
              </a>
              @if (item.release; as release) {
                <a
                  class="c-update-item__commit"
                  [href]="release.url"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {{ 'Ultima release' | translate }} <code>{{ release.name }}</code>
                </a>
              }
              @if (item.versionTag; as tag) {
                <a
                  class="c-update-item__commit"
                  [href]="tag.url"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {{ 'Tag di versione' | translate }} <code>{{ tag.name }}</code>
                </a>
              }
            </li>
          }
        </ol>
      } @else {
        @if (update().summary; as summary) {
          <p class="c-project-update__summary">{{ summary | translate }}</p>
        }
        @if (update().sources; as sources) {
          <div
            class="c-project-update__sources"
            role="group"
            [attr.aria-label]="'Fonti dell’aggiornamento' | translate"
          >
            @for (source of sources; track source.url) {
              <a [href]="source.url" target="_blank" rel="noopener noreferrer">
                {{ source.label | translate }}
              </a>
            }
          </div>
        }
      }
    </div>
  `,
})
export class ProjectUpdateComponent {
  readonly update = input.required<PortfolioLatestUpdate>();
}
