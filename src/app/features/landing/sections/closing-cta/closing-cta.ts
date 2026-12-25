import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { MobileNotice } from '@domain/device';
import { StoreId, StoreLink } from '@domain/store';
import { CtaText } from '@domain/translation';
import { DesktopOnlyNotice } from '@shared/ui/desktop-only-notice/desktop-only-notice';
import { StoreButtons } from '@shared/ui/store-buttons/store-buttons';

/** Appel final, sous le même ciel que le héros. */
@Component({
  selector: 'sk-closing-cta',
  imports: [StoreButtons, DesktopOnlyNotice],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'section-wrap py-28 max-[900px]:py-20' },
  template: `
    <div
      class="sky sky-sunset rounded-(--radius-block) px-[clamp(24px,5vw,64px)] py-[clamp(56px,8vw,96px)] text-center"
    >
      <h2 class="mx-auto max-w-[14em]">{{ text().title }}</h2>
      @if (mobileNotice(); as notice) {
        <sk-desktop-only-notice class="mx-auto mt-9" [notice]="notice" (share)="share.emit()" />
      } @else {
        <sk-store-buttons
          class="mt-9 justify-center"
          [links]="stores()"
          [labels]="storeLabels()"
          [preferred]="preferred()"
        />
      }
    </div>
  `,
})
export class ClosingCta {
  readonly text = input.required<CtaText>();
  readonly stores = input.required<readonly StoreLink[]>();
  readonly storeLabels = input.required<Readonly<Record<StoreId, string>>>();
  readonly preferred = input.required<StoreId>();
  /** Sur mobile, remplace les boutons d'installation. */
  readonly mobileNotice = input<MobileNotice | null>(null);
  readonly share = output();
}
