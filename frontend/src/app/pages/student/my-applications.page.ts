import { Component } from '@angular/core';
import { PlaceholderComponent } from '../../shared/placeholder';

@Component({
  selector: 'app-my-applications-page',
  imports: [PlaceholderComponent],
  template: `<app-placeholder title="Mes candidatures" story="US-09" owner="Yassine" />`,
})
export class MyApplicationsPage {}
