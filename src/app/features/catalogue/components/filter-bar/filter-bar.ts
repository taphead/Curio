import { Component, input, output } from '@angular/core';
import { ArtMovement } from '../../../../core/models/artwork.model';

export type MovementFilter = 'All' | ArtMovement;

@Component({
  selector: 'app-filter-bar',
  templateUrl: './filter-bar.html',
  styleUrl: './filter-bar.css',
})
export class FilterBar {
  readonly searchQuery = input.required<string>();
  readonly selectedMovement = input.required<MovementFilter>();
  readonly resultCount = input.required<number>();

  readonly searchChange = output<string>();
  readonly movementChange = output<MovementFilter>();

  protected readonly movements: MovementFilter[] = [
    'All',
    'Renaissance',
    'Baroque',
    'Romanticism',
    'Impressionism',
    'Post-Impressionism',
    'Modernism',
    'Contemporary',
  ];

  protected onSearchInput(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.searchChange.emit(value);
  }
}
