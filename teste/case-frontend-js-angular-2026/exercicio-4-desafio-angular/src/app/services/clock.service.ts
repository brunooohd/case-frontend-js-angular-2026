import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ClockService {
  // TODO 1: Substituir por um stream RxJS baseado em intervalo de 1 segundo que:
  // - Emita imediatamente o valor inicial
  // - Formate a hora atual (HH:mm:ss)
  // - Compartilhe a mesma execução entre todos os inscritos (shareReplay)
  readonly currentTime$: Observable<string> = of('--:--:--');
}
