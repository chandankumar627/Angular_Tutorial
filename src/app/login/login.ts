import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-login',
  imports: [],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  imageUrl = "https://tse3.mm.bing.net/th/id/OIP.f6ved8wranJjaO8g0qDStgHaEK?r=0&rs=1&pid=ImgDetMain&o=7&rm=3"
  isDisable = false;
  username = "chandan";
  isActive = true;
  boxWidth = 100;
  bGColor = 'red';

  count = signal(0);
}
