import { TranslatePipe, PortfolioDatePipe } from '../../core/translate.pipe';
import { RichTextPipe } from '../../shared/rich-text/rich-text.pipe';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  ElementRef,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { LanguageService } from '../../core/language.service';
import { CV_DOCUMENTS } from '../../data/cv.data';
import { SkyComponent } from '../../shared/sky/sky.component';

const MESSAGE_VISIBLE_MS = 5000;

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [TranslatePipe, PortfolioDatePipe, RichTextPipe, SkyComponent],
  templateUrl: './contact.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactComponent {
  readonly email = 'zagariafabio1999@gmail.com';
  /** Link e data vengono da `cv.data.ts`: l'unico posto da aggiornare a ogni nuovo CV. */
  protected readonly language = inject(LanguageService);
  protected readonly cvDocument = computed(() => CV_DOCUMENTS[this.language.current()]);
  /** Discord non ha un URL di profilo per nome utente: la scheda copia il nome negli appunti. */
  readonly discordUser = 'zaghy_dev';
  readonly copyMessage = signal('');
  readonly discordMessage = signal('');

  private readonly address = viewChild.required<ElementRef<HTMLElement>>('address');
  private readonly discord = viewChild.required<ElementRef<HTMLElement>>('discord');
  private timer: ReturnType<typeof setTimeout> | undefined;
  private discordTimer: ReturnType<typeof setTimeout> | undefined;

  constructor() {
    inject(DestroyRef).onDestroy(() => {
      clearTimeout(this.timer);
      clearTimeout(this.discordTimer);
    });
  }

  /**
   * Il pulsante «Scrivimi» apre il programma di posta, che chi usa un webmail non ha: per questo
   * l'indirizzo si può anche copiare. Se il browser rifiuta l'accesso agli appunti, l'indirizzo
   * viene selezionato e un messaggio spiega come finire a mano.
   */
  async copyEmail(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.email);
      this.say('Indirizzo copiato');
    } catch {
      this.selectAddress();
      this.say('Non sono riuscito a copiare: ho selezionato l’indirizzo, copialo a mano');
    }
  }

  /** Come per l'email: se gli appunti sono negati, il nome utente viene selezionato. */
  async copyDiscord(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.discordUser);
      this.sayDiscord('Nome utente copiato');
    } catch {
      this.select(this.discord().nativeElement);
      this.sayDiscord('Non sono riuscito a copiare: ho selezionato il nome, copialo a mano');
    }
  }

  private selectAddress(): void {
    this.select(this.address().nativeElement);
  }

  private select(element: HTMLElement): void {
    const selection = window.getSelection();
    if (!selection) return;
    const range = document.createRange();
    range.selectNodeContents(element);
    selection.removeAllRanges();
    selection.addRange(range);
  }

  private sayDiscord(message: string): void {
    this.discordMessage.set(message);
    clearTimeout(this.discordTimer);
    this.discordTimer = setTimeout(() => this.discordMessage.set(''), MESSAGE_VISIBLE_MS);
  }

  private say(message: string): void {
    this.copyMessage.set(message);
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.copyMessage.set(''), MESSAGE_VISIBLE_MS);
  }
}
