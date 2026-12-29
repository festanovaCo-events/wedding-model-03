import { Component, Input } from '@angular/core';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import Alert02Icon from '@hugeicons/core-free-icons/Alert02Icon';
import CalendarRemove01Icon from '@hugeicons/core-free-icons/CalendarRemove01Icon';
import { EXPIRED_INVITATION_COPY } from '../../constants/copy/expired-invitation.constant';

@Component({
  selector: 'app-expired-banner',
  standalone: true,
  imports: [HugeiconsIconComponent],
  templateUrl: './expired-banner.component.html',
  styleUrl: './expired-banner.component.css',
})
export class ExpiredBannerComponent {
  readonly copy = EXPIRED_INVITATION_COPY;
  readonly CalendarRemove01Icon = CalendarRemove01Icon;
  readonly Alert02Icon = Alert02Icon;
  @Input({ required: true }) deadline!: string;
}
