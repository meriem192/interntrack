import { Component } from '@angular/core';
import { PlaceholderComponent } from '../../shared/placeholder';

@Component({
  selector: 'app-offer-detail-page',
  imports: [PlaceholderComponent],
  template: `<app-placeholder title="Détail d'une offre" story="US-07" owner="Meriem" />`,
})
export class OfferDetailPage {}
