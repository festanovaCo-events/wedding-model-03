import { Component, Input } from '@angular/core';
import { MODEL_03_INFO } from '../../../../constants/m03-info';
import type { InvitationInfoResponse } from '../../../interfaces/invitation.interface';
import {
  confirmedGuestNamesFromInvitation,
  formatGuestIndex,
} from '../../../utils/invitation-guests';

@Component({
  selector: 'app-confirmation-status',
  standalone: true,
  templateUrl: './confirmation-status.component.html',
})
export class ConfirmationStatusComponent {
  @Input() invitationData: InvitationInfoResponse | null = null;

  readonly content = MODEL_03_INFO.rsvp.responded.confirmed;

  get confirmedGuestNames(): string[] {
    return confirmedGuestNamesFromInvitation(this.invitationData);
  }

  guestIndex(value: number): string {
    return formatGuestIndex(value);
  }
}
