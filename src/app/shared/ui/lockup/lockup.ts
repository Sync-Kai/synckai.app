import { ChangeDetectionStrategy, Component } from '@angular/core';

/** Logo : Kai et « SyncKai ». */
@Component({
  selector: 'sk-lockup',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'inline-flex items-center gap-2.5' },
  template: `
    <img src="assets/kai-icon.svg" alt="" width="32" height="32" class="size-8 max-sm:size-7" />
    <span class="text-[21px] leading-none font-extrabold tracking-[-0.02em] text-ink">SyncKai</span>
  `,
})
export class Lockup {}
