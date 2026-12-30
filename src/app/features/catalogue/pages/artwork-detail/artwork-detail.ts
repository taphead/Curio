import { Component, computed, inject, input } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { StatusBadge } from '../../../../shared/components/status-badge/status-badge';
import { ArtworkService } from '../../../../core/services/artwork.service';
import { DatePipe } from '@angular/common';
import { StarRatingPipe } from '../../../../shared/pipes/star-rating-pipe';

@Component({
  imports: [RouterLink, StatusBadge, DatePipe, StarRatingPipe],
  selector: 'app-artwork-detail',
  styleUrl: './artwork-detail.css',
  templateUrl: './artwork-detail.html',
})
export class ArtworkDetail {
  private readonly artworkService = inject(ArtworkService);
  private readonly router = inject(Router);

  // Automatically bound from the :id route parameter
  readonly id = input.required<string>();

  // Reactively looks up the artwork whenever id() or the service list changes
  protected readonly artwork = computed(() => this.artworkService.getById(this.id()));

  // protected readonly stars = computed(() => {
  //   const rating = this.artwork()?.rating ?? 0;
  //   return '★'.repeat(rating) + '☆'.repeat(5 - rating);
  // });

  protected onDelete(): void {
    const current = this.artwork();
    if (!current) return;

    const confirmed = confirm(`Remove "${current.title}" from your catalogue?`);
    if (confirmed) {
      this.artworkService.deleteArtwork(current.id);
      this.router.navigate(['/catalogue']);
    }
  }
}
