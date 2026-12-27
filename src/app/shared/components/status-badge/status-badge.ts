import { Component, input } from '@angular/core';
import { VisitStatus } from '../../../core/models/artwork.model';

@Component({
  selector: 'app-status-badge',
  templateUrl: './status-badge.html',
  styleUrl: './status-badge.css',
})
export class StatusBadge {
  readonly status = input.required<VisitStatus>();
}
