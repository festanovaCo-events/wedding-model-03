import { Component } from '@angular/core';
import { MODEL_03_INFO } from '../../../../constants/m03-info';

@Component({
  selector: 'app-declined-status',
  standalone: true,
  templateUrl: './declined-status.component.html',
})
export class DeclinedStatusComponent {
  readonly content = MODEL_03_INFO.rsvp.responded.declined;
}
