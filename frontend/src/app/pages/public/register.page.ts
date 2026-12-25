import { Component } from '@angular/core';
import { PlaceholderComponent } from '../../shared/placeholder';

@Component({
  selector: 'app-register-page',
  imports: [PlaceholderComponent],
  template: `<app-placeholder title="Inscription" story="US-01" owner="Meriem" />`,
})
export class RegisterPage {}
