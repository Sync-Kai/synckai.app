import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MobileNotice } from '@domain/device';
import { StoreId, StoreLink } from '@domain/store';
import { DemoText, HeroText } from '@domain/translation';
import { DesktopOnlyNotice } from '@shared/ui/desktop-only-notice/desktop-only-notice';
import { Icon } from '@shared/ui/icon/icon';
import { StoreButtons } from '@shared/ui/store-buttons/store-buttons';
import { DemoPlayer } from '../demo-player/demo-player';

/** Héros, comme la première image du store : le ciel du couchant, une phrase, et la bulle de l'extension sur le lecteur. */
@Component({
  selector: 'sk-hero',
  imports: [RouterLink, Icon, StoreButtons, DesktopOnlyNotice, DemoPlayer],
  changeDetection: ChangeDetectionStrategy.OnPush,
  // Le ciel passe sous l'en-tête translucide.
  host: { class: 'sky sky-sunset -mt-header block overflow-clip pt-header' },
  template: `
    <div
      class="section-wrap grid grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] items-center gap-x-16 gap-y-12 py-[clamp(48px,8vw,112px)] max-[900px]:grid-cols-1"
    >
      <div>
        <h1 class="text-[clamp(44px,6vw,76px)]">{{ hero().title }}</h1>
        <p class="mt-6 max-w-[26em] text-xl leading-normal max-sm:text-lg">{{ hero().lead }}</p>
        @if (mobileNotice(); as notice) {
          <sk-desktop-only-notice class="mt-9" [notice]="notice" (share)="share.emit()" />
        } @else {
          <sk-store-buttons
            class="mt-9"
            [links]="stores()"
            [labels]="storeLabels()"
            [preferred]="preferred()"
          />
          <p class="mt-4 max-w-[34em] text-sm">{{ note() }}</p>
        }
        @if (whatsNew(); as badge) {
          <a
            [routerLink]="badge.route"
            class="mt-6 inline-flex items-center gap-2 text-sm font-extrabold underline-offset-4 hover:underline"
          >
            {{ badge.label }} · v{{ badge.version }}
            <sk-icon name="arrow" class="size-4" />
          </a>
        }
      </div>
      <sk-demo-player [text]="demo()" />
    </div>
  `,
})
export class Hero {
  readonly hero = input.required<HeroText>();
  /** Phrase sous les boutons, choisie par la page selon le navigateur du visiteur. */
  readonly note = input.required<string>();
  readonly demo = input.required<DemoText>();
  readonly stores = input.required<readonly StoreLink[]>();
  readonly storeLabels = input.required<Readonly<Record<StoreId, string>>>();
  readonly preferred = input.required<StoreId>();
  /** Dernière version de l'extension, vers la page des nouveautés. */
  readonly whatsNew = input<WhatsNewBadge | null>(null);
  /** Sur mobile, remplace les boutons d'installation et la phrase qui les suit. */
  readonly mobileNotice = input<MobileNotice | null>(null);
  readonly share = output();
}

export interface WhatsNewBadge {
  /** Étiquette (ex. « Nouveau »). */
  readonly label: string;
  readonly version: string;
  readonly route: readonly string[];
}
