import { Component, numberAttribute, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';


@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  status: string = "processing";

  marks: number = 72;

  age: number = 0;

  updateAge(val:string){
    this.age = Number(val);
  }

  section = "home";
}
