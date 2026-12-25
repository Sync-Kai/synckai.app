import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { FaqItem } from '@domain/translation';

/** Questions fréquentes, en accordéon natif (<details>) : fonctionne sans JavaScript. */
@Component({
  selector: 'sk-faq',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { id: 'faq', class: 'section-wrap pt-28 max-[900px]:pt-20' },
  styles: `
    summary::-webkit-details-marker {
      display: none;
    }
    summary::after {
      content: '';
      position: absolute;
      right: 6px;
      top: 50%;
      width: 10px;
      height: 10px;
      margin-top: -7px;
      border-right: 2.5px solid var(--color-muted);
      border-bottom: 2.5px solid var(--color-muted);
      transform: rotate(45deg);
      transition: transform 0.2s;
    }
    details[open] summary::after {
      transform: rotate(-135deg);
      margin-top: -2px;
    }
  `,
  template: `
    <div
      class="grid grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] gap-x-16 gap-y-5 max-[900px]:grid-cols-1"
    >
      <h2>{{ title() }}</h2>
      <div>
        @for (item of items(); track item.q) {
          <details class="border-b border-line">
            <summary class="relative cursor-pointer list-none py-5 pr-10 text-lg font-extrabold">
              {{ item.q }}
            </summary>
            <p class="pb-[22px] text-muted">{{ item.a }}</p>
          </details>
        }
      </div>
    </div>
  `,
})
export class Faq {
  readonly title = input.required<string>();
  readonly items = input.required<readonly FaqItem[]>();
}
