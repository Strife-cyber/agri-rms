import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PublicHeaderComponent } from '../../core/components/public-header/public-header';
import { PublicFooterComponent } from '../../core/components/public-footer/public-footer';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [RouterLink, PublicHeaderComponent, PublicFooterComponent],
  templateUrl: './landing.html',
  styleUrl: './landing.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LandingComponent {}
