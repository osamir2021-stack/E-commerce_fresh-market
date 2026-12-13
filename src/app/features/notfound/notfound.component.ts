import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-notfound',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './notfound.component.css',
  templateUrl: './notfound.component.html',
})
export class NotfoundComponent {}
