import { Component, numberAttribute, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';


@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  count : number = 0;

//  incrementCount(){
//     this.count++;
//  }

//  decementCount(){
//   if(this.count>0){
//   this.count--;
//  }
//  }

//  resetCount(){
//   this.count = 0;
//  }


handle(value:string){
  if(value === 'plus'){
    this.count++;
  }
  else if(value === 'minus'){
    if(this.count > 0){
    this.count--;
    }
  }
  else{
    this.count=0;
  }

}

}

