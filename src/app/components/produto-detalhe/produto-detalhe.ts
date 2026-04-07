import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-produto-detalhe',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './produto-detalhe.html'
})
export class ProdutoDetalheComponent implements OnInit {
  produto: any;

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    // Captura o ID da rota
    const id = Number(this.route.snapshot.paramMap.get('id'));

    // Lista mockada para simular a busca pelo ID
    const lista = [
      { id: 1, nome: 'Teclado Mecânico', preco: 250.00, descricao: 'RGB, Switch Blue.', emEstoque: true },
      { id: 2, nome: 'Mouse Gamer', preco: 120.00, descricao: '12000 DPI, Lateral emborrachada.', emEstoque: false },
      { id: 3, nome: 'Monitor 24"', preco: 950.00, descricao: 'Full HD, 144Hz.', emEstoque: true },
      { id: 4, nome: 'Headset 7.1', preco: 180.00, descricao: 'Som surround, Microfone com noise canceling.', emEstoque: true }
    ];

    this.produto = lista.find(p => p.id === id);
  }
  // No seu produto-detalhe.ts, adicione este método dentro da classe:
voltar() {
  window.history.back();
}
}