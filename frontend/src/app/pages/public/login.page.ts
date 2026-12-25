import { Component } from '@angular/core';
import { PlaceholderComponent } from '../../shared/placeholder';

@Component({
  selector: 'app-login-page',
  imports: [PlaceholderComponent],
  template: `<app-placeholder title="Connexion" story="US-01" owner="Meriem" />`,
})
export class LoginPage {}
