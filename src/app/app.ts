import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './layouts/navbar/navbar.component';
import { FooterComponent } from './layouts/footer/footer.component';
import { LoadingScreenComponent } from './shared/ui/loading-screen.component';
import { ToastComponent } from './shared/ui/toast.component';

@Component({
  imports: [RouterOutlet, NavbarComponent, FooterComponent, ToastComponent, LoadingScreenComponent],
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {}
