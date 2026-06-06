import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-calculadora',
  imports: [FormsModule],
  templateUrl: './calculadora.html',
  styleUrl: './calculadora.css',
  standalone: true
})
export class CalculadoraComponent {

  dataNascimento = '';
  resultado = '';
  idadeCalculada: number | null = null;

  calcular(): void {

    if (!this.dataNascimento) {
      this.resultado = 'Informe uma data de nascimento';
      this.idadeCalculada = null;
      return;
    }

    const nascimento = new Date(this.dataNascimento);
    const hoje = new Date();

    let idade =
      hoje.getFullYear() -
      nascimento.getFullYear();

    if (
      hoje.getMonth() < nascimento.getMonth() ||
      (
        hoje.getMonth() === nascimento.getMonth() &&
        hoje.getDate() < nascimento.getDate()
      )
    ) {
      idade--;
    }

    this.idadeCalculada = idade;

    this.resultado =
      idade >= 18
        ? `Você tem ${idade} anos e é MAIOR de idade`
        : `Você tem ${idade} anos e é MENOR de idade`;
  }
}
