import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class HomeComponent {
  // Propriedade booleana solicitada
  showBanner: boolean = true;

  toggleBanner() {
    this.showBanner = !this.showBanner;
  }
}