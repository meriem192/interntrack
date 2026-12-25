import { Component } from '@angular/core';
import { PlaceholderComponent } from '../../shared/placeholder';

@Component({
  selector: 'app-favorites-page',
  imports: [PlaceholderComponent],
  template: `<app-placeholder title="Mes favoris" story="US-14" owner="Meriem" />`,
})
export class FavoritesPage {}
