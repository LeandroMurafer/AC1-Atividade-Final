import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home';
import { ProdutosComponent } from './components/produtos/produtos';
import { SobreComponent } from './components/sobre/sobre';
import { ProdutoDetalheComponent } from './components/produto-detalhe/produto-detalhe';

export const routes: Routes = [
  { path: 'home', component: HomeComponent },
  { path: 'produtos', component: ProdutosComponent },
  { path: 'sobre', component: SobreComponent },
  { path: 'produto-detalhe/:id', component: ProdutoDetalheComponent },
  { path: '', redirectTo: '/home', pathMatch: 'full' }
];