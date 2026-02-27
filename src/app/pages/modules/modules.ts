import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-modules',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './modules.html',
  styleUrl: './modules.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ModulesComponent {}
