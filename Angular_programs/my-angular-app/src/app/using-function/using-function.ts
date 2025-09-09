import { Component } from '@angular/core';

@Component({
  selector: 'app-using-function',
  imports: [],
  templateUrl: './using-function.html',
  styleUrl: './using-function.css'
})
export class UsingFunction {
message:string='hello from product!';
//method definition
greetUser(name:string): string{
  return `hello, ${name}! ${this.message}`;
}
displayMessage(): void{
  console.log(this.message)
}
}
