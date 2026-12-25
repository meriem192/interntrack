import { Component } from '@angular/core';
import { PlaceholderComponent } from '../../shared/placeholder';

@Component({
  selector: 'app-notifications-page',
  imports: [PlaceholderComponent],
  template: `<app-placeholder title="Notifications" story="US-13" owner="Yassine" />`,
})
export class NotificationsPage {}
