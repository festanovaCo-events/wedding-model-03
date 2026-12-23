import { Component } from '@angular/core';
import { MODEL_03_ASSETS } from '../../constants/assets/m03.constant';
import { MODEL_03_INFO } from '../../constants/copy/m03.constant';
import { MODEL_03_IDENTITY } from '../../constants/identity/m03.constant';
import { M03MusicPlayerComponent } from '../music-player/m03-music-player.component';

@Component({
  selector: 'app-m03-hero',
  standalone: true,
  imports: [M03MusicPlayerComponent],
  templateUrl: './m03-hero.component.html',
})
export class M03HeroComponent {
  readonly info = MODEL_03_INFO;
  readonly identity = MODEL_03_IDENTITY;
  readonly assets = MODEL_03_ASSETS;
}
