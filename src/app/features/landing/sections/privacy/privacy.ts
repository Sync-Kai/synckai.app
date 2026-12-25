import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { PrivacyText } from '@domain/translation';
import { ExternalLink } from '@shared/ui/external-link/external-link';
import { Icon } from '@shared/ui/icon/icon';

@Component({
  selector: 'sk-privacy',
  imports: [Icon, ExternalLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { id: 'privacy', class: 'section-wrap pt-28 max-[900px]:pt-20' },
  template: `
    <div
      class="grid grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] gap-x-16 gap-y-5 max-[900px]:grid-cols-1"
    >
      <h2>{{ text().title }}</h2>
      <div>
        <p class="text-xl leading-normal max-sm:text-lg">{{ text().text }}</p>
        <ul class="mt-6 list-none space-y-2.5 p-0">
          @for (point of text().points; track point) {
            <li class="flex items-center gap-2.5 font-bold">
              <sk-icon name="check" class="size-5" />
              <span>{{ point }}</span>
            </li>
          }
        </ul>
        <a
          skExternal
          [href]="policyUrl()"
          class="mt-6 inline-block font-extrabold underline underline-offset-4"
          >{{ text().link }}</a
        >
      </div>
    </div>
  `,
})
export class Privacy {
  readonly text = input.required<PrivacyText>();
  readonly policyUrl = input.required<string>();
}
