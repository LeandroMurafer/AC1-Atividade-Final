import { Component } from '@angular/core'; // Component vem do core
import { CommonModule } from '@angular/common'; // CommonModule vem do common
@Component({
  selector: 'app-sobre',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './sobre.html',
  styleUrl: './sobre.css'
})
export class SobreComponent {
  // Você pode adicionar variáveis aqui se quiser deixar o HTML dinâmico
  nomeAluno: string = 'Seu Nome Completo';
  raAluno: string = '1234567-8';
}