import { Component } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { LoginComponent } from "./auth/login/login/login.component";
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'tesis';

  esLogin = false;
  constructor(private router: Router) {
    this.router.events.subscribe(() => {
      this.esLogin = this.router.url === '/login';
    });
  }
}
