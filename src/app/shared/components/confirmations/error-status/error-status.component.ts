import { Component } from '@angular/core';
import { MODEL_03_INFO } from '../../../../constants/m03-info';

@Component({
  selector: 'app-error-status',
  standalone: true,
  templateUrl: './error-status.component.html',
})
export class ErrorStatusComponent {
  readonly content = MODEL_03_INFO.rsvp.responded.error;
}
