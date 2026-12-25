import { Component, input } from '@angular/core';

// Page vide affichée tant que la fonctionnalité n'est pas développée.
@Component({
  selector: 'app-placeholder',
  template: `
    <section>
      <h1>{{ title() }}</h1>
      <p>À développer : <strong>{{ story() }}</strong> — responsable : <strong>{{ owner() }}</strong></p>
    </section>
  `,
})
export class PlaceholderComponent {
  readonly title = input.required<string>();
  readonly story = input.required<string>();
  readonly owner = input.required<string>();
}
