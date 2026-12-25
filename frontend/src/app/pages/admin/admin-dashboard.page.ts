import { Component } from '@angular/core';
import { PlaceholderComponent } from '../../shared/placeholder';

@Component({
  selector: 'app-admin-dashboard-page',
  imports: [PlaceholderComponent],
  template: `<app-placeholder title="Tableau de bord administrateur" story="US-16" owner="Yassine" />`,
})
export class AdminDashboardPage {}
