import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { ToastBanner } from './shared/components/toast-banner/toast-banner';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, ToastBanner],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}