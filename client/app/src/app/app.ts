import { Component } from '@angular/core';
import { AppLayout } from './core/layout/app-layout/app-layout';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  imports: [AppLayout],
  styleUrl: './app.scss'
})
export class App {}