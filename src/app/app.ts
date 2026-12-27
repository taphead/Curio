import { Component, signal } from '@angular/core';
import { CatalogueList } from './features/catalogue/pages/catalogue-list/catalogue-list';

@Component({
  imports: [CatalogueList],
  selector: 'app-root',
  // styleUrl: './app.css',
  template: `<app-catalogue-list />`,
})
export class App {
  protected readonly title = signal('Curio');
}
