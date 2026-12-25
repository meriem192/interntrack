import { Component } from '@angular/core';
import { PlaceholderComponent } from '../../shared/placeholder';

@Component({
  selector: 'app-my-cvs-page',
  imports: [PlaceholderComponent],
  template: `<app-placeholder title="Mes CV" story="US-06" owner="Meriem" />`,
})
export class MyCvsPage {}
