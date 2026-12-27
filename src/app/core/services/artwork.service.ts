import { Injectable, signal, computed, effect } from '@angular/core';
import { Artwork, NewArtwork } from '../models/artwork.model';
import { SEED_ARTWORKS } from './seed-artwork';

@Injectable({
  providedIn: 'root', // Registers a single shared instance for the entire app
})
export class ArtworkService {
  private readonly STORAGE_KEY = 'curio_artworks_v1';

  // Private writable signal — only this service can mutate state
  private readonly _artworks = signal<Artwork[]>(this.loadFromStorage());

  // Public read-only signal — components can read, not overwrite
  readonly artworks = this._artworks.asReadonly();

  readonly totalCount = computed(() => this._artworks().length);
  readonly seenCount = computed(
    () => this._artworks().filter((art) => art.status === 'seen').length,
  );
  readonly wishlistCount = computed(
    () => this._artworks().filter((art) => art.status === 'wishlist').length,
  );

  constructor() {
    effect(() => {
      try {
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this._artworks()));
      } catch (err) {
        console.warn('Could not persist artworks to localStorage', err);
      }
    });
  }

  getById(id: string): Artwork | undefined {
    return this._artworks().find((art) => art.id === id);
  }

  addArtwork(payload: NewArtwork): Artwork {
    const newEntry: Artwork = {
      ...payload,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };

    // Always update immutably (return a new array reference)
    this._artworks.update((current) => [newEntry, ...current]);
    return newEntry;
  }

  updateArtwork(id: string, changes: Partial<NewArtwork>): void {
    this._artworks.update((current) =>
      current.map((art) => (art.id === id ? { ...art, ...changes } : art)),
    );
  }

  deleteArtwork(id: string): void {
    this._artworks.update((current) => current.filter((art) => art.id !== id));
  }

  private loadFromStorage(): Artwork[] {
    try {
      const saved = localStorage.getItem(this.STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Artwork[];
        return Array.isArray(parsed) && parsed.length > 0 ? parsed : SEED_ARTWORKS;
      }
    } catch {
      // Fallback to seed data if storage is unavailable or corrupted
    }
    return SEED_ARTWORKS;
  }
}
