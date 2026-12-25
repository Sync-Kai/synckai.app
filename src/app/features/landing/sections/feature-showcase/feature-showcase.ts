import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/** Une fonctionnalité prête à afficher : textes et chemin de la carte d'interface déjà résolus. */
export interface ShowcaseItem {
  readonly title: string;
  readonly text: string;
  readonly image: string;
}

/** Fonctionnalités principales, comme les images du store : un ciel, une phrase, la vraie interface en carte. Puis les autres. */
@Component({
  selector: 'sk-feature-showcase',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { id: 'features', class: 'section-wrap pt-28 max-[900px]:pt-20' },
  template: `
    <h2>{{ title() }}</h2>
    @for (item of items(); track item.image; let i = $index) {
      <article
        class="sky mt-8 grid overflow-clip grid-cols-[minmax(0,0.75fr)_minmax(0,1fr)] gap-x-10 gap-y-8 rounded-(--radius-block) p-[clamp(24px,5vw,64px)] max-[900px]:grid-cols-1"
        [class]="skies[i % skies.length]"
      >
        <div>
          <h3 class="text-[clamp(32px,4.4vw,54px)]">{{ item.title }}</h3>
          <p class="mt-5 max-w-[22em] text-xl leading-normal max-sm:text-lg">{{ item.text }}</p>
        </div>
        <!-- Cadre à la taille de la plus haute carte : rien ne bouge au chargement, la carte se cale en bas. -->
        <div class="flex aspect-[1340/1128] items-end">
          <img
            [src]="item.image"
            [alt]="item.title"
            loading="lazy"
            decoding="async"
            class="h-auto w-full rounded-[26px] shadow-float max-[900px]:rounded-2xl"
          />
        </div>
      </article>
    }
    <h3 class="mt-20">{{ moreTitle() }}</h3>
    <ul class="mt-5 grid list-none grid-cols-2 gap-x-14 p-0 max-[900px]:grid-cols-1">
      @for (line of more(); track line) {
        <li class="border-t border-line py-4 font-bold">{{ line }}</li>
      }
    </ul>
  `,
})
export class FeatureShowcase {
  readonly title = input.required<string>();
  readonly items = input.required<readonly ShowcaseItem[]>();
  readonly moreTitle = input.required<string>();
  readonly more = input.required<readonly string[]>();

  /** Dans l'ordre des images 2 à 5 du store : du crépuscule au matin. */
  protected readonly skies = ['sky-dusk', 'sky-night', 'sky-dawn', 'sky-morning'];
}
