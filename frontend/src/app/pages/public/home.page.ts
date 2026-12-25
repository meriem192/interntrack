import { Component } from '@angular/core';
import { PlaceholderComponent } from '../../shared/placeholder';

@Component({
  selector: 'app-home-page',
  imports: [PlaceholderComponent],
  template: `<app-placeholder title="Offres de stage" story="US-07" owner="Meriem" />`,
})
export class HomePage {}
