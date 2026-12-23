import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import {
  animate,
  state,
  style,
  transition,
  trigger,
} from '@angular/animations';
import { ENTRANCE_COPY } from '../../../../constants/copy/entrance.constant';
import { WEDDING_INFO } from '../../../../constants/identity/wedding.constant';
import { LetterPhase, NudgeState } from '../../../../interfaces/entrance-letter.types';

@Component({
  selector: 'app-entrance-letter',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './entrance-letter.component.html',
  styleUrl: './entrance-letter.component.css',
  animations: [
    trigger('panelLeft', [
      state('sealed', style({ transform: 'rotateY(0deg)' })),
      state('open', style({ transform: 'rotateY(-105deg)' })),
      transition(
        'sealed => open',
        animate('1600ms cubic-bezier(0.22, 0.61, 0.36, 1)'),
      ),
    ]),
    trigger('panelRight', [
      state('sealed', style({ transform: 'rotateY(0deg)' })),
      state('open', style({ transform: 'rotateY(105deg)' })),
      transition(
        'sealed => open',
        animate('1600ms cubic-bezier(0.22, 0.61, 0.36, 1)'),
      ),
    ]),
    trigger('actions', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(14px)' }),
        animate('480ms 720ms ease-out', style({ opacity: 1, transform: 'none' })),
      ]),
    ]),
  ],
})
export class EntranceLetterComponent {
  @Input() husbandName = '';
  @Input() wifeName = '';
  @Input() ready = false;
  @Output() accept = new EventEmitter<boolean>();

  phase: LetterPhase = 'sealed';
  nudge: NudgeState = 'idle';
  readonly copy = ENTRANCE_COPY;
  readonly dateLabel = WEDDING_INFO.dates.bannerDate;
  readonly reduceMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  get hint(): string {
    if (this.phase === 'open') {
      return this.copy.musicNote;
    }
    if (!this.ready) {
      return this.copy.preparing;
    }
    return this.copy.tapToOpen;
  }

  open(): void {
    if (!this.ready || this.phase !== 'sealed') {
      return;
    }
    this.phase = 'open';
  }

  onBackdrop(): void {
    if (!this.ready || this.phase !== 'sealed') {
      return;
    }
    this.nudge = 'shake';
  }

  onNudgeDone(): void {
    this.nudge = 'idle';
  }

  enter(withMusic: boolean): void {
    this.accept.emit(withMusic);
  }
}
