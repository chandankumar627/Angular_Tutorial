import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Login } from './login/login';
import { signincomponent } from './signin/signin';

@Component({
  selector: 'app-root',
  imports: [Login, signincomponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  name = 'chandan';
  age = 23;
  isAvailable = true;
  count = 5;
  username = 'cksdf';
  isLogin = true;

  getUser(){
    return "Chandan Kashyap";
  }

  title = signal("Angular Title Signals");
  
}
