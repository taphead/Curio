import { Component, computed, effect, inject, input } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ArtworkService } from '../../../../core/services/artwork.service';
import { ArtMovement, VisitStatus } from '../../../../core/models/artwork.model';

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-artwork-form',
  styleUrl: './artwork-form.css',
  templateUrl: './artwork-form.html',
})
export class ArtworkForm {
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly artworkService = inject(ArtworkService);
  private readonly router = inject(Router);

  readonly id = input<string>();

  protected readonly isEditMode = computed(() => Boolean(this.id()));
  protected readonly currentYear = new Date().getFullYear();

  protected readonly movements: ArtMovement[] = [
    'Renaissance',
    'Baroque',
    'Romanticism',
    'Impressionism',
    'Post-Impressionism',
    'Modernism',
    'Contemporary',
  ];

  protected readonly form = this.fb.group({
    title: ['', [Validators.required, Validators.minLength(2)]],
    artist: ['', [Validators.required, Validators.minLength(2)]],
    year: [
      this.currentYear,
      [Validators.required, Validators.min(1), Validators.max(this.currentYear)],
    ],
    movement: ['Baroque' as ArtMovement, Validators.required],
    museum: ['', Validators.required],
    imageUrl: ['', Validators.pattern(/^(https?:\/\/.+)?$/)],
    status: ['wishlist' as VisitStatus, Validators.required],
    rating: [0, [Validators.min(0), Validators.max(5)]],
    notes: [''],
  });

  constructor() {
    // Hydrate the form when navigating to /catalogue/:id/edit
    effect(() => {
      const artworkId = this.id();

      if (!artworkId) {
        this.form.reset();
        return;
      }

      const existing = this.artworkService.getById(artworkId);
      if (existing) {
        this.form.patchValue({
          title: existing.title,
          artist: existing.artist,
          year: existing.year,
          movement: existing.movement,
          museum: existing.museum,
          imageUrl: existing.imageUrl,
          status: existing.status,
          rating: existing.rating,
          notes: existing.notes,
        });
      }
    });
  }

  protected showError(controlName: keyof typeof this.form.controls): boolean {
    const control = this.form.controls[controlName];
    return control.invalid && (control.dirty || control.touched);
  }

  protected onSubmit(): void {
    if (this.form.invalid) {
      // Reveal validation messages on all fields at once
      this.form.markAllAsTouched();
      return;
    }

    const payload = this.form.getRawValue();
    const artworkId = this.id();

    if (artworkId) {
      this.artworkService.updateArtwork(artworkId, payload);
      this.router.navigate(['/catalogue', artworkId]);
    } else {
      const created = this.artworkService.addArtwork(payload);
      this.router.navigate(['/catalogue', created.id]);
    }
  }
}
