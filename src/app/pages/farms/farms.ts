import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-farms',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './farms.html',
  styleUrl: './farms.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FarmsComponent {}
