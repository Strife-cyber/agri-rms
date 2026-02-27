import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="not-found-container">
      <h1>404</h1>
      <p>Oups ! La page que vous recherchez n'existe pas encore.</p>
      <button class="btn btn-primary" routerLink="/">Retour à l'accueil</button>
    </div>
  `,
  styles: [`
    @import "../../../styles.scss";
    .not-found-container {
      height: 100vh;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      background-color: $background-light;
      
      h1 {
        font-size: 8rem;
        font-weight: 800;
        color: $primary;
        margin: 0;
      }
      
      p {
        font-size: 1.5rem;
        color: $slate-600;
        margin-bottom: 2rem;
      }
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotFoundComponent {}
