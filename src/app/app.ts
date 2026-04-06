import { Component } from '@angular/core';
import { PadreComponent } from './padre/padre';


@Component({
  selector: 'app-root',
  imports: [PadreComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  protected readonly title = 'input-output-demo';
}
