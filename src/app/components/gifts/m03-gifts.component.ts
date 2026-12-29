import { Component } from '@angular/core';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import GiftIcon from '@hugeicons/core-free-icons/GiftIcon';
import { MODEL_03_ASSETS } from '../../constants/assets/m03.constant';
import { MODEL_03_INFO } from '../../constants/copy/m03.constant';

@Component({
  selector: 'app-m03-gifts',
  standalone: true,
  imports: [HugeiconsIconComponent],
  templateUrl: './m03-gifts.component.html',
})
export class M03GiftsComponent {
  readonly gifts = MODEL_03_INFO.gifts;
  readonly qr = MODEL_03_ASSETS.images.qr;
  readonly leaf = MODEL_03_ASSETS.images.leaf;
  readonly flourish = MODEL_03_ASSETS.images.flourish;
  readonly GiftIcon = GiftIcon;
}
