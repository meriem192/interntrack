import { Component } from '@angular/core';
import { PlaceholderComponent } from '../../shared/placeholder';

@Component({
  selector: 'app-student-profile-page',
  imports: [PlaceholderComponent],
  template: `<app-placeholder title="Mon profil étudiant" story="US-02" owner="Meriem" />`,
})
export class StudentProfilePage {}
