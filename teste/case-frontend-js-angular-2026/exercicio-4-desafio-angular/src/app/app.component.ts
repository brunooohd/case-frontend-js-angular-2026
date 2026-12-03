import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CountdownLabelComponent } from './components/countdown-label/countdown-label.component';
import { ClockLabelComponent } from './components/clock-label/clock-label.component';

export interface WidgetItem {
  id: number;
  type: 'countdown' | 'clock';
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CountdownLabelComponent, ClockLabelComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent {
  items: WidgetItem[] = [];
  private nextId = 1;

  // TODO 4: Implementar métodos para adicionar itens ('countdown' e 'clock')
  // e remover um item pelo id sem recriar os componentes existentes.
  addCountdown(): void {
    // TODO
  }

  addCurrentTime(): void {
    // TODO
  }

  removeItem(id: number): void {
    // TODO
  }
}
