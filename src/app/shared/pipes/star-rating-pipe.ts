import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'starRating',
})
export class StarRatingPipe implements PipeTransform {
  transform(rating: number, maxStars: number = 5): string {
    // prevents '★'.repeat() from throwing a RangeError if an unexpected negative number or value over 5 ever slips in.
    const safeRating = Math.max(0, Math.min(rating, maxStars));
    return '★'.repeat(safeRating) + '☆'.repeat(maxStars - safeRating);
  }
}
