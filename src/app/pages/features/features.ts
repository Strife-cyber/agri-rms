import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PublicHeaderComponent } from '../../core/components/public-header/public-header';
import { PublicFooterComponent } from '../../core/components/public-footer/public-footer';

@Component({
  selector: 'app-features',
  standalone: true,
  imports: [RouterLink, PublicHeaderComponent, PublicFooterComponent],
  templateUrl: './features.html',
  styleUrl: './features.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FeaturesComponent {}
