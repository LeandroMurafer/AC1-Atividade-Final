import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; // Importante para *ngIf e *ngFor
import { Router } from '@angular/router';

@Component({
  selector: 'app-produtos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './produtos.html',
  styleUrl: './produtos.css'
})
export class ProdutosComponent {
  // Array de produtos solicitado
  produtos = [
  
  ];

  constructor(private router: Router) {}

  irParaDetalhes(id: number) {
    this.router.navigate(['/produto-detalhe', id]);
  }
}