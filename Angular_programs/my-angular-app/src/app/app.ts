import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Product } from './product/product';
import { Product1 } from './product1/product1';
import { UsingFunction } from './using-function/using-function';
import { AuthModule } from './auth/auth-module';


@Component({
  selector: 'app-root',
  imports: [ Product1,Product,AuthModule ,UsingFunction,RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('my-angular-app');
}
