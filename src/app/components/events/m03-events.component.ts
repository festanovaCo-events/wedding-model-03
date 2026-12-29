import { Component } from '@angular/core';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import ChurchIcon from '@hugeicons/core-free-icons/ChurchIcon';
import UserGroupIcon from '@hugeicons/core-free-icons/UserGroupIcon';
import { MODEL_03_ASSETS } from '../../constants/assets/m03.constant';
import { MODEL_03_INFO } from '../../constants/copy/m03.constant';
import { MODEL_03_IDENTITY } from '../../constants/identity/m03.constant';
import { MODEL_03_TIMELINE_ICONS } from '../../constants/icons/m03-timeline-icons.constant';

@Component({
  selector: 'app-m03-events',
  standalone: true,
  imports: [HugeiconsIconComponent],
  templateUrl: './m03-events.component.html',
})
export class M03EventsComponent {
  readonly info = MODEL_03_INFO;
  readonly identity = MODEL_03_IDENTITY;
  readonly assets = MODEL_03_ASSETS;
  readonly ChurchIcon = ChurchIcon;
  readonly UserGroupIcon = UserGroupIcon;
  readonly timeline = MODEL_03_IDENTITY.timeline.map((item) => ({
    time: item.time,
    icon: item.icon,
    label: MODEL_03_INFO.timeline[item.icon],
  }));
  readonly timelineIcons = MODEL_03_TIMELINE_ICONS;
}
