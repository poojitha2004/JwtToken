import { Component } from '@angular/core';

@Component({
  selector: 'app-product',
  imports: [],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {
isDisabled = true;
userName = 'pooji';
toggleButton()
{
  this.isDisabled = !this.isDisabled;
}
}               