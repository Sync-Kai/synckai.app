import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { TextBlock } from '@domain/translation';

/** Les étapes d'installation : une vraie séquence, d'où la numérotation. */
@Component({
  selector: 'sk-how-it-works',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { id: 'how', class: 'section-wrap pt-28 max-[900px]:pt-20' },
  template: `
    <h2>{{ title() }}</h2>
    <ol
      class="mt-10 grid list-none grid-cols-3 gap-10 p-0 max-[900px]:grid-cols-1 max-[900px]:gap-7"
    >
      @for (step of steps(); track step.title; let i = $index) {
        <li class="flex gap-4">
          <span class="text-[40px] leading-none font-extrabold text-field" aria-hidden="true">{{
            i + 1
          }}</span>
          <div>
            <h3>{{ step.title }}</h3>
            <p class="mt-1.5 text-muted">{{ step.text }}</p>
          </div>
        </li>
      }
    </ol>
  `,
})
export class HowItWorks {
  readonly title = input.required<string>();
  readonly steps = input.required<readonly TextBlock[]>();
}
