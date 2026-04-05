import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-register',
  imports: [FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
name: string = '';
email: string = '';
password: string = ''

register(){
  alert('Registration successfully\nName: ' + this.name);
}
}
