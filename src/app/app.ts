import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Product } from "./product/product";
import { Twoway } from "./twoway/twoway";
import { Login } from "./login/login";
import { Register } from "./register/register";
@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Product,Twoway,Login,Register],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('JwtToken');
}
