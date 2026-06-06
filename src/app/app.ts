import { Component, signal } from '@angular/core';
import { CalculadoraComponent } from './components/calculadora.component/calculadora.component';

@Component({
  selector: 'app-root',
  imports: [CalculadoraComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('maioroumenor');
}
