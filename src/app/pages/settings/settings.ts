import { Component, ChangeDetectionStrategy, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SettingsService } from '../../core/services/settings.service';
import { OrgSettings } from '../../core/models/api.models';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [RouterLink, FormsModule],
  templateUrl: './settings.html',
  styleUrl: './settings.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SettingsComponent implements OnInit {
  private settingsService = inject(SettingsService);

  settings = signal<OrgSettings | null>(null);
  isLoading = signal(true);

  ngOnInit(): void {
    this.loadSettings();
  }

  loadData(): void {
    this.loadSettings();
  }

  loadSettings(): void {
    this.isLoading.set(true);
    this.settingsService.getSettings().subscribe({
      next: (data) => {
        this.settings.set(data);
        this.isLoading.set(false);
      },
      error: () => this.isLoading.set(false)
    });
  }

  saveSettings(): void {
    const data = this.settings();
    if (!data) return;

    this.isLoading.set(true);
    this.settingsService.updateSettings(data).subscribe({
      next: (updated) => {
        this.settings.set(updated);
        this.isLoading.set(false);
      },
      error: () => this.isLoading.set(false)
    });
  }
}
