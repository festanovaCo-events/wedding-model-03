import { Component } from '@angular/core';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import Bus01Icon from '@hugeicons/core-free-icons/Bus01Icon';
import Camera01Icon from '@hugeicons/core-free-icons/Camera01Icon';
import Hotel01Icon from '@hugeicons/core-free-icons/Hotel01Icon';
import { MODEL_03_ASSETS } from '../../constants/assets/m03.constant';
import { MODEL_03_INFO } from '../../constants/copy/m03.constant';
import { MODEL_03_IDENTITY } from '../../constants/identity/m03.constant';

@Component({
  selector: 'app-m03-closing',
  standalone: true,
  imports: [HugeiconsIconComponent],
  templateUrl: './m03-closing.component.html',
})
export class M03ClosingComponent {
  readonly info = MODEL_03_INFO;
  readonly identity = MODEL_03_IDENTITY;
  readonly assets = MODEL_03_ASSETS;
  readonly Bus01Icon = Bus01Icon;
  readonly Hotel01Icon = Hotel01Icon;
  readonly Camera01Icon = Camera01Icon;
}
