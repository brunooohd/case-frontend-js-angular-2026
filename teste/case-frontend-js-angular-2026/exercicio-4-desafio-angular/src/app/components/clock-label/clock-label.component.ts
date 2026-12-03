import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  Output,
  inject,
} from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { ClockService } from '../../services/clock.service';

@Component({
  selector: 'app-clock-label',
  standalone: true,
  imports: [AsyncPipe],
  templateUrl: './clock-label.component.html',
  styleUrl: './clock-label.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ClockLabelComponent {
  @Input({ required: true }) id!: number;
  @Output() remove = new EventEmitter<number>();

  private readonly clockService = inject(ClockService);

  // TODO 3: Expor o observable sincronizado do ClockService para o template
  readonly currentTime$ = this.clockService.currentTime$;
}
