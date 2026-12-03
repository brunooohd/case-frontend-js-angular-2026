import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  OnDestroy,
  OnInit,
  Output,
} from '@angular/core';

@Component({
  selector: 'app-countdown-label',
  standalone: true,
  templateUrl: './countdown-label.component.html',
  styleUrl: './countdown-label.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CountdownLabelComponent implements OnInit, OnDestroy {
  @Input({ required: true }) id!: number;
  @Output() remove = new EventEmitter<number>();

  formattedTime = '01:00';

  // TODO 2: Criar um Subject de destruição (ou Subscription) e iniciar
  // uma contagem regressiva de 300 segundos (5 minutos) no ngOnInit usando RxJS.
  // Lembre-se de atualizar a view corretamente com ChangeDetectionStrategy

  ngOnInit(): void {
    // TODO: Iniciar stream RxJS da contagem regressiva
  }

  ngOnDestroy(): void {
    // TODO: Garantir que o stream RxJS seja encerrado para evitar memory leak
  }
}
