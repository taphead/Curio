export type ArtMovement =
  | 'Renaissance'
  | 'Baroque'
  | 'Romanticism'
  | 'Impressionism'
  | 'Post-Impressionism'
  | 'Modernism'
  | 'Contemporary';

export type VisitStatus = 'seen' | 'wishlist';

export interface Artwork {
    id: string;
    title: string;
    artist: string;
    year: number;
    movement: ArtMovement;
    museum: string;
    imageUrl: string;
    status: VisitStatus;
    rating: number;
    notes: string;
    createdAt: string;
}

export type NewArtwork = Omit<Artwork, 'id' | 'createdAt'>;