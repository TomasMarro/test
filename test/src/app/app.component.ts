import { Component, inject } from '@angular/core';
import { TestService } from '../test.service';
interface ImageResponse{
  message: string,
  estado: string
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
    title = 'test';
  testService = inject(TestService)
  response: null | ImageResponse = null;
  constructor(){
     this.testService.ObtenerTest().subscribe( datos =>
      this.response = datos
     );
  }
}
