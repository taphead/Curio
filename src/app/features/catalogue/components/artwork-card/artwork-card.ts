import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { StatusBadge } from '../../../../shared/components/status-badge/status-badge';
import { Artwork } from '../../../../core/models/artwork.model';
import { StarRatingPipe } from '../../../../shared/pipes/star-rating-pipe';

@Component({
  selector: 'app-artwork-card',
  imports: [RouterLink, StatusBadge, StarRatingPipe],
  templateUrl: './artwork-card.html',
  styleUrl: './artwork-card.css',
})
export class ArtworkCard {
  readonly artwork = input.required<Artwork>();

  // protected readonly stars = computed(() => {
  //   const rating = this.artwork().rating;
  //   return '★'.repeat(rating) + '☆'.repeat(5 - rating);
  // });
}
