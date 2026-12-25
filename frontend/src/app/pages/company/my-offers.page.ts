import { Component } from '@angular/core';
import { PlaceholderComponent } from '../../shared/placeholder';

@Component({
  selector: 'app-my-offers-page',
  imports: [PlaceholderComponent],
  template: `<app-placeholder title="Mes offres" story="US-05" owner="Meriem" />`,
})
export class MyOffersPage {}
