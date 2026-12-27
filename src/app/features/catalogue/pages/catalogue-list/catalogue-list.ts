import { Component, computed, inject, signal } from '@angular/core';
import { ArtworkService } from '../../../../core/services/artwork.service';
import { FilterBar, MovementFilter } from '../../components/filter-bar/filter-bar';
import { ArtworkCard } from '../../components/artwork-card/artwork-card';

@Component({
  selector: 'app-catalogue-list',
  imports: [ArtworkCard, FilterBar],
  templateUrl: './catalogue-list.html',
  styleUrl: './catalogue-list.css',
})
export class CatalogueList {
  protected readonly artworkService = inject(ArtworkService);

  protected readonly searchQuery = signal('');
  protected readonly selectedMovement = signal<MovementFilter>('All');

  protected readonly filteredArtworks = computed(() => {
    const query = this.searchQuery().trim().toLowerCase();
    const movement = this.selectedMovement();

    return this.artworkService.artworks().filter((art) => {
      const matchesMovement = movement === 'All' || art.movement === movement;
      const matchesQuery =
        !query ||
        art.title.toLowerCase().includes(query) ||
        art.artist.toLowerCase().includes(query) ||
        art.museum.toLowerCase().includes(query);

      return matchesMovement && matchesQuery;
    });
  });

  protected resetFilters(): void {
    this.searchQuery.set('');
    this.selectedMovement.set('All');
  }
}
