import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PublicHeaderComponent } from '../../core/components/public-header/public-header';
import { PublicFooterComponent } from '../../core/components/public-footer/public-footer';

@Component({
  selector: 'app-modules',
  standalone: true,
  imports: [RouterLink, PublicHeaderComponent, PublicFooterComponent],
  templateUrl: './modules.html',
  styleUrl: './modules.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ModulesComponent {}
