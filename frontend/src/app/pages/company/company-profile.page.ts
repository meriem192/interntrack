import { Component } from '@angular/core';
import { PlaceholderComponent } from '../../shared/placeholder';

@Component({
  selector: 'app-company-profile-page',
  imports: [PlaceholderComponent],
  template: `<app-placeholder title="Profil entreprise" story="US-03" owner="Yassine" />`,
})
export class CompanyProfilePage {}
